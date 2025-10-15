const connectToDatabase = require("./db")
const { Schema, model } = require('mongoose');


connectToDatabase()

const ProductSchema = new Schema({
    fname: String,
    lname: String,
    email: String,
    contact: String,
    address: String,
    password: String,
});

const Product = model('user', ProductSchema);

module.exports = Product;