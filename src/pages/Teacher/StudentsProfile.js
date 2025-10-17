import React, { Component } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Navbar from '../../components/navbar.component';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
export default class StudentsProfile extends Component {
    constructor(props) {
        super(props);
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
        this.onChangeStudentStatus = this.onChangeStudentStatus.bind(this);
        this.onChangePicture = this.onChangePicture.bind(this);
        this.onChangeNewPicture = this.onChangeNewPicture.bind(this);
        this.state = {
            id: '',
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
            studentStatus: '',
            newPicture: '',
            atc: [],
            joiningDate: new Date()

        }
    }
    componentDidMount() {

        const id = window.location.href.split('/')[4];
        axios.get('http://localhost:5000/student/getSingleStudnet/' + id)
            .then(res => {
                if (res.data) {
                    console.log(res.data.studentStatus);
                    this.setState({
                        id: res.data._id,
                        firstName: res.data.firstName,
                        lastName: res.data.lastName,
                        fatherName: res.data.fatherName,
                        studentId: res.data.studentId,
                        nationality: res.data.nationality,
                        fatherOccupation: res.data.fatherOccupation,
                        city: res.data.city,
                        address: res.data.address,
                        phone: res.data.phone,
                        classId: res.data.classId,
                        branch: res.data.branch,
                        studentStatus: res.data.studentStatus,
                        picture: res.data.picture,
                        joiningDate: Date.parse(res.data.joiningDate),
                    });
                }

            })
            .catch((error) => {
                console.log(error);
            });
        // alert(id);
        axios.get('http://localhost:5000/studentAttandance/getAtc/' + id)
            .then(res => {
                console.log(res.data);
                if (res.data.length > 0) {
                    this.setState({
                        atc: res.data
                    }, () => {
                        const sort = this.state.atc.sort((a, b) => (a > b ? -1 : 1))
                        console.log("sort" + sort.date)
                    });
                }
            })
            .catch((error) => {
                console.log(error);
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
        formData.append('classId', this.state.id);
        formData.append('branch', this.state.branch);
        formData.append('joiningDate', this.state.joiningDate);
        formData.append('studentStatus', this.state.studentStatus);
        formData.append('picture', this.state.picture);
        if (this.state.newPicture) {
            formData.append(
                'newPicture',
                this.state.newPicture,
                this.state.newPicture.name
            );
            console.log(this.state.newPicture.name);
        }
        // set headers to pass as final argument in axios post
        const headers = {
            // Authorization : "Bearer " + token,
            'Content-Type': 'multipart/form-data'
        }
        const id = window.location.href.split('/')[4];
        axios.post('http://localhost:5000/student/UpdateStudent/' + id, formData, {
            headers: headers
        })
            .then(res => window.location = '/singleStudent/' + this.state.id)
            .catch(res => console.log(res.data));
        // window.location='/singleStudent/'+this.state.id
    }
    onChangeFirstName(e) {
        this.setState({
            firstName: e.target.value
        });
    }
    onChangeNewPicture(e) {
        this.setState({
            newPicture: e.target.files[0]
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
    onChangeClassId(e) {
        this.setState({
            classId: e.target.value
        });
    }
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
    onChangeStudentStatus(e) {
        this.setState({
            studentStatus: e.target.value
        });
    }
    onChangePicture(e) {
        this.setState({
            picture: e.target.files[0]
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
                                    Student Record
                                </h1>
                            </div>
                            <div className="col-12">
                                <div className="card">
                                    <div className="card-body">
                                        <h3>{this.state.firstName + ' ' + this.state.lastName}'s Record</h3>
                                        <div className="row">

                                            <div className="col-12 col-md-4">
                                                <img src={"/uploads/students/" + this.state.picture} className="img-fluid img-thumbnail" />
                                                <br />
                                                <br />
                                                <button type="button" className="btn btn-primary mb-2 mt-2" data-toggle="modal" data-target="#myModal">
                                                    Attendance Record
                                                </button>


                                                <div className="modal fade" id="myModal">
                                                    <div className="modal-dialog modal-lg">
                                                        <div className="modal-content">


                                                            <div className="modal-header">
                                                                <h4 className="modal-title">Student Attandance Record</h4>
                                                                <button type="button" className="close" data-dismiss="modal">&times;</button>
                                                            </div>


                                                            <div className="modal-body">
                                                                <table className="table table-hover">
                                                                    <tr>

                                                                        <th> Student Name </th>
                                                                        <th> Date </th>
                                                                        <th> Status </th>

                                                                    </tr>
                                                                    <tbody>
                                                                        {this.state.atc?.map(att => (
                                                                            <tr key={att._id}>

                                                                                <td>{this.state.firstName + ' ' + this.state.lastName} </td>
                                                                                <td> {att.date} </td>
                                                                                <td> {att.attendance} </td>


                                                                            </tr>
                                                                        ))}

                                                                    </tbody>
                                                                </table>
                                                            </div>


                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-12 col-md-8">
                                                <form onSubmit={this.onSubmit}>
                                                    <div className="row">
                                                        <div className="col-12">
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

                                                </form>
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
