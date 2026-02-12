const AccountModel = require("../Models/accounts");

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

        res.status(200).json({ 
            message: `Successfully withdrawn Rs. ${withdrawAmount}`, 
            success: true,
            newBalance: account.cashDeposit 
        });
    } catch (err) {
        console.error("Withdrawal Error:", err); // Added for debugging in your terminal
        res.status(500).json({ message: "Transaction failed", success: false,error: err.message});
    }
};
// 2. FIXED: Export the correct function name (createAccount)
module.exports = { createAccount, getAccounts, deleteAccount, withdrawMoney };