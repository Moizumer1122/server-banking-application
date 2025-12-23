// used to connect to MongoDB
const mongoose = require('mongoose');
const mongo_url = process.env.DB_URL|| "mongodb://localhost:27017/banking-application-db";

mongoose.connect(mongo_url, {
}).then(() => {
    console.log('Connected to MongoDB');
}).catch((err) => {
    console.error('Error connecting to MongoDB:', err);
});
