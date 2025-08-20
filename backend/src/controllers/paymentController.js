const Stripe = require('stripe');
const Razorpay = require('razorpay');
const Payment = require('../models/Payment');
const Enrollment = require('../models/Enrollment');

const stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY) : null;
const razorpay = process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET
  ? new Razorpay({ key_id: process.env.RAZORPAY_KEY_ID, key_secret: process.env.RAZORPAY_KEY_SECRET })
  : null;

async function createStripeSession(req, res) {
  if (!stripe) return res.status(503).json({ message: 'Stripe not configured' });
  const { courseId, amountCents, currency } = req.body;
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    mode: 'payment',
    line_items: [{
      price_data: { currency: (currency || 'usd').toLowerCase(), product_data: { name: `Course ${courseId}` }, unit_amount: amountCents },
      quantity: 1,
    }],
    success_url: `${process.env.CLIENT_URL}/payment-success?session_id={CHECKOUT_SESSION_ID}&courseId=${courseId}`,
    cancel_url: `${process.env.CLIENT_URL}/payment-cancel`,
    metadata: { courseId, userId: req.user.id },
  });
  const payment = await Payment.create({
    user: req.user.id,
    course: courseId,
    provider: 'stripe',
    amountCents,
    currency: currency || 'USD',
    status: 'created',
    providerPaymentId: session.id,
  });
  res.json({ sessionId: session.id, url: session.url, paymentId: payment._id });
}

async function stripeWebhook(req, res) {
  const sig = req.headers['stripe-signature'];
  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const courseId = session.metadata.courseId;
    const userId = session.metadata.userId;
    await Payment.findOneAndUpdate({ providerPaymentId: session.id }, { status: 'succeeded', receiptUrl: session.invoice ? session.invoice.hosted_invoice_url : undefined });
    await Enrollment.updateOne({ user: userId, course: courseId }, { $setOnInsert: { user: userId, course: courseId, paymentId: session.id } }, { upsert: true });
  }
  res.json({ received: true });
}

async function createRazorpayOrder(req, res) {
  if (!razorpay) return res.status(503).json({ message: 'Razorpay not configured' });
  const { courseId, amountCents, currency } = req.body;
  const options = { amount: amountCents, currency: currency || 'INR', receipt: `rcpt_${Date.now()}` };
  const order = await razorpay.orders.create(options);
  const payment = await Payment.create({
    user: req.user.id,
    course: courseId,
    provider: 'razorpay',
    amountCents,
    currency: currency || 'INR',
    status: 'created',
    providerPaymentId: order.id,
    providerOrderId: order.id,
  });
  res.json({ order, paymentId: payment._id });
}

async function razorpayWebhook(req, res) {
  // In production validate signature: req.headers['x-razorpay-signature'] with body
  const event = req.body;
  if (event.event === 'payment.captured') {
    const { order_id, id } = event.payload.payment.entity;
    const payment = await Payment.findOneAndUpdate({ providerPaymentId: order_id }, { status: 'succeeded' }, { new: true });
    if (payment) {
      await Enrollment.updateOne({ user: payment.user, course: payment.course }, { $setOnInsert: { user: payment.user, course: payment.course, paymentId: id } }, { upsert: true });
    }
  }
  res.json({ received: true });
}

module.exports = {
  createStripeSession,
  stripeWebhook,
  createRazorpayOrder,
  razorpayWebhook,
};

