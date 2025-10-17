let Event = require('../models/eventModel.js');
const router = require('express').Router();

//For Adding New Branch
router.route('/addNewEvent').post((req, res) => {
    const pp = req.files.picture;
    console.log(pp);
    const uploadPath = '../public/uploads/events/' + pp.name;
    pp.mv(uploadPath, function (err) {
        if (err) {
            res.json({
                "status": "file not uploaded"
            });
        }
        const     title =       req.body.title;
            const description = req.body.description;
            const branch =      req.body.branch;
            const startDate =   req.body.startDate;
            const endDate =     req.body.endDate;
            const picture =     req.files.picture.name;
            const newEvent = new Event({
                title,
                picture,
                description,
                branch,
                startDate,
                endDate
            });
           
            newEvent.save()
                .then(() => res.json('New Event Added'))
                .catch(err => res.status(400).json('Error: ' + err));
    });

});
router.get('/', (req, res) => {
    Event.find()
        .then(events => res.json(events))
        .catch(err => res.status(400).json('Error' + err));
});
router.get('/branchEvents/:branch', (req, res) => {
    const query={
        "branch":req.params.branch
    }
    Event.find(query)
        .then(events => res.json(events))
        .catch(err => res.status(400).json('Error' + err));
});

router.route('/singleEvent/:id').get((req, res) => {
    Event.findById(req.params.id)
        .then(event => res.json(event))
        .catch(err => res.status(400).json('Error' + err));
});
router.route('/updateEvent/:id').post((req, res) => {
    Event.findById(req.params.id)
        .then(event => {
            var pictureName=req.body.picture;
            if(req.files)
            {
                pictureName=req.files.newPicture.name;
                // upload New image
                const uploadPath = '../public/uploads/events/' + pictureName;

                req.files.newPicture.mv(uploadPath, function (err) {
                    if (err) {
                        res.json({
                            "status": "file not uploaded"
                        });
                    }

                })
            }
            else
            {
                console.log("No Photo");
            }
            console.log("old "+ pictureName);
            event.title =       req.body.title;
            event.description = req.body.description;
            event.branch =      req.body.branch;
            // event.startDate =   Date.parse(res.body.startDate);
            // event.endDate =     Date.parse(res.body.endDate);
            event.picture =     pictureName;
            var pictureName='';
            event.save()
            .then(()=>res.json( "Event Updated."))
            .catch(err=>res.status(400).json('Error: '+ err));

        })
        .catch(err => res.status(400).json('Error' + err));
});

module.exports = router;