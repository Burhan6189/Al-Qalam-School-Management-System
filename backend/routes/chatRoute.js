let Chat = require('../models/chatModel.js');
const router = require('express').Router();
// const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
//For Adding New Branch
router.post('/addChat',async (req, res) => {
    const chatEmailToken = jwt.sign({
        email: req.body.email
    }, process.env.JWT_SECRET);
    res.cookie("chatEmailToken", chatEmailToken, {
        httpOnly: true,
    });
    const email = req.body.email;
    const newChat = new Chat({
       email
    });
    newChat.save()
        .then(() => res.json(true))
        .catch(err => res.status(400).json('Error: ' + err));
});
router.get("/checkChatToken", (req, res) => {
    try {
        const token = req.cookies.token;
        const chatEmailToken = req.cookies.chatEmailToken;

        // return "kdfjgdg"+token;
        if (!chatEmailToken) return res.json(false);
        const email = jwt.verify(chatEmailToken, process.env.JWT_SECRET);
        res.json(email);
    }
    catch (err) {
        console.error(err);
        res.json(false);
    }

});
router.get('/', (req, res) => {
    Chat.find()
        .then(chats => res.json(chats))
        .catch(err => res.status(400).json('Error' + err));
});


module.exports = router;