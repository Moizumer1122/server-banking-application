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

// 2. FIXED: Export the correct function name (createAccount)
module.exports = { createAccount, getAccounts, deleteAccount };