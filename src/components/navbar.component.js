import React, { useContext, useState, useEffect, useLayoutEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import axios from 'axios';

export default function Navbar() {
    const { loggedIn } = useContext(AuthContext);
    const { getLoggedIn } = useContext(AuthContext);
    const [id, setId] = useState(null);
    const [status, setStatus] = useState(null);
    const [type, setType] = useState(null);
    const [picture, setPicture] = useState(null);
    const [name, setName] = useState(null);
    const [campus, setCampus] = useState(null);
    const navigate = useNavigate();
    useEffect(() => {
        if (loggedIn) {
            setId(loggedIn.id.id);
            setType(loggedIn.type.type);
            setStatus(loggedIn.status);
        }
        console.log(type);


    }, [loggedIn, status, id, type]);
    useEffect(() => {
        function getProfileInfo() {
            axios.get('http://localhost:5000/auth/getStaffProfile/' + id)
                .then(res => {
                    if (res.data) {
                        setPicture(res.data.picture);
                        setName(res.data.firstName + ' ' + res.data.lastName);
                        setCampus(res.data.branch);
                    }

                })
                .catch((error) => {
                    console.log(error);
                });
        }
        if (id !== null) {
            getProfileInfo();
        }


    }, [id]);
    async function logout() {

        await axios.get("http://localhost:5000/auth/logout");
        await getLoggedIn();
        navigate("/login");
    }
    return (
        <div>
            <div className="nav-header">
                <div className="brand-logo">
                    <Link to="/">
                        <b className="logo-abbr"><img src="images/logo.png" alt="" /> </b>
                        <span className="logo-compact"><img src="images/logo.png" alt="" /></span>
                        <span className="brand-title">
                        <span className="text-light text-center">
                            Al-Qalam
                        </span>
                            {/* <img src="images/logo.png" alt="" className="img-fluid mx-auto d-block " width="28%" /> */}
                        </span>
                    </Link>
                </div>
            </div>

            <div className="header">
                <div className="header-content clearfix">

                    {/* <div className="nav-control">
                        <div className="hamburger">
                            <span className="toggle-icon"><i className="icon-menu"></i></span>
                        </div>
                    </div> */}

                    <div className="header-right">
                        <ul className="clearfix">


                            <li className="icons dropdown">
                                <div className="user-img c-pointer position-relative" data-toggle="dropdown">
                                    <span className="activity active"></span>
                                    <img src={"/uploads/" + picture} height="40" width="40" alt="" />
                                </div>
                                <div className="drop-down dropdown-profile animated fadeIn dropdown-menu">
                                    <div className="dropdown-content-body">
                                        <ul>
                                            <li>
                                                <a href={"/profile"}><i className="icon-user"></i> <span>{name}</span></a>
                                            </li>


                                            <hr className="my-2" />

                                            <li><a href="#" onClick={logout}><i className="icon-key"></i> <span>Logout</span></a></li>
                                        </ul>
                                    </div>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="nk-sidebar">
                <div className="nk-nav-scroll">
                    <ul className="metismenu" id="menu">
                        <li className="nav-label">Dashboard</li>
                        <li>
                            <Link to="/">
                                <i className="icon-speedometer menu-icon"></i><span>Dashboard</span>
                            </Link>
                        </li>
                        <li className="nav-label">Menu</li>
                        {type === 'Principal' && (
                            <>

                                <li>
                                    <Link to="/admissions" aria-expanded="false">
                                        <i className="icon-graph menu-icon"></i><span className="nav-text">Admissions Record</span>
                                    </Link>
                                </li>
                                <li>
                                    <a href="/Teacher/Main" aria-expanded="false">
                                        <i className="icon-graph menu-icon"></i><span className="nav-text">Teachers Record</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="/staff/Admin/Main" aria-expanded="false">
                                        <i className="icon-graph menu-icon"></i><span className="nav-text">Admins Record</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="/chats/" aria-expanded="false">
                                        <i className="icon-graph menu-icon"></i><span className="nav-text">Chats</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="/timetable" aria-expanded="false">
                                        <i className="icon-graph menu-icon"></i><span className="nav-text">Timetables</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="/sylabus" aria-expanded="false">
                                        <i className="icon-graph menu-icon"></i><span className="nav-text">Syllabus</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="/ourStudents/Main" aria-expanded="false">
                                        <i className="icon-graph menu-icon"></i><span className="nav-text">Our Students</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="/ourStudents/Main" aria-expanded="false">
                                        <i className="icon-graph menu-icon"></i><span className="nav-text">Events</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="/classes" aria-expanded="false">
                                        <i className="icon-graph menu-icon"></i><span className="nav-text">Classes</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="/profile" aria-expanded="false">
                                        <i className="icon-graph menu-icon"></i><span className="nav-text">My Profile</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="#" onClick={logout}><i className="icon-key"></i> <span>Logout</span></a>

                                </li>
                            </>
                        )}
                        {type === 'Teacher' && (
                            <>
                                <li>
                                    <Link to="/classRoom" aria-expanded="false">
                                        <i className="icon-graph menu-icon"></i><span className="nav-text">My Class</span>
                                    </Link>
                                </li>
                                <li>
                                    <a href="/teacherAttandance" aria-expanded="false">
                                        <i className="icon-graph menu-icon"></i><span className="nav-text">My Attendance</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="/profile" aria-expanded="false">
                                        <i className="icon-graph menu-icon"></i><span className="nav-text">My Profile</span>
                                    </a>
                                </li>
                               
                                <li>
                                    <a href="#" onClick={logout}><i className="icon-key"></i> <span>Logout</span></a>

                                </li>
                            </>
                        )}
                        {type === 'Admin' && (
                            <>

                              
                                <li>
                                    <a href={"/admn/" + campus} aria-expanded="false">
                                        <i className="icon-graph menu-icon"></i><span className="nav-text">Admission Record</span>
                                    </a>
                                </li>
                                <li>
                                    <a href={"/staff/" + campus} aria-expanded="false">
                                        <i className="icon-graph menu-icon"></i><span className="nav-text">Teachers Record</span>
                                    </a>
                                </li>
                                <li>
                                    <a href={"/admn_sylabus/" + campus} aria-expanded="false">
                                        <i className="icon-graph menu-icon"></i><span className="nav-text">Syllabus Record</span>
                                    </a>
                                </li>
                                <li>
                                    <a href={"/admn_timetable/" + campus} aria-expanded="false">
                                        <i className="icon-graph menu-icon"></i><span className="nav-text">Timetable Record</span>
                                    </a>
                                </li>
                                <li>
                                    <a href={"/admn_students/" + campus} aria-expanded="false">
                                        <i className="icon-graph menu-icon"></i><span className="nav-text">Our Students</span>
                                    </a>
                                </li>
                                <li>
                                    <a href={"/admn_events/" + campus} aria-expanded="false">
                                        <i className="icon-graph menu-icon"></i><span className="nav-text">Events</span>
                                    </a>
                                </li>
                                <li>
                                    <a href={"/admn_classes/" + campus} aria-expanded="false">
                                        <i className="icon-graph menu-icon"></i><span className="nav-text">Classes</span>
                                    </a>
                                </li>
                                <li>
                                    <a href={"/admn_feeRecord/" + campus} aria-expanded="false">
                                        <i className="icon-graph menu-icon"></i><span className="nav-text">Fee Record</span>
                                    </a>
                                </li>
                                <li>
                                    <a href={"/admn_teacherAttandance/" + campus} aria-expanded="false">
                                        <i className="icon-graph menu-icon"></i><span className="nav-text">Teachers Attendance</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="#" onClick={logout}><i className="icon-key"></i> <span>Logout</span></a>

                                </li>

                            </>
                        )}

                    </ul>
                </div>
            </div>
        </div>
    )
}
