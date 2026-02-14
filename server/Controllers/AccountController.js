const AccountModel = require("../Models/accounts");
const TransactionModel = require("../Models/Transaction");
// 1. Function is named createAccount
const createAccount = async (req, res) => {
    try {
        const { fullName, cnic, branchCode, accountNumber, accountType, cashDeposit } = req.body;

        const newAccount = new AccountModel({
            fullName,
            cnic,
            branchCode,
            accountNumber,
            accountType,
            cashDeposit
        });

        await newAccount.save();
        res.status(201).json({
            message: "Account Created Successfully",
            success: true
        });
    } catch (err) {
        res.status(500).json({
            message: "Internal Server Error or Duplicate Entry",
            success: false
        });
    }
}

const getAccounts = async (req, res) => {
    try {
        const accounts = await AccountModel.find().sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            data: accounts
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch accounts",
            error: err.message
        });
    }
};
const deleteAccount = async (req, res) => {
    try {
        const { id } = req.params; // Get ID from URL
        await AccountModel.findByIdAndDelete(id);

        res.status(200).json({
            message: "Account deleted from Cluster successfully",
            success: true
        });
    } catch (err) {
        res.status(500).json({
            message: "Failed to delete account",
            success: false
        });
    }
};

const withdrawMoney = async (req, res) => {
    try {
        const { id } = req.params;
        const { amount } = req.body;

        // Convert input to a real number immediately
        const withdrawAmount = Number(amount);

        // Basic validation
        if (isNaN(withdrawAmount) || withdrawAmount <= 0) {
            return res.status(400).json({ message: "Invalid amount", success: false });
        }

        const account = await AccountModel.findById(id);
        if (!account) {
            return res.status(404).json({ message: "Account not found", success: false });
        }

        // 2. Logic check using the converted number
        if (account.cashDeposit < withdrawAmount) {
            return res.status(400).json({ message: "Insufficient balance", success: false });
        }

        // 3. Subtract using the converted number
        account.cashDeposit -= withdrawAmount;
        await account.save();
        await TransactionModel.create({
            accountId: id,
            fullName: account.fullName,
            type: 'Withdraw',
            amount: withdrawAmount,
            balanceAfter: account.cashDeposit
        });

        res.status(200).json({
            message: `Successfully withdrawn Rs. ${withdrawAmount}`,
            success: true,
            newBalance: account.cashDeposit
        });
    } catch (err) {
        console.error("Withdrawal Error:", err); // Added for debugging in your terminal
        res.status(500).json({ message: "Transaction failed", success: false, error: err.message });
    }
};

const depositMoney = async (req, res) => {
    try {
        const { id } = req.params;
        const { amount } = req.body;
        const depositAmount = Number(amount);

        if (isNaN(depositAmount) || depositAmount <= 0) {
            return res.status(400).json({ message: "Invalid amount", success: false });
        }

        const account = await AccountModel.findById(id);
        if (!account) {
            return res.status(404).json({ message: "Account not found", success: false });
        }

        // The Logic Change: ADDING money
        account.cashDeposit += depositAmount;
        await account.save();
        await TransactionModel.create({
            accountId: id,
            fullName: account.fullName,
            type: 'Deposit',
            amount: depositAmount,
            balanceAfter: account.cashDeposit
        });
        res.status(200).json({
            message: `Successfully deposited Rs. ${depositAmount}`,
            success: true,
            newBalance: account.cashDeposit
        });
    } catch (err) {
        res.status(500).json({ message: "Deposit failed", success: false });
    }
};
module.exports = { createAccount, getAccounts, deleteAccount, withdrawMoney, depositMoney };