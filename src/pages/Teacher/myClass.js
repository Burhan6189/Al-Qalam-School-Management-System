import React, { Component } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import Navbar from '../../components/navbar.component';
export default class MyClass extends Component {
    constructor(props) {
        super(props);

        // studentRoutes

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


        }
    }
    componentDidMount() {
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
                                                    if (res.data) {
                                                        this.setState({
                                                            students: res.data
                                                        }, () => {
                                                            console.log("Our Students ::" + this.state.students);
                                                        });
                                                    }

                                                });
                                            axios.get('http://localhost:5000/syllabus/byClassName/' + this.state.name)
                                                .then(res => {
                                                    if (res.data) {
                                                        this.setState({
                                                            syllabus: res.data
                                                        }, () => {
                                                            console.log("Our syllabus ::" + this.state.syllabus);
                                                        });
                                                    }

                                                });
                                            axios.get('http://localhost:5000/timetable/byClassName/' + this.state.name)
                                                .then(res => {
                                                    if (res.data) {
                                                        this.setState({
                                                            timetables: res.data
                                                        }, () => {
                                                            console.log("Our timetable ::" + this.state.syllabus);
                                                        });
                                                    }

                                                });

                                        });
                                    }
                                });
                        })
                    })
                }
            });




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
                                    {this.state.name}'s Recored
                                </h1>
                            </div>
                            <hr />
                            <div className="col-12 col-md-4 mt-5">
                                <form onSubmit={this.onUpdate}>
                                    <div className="row">

                                        <div className="col-12 col-md-6">
                                            <div className="form-group">
                                                <label for=""> Class Name </label>
                                                <input type="text" className="form-control" placeholder="Name" value={this.state.name} onChange={this.onChangeName} required />
                                            </div>
                                        </div>
                                        <div className="col-12 col-md-6">
                                            <div className="form-group">
                                                <label for=""> Section </label>
                                                <input type="text" className="form-control" placeholder="Section" value={this.state.section} onChange={this.onChangeSection} required />
                                            </div>
                                        </div>
                                        <div className="col-12 col-md-6">
                                            <div className="form-group">
                                                <label for=""> Branch</label>
                                                <input type="text" className="form-control" placeholder="Branch" value={this.state.branch} onChange={this.onChangeBranch} required />
                                            </div>
                                        </div>
                                        <div className="col-12 col-md-6">
                                            <div className="form-group">
                                                <label for=""> Fees</label>
                                                <input type="text" className="form-control" placeholder="Fee" value={this.state.fees} onChange={this.onChangeFees} required />
                                            </div>
                                        </div>
                                    </div>






                                </form>
                                {/* Time Table  */}
                                <button type="button" className="btn btn-info btn-block mb-2 mt-2" data-toggle="modal" data-target="#timetable">
                                    View Timetable
                                </button>


                                <div className="modal fade" id="timetable">
                                    <div className="modal-dialog modal-lg">
                                        <div className="modal-content">


                                            <div className="modal-header">
                                                <h4 className="modal-title">All Timetable</h4>
                                                <button type="button" className="close" data-dismiss="modal">&times;</button>
                                            </div>


                                            <div className="modal-body">
                                                <table className="table table-hover">
                                                    <tr>

                                                        <th>Branch</th>
                                                        <th>Class</th>
                                                        <th>Season </th>
                                                        <th>View Details</th>


                                                    </tr>
                                                    <tbody>
                                                        {this.state.timetables.map(timetable => (
                                                            <tr>

                                                                <td> {timetable.branch} </td>
                                                                <td> {timetable.clas} </td>

                                                                <td> {timetable.season} </td>

                                                                <td>
                                                                    <a download href={"/uploads/timetable/" + timetable.picture} className="btn btn-primary"> Download </a>
                                                                </td>

                                                            </tr>
                                                        ))}

                                                    </tbody>
                                                </table>
                                            </div>


                                        </div>
                                    </div>
                                </div>
                                {/* end time table */}
                                {/* syllabus   */}
                                <button type="button" className="btn btn-primary btn-block mb-2 mt-2" data-toggle="modal" data-target="#syllabus">
                                    View Syllabus
                                </button>


                                <div className="modal fade" id="syllabus">
                                    <div className="modal-dialog modal-lg">
                                        <div className="modal-content">


                                            <div className="modal-header">
                                                <h4 className="modal-title">Syllabus</h4>
                                                <button type="button" className="close" data-dismiss="modal">&times;</button>
                                            </div>


                                            <div className="modal-body">
                                                <table className="table table-hover">
                                                    <tr>

                                                        <th>Branch</th>
                                                        <th>Class</th>
                                                        <th>Season </th>
                                                        <th>View Details</th>


                                                    </tr>
                                                    <tbody>
                                                        {this.state.syllabus.map(syl => (
                                                            <tr>

                                                                <td> {syl.branch} </td>
                                                                <td> {syl.clas} </td>

                                                                <td> {syl.season} </td>

                                                                <td>
                                                                    <a download href={"/uploads/syllabus/" + syl.picture} className="btn btn-primary"> Download </a>
                                                                </td>

                                                            </tr>
                                                        ))}

                                                    </tbody>
                                                </table>
                                            </div>


                                        </div>
                                    </div>
                                </div>
                                {/* end syllabus table */}
                                <a className="btn btn-success mt-2 mb-2 btn-block text-light" href={"/studentAttandanceProtal/"+this.state.classId}>Mark Attandance</a>
                            </div>
                            <div className="col-12 col-md-8">
                                <h1 className="display-4 text-center">
                                    Students
                                </h1>

                                <table className="table table-hover">
                                    <tr>

                                        <th>Picture</th>
                                        <th>Student ID#</th>
                                        <th>Full Name </th>
                                        <th>Father Name</th>
                                        <th>Branch</th>
                                        <th> View Details </th>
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
                                                    <a href={"/studentProfile/" + student._id} className="btn btn-primary"> <i className="fa fa-pencil"></i> </a>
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
