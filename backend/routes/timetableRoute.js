let Timetable = require('../models/timetableModel.js');
const router = require('express').Router();

//For Adding New Branch
router.route('/addNewTimetable').post((req, res) => {
    const pp = req.files.picture;
    
    const picture=pp.name;
    const uploadPath = '../public/uploads/timetable/' + picture;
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
            const newTimeTable = new Timetable({
                branch,
                clas,
                picture,
                season,
                note
            });
            newTimeTable.save()
                .then(() => res.json('New Timetable Added'))
                .catch(err => res.status(400).json('Error: ' + err));
    });

});
router.get('/', (req, res) => {
    Timetable.find()
    .then(timetables => res.json(timetables))
        .catch(err => res.status(400).json('Error' + err));
});
router.get('/byClassName/:name', (req, res) => {
    const query={
        "clas":req.params.name
    }
    Timetable.find(query)
    .then(timetable => res.json(timetable))
        .catch(err => res.status(400).json('Error' + err));
});
router.get('/byBranchName/:branch', (req, res) => {
    const query={
        "branch":req.params.branch
    }
    Timetable.find(query)
    .then(timetable => res.json(timetable))
        .catch(err => res.status(400).json('Error' + err));
});
router.route('/del/:id').delete((req, res) => {
    Timetable.findByIdAndDelete(req.params.id)
    .then(()=> res.json("Timetable Deleted."))
    .catch(err => res.status(400).json('Error' + err));
});

// router.route('/singleEvent/:id').get((req, res) => {
//     Event.findById(req.params.id)
//         .then(event => res.json(event))
//         .catch(err => res.status(400).json('Error' + err));
// });
// router.route('/updateEvent/:id').post((req, res) => {
//     Event.findById(req.params.id)
//         .then(event => {
//             var pictureName=req.body.picture;
//             if(req.files)
//             {
//                 pictureName=req.files.newPicture.name;
//                 // upload New image
//                 const uploadPath = '../public/uploads/events/' + pictureName;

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
//             event.title =       req.body.title;
//             event.description = req.body.description;
//             event.branch =      req.body.branch;
//             // event.startDate =   Date.parse(res.body.startDate);
//             // event.endDate =     Date.parse(res.body.endDate);
//             event.picture =     pictureName;
//             var pictureName='';
//             event.save()
//             .then(()=>res.json( "Event Updated."))
//             .catch(err=>res.status(400).json('Error: '+ err));

//         })
//         .catch(err => res.status(400).json('Error' + err));
// });

module.exports = router;