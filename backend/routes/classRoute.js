let Classs = require('../models/classModel.js');
const router = require('express').Router();
//For Adding New Branch
router.route('/addClass').post((req, res) => {

    const name = req.body.name;
    const section = req.body.section;
    const teacherId = req.body.teacherId;
    const branch = req.body.branch;
    const fees = Number(req.body.fees);
    const newClass = new Classs({
        name,
        branch,
        section,
        teacherId,
        fees
    });
    newClass.save()
        .then(() => res.send())
        .catch(err => res.status(400).json('Error: ' + err));
});
router.get('/', (req, res) => {
    Classs.find()
        .then(classes => res.json(classes))
        .catch(err => res.status(400).json('Error' + err));
});
router.get('/:branch', (req, res) => {
    const query={
        "branch":req.params.branch
    }
    Classs.find(query)
        .then(classes => res.json(classes))
        .catch(err => res.status(400).json('Error' + err));
});
router.route('/getSingleClass/:id').get((req, res) => {
    Classs.findById(req.params.id)
        .then(classs => res.json(classs))
        .catch(err => res.status(400).json('Error' + err));
});
router.route('/getSingleClassByTeacher/:id').get((req, res) => {
    const query={
        "teacherId":req.params.id
    }
    Classs.find(query)
        .then(classs => res.json(classs))
        .catch(err => res.status(400).json('Error' + err));
});
router.route('/updateClass/:id').post(async (req, res) => {

    Classs.findById(req.params.id)
        .then(classs => {
            classs.name = req.body.name;
            classs.branch = req.body.branch;
            classs.section = req.body.section;
            classs.fees = req.body.fees;
            classs.save()
                .then(() => res.json("Class Updated."))
                .catch(err => res.status(400).json('Error: ' + err));

        })
        .catch(err => res.status(400).json('Error' + err));
});

module.exports = router;