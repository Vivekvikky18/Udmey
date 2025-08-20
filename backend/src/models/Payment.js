const mongoose = require('mongoose');

const PaymentSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true, index: true },
    provider: { type: String, enum: ['stripe', 'razorpay'], required: true },
    amountCents: { type: Number, required: true },
    currency: { type: String, default: 'USD' },
    status: { type: String, enum: ['created', 'succeeded', 'failed', 'refunded'], default: 'created', index: true },
    providerPaymentId: { type: String, required: true, index: true },
    providerOrderId: { type: String },
    receiptUrl: { type: String },
  },
  { timestamps: true }
);

const Payment = mongoose.model('Payment', PaymentSchema);
module.exports = Payment;

