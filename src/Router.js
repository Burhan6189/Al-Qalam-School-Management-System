import React, { useContext, useState, useEffect } from 'react';
import { BrowserRouter, Route, Routes, Switch } from 'react-router-dom';
import Home from './pages/home';
import Profile from './pages/profile';
import Admissions from './pages/admissions';
import Staff from './pages/staff';
import Login from './pages/login';
import StaffProfile from './pages/staffProfile';
import Branches from './pages/branches';
import SingleBranch from './pages/singleBranch';
import AuthContext, { AuthContextProvider } from './context/AuthContext';
import Classes from './pages/classes';
import SingleClass from './pages/singleClass';
import SingleStudent from './pages/singleStudent';
import FeeRecored from './pages/feeRecord';
import OurStudents from './pages/ourStudent';
import Events from './pages/events';
import SingleEvent from './pages/singleEvent';
import TimeTable from './pages/timetable';
import Sylabus from './pages/sylabus';
import MyClass from './pages/Teacher/myClass';
import StudentsProfile from './pages/Teacher/StudentsProfile';
import StudentAttandancePortal from './pages/Teacher/studentAttandanceProtal';
import Teachers from './pages/Admins/teachers';
import AdminAdmissions from './pages/Admins/admissions';
import OurStudent from './pages/Admins/ourStudents';
import AdminEvents from './pages/Admins/events';
import AdminClasses from './pages/Admins/classes';
import AdminFeeRecored from './pages/Admins/adminFeeRecord';
import TeacherAttendance from './pages/Admins/teacherAttendancePortal';
import Index from './pages';
import ChatScreen from './pages/chatScreen';
import AdminChats from './pages/adminChats';
import AdminChatScreen from './pages/AdminChatScreen';
import TeacherAttendanceTeacher from './pages/Teacher/teacherAttandance';
import Notification from './pages/notificationCenter';
function Router() {
    const { loggedIn } = useContext(AuthContext);
    const [id, setId] = useState(null);
    const [status, setStatus] = useState(null);
    const [type, setType] = useState(null);
    // useEffect(() => {
    //     if (loggedIn) {
    //         setId(loggedIn.id.user);
    //         setType(loggedIn.type.user);
    //         setStatus(loggedIn.status);
    //     }
    // }, [loggedIn, status, id, type]);
    return (
        <BrowserRouter>
            <Routes>

                <Route path="/school" element={<Index />} />
                <Route path="/login" element={<Login />} />
                <Route path="/profile" element={<Profile />} />
                
                <Route path="/" element={<Home />} />
               
                <Route path="/admissions" element={<Admissions />} />
                <Route path="/staff/:type/:branch" element={<Staff />} />
                <Route path="/staffProfile/:id" element={<StaffProfile />} />
                <Route path="/branches" element={<Branches />} />
                <Route path="/singleBranch/:id/:name" element={<SingleBranch />} />
                <Route path="/classes" element={<Classes/>} />
                <Route path="/singleClass/:id" element={<SingleClass/>} />
                <Route path="/singleStudent/:id" element={<SingleStudent/>} />
                <Route path="/FeeRecored/:id" element={<FeeRecored/>} />
                <Route path="/admissions/:id" element={<admissions/>} />
                <Route path="/ourStudents/:branch" element={<OurStudents/>} />
                <Route path="/events" element={<Events/>} />
                <Route path="/singleEvent/:id" element={<SingleEvent/>} />
                <Route path="/TimeTable" element={<TimeTable/>} />
                <Route path="/sylabus" element={<Sylabus/>} />
                <Route path="/notify" element={<Notification/>} />



                {/* Teacher's Routes */}
                <Route path="/classRoom" element={<MyClass/>} />
                <Route path="/teacherAttandance" element={<TeacherAttendanceTeacher/>} />
                <Route path="/studentProfile/:id" element={<StudentsProfile/>} />
                <Route path="/studentAttandanceProtal/:id" element={<StudentAttandancePortal/>} />
                {/*Admins Routes  */}
                <Route path="/staff/:campus" element={<Teachers />} />
                <Route path="/admn/:campus" element={<AdminAdmissions/>} />
                <Route path="admn_sylabus/:campus" element={<Sylabus/>} />
                <Route path="admn_timetable/:campus" element={<TimeTable />} />
                <Route path="admn_students/:campus" element={<OurStudent/>} />
                <Route path="admn_events/:campus" element={<AdminEvents/>} />
                <Route path="admn_classes/:campus" element={<AdminClasses/>} />
                <Route path="admn_feeRecord/:campus" element={<AdminFeeRecored/>} />
                <Route path="admn_teacherAttandance/:campus" element={<TeacherAttendance/>} />


                {/* Chat Routes */}
                <Route path="chatScreen" element={<ChatScreen/>} />
                <Route path="chats" element={<AdminChats/>} />
                <Route path="singleChatScreen/:id" element={<AdminChatScreen/>} />
            </Routes>
        </BrowserRouter>
    )
}

export default Router