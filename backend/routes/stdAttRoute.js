let StudenAttandance = require('../models/studentAttandanceModel.js');
const router = require('express').Router();

//For Adding New Branch
router.post('/addNewStudenttAtandance', async (req, res) => {
    const attendance = req.body.attendance;
    const studentId = req.body.studentId;
    const classId = req.body.classId;
    const date = (req.body.date);
    const query =
    {
        studentId: studentId,
        classId: classId,
        date: date
    }
    console.log(query);
    const exist = await StudenAttandance.findOne(query)
    if (exist) {
        return res.json('Attandance already  Marked');
    }
    else {
        const newAttendance = new StudenAttandance({
            attendance,
            studentId,
            classId,
            date
        });
        newAttendance.save()
            .then(() => res.json('Attandance Marked'))
            .catch(err => res.status(400).json('Error: ' + err));
    }

});
router.route('/getExisting').post((req, res) => {
    // console.log(Date.parse(req.body.date));
    const studentIdd = req.body.studentId;
    const classIdd = req.body.classId;
    // const datee=(req.body.date);
    const query =
    {
        studentId: studentIdd,
        classId: classIdd,
    }
    console.log(query);
    StudenAttandance.findOne(query)
        .then(att => res.json(att))
        .catch(err => res.json('Error' + err));

    // StudenAttandance.find(query)
    //     .then(att => {
    //         if(att){
    //             res.json(true)
    //         }
    //         else
    //         {
    //             res.json(false);
    //         }
    //     })
    //     .catch(err => res.status(400).json('Error' + err));
});
// router.get('/getAtc/:id', (req, res) => {
//     const query={
//         "studentId":req.params.id
//     }
//     console.log(query);
//     StudenAttandance.findOne(query)
//         .then(att => res.json(att))
//         .catch(err => res.json('Error' + err));
// });
router.get('/getAtc/:id', (req, res) => {
    const query={
        "studentId":req.params.id
    }
    console.log(query);
    StudenAttandance.find(query)
        .then(atts => res.json(atts))
        .catch(err => res.status(400).json('Error' + err));
});
// router.get('/byClassName/:name', (req, res) => {
//     const query={
//         "clas":req.params.name
//     }
//     StudentAttanance.find()
//     .then(syllabus => res.json(syllabus))
//         .catch(err => res.status(400).json('Error' + err));
// });
// router.route('/del/:id').delete((req, res) => {
//     StudentAttanance.findByIdAndDelete(req.params.id)
//     .then(()=> res.json("Syllabus Deleted."))
//     .catch(err => res.status(400).json('Error' + err));
// });


module.exports = router;