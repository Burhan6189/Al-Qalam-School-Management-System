import React, { Component } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Navbar from '../components/navbar.component';
export default class StaffProfile extends Component {
    constructor(props) {
        super(props);
        this.onChangeName = this.onChangeName.bind(this);
        this.onChangeLocation = this.onChangeLocation.bind(this);
        this.onChangePhone = this.onChangePhone.bind(this);
        this.onChangePicture = this.onChangePicture.bind(this);
        this.onDeleteStaff = this.onDeleteStaff.bind(this);
        this.onSubmit = this.onSubmit.bind(this);
        this.state = {
            name: '',
            location: "",
            phone: "",
            picture: '',
            id: '',
            teachers: [],
            students: [],
            admissions: []
        }
    }
    componentDidMount() {

        const id = window.location.href.split('/')[4];
        console.log(id);
        axios.get('http://localhost:5000/branch/getSingleBranch/' + id)
            .then(res => {
                if (res.data) {
                    this.setState({
                        id: res.data._id,
                        name: res.data.name,
                        picture: res.data.picture,
                        phone: res.data.phone,
                        location: res.data.location,

                    });
                }

            })
            .catch((error) => {
                console.log(error);
            });
        const name = window.location.href.split('/')[5];
        axios.get('http://localhost:5000/auth/teachers/' + name)
            .then(res => {
                if (res.data.length > 0) {
                    this.setState({
                        teachers: res.data
                    });
                }
                console.log(this.state.teachers);
            })
            .catch((error) => {
                console.log(error);
            });
        axios.get('http://localhost:5000/student/all/' + name)
            .then(res => {
                if (res.data.length > 0) {
                    this.setState({
                        admissions: res.data
                    });
                }
                console.log(this.state.addmissions);
            })
            .catch((error) => {
                console.log(error);
            });
        axios.get('http://localhost:5000/student/branchStudents/' + name)
            .then(res => {
                if (res.data.length > 0) {
                    this.setState({
                        students: res.data
                    });
                }
                console.log(this.state.students);
            })
            .catch((error) => {
                console.log(error);
            });
    }

    onChangeName(e) {
        this.setState({
            name: e.target.value
        });
    }
    onChangeLocation(e) {
        this.setState({
            location: e.target.value
        });
    }
    onChangePhone(e) {
        this.setState({
            phone: e.target.value
        });
    }
    onChangePicture(e) {
        this.setState({
            picture: e.target.files[0]
        });
    }
    onSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData()
        formData.append('name', this.state.name);
        formData.append('location', this.state.location);
        formData.append('phone', this.state.phone);
        formData.append(
            'picture',
            this.state.picture,
            this.state.picture.name
        );
        // set headers to pass as final argument in axios post
        const headers = {
            // Authorization : "Bearer " + token,
            'Content-Type': 'multipart/form-data'
        }
        axios.post('http://localhost:5000/branch/addNewBranch', formData)
            .then(res => alert(res.data))
            .catch(res => alert(res.data));
        // window.location = '/staff';
    }
    onDeleteStaff(id) {

        axios.delete('http://localhost:5000/auth/staff/' + id)
            .then(res => alert(res.data))
            .catch((error) => console.log(error));
        this.setState({
            teachers: this.state.teachers.filter(el => el._id !== id)
        })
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
                    <div class="container-fluid">
                        <div class="row">
                            <div class="col-lg-4 col-xl-3">
                                <div class="card">
                                    <div class="card-body">
                                        <div class="media align-items-center mb-4">
                                            <img class="mr-3" src={"/uploads/branches/" + this.state.picture} width="80" height="80" alt="" />
                                            <div class="media-body">
                                                <h4 class="mb-0">{this.state.name}</h4>
                                                <p class="text-muted mb-0">{this.state.location}</p>
                                            </div>
                                        </div>

                                        <h4>About Me</h4>
                                        {/* <p class="text-muted">Hi, I'm Pikamy, has been the industry standard dummy text ever since the 1500s.</p> */}
                                        <ul class="card-profile__info">
                                            <li class="mb-1"><strong class="text-dark mr-4">Mobile</strong> <span>{this.state.phone}</span></li>
                                            <li><strong class="text-dark mr-4">Location</strong> <span>{this.state.location}</span></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <div class="col-lg-8 col-xl-9">
                                <div class="card">
                                    <div class="card-body">
                                        <div>
                                            <div>
                                                <ul class="nav nav-tabs">
                                                    <li class="nav-item">
                                                        <a class="nav-link active" href="#teachers">Teachers</a>
                                                    </li>
                                                    <li class="nav-item">
                                                        <a class="nav-link" href="#students">Students</a>
                                                    </li>
                                                    <li class="nav-item">
                                                        <a class="nav-link" href="#admissions">Admissions</a>
                                                    </li>

                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div class="card mb-5" id="teachers">
                                    <div class="card-body">
                                        <div class="media media-reply" >
                                            <div class="media-body" >
                                                <div class="d-sm-flex justify-content-between mb-2">
                                                    <h5 class="mb-sm-0">Teachers <small class="text-muted ml-3">This campus teachers only</small></h5>
                                                </div>
                                                <div className="mt-3 mb-3" style={{
                                                    height: 250,
                                                    overflow: 'scroll',
                                                }}>
                                                    <table className="table table-hover">
                                                        <tr>

                                                            <th> First Name </th>
                                                            <th> Last Name </th>
                                                            <th> Email </th>
                                                            <th> Type </th>
                                                            <th> Employee Id </th>
                                                            <th> Picture </th>
                                                            <th> Actions </th>
                                                        </tr>
                                                        <tbody>
                                                            {this.state.teachers.map(teacher => (
                                                                <tr>

                                                                    <td>{teacher.firstName} </td>
                                                                    <td> {teacher.lastName} </td>
                                                                    <td> {teacher.email} </td>
                                                                    <td> {teacher.type} </td>
                                                                    <td> {teacher.empId} </td>
                                                                    <td> <img src={"/uploads/" + teacher.picture} className="img-thumbnail img-fluid" /> </td>
                                                                    <td>
                                                                        <a onClick={() => { this.onDeleteStaff(teacher._id) }} className="btn btn-danger"> <i className="fa fa-remove"></i> </a>
                                                                        <Link to={"/staffProfile/" + teacher._id} className="btn btn-primary"> <i className="fa fa-pencil"></i> </Link>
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
                                <div class="card mb-5" id="students">
                                    <div class="card-body">
                                        <div class="card">
                                            <div class="card-body">
                                                <div>
                                                    <div>
                                                        <ul class="nav nav-tabs">
                                                            <li class="nav-item">
                                                                <a class="nav-link active" href="#teachers">Teachers</a>
                                                            </li>
                                                            <li class="nav-item">
                                                                <a class="nav-link" href="#students">Students</a>
                                                            </li>
                                                            <li class="nav-item">
                                                                <a class="nav-link" href="#admissions">Admissions</a>
                                                            </li>

                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="media media-reply" >
                                            <div class="media-body" >
                                                <div class="d-sm-flex justify-content-between mb-2">
                                                    <h5 class="mb-sm-0">Students <small class="text-muted ml-3">This campus teachers only</small></h5>
                                                </div>
                                                <div className="mt-3 mb-3" style={{
                                                    height: 250,
                                                    overflow: 'scroll',
                                                }}>
                                                    <table className="table table-hover">
                                                        <tr>

                                                            <th>Picture</th>
                                                            <th>Student ID#</th>
                                                            <th>Full Name </th>
                                                            <th>Father Name</th>
                                                            <th>Branch</th>
                                                            <th>Status</th>
                                                            <th>View Details </th>
                                                        </tr>
                                                        <tbody>
                                                            {this.state.students.map(student => (
                                                                <tr>
                                                                    <td><img src={"/uploads/students/" + student.picture} width="75px" /> </td>
                                                                    <td> {student.studentId} </td>
                                                                    <td> {student.firstName + ' ' + student.lastName} </td>

                                                                    <td> {student.fatherName} </td>
                                                                    <td> {student.branch} </td>
                                                                    <td className="text-danger"> {student.studentStatus} </td>
                                                                    <td>
                                                                        <a href={"/singleStudent/" + student._id} className="btn btn-primary"> <i className="fa fa-eye"></i> </a>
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
                                <div class="card mb-5" id="admissions">
                                    <div class="card-body">
                                        <div>
                                            <div>
                                                <ul class="nav nav-tabs">
                                                    <li class="nav-item">
                                                        <a class="nav-link active" href="#teachers">Teachers</a>
                                                    </li>
                                                    <li class="nav-item">
                                                        <a class="nav-link" href="#students">Students</a>
                                                    </li>
                                                    <li class="nav-item">
                                                        <a class="nav-link" href="#admissions">Admissions</a>
                                                    </li>

                                                </ul>
                                            </div>
                                        </div>
                                        <div class="media media-reply" >
                                            <div class="media-body" >
                                                <div class="d-sm-flex justify-content-between mb-2">
                                                    <h5 class="mb-sm-0">Teachers <small class="text-muted ml-3">This campus teachers only</small></h5>
                                                </div>
                                                <div className="mt-3 mb-3" style={{
                                                    height: 250,
                                                    overflow: 'scroll',
                                                }}>
                                                    <table className="table table-hover">
                                                        <tr>

                                                            <th>Picture</th>
                                                            <th>Student ID#</th>
                                                            <th>Full Name </th>
                                                            <th>Father Name</th>
                                                            <th>Branch</th>
                                                            <th>Status</th>
                                                            <th>View Details </th>
                                                        </tr>
                                                        <tbody>
                                                            {this.state.admissions.map(student => (
                                                                <tr>
                                                                    <td><img src={"/uploads/students/" + student.picture} width="75px" /> </td>
                                                                    <td> {student.studentId} </td>
                                                                    <td> {student.firstName + ' ' + student.lastName} </td>

                                                                    <td> {student.fatherName} </td>
                                                                    <td> {student.branch} </td>
                                                                    <td className="text-danger"> {student.studentStatus} </td>
                                                                    <td>
                                                                        <a href={"/singleStudent/" + student._id} className="btn btn-primary"> <i className="fa fa-eye"></i> </a>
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
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        );
    }
}
