const router = require('express').Router();
// FIXED: Added getAccounts to the import list
const { createAccount, getAccounts, deleteAccount } = require('../Controllers/AccountController');

// If you have a middleware to check if user is logged in, add it here
const { ensureAuthenticated } = require('../Middlewares/AuthValidation');

// Route to create a new bank account
router.post('/create', createAccount);

// Route to fetch all bank accounts
router.get('/all', getAccounts);
// delete the one row of bank data
router.delete('/:id', deleteAccount);
module.exports = router;