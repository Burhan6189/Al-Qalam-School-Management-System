import React, { Component } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import Navbar from '../../components/navbar.component';
export default class StudentAttandancePortal extends Component {
    constructor(props) {
        super(props);

        // studentRoutes
        this.markPresentAttandance = this.markPresentAttandance.bind(this);
        this.state = {
            id: '',
            name: "",
            branch: "",
            fees: 0,
            section: '',
            students: [],
            classId: '',
            teacherId: '',
            syllabus: [],
            timetables: [],
            userType: '',
            userId: '',


            attendances: [],
            date: ''



        }
    }
    componentDidMount() {
        if (this.state.students.length >= 0) {
            console.log("djfgh");
        } else {
            console.log(this.state.students);
        }

        // const id = window.location.href.split('/')[4];
        axios.get('http://localhost:5000/auth/checkAuthTwo')
            .then(res => {
                if (res.data === false) {
                    window.location = '/login';
                }
                else {
                    this.setState({
                        userType: res.data._type.type
                    }, () => {
                        this.setState({
                            userId: res.data._id.id,
                        }, () => {
                            axios.get('http://localhost:5000/classs/getSingleClassByTeacher/' + this.state.userId)
                                .then(res => {
                                    if (res.data.length > 0) {
                                        this.setState({
                                            classId: res.data[0]._id,
                                            name: res.data[0].name,
                                            branch: res.data[0].branch,
                                            fees: res.data[0].fees,
                                            teacherId: res.data[0].teacherId,
                                            section: res.data[0].section,
                                        }, () => {
                                            axios.get('http://localhost:5000/student/allStd/' + this.state.classId)
                                                .then(res => {
                                                    if (res.data && this.state.students.length <= 0) {
                                                        this.setState({
                                                            students: res.data
                                                        }, () => {
                                                            console.log("Our Students ::" + this.state.students);
                                                        });
                                                    }

                                                });
                                            // axios.get('http://localhost:5000/syllabus/byClassName/' + this.state.name)
                                            //     .then(res => {
                                            //         if (res.data) {
                                            //             this.setState({
                                            //                 syllabus: res.data
                                            //             }, () => {
                                            //                 console.log("Our syllabus ::" + this.state.syllabus);
                                            //             });
                                            //         }

                                            //     });
                                            // axios.get('http://localhost:5000/timetable/byClassName/' + this.state.name)
                                            //     .then(res => {
                                            //         if (res.data) {
                                            //             this.setState({
                                            //                 timetables: res.data
                                            //             }, () => {
                                            //                 console.log("Our timetable ::" + this.state.syllabus);
                                            //             });
                                            //         }

                                            //     });

                                        });
                                    }
                                });
                        })
                    })
                }
            });




    }

    markPresentAttandance(id, attendce) {
        const current = new Date();
        const datee = `${current.getDate()}/${current.getMonth() + 1}/${current.getFullYear()}`;
        this.setState({
            date: datee
        }, () => {
            const stdAttandance = {
                attendance: attendce,
                studentId: id,
                classId: this.state.classId,
                date: this.state.date
            }
            axios.post('http://localhost:5000/studentAttandance/addNewStudenttAtandance', stdAttandance)
                .then(res => {
                    this.setState({
                        students: this.state.students.filter(el => el._id !== id)
                    })
                })
                .catch(res => alert("Not Exist"));
        });
       



        // axios.post('http://localhost:5000/studentAttandance/addNewStudenttAtandance', formData)
        //     .then(res => alert(res.data))
        //     .catch(res => alert(res.data));
        // window.location = '/staff';
    }
    render() {
        return (
            <div>
                <Navbar />
                <div className="content-body">

                    <div className="row page-titles mx-0">
                        <div className="col p-md-0">
                            <ol className="breadcrumb">

                                <li className="breadcrumb-item"><Link to="javascript:void(0)">Dashboard</Link></li>
                                <li className="breadcrumb-item active"><Link to="javascript:void(0)">Home</Link></li>
                            </ol>
                        </div>
                    </div>


                    <div className="container-fluid">
                        <div className="row">

                            <div className="col-12">
                                <h1 className="display-4 text-center">
                                    Student's Attandance
                                </h1>

                                <table className="table table-hover">
                                    <tr>

                                        <th>Picture</th>
                                        <th>Student ID#</th>
                                        <th>Full Name </th>
                                        <th>Father Name</th>
                                        <th>Branch</th>
                                        <th> Mark Attandance </th>
                                    </tr>
                                    <tbody>
                                        {this.state.students.map(student => (
                                            <tr>
                                                <td><img src={"/uploads/students/" + student.picture} width="75px" /> </td>
                                                <td> {student.studentId} </td>
                                                <td> {student.firstName + ' ' + student.lastName} </td>

                                                <td> {student.fatherName} </td>
                                                <td> {student.branch} </td>
                                                <td>
                                                    <a onClick={() => { this.markPresentAttandance(student._id, "Present") }} className="btn btn-primary mx-2"> Present </a>
                                                    <a onClick={() => { this.markPresentAttandance(student._id, "Absent") }} className="btn btn-danger mx-2"> Absent </a>
                                                </td>
                                            </tr>
                                        ))}

                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        );
    }
}
