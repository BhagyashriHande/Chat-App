const usermodel = require('../model/model');

const postuser = async (req, res) => {
    try {
        const existingUser = await usermodel.findOne({ sub: req.body.sub });
        if (existingUser) {
            return res.status(400).send({ error: "User already exists" });
        }

        const newUser = new usermodel(req.body);
        await newUser.save();
        return res.status(201).send({ message: "User created successfully", user: newUser });
    } catch (error) {
        console.error("Error while creating user:", error);
        return res.status(500).send({ error: "Internal server error" });
    }
}

const getuser = async (req, res) => {
    try {
        const userInfo = await usermodel.find({});
        return res.status(200).send(userInfo);
    } catch (error) {
        console.error("Error while fetching users:", error);
        return res.status(500).send({ error: "Internal server error" });
    }
}

module.exports = { postuser, getuser };
    