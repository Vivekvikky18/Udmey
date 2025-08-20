const express = require('express');
const { authenticateUser } = require('../middleware/auth');
const {
  createStripeSession,
  stripeWebhook,
  createRazorpayOrder,
  razorpayWebhook,
} = require('../controllers/paymentController');

const router = express.Router();

router.post('/stripe/session', authenticateUser, createStripeSession);
router.post('/stripe/webhook', express.raw({ type: 'application/json' }), stripeWebhook);

router.post('/razorpay/order', authenticateUser, createRazorpayOrder);
router.post('/razorpay/webhook', express.json(), razorpayWebhook);

module.exports = router;

