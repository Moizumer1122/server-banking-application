const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
    accountId: { type: mongoose.Schema.Types.ObjectId, ref: 'Account', required: true },
    // Changed field name to match your controller: fullName
    fullName: { type: String, required: true }, 
    // Updated enum to support Capital letters as sent by your controller
    type: { type: String, enum: ['Deposit', 'Withdraw'], required: true }, 
    amount: { type: Number, required: true },
    // Changed field name to match your controller: balanceAfter
    balanceAfter: { type: Number, required: true }, 
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Transaction', TransactionSchema);