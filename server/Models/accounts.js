const mongoose = require('mongoose');

const AccountSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  cnic: { type: String, required: true, unique: true }, // CNIC should be unique
  branchCode: { type: String, required: true },
  accountNumber: { type: String, required: true, unique: true },
  accountType: { type: String, enum: ['savings', 'current', 'business'], required: true },
  cashDeposit: { type: Number, min: 500, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Account', AccountSchema);