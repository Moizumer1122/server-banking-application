const router = require('express').Router();
const { createAccount, getAccounts, deleteAccount, withdrawMoney, depositMoney } = require('../Controllers/AccountController');
const TransactionModel = require('../Models/Transaction');

// Route to fetch all bank accounts
router.get('/all', getAccounts);
// Route to create a new bank account
router.post('/create', createAccount);
// for withdraw route 
router.put('/withdraw/:id', withdrawMoney);
// deposit route
router.put('/deposit/:id', depositMoney);
router.get('/transactions', async (req, res) => {
    try {
        const history = await TransactionModel.find().sort({ date: -1 });
        res.status(200).json({ success: true, data: history });
    } catch (err) {
        res.status(500).json({ success: false, message: "Could not fetch history" });
    }
});
// delete the one row of bank data
router.delete('/:id', deleteAccount);
module.exports = router;