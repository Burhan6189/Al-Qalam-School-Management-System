let Message = require('../models/messageModel.js');
const router = require('express').Router();
// const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
//For Adding New Branch
router.post('/addMessage', async (req, res) => {
    // const chatEmailToken = jwt.sign({
    //     email: req.body.email
    // }, process.env.JWT_SECRET);
    // res.cookie("chatEmailToken", chatEmailToken, {
    //     httpOnly: true,
    // });

    const senderEmail = req.body.senderEmail;
    const message = req.body.message;
    const chatId = req.body.chatId;

    const newMessage = new Message({
        chatId,
        senderEmail,
        message
    });
    newMessage.save()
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
router.get('/chatMessages/:id', (req, res) => {
    const query = {
        chatId: req.params.id
    }
    Message.find(query)
        .then(messages => {res.json(messages)})
        .catch(err => res.status(400).json('Error' + err));
});


module.exports = router;