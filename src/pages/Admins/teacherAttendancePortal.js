import React, { Component } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import Navbar from '../../components/navbar.component';
export default class TeacherAttendance extends Component {
    constructor(props) {
        super(props);

        // studentRoutes
        this.markPresentAttandance = this.markPresentAttandance.bind(this);
        this.state = {
            id: '',
            name: "",
            branch: window.location.href.split('/')[4],
            fees: 0,
            section: '',
            teachers: [],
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
        if (this.state.teachers.length >= 0) {
            console.log("djfgh");
        } else {
            console.log(this.state.students);
        }

        // const id = window.location.href.split('/')[4];
      
        axios.get('http://localhost:5000/auth/staff/Teacher/' + this.state.branch)
            .then(res => {
                if (res.data && this.state.teachers.length <= 0) {
                    this.setState({
                        teachers: res.data
                    }, () => {
                        console.log("Our Students ::" + this.state.students);
                    });
                }

            });




    }

    markPresentAttandance(id, attendce) {
        const current = new Date();
        const datee = `${current.getDate()}/${current.getMonth() + 1}/${current.getFullYear()}`;
        this.setState({
            date: datee
        }, () => {
            const TeacherAttandance = {
                attendance: attendce,
                teacherId: id,
                date: this.state.date
            }
            axios.post('http://localhost:5000/teacherAttandance/addNewTeachertAtandance', TeacherAttandance)
                .then(res => {
                    this.setState({
                        teachers: this.state.teachers.filter(el => el._id !== id)
                    })
                })
                .catch(res => alert("Not Marked"));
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
                                    Teacher's Attandance
                                </h1>

                                <table className="table table-hover">
                                    <tr>

                                        <th>Picture</th>
                                        <th>Full Name </th>
                                        <th>Branch</th>
                                        <th> Mark Attandance </th>
                                    </tr>
                                    <tbody>
                                        {this.state.teachers.map(student => (
                                            <tr>
                                                <td><img src={"/uploads/students/" + student.picture} width="75px" /> </td>
                                                <td> {student.firstName + ' ' + student.lastName} </td>

                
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
