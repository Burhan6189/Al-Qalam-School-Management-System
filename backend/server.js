const express=require('express');
const mongoose=require('mongoose');
require('dotenv').config();
const cors=require('cors');
const fileUpload = require('express-fileupload');
const cookieParser = require('cookie-parser')

//server connection
const app=express();
var bodyParser = require('body-parser')
const PORT=process.env.PORT || 5000;
app.listen(PORT,()=>console.log(`Server  started on port: ${PORT}`));


app.get("/test",(req,res)=>{
    res.send('it works');
})
// Mongo Connection
const connectionString=process.env.ATLAS_URI;
console.log(connectionString);
mongoose.connect(connectionString);
const connection=mongoose.connection;
connection.once('open',()=>{
    console.log("Mongo Db connected to your project successfully. ");
});
app.use(express.static('public'));
// app.use(bodyParser.urlencoded({extented:false}));
app.use(bodyParser.json());
app.use(cors({
    origin:["http://localhost:3000"],
    credentials:true,
}));
app.use(cookieParser());
app.use(express.json());
app.use(fileUpload());
//setUp routes 
app.use("/auth",require('./routes/userRoutes'));
app.use("/branch",require('./routes/branchRoute'));
app.use("/classs",require('./routes/classRoute'));
app.use("/student",require('./routes/studentRoute'));
app.use("/fee",require('./routes/feeRoute'));
app.use("/event",require('./routes/eventRoute'));
app.use("/timetable",require('./routes/timetableRoute'));
app.use("/syllabus",require('./routes/syllabusRoute'));
app.use("/studentAttandance",require('./routes/stdAttRoute'));
app.use("/teacherAttandance",require('./routes/teacherAttRoute'));
app.use("/email",require('./routes/mailerRoute'));
app.use("/chat",require('./routes/chatRoute'));
app.use("/message",require('./routes/messageRoute'));
