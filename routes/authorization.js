
const express = require('express');
const jwt = require("jsonwebtoken");
const router = express.Router();
const connectToDatabase =require("../databse/schema")

router.post("/sign-in", (req, res) => {
    // console.log(req.body.email, req.body.password);

    // console.log(token)


    const userSignIn = async (email, password) => {
        try {
            const user = await connectToDatabase.findOne({ email, password});
            if (user) {
                console.log('User found:', user);
                const token =jwt.sign({email: req.body.email}, "some msg",)
                res.json({ token });
                // return user;
            } else {
                console.log('User not found');
                res.status(401).json({error: "User not found"});
                // return null;
            }

        }catch(err) {
            console.error(err);
        }

    }

    userSignIn(req.body.email, req.body.password);

});

router.post("/sign-up", async (req, res) => {
    // console.log(req.body);
    const email = req.body.email;
    try{
        const user = await connectToDatabase.findOne({email});
        if (user) {
            res.status(409).json({error: "User already exists"});
        }else {
            connectToDatabase.create(req.body);
            const token =jwt.sign({email}, "some msg",)
            console.log('Saved:')
             res.status(201).json({token });

        }

    }catch(err) {
        console.error('Save error:', err);

    }

})

module.exports = router;