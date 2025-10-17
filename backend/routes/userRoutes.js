let User = require('../models/userModel.js');
const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const session = require('express-session');

//For SignUp User
router.post("/addStaff", async (req, res) => {

    try {
        const { firstName, lastName, email, password, type, empId, branch } = req.body;
        console.log(password);


        //validations here
        if (!email || !password || !branch)
            return res.status(400).json({ errorMessage: 'Please enter all fields' });
        // if (password != passwordVerify)
        //     return res.status(400).json({ errorMessage: 'Enter Same Password' });

        if (password.length < 6) {
            return res.status(400).json({ errorMessage: 'Please enter password of atleast 6 letters' })
        }

        //password hashing
        const salt = await bcrypt.genSalt();
        const passwordHash = await bcrypt.hash(password, salt);
        console.log("Password " + passwordHash);
        //checke if email already exist
        const exisitingUser = await User.findOne({ email })
        if (exisitingUser) {
            return res.status(400).json({
                errorMessage: "Email Already exist"
            });
        }
        const pp = req.files.picture;
        const picture = pp.name;
        const uploadPath = '../public/uploads/' + picture;

        pp.mv(uploadPath, function (err) {
            if (err) {
                res.json({
                    "status": "file not uploaded"
                });
            }

        })

        //Create New User Account 
        const user = new User({
            firstName,
            lastName,
            email,
            passwordHash,
            picture,
            type,
            empId,
            branch,
        });
        const savedUser = await user.save();
        res.send();


        //loged in user here
        // const token = jwt.sign({
        //     user: savedUser._id
        // }, process.env.JWT_SECRET);
        //setup the coockie

        // res.cookie("token", token, {
        //     httpOnly: true,
        // }).send();


        // res.cookie("userType",savedUser.type,{
        //     httpOnly:true,
        // }).send();

        // console.log(token);
    }
    catch (err) {
        console.error(err);
        res.status(500).send();
    }
});
//For Login User
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        //validations here
        if (!email || !password)
            return res.status(400).json({ errorMessage: 'Please enter all fields' });

        if (password.length < 6) {
            return res.status(400).json({ errorMessage: 'Please enter password of atleast 6 letters' })
        }

        //checke if email already exist
        const existingUser = await User.findOne({ email })
        if (!existingUser) {
            return res.status(401).json({
                errorMessage: "Email or Password is wrong"
            });
        }
        const passwordCorrect = await bcrypt.compare(password, existingUser.passwordHash);
        if (!passwordCorrect) {
            return res.status(401).json({
                errorMessage: "Password is wrong"
            });
        }
        //loged in user here
        const token = jwt.sign({
            id: existingUser._id
        }, process.env.JWT_SECRET);
        const userTypeToken = jwt.sign({
            type: existingUser.type
        }, process.env.JWT_SECRET);
        //setup the coockie

        res.cookie("token", token, {
            httpOnly: true,
        });
        res.cookie("userTypeToken", userTypeToken, {
            httpOnly: true,
        });
        res.json({
            message: 'User has been successfully logged in',
            body: {
                token: token,
                userTypeToken: userTypeToken,
            },
        });
        // res.cookie("userType",savedUser.type,{
        //     httpOnly:true,
        // }).send();
        console.log(token);
    }
    catch (err) {
        console.error(err);
        res.status(500).send();
    }
});

//for Logout

router.get("/logout", (req, res) => {
    res.cookie("token", "", {
        httpOnly: true,
        expires: new Date(0)
    });
    res.cookie("userTypeToken", "", {
        httpOnly: true,
        expires: new Date(0)
    }).send();
});
router.get("/checkAuth", (req, res) => {
    try {
        const token = req.cookies.token;
        const userTypeToken = req.cookies.userTypeToken;

        // return "kdfjgdg"+token;
        if (!token) return res.json({

            status: true,
            id: undefined,
            type: undefined,
        });
        const verifiedToken = jwt.verify(token, process.env.JWT_SECRET);
        const verifiedTypeToken = jwt.verify(userTypeToken, process.env.JWT_SECRET);
        res.json({

            status: true,
            id: verifiedToken,
            type: verifiedTypeToken,
        });
    }
    catch (err) {
        console.error(err);
        res.json(false);
    }

});
router.get("/checkAuthTwo", (req, res) => {
    try {
        const token = req.cookies.token;
        const userTypeToken = req.cookies.userTypeToken;

        // return "kdfjgdg"+token;
        if (!token) return res.json(false);
        const id = jwt.verify(token, process.env.JWT_SECRET);
        const type = jwt.verify(userTypeToken, process.env.JWT_SECRET);
        const query={
            _id:id,
            _type:type
        }
        res.json(query);
    }
    catch (err) {
        console.error(err);
        res.json(false);
    }

});

router.route('/getUserData').get((req, res) => {
    const token = req.cookies.token;
    if (!token) return res.json(false);
    const id = jwt.verify(token, process.env.JWT_SECRET);
    console.log(id.user);
    User.findById(id.user)
        .then(user => res.json(user))
        .catch(err => res.status(400).json('Error' + err));
});
//for testing image uploading
// router.post("/upload",(req,res)=>{
//     console.log(req.files.picture);
//     console.log(req.body.firstName);
//     // console.log(pp.name);
//     res.json({"status":"Recored saved"});
// })


router.get('/staff/:type', (req, res) => {

    const query = { "type": req.params.type };
    console.log(query);
    User.find(query)
        .then(users => res.json(users))
        .catch(err => res.status(400).json('Error' + err));
});
router.get('/staff/:type/:branch', (req, res) => {

    const query = { "type": req.params.type,"branch":req.params.branch };
    console.log(query);
    User.find(query)
        .then(users => res.json(users))
        .catch(err => res.status(400).json('Error' + err));
});
router.get('/teachers/:branch', (req, res) => {
    const query = {
        "type": "Teacher",
        "branch": req.params.branch
    };
    // console.log(query);
    User.find(query)
        .then(users => res.json(users))
        .catch(err => res.status(400).json('Error' + err));
});
router.route('/staff/:id').delete((req, res) => {
    User.findByIdAndDelete(req.params.id)
        .then(() => res.json("User Deleted."))
        .catch(err => res.status(400).json('Error' + err));
});
router.route('/getStaffProfile/:id').get((req, res) => {
    User.findById(req.params.id)
        .then(user => res.json(user))
        .catch(err => res.status(400).json('Error' + err));
});
router.route('/updateStaffProfile/:id').post(async (req, res) => {
    const salt = await bcrypt.genSalt();
    const passwordHash = await bcrypt.hash(req.body.passwordHash, salt);
    console.log("Password " + passwordHash);

    User.findById(req.params.id)
        .then(user => {

            var pictureName = req.body.picture;
            if (req.files) {
                pictureName = req.files.newPicture.name;
                // upload New image
                const uploadPath = '../public/uploads/' + pictureName;

                req.files.newPicture.mv(uploadPath, function (err) {
                    if (err) {
                        res.json({
                            "status": "file not uploaded"
                        });
                    }

                })
            }
            else {
                console.log("No Photo");
            }

            //password hashing


            user.firstName = req.body.firstName;
            user.lastName = req.body.lastName;
            user.email = req.body.email;
            user.passwordHash = passwordHash;
            user.type = req.body.type;
            user.picture = pictureName;
            user.empId = req.body.empId;
            user.branch = req.body.branch;
            var pictureName = '';
            user.save()
                .then(() => res.json(user.type + "'s Profile Updated."))
                .catch(err => res.status(400).json('Error: ' + err));

        })
        .catch(err => res.status(400).json('Error' + err));
});

module.exports = router;