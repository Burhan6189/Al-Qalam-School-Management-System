let Syllabus = require('../models/syllabusModel.js');
const router = require('express').Router();

//For Adding New Branch
router.route('/addNewSyllabus').post((req, res) => {
    const pp = req.files.picture;
    
    const picture=pp.name;
    const uploadPath = '../public/uploads/syllabus/' + picture;
    pp.mv(uploadPath, function (err) {
        if (err) {
            res.json({
                "status": "file not uploaded"
            });
        }
            const branch = req.body.branch;
            const clas = req.body.classId;
           
            const season =   req.body.season;
            const note =   req.body.note;
            const newSyllabus = new Syllabus({
                branch,
                clas,
                picture,
                season,
                note
            });
            newSyllabus.save()
                .then(() => res.json('New Syllabus Added'))
                .catch(err => res.status(400).json('Error: ' + err));
    });

});
router.get('/', (req, res) => {
    Syllabus.find()
    .then(syllabus => res.json(syllabus))
        .catch(err => res.status(400).json('Error' + err));
});
router.get('/byClassName/:name', (req, res) => {
    const query={
        "clas":req.params.name
    }
    Syllabus.find(query)
    .then(syllabus => res.json(syllabus))
        .catch(err => res.status(400).json('Error' + err));
});
router.get('/byBranchName/:branch', (req, res) => {
    const query={
        "branch":req.params.branch
    }
    Syllabus.find(query)
    .then(syllabus => res.json(syllabus))
        .catch(err => res.status(400).json('Error' + err));
});
router.route('/del/:id').delete((req, res) => {
    Syllabus.findByIdAndDelete(req.params.id)
    .then(()=> res.json("Syllabus Deleted."))
    .catch(err => res.status(400).json('Error' + err));
});


module.exports = router;