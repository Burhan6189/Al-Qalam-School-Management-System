let Fee = require('../models/feeModel.js');
const router = require('express').Router();
//For Adding New Branch
router.route('/addFee').post((req, res) => {
    const studentId = req.body.studentId;
    const branch = req.body.branch;
    const fees = Number(req.body.fees);
    const date = Date.parse(req.body.date);
    const newFee = new Fee({
        studentId,
        branch,
        fees,
        date
    });
    newFee.save()
        .then(() => res.json("fee added"))
        .catch(err => res.status(400).json('Error: ' + err));
});
router.get('/', (req, res) => {
    Fee.find()
        .then(fees => res.json(fees))
        .catch(err => res.status(400).json('Error' + err));
});
router.get('/singleStudentFee/:id', (req, res) => {
    const query={
        studentId:req.params.id
    }
    Fee.find(query)
        .then(fees => res.json(fees))
        .catch(err => res.status(400).json('Error' + err));
});
router.get('/singleBranchStudentFee/:branch', (req, res) => {
    const query={
        branch:req.params.branch
    }
    Fee.find(query)
        .then(fees => res.json(fees))
        .catch(err => res.status(400).json('Error' + err));
});

module.exports = router;