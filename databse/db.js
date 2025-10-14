const mongoose = require('mongoose')
require('dotenv').config();
const connectToDatabase = async () => {
    try {
         await mongoose.connect(`mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@e-commerce-app.gpyyejm.mongodb.net/${process.env.DB_NAME}?retryWrites=true&w=majority&appName=e-commerce-app`)
        console.log('Connected to MongoDB Atlas ✅');

    }catch(err) {
        console.error(err);
    }
}

connectToDatabase()

module.exports = connectToDatabase;




