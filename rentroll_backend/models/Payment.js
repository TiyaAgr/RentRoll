const mongoose = require('mongoose');

const PaymentSchema = new mongoose.Schema({
  tenantId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Tenant',
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  paymentDate: {
    type: Date,
    default: Date.now, 
    required: true
  },
  method: {
    type: String,
    enum: ['Cash', 'Bank Transfer', 'Credit Card', 'Check', 'Other'],
    default: 'Cash'
  },
  type: {
    type: String,
    enum: ['Rent', 'Late Fee', 'Utility', 'Deposit'],
    default: 'Rent'
  },
  notes: {
    type: String
  }
}, { timestamps: true });

const Payment = mongoose.model('Payment', PaymentSchema);

module.exports = Payment;