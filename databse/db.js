const mongoose = require('mongoose')
require('dotenv').config();
// const connectToDatabase = async () => {
//     try {
//          await mongoose.connect(`mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@e-commerce-app.gpyyejm.mongodb.net/${process.env.DB_NAME}?retryWrites=true&w=majority&appName=e-commerce-app`)
//         console.log('Connected to MongoDB Atlas ✅');
//
//     }catch(err) {
//         console.error(err);
//     }
// }


const connectToDatabase = async () => {
    try {
        await mongoose.connect(
            `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.hobczgc.mongodb.net/${process.env.DB_NAME}?retryWrites=true&w=majority&appName=Cluster0`,
        );
        console.log('MongoDB is connected');
    } catch (err) {
        console.log(err);
    }
};


module.exports = connectToDatabase;




