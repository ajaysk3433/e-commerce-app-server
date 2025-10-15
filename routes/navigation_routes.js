// routes.js
const express = require('express');
const connectToDatabase = require("../databse/schema.js")
const router = express.Router();
const jwt = require("jsonwebtoken");

// Import your data functions
const { trendingProducts, newArrival, carousel, categories, allProduct } = require('../data/data.js'); // adjust path as needed

// Define routes
router.get('/', (req, res) => {
    res.send('Hello from Express!');
});

router.get('/trending-products', (req, res) => {
    res.json(trendingProducts());
});

router.get('/new-arrival', (req, res) => {
    res.json(newArrival());
});

router.get('/carousel', (req, res) => {
    res.json(carousel());
});

router.get('/categories', (req, res) => {
    res.json(categories());
});

router.get('/all-product', (req, res) => {
    res.json(allProduct());
});

router.get('/single-product/:id', (req, res) => {
    const { id } = req.params;
    const product = allProduct().find(p => p.id === Number(id));

    if (product) {
        res.json(product);
    } else {
        res.status(404).json({ error: 'Product not found' });
    }
});


router.get("/profile", async (req, res) => {
    const authHeader = req.headers['authorization']; // or req.get('Authorization')

    const token = authHeader && authHeader.split(' ')[1]; // Remove "Bearer"

    try {
        const payLoad = jwt.verify(token, "some msg");
        const user = await connectToDatabase.findOne({ email: payLoad.email });

        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        res.json(user );
    } catch (err) {
        return res.status(401).json({ error: "Invalid token" });
    }

})


router.put("/profile-edit", async (req, res) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    console.log("edit profile", req.body);
    try {
        const payLoad = jwt.verify(token, "some msg");
        const { fname, lname, email, contact, address } = req.body;

        const updatedUser = await connectToDatabase.findOneAndUpdate(
            { email: payLoad.email },
            { $set: { fname, lname, email, contact, address } },
            { new: true }
        );

        if (!updatedUser) {
            return res.status(404).json({ error: "User not found" });
        }

        res.json(updatedUser);
    } catch (err) {
        console.error("Profile update error:", err);
        return res.status(401).json({ error: "Invalid token or update failed" });
    }
});

module.exports = router;