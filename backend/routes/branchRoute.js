let Branch = require('../models/branchModel.js');
const router = require('express').Router();

//For Adding New Branch
router.route('/addNewBranch').post((req, res) => {
    const pp = req.files.picture;
    const uploadPath = '../public/uploads/branches/' + pp.name;
    pp.mv(uploadPath, function (err) {
        if (err) {
            res.json({
                "status": "file not uploaded"
            });
        }
        else {
            const name = req.body.name;
            const location = req.body.location;
            const phone = req.body.phone;
            const picture = req.files.picture.name;
            const newBranch = new Branch({
                name,
                location,
                phone,
                picture,
            });
            newBranch.save()
                .then(() => res.json('New Branch Added'))
                .catch(err => res.status(400).json('Error: ' + err));
        }
    });

});
router.get('/', (req, res) => {
    Branch.find()
        .then(branches => res.json(branches))
        .catch(err => res.status(400).json('Error' + err));
});

router.route('/getSingleBranch/:id').get((req, res) => {
    Branch.findById(req.params.id)
        .then(user => res.json(user))
        .catch(err => res.status(400).json('Error' + err));
});
// router.route('/updateStaffProfile/:id').post((req, res) => {
//     User.findById(req.params.id)
//         .then(user => {
//             var pictureName=req.body.picture;
//             if(req.files)
//             {
//                 pictureName=req.files.newPicture.name;
//                 // upload New image
//                 const uploadPath = '../public/uploads/' + pictureName;

//                 req.files.newPicture.mv(uploadPath, function (err) {
//                     if (err) {
//                         res.json({
//                             "status": "file not uploaded"
//                         });
//                     }

//                 })
//             }
//             else
//             {
//                 console.log("No Photo");
//             }
//             console.log("old "+ pictureName);
//             user.firstName = req.body.firstName;
//             user.lastName = req.body.lastName;
//             user.email = req.body.email;
//             user.password = req.body.passwordHash;
//             user.type = req.body.type;
//             user.picture = pictureName;
//             user.empId = req.body.empId;
//             var pictureName='';
//             user.save()
//             .then(()=>res.json( user.type+"'s Profile Updated."))
//             .catch(err=>res.status(400).json('Error: '+ err));

//         })
//         .catch(err => res.status(400).json('Error' + err));
// });

module.exports = router;