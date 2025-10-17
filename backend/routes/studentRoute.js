let Student = require('../models/studentModel.js');
const router = require('express').Router();
//For Adding New Branch
router.route('/addStudent').post((req, res) => {

    const firstName = req.body.firstName;
    const lastName = req.body.lastName;
    const fatherName = req.body.fatherName;
    const studentId = req.body.studentId;
    const nationality = req.body.nationality;
    const fatherOccupation = req.body.fatherOccupation;
    const city = req.body.city;
    const address = req.body.address;
    const phone = req.body.phone;
    const classId = req.body.classId;
    const branch = req.body.branch;
    // const joiningDate = Date.parse(req.body.joiningDate);
    const studentStatus = req.body.studentStatus;
    const pp = req.files.picture;
    const picture = pp.name;
    const uploadPath = '../public/uploads/students/' + picture;
    pp.mv(uploadPath, function (err) {
        if (err) {
            res.json({
                "status": "file not uploaded"
            });
        }

    });
    console.log(req.body);
    const newStudent = new Student({
        firstName,
        lastName,
        picture,
        fatherName,
        studentId,
        nationality,
        fatherOccupation,
        city,
        address,
        phone,
        classId,
        branch,
        studentStatus,
    });
    newStudent.save()
        .then(() => res.json("Recored Saved"))
        .catch(err => res.status(400).json('Error: ' + err));
});
router.get('/getSingleStudnet/:id', (req, res) => {

    Student.findById(req.params.id)
        .then(student => res.json(student))
        .catch(err => res.status(400).json('Error' + err));
});
router.get('/all/:status', (req, res) => {
    const query = {
        "studentStatus": req.params.status,
    }
    Student.find(query)
        .then(students => res.json(students))
        .catch(err => res.status(400).json('Error' + err));
});
router.get('/allStd/:id', (req, res) => {
    const query = {
        "classId": req.params.id,
    }
    Student.find(query)
        .then(students => res.json(students))
        .catch(err => res.status(400).json('Error' + err));
});
router.get('/branchStudents/:branch', (req, res) => {
    const query = {
        "branch":req.params.branch,
    }
    Student.find(query)
        .then(students => res.json(students))
        .catch(err => res.status(400).json('Error' + err));
});
router.get('/allPending/:branch', (req, res) => {
    console.log(req.params.branch);
    const query = {
        "branch":req.params.branch,
        "studentStatus":"Pending"
    }
    Student.find(query)
        .then(students => res.json(students))
        .catch(err => res.status(400).json('Error' + err));
});
router.route('/UpdateStudent/:id').post(async (req, res) => {
    console.log(req.params.id);
    Student.findById(req.params.id)
        .then(student => {
            var pictureName = req.body.picture;
            if (req.files) {
                console.log(req.files);
                pictureName = req.files.newPicture.name;
                // upload New image
                const uploadPath = '../public/uploads/students/' + pictureName;

                req.files.newPicture.mv(uploadPath, function (err) {
                    if (err) {
                        res.json({
                            "status": "file not uploaded"
                        });
                    }

                });
            }
            else {
                console.log("No Photo");
            }
            console.log(res.body);
            student.firstName = req.body.firstName;
            student.lastName = req.body.lastName;
            student.picture = pictureName;
            student.fatherName = req.body.fatherName;
            student.studentId = req.body.studentId;
            student.nationality = req.body.nationality;
            student.fatherOccupation = req.body.fatherOccupation;
            student.city = req.body.city;
            student.address = req.body.address;
            student.phone = req.body.phone;
            student.classId = req.body.classId;
            student.branch = req.body.branch;
            // student.joiningDate = Date.parse(req.body.joiningDate);
            student.studentStatus = req.body.studentStatus;
          
            var pictureName = '';
            console.log("Date"+student.joiningDate);
            student.save()
                .then(() => res.json("Recored Updated"));
                // .catch(err => res.status(400).json('Error: ' + err));

        })
        .catch(err => res.status(400).json('Error' + err));
});


module.exports = router;