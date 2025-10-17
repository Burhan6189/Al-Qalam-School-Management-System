import React, { Component } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Navbar from '../components/navbar.component';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
export default class Admissions extends Component {
    constructor(props) {
        super(props);
        this.onChangeName = this.onChangeName.bind(this);
        this.onChangeSection = this.onChangeSection.bind(this);
        this.onChangeTeacherId = this.onChangeTeacherId.bind(this);
        this.onChangeFees = this.onChangeFees.bind(this);
        this.onChangeBranch = this.onChangeBranch.bind(this);
        // this.onUpdate = this.onUpdate.bind(this);
        // studentRoutes
        this.onSubmit = this.onSubmit.bind(this);
        this.onChangeFirstName = this.onChangeFirstName.bind(this);
        this.onChangeLastName = this.onChangeLastName.bind(this);
        this.onChangeFatherName = this.onChangeFatherName.bind(this);
        this.onChangeStudentId = this.onChangeStudentId.bind(this);
        this.onChangeNationality = this.onChangeNationality.bind(this);
        this.onChangeFatherOccupation = this.onChangeFatherOccupation.bind(this);
        this.onChangeCity = this.onChangeCity.bind(this);
        this.onChangeAddress = this.onChangeAddress.bind(this);
        this.onChangePhone = this.onChangePhone.bind(this);
        this.onChangeClassId = this.onChangeClassId.bind(this);
        this.onChangeSchoolBranch = this.onChangeSchoolBranch.bind(this);
        this.onChangeJoiningDate = this.onChangeJoiningDate.bind(this);
        this.onChangeStatus = this.onChangeStatus.bind(this);
        this.onChangePicture = this.onChangePicture.bind(this);
        this.onClickClassId = this.onClickClassId.bind(this);
        this.state = {
            id: '',
            name: "",
            branch: "",
            fees: 0,
            teacherId: '',
            section: '',
            students: [],
            branches: [],
            classs: [],

            firstName: '',
            lastName: '',
            picture: '',
            fatherName: '',
            studentId: '',
            nationality: '',
            city: '',
            address: '',
            fatherOccupation: '',
            phone: '',
            classId: '',
            schoolBranch: '',
            joiningDate: new Date(),
            studentStatus: '',

        }
    }
    componentDidMount() {
        // const id = window.location.href.split('/')[4];
        // axios.get('http://localhost:5000/classs/getSingleClass/' + id)
        //     .then(res => {
        //         if (res.data) {
        //             this.setState({
        //                 id: res.data._id,
        //                 name: res.data.name,
        //                 branch: res.data.branch,
        //                 fees: res.data.fees,
        //                 teacherId: res.data.teacherId,
        //                 section: res.data.section,
        //             });
        //         }
        //     });
        axios.get('http://localhost:5000/branch/')
            .then(res => {
                if (res.data.length > 0) {
                    this.setState({
                        branches: res.data,
                        branch: res.data[0].name
                    });
                }
            });
        axios.get('http://localhost:5000/student/all/Pending')
            .then(res => {
                if (res.data) {
                    this.setState({
                        students: res.data
                    });
                }
                console.log(this.state.students);
            });
    }
    // Student's Information
    onSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData()
        formData.append('firstName', this.state.firstName);
        formData.append('lastName', this.state.lastName);
        formData.append('fatherName', this.state.fatherName);
        formData.append('studentId', this.state.studentId);
        formData.append('nationality', this.state.nationality);
        formData.append('fatherOccupation', this.state.fatherOccupation);
        formData.append('city', this.state.city);
        formData.append('address', this.state.address);
        formData.append('phone', this.state.phone);
        formData.append('classId', this.state.classId);
        formData.append('branch', this.state.branch);
        // formData.append('joiningDate', this.state.joiningDate);
        formData.append('studentStatus', this.state.studentStatus);
        formData.append(
            'picture',
            this.state.picture,
            this.state.picture.name
        );
        console.log(this.state.branch);
        // set headers to pass as final argument in axios post
        const headers = {
            // Authorization : "Bearer " + token,
            'Content-Type': 'multipart/form-data'
        }
        axios.post('http://localhost:5000/student/addStudent', formData,{
            headers: headers
        })
        .then(res => console.log(res.data))
        .catch(res => alert(res.data));
        // window.location = '/staff';
    }
    onChangeFirstName(e) {
        this.setState({
            firstName: e.target.value
        });
    }
    onChangeLastName(e) {
        this.setState({
            lastName: e.target.value
        });
    }
    onChangeFatherName(e) {
        this.setState({
            fatherName: e.target.value
        });
    }
    onChangeStudentId(e) {
        this.setState({
            studentId: e.target.value
        });
    }
    onChangeNationality(e) {
        this.setState({
            nationality: e.target.value
        });
    }
    onChangeFatherOccupation(e) {
        this.setState({
            fatherOccupation: e.target.value
        });
    }
    onChangeCity(e) {
        this.setState({
            city: e.target.value
        });
    }
    onChangeAddress(e) {
        this.setState({
            address: e.target.value
        });
    }
    onChangePhone(e) {
        this.setState({
            phone: e.target.value
        });
    }
    // onChangeClassId(e) {
    //     this.setState({
    //         classId: e.target.value
    //     });
    // }
    onChangeSchoolBranch(e) {
        this.setState({
            schoolBranch: e.target.value
        });
    }
    onChangeJoiningDate(date) {
        this.setState({
            joiningDate: date
        });
    }
    onChangeStatus(e) {
        this.setState({
            studentStatus: e.target.value
        });
    }
    onChangePicture(e) {
        this.setState({
            picture: e.target.files[0]
        });
    }


    // Class Information
    onChangeName(e) {
        this.setState({
            name: e.target.value
        });

    }
    onChangeSection(e) {
        this.setState({
            section: e.target.value
        });

    }
    onChangeTeacherId(e) {

        this.setState({
            teacherId: e.target.value
        });
        alert(this.state.teacherId);

    }
    onChangeFees(e) {
        this.setState({
            fees: e.target.value
        });

    }

    onChangeBranch(e) {

        this.setState({
            branch: e.target.value
        }, () => {
            axios.get('http://localhost:5000/classs/'+this.state.branch)
                .then(res => {
                    if (res.data.length > 0) {
                        this.setState({
                            classs: res.data,
                            
                        },()=>{
                            this.setState({
                                classId: res.data[0]._id
                            });
                        });
                    }
                });
            this.setState({
                classs: this.state.classs.filter(el => el.branch === this.state.branch)
            })
        });

    }
    onChangeClassId(e) {
        this.setState({
            classId: e.target.value
        },()=>{
            // here we call anything
        });
    }
    onClickClassId(e) {
        this.setState({
            classId: e.target.value
        },()=>{
            // here we update the id
            console.log(this.state.classId);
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
                                    Pending Students Record
                                </h1>
                            </div>
                            <hr />

                            <div className="col-12">

                                <button type="button" className="btn btn-info mb-2 mt-2" data-toggle="modal" data-target="#myModal">
                                    Add New Admission Record
                                </button>


                                <div className="modal fade" id="myModal">
                                    <div className="modal-dialog modal-lg">
                                        <div className="modal-content">


                                            <div className="modal-header">
                                                <h4 className="modal-title">Add New Student</h4>
                                                <button type="button" className="close" data-dismiss="modal">&times;</button>
                                            </div>


                                            <div className="modal-body">
                                                <form onSubmit={this.onSubmit}>
                                                    <div className="row">
                                                        <div className="col-4 col-md-4">
                                                            <div className="form-group">
                                                                <label for=""> Branch </label>

                                                                <select
                                                                    required
                                                                    className='form-control'
                                                                    value={this.state.branch}
                                                                    onChange={this.onChangeBranch}>
                                                                    {
                                                                        this.state.branches.map(function (user) {
                                                                            return <option
                                                                                key={user._id}
                                                                                value={user.name}
                                                                            >
                                                                                {user.name}
                                                                            </option>
                                                                        })
                                                                    }
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <div className="col-12 col-md-4">
                                                            <div className="form-group">
                                                                <label for=""> Classes </label>

                                                                <select
                                                                    required
                                                                    className='form-control'
                                                                    value={this.state.classId}
                                                                    onClick={this.onClickClassId}
                                                                    onChange={this.onChangeClassId}>
                                                                    {
                                                                        this.state.classs.map(function (user) {
                                                                            return <option
                                                                                key={user._id}
                                                                                value={user._id}
                                                                            >
                                                                                {user.name}
                                                                            </option>
                                                                        })
                                                                    }
                                                                </select>
                                                            </div>
                                                        </div>
                                                       
                                                        <div className="col-12 col-md-4">
                                                            <div className="form-group">
                                                                <label for=""> Student Id </label>
                                                                <input type="text" className="form-control" placeholder="Student ID" value={this.state.studentId} onChange={this.onChangeStudentId} required />
                                                            </div>
                                                        </div>
                                                        <h3 className="text-center mb-3">Personal Information</h3>
                                                        <div className="col-12 col-md-3">
                                                            <div className="form-group">
                                                                <label for=""> First Name </label>
                                                                <input type="text" className="form-control" placeholder="First Name" value={this.state.firstName} onChange={this.onChangeFirstName} required />
                                                            </div>
                                                        </div>
                                                        <div className="col-12 col-md-3">
                                                            <div className="form-group">
                                                                <label for=""> Last Name </label>
                                                                <input type="text" className="form-control" placeholder="Last Name" value={this.state.lastName} onChange={this.onChangeLastName} required />
                                                            </div>
                                                        </div>
                                                        <div className="col-12 col-md-3">
                                                            <div className="form-group">
                                                                <label for=""> Father Name </label>
                                                                <input type="text" className="form-control" placeholder="Father Name" value={this.state.fatherName} onChange={this.onChangeFatherName} required />
                                                            </div>
                                                        </div>
                                                        <div className="col-12 col-md-3">
                                                            <div className="form-group">
                                                                <label for=""> Father Occupation </label>
                                                                <select className="form-control" value={this.state.fatherOccupation} onChange={this.onChangeFatherOccupation} required>
                                                                    <option>Select</option>
                                                                    <option value="Employee">Employee</option>
                                                                    <option value="Bussiness Mane">Bussiness Mane</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="row mt-3">
                                                        <h3 className="text-center mb-3">Contact Information</h3>
                                                        <div className="col-12 col-md-4">
                                                            <div className="form-group">
                                                                <label for=""> Nationality </label>
                                                                <input type="text" className="form-control" placeholder="Nationality" value={this.state.nationality} onChange={this.onChangeNationality} required />
                                                            </div>
                                                        </div>
                                                        <div className="col-12 col-md-4">
                                                            <div className="form-group">
                                                                <label for=""> City </label>
                                                                <input type="text" className="form-control" placeholder="City" value={this.state.city} onChange={this.onChangeCity} required />
                                                            </div>
                                                        </div>
                                                        <div className="col-12 col-md-4">
                                                            <div className="form-group">
                                                                <label for=""> Phone </label>
                                                                <input type="text" className="form-control" placeholder="Phone" value={this.state.phone} onChange={this.onChangePhone} required />
                                                            </div>
                                                        </div>
                                                        <div className="col-12">
                                                            <div className="form-group">
                                                                <label for=""> Address </label>
                                                                <input type="text" className="form-control" placeholder="Address" value={this.state.address} onChange={this.onChangeAddress} required />
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="row mt-3">

                                                        <h3 className="text-center mb-3">Other Information</h3>
                                                        {/* <div className="col-12 col-md-4">
                                                            <div className="form-group">
                                                                <label for=""> Joining Date </label>
                                                                <DatePicker

                                                                    selected={this.state.joiningDate}
                                                                    onChange={this.onChangeJoiningDate}
                                                                    required
                                                                    className="form-control"

                                                                />
                                                            </div>
                                                        </div> */}
                                                        <div className="col-12 col-md-6">
                                                            <div className="form-group">
                                                                <label for=""> Picture </label>
                                                                <input type="file" className="form-control" placeholder="City" onChange={this.onChangePicture} required />
                                                            </div>
                                                        </div>
                                                        <div className="col-12 col-md-6">
                                                            <div className="form-group">
                                                                <label for=""> Status</label>
                                                                <select className="form-control" value={this.state.studentStatus} onChange={this.onChangeStatus} required>
                                                                    <option>Select</option>
                                                                    <option className="bg-dark" value="Pending">Pending</option>
                                                                    <option className="bg-success" value="Approved">Approved</option>
                                                                    <option className="bg-danger" value="Blocked">Blocked</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="form-group">
                                                        <input type="submit" name="" id="" className="btn btn-info " />
                                                    </div>
                                                </form>
                                            </div>
                                            <div className="modal-footer">
                                                <button type="button" className="btn btn-secondary" data-dismiss="modal">Close</button>
                                            </div>

                                        </div>
                                    </div>
                                </div>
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
        );
    }
}
