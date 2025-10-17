const router=require('express').Router();
const nodeMailer = require('nodemailer');
// let User=require('../models/user.model.js');
router.route('/sendMail').post((req,res)=>{
    console.log(req.body.to);
    let transporter = nodeMailer.createTransport({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: {
            user: 'abdullahishere1@gmail.com',
            pass: 'hpxoskixpzbcymcu'
        }
    });
    let mailOptions = {
        from: 'usman ahmad', // sender address
        to: req.body.to, // list of receivers
        subject: req.body.subject, // Subject line
        text: req.body.body, // plain text body
        html: req.body.message // html body
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            return res.json("An error in email sending");
        }
        return res.json('Message sent', info.messageId, info.response);
        });
});

module.exports=router;