import React, { Component } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Navbar from '../components/navbar.component';
export default class Staff extends Component {
    constructor(props) {
        super(props);
        this.onChangeFirstName = this.onChangeFirstName.bind(this);
        this.onChangeLastName = this.onChangeLastName.bind(this);
        this.onChangeEmail = this.onChangeEmail.bind(this);
        this.onChangePassword = this.onChangePassword.bind(this);
        this.onChangeType = this.onChangeType.bind(this);

        this.onChangePicture = this.onChangePicture.bind(this);
        this.onChangeEmpId = this.onChangeEmpId.bind(this);
        this.onChangeBranch = this.onChangeBranch.bind(this);
        this.onSubmit = this.onSubmit.bind(this);
        this.onUpload = this.onUpload.bind(this);
        this.onDeleteStaff = this.onDeleteStaff.bind(this);
        this.state = {
            type: window.location.href.split('/')[4],
            firstName: "",
            lastName: "",
            email: '',
            password: '',
            picture: '',
            empId: '',
            branch: '',
            teachers: [],
            branches: [],
        }
    }
    componentDidMount() {
        //    console.log(this.state.type);


        const type = window.location.href.split('/')[4];
        const branch = window.location.href.split('/')[5];
        // console.log(type);
        this.setState({
            type: window.location.href.split('/')[4]
        });
        axios.get('http://localhost:5000/auth/staff/' + type + "/" + branch)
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
        axios.get('http://localhost:5000/branch/')
            .then(res => {
                if (res.data.length > 0) {
                    this.setState({
                        branches: res.data,
                    })
                }
            });
        console.log("type is " + this.state.type);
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
    onChangeEmail(e) {
        this.setState({
            email: e.target.value
        });
    }
    onChangePassword(e) {
        this.setState({
            password: e.target.value
        });
    }
    onChangeVerifyPassword(e) {
        this.setState({
            verifyPassword: e.target.value
        });
    }
    onChangePicture(e) {
        this.setState({
            picture: e.target.files[0]
        });
    }
    onChangeEmpId(e) {
        this.setState({
            empId: e.target.value
        });
    }
    onChangeBranch(e) {

        this.setState({
            branch: e.target.value
        });
    }
    onChangeType(e) {

        this.setState({
            type: e.target.value
        });
    }
    //for testing purposes
    onUpload = (e) => {
        e.preventDefault();
        const formData = new FormData()
        formData.append(
            'dp',
            this.state.picture,
            this.state.picture.name
        );
        // set headers to pass as final argument in axios post
        const headers = {
            // Authorization : "Bearer " + token,
            'Content-Type': 'multipart/form-data'
        }

        axios.post('http://localhost:5000/auth/upload', formData, {
            headers: headers
        })
            .then(res => console.log(res.data));
    }
    onSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData()
        formData.append('firstName', this.state.firstName);
        formData.append('lastName', this.state.lastName);
        formData.append('email', this.state.email);
        formData.append('password', this.state.password);
        formData.append('type', this.state.type);
        formData.append('empId', this.state.empId);
        formData.append('branch', this.state.branch);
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
        axios.post('http://localhost:5000/auth/addStaff', formData)
            .then(res => console.log(res.data))
            .catch(res => console.log(res.data));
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


                    <div className="container-fluid">
                        <div className="row">
                            <div className="col-12">
                                <div className="card">
                                    <div className="card-body">
                                        <h3 className="text-center">{this.state.type}s Record</h3>
                                        {this.state.branches.map(branch => (

                                            <a href={"/staff/" + this.state.type + "/" + branch.name} className="btn btn-info text-light mr-2 mb-2">
                                                {branch.name}
                                            </a>
                                        )
                                        )}
                                        <br />
                                        <hr />
                                        <button type="button" className="btn btn-primary mb-2 mt-2" data-toggle="modal" data-target="#myModal">
                                            Add New
                                        </button>


                                        <div className="modal fade" id="myModal">
                                            <div className="modal-dialog modal-lg">
                                                <div className="modal-content">


                                                    <div className="modal-header">
                                                        <h4 className="modal-title">Add New Staff Member</h4>
                                                        <button type="button" className="close" data-dismiss="modal">&times;</button>
                                                    </div>


                                                    <div className="modal-body">
                                                        <form onSubmit={this.onSubmit}>
                                                            <div className="row">
                                                                <div className="col-12">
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
                                                                <div className="col-12 col-md-6">
                                                                    <div className="form-group">
                                                                        <label for=""> First Name </label>
                                                                        <input type="text" className="form-control" placeholder="First Name" value={this.state.firstName} onChange={this.onChangeFirstName} required />
                                                                    </div>
                                                                </div>
                                                                <div className="col-12 col-md-6">
                                                                    <div className="form-group">
                                                                        <label for=""> Last Name </label>
                                                                        <input type="text" className="form-control" placeholder="Last Name" value={this.state.lastName} onChange={this.onChangeLastName} required />
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="row">
                                                                <div className="col-12 col-md-6">
                                                                    <div className="form-group">
                                                                        <label for=""> Employee ID </label>
                                                                        <input type="text" className="form-control" placeholder="Emp Id" value={this.state.empId} onChange={this.onChangeEmpId} required />
                                                                    </div>
                                                                </div>
                                                                <div className="col-12 col-md-6">

                                                                    <div className="form-group">
                                                                        <label for=""> Profile Picture </label>
                                                                        <input type="file" className="form-control" onChange={this.onChangePicture} required />
                                                                    </div>

                                                                </div>
                                                            </div>

                                                            <div className="row">
                                                                <div className="col-12 col-md-6">
                                                                    <div className="form-group">
                                                                        <label for=""> Email </label>
                                                                        <input type="email" className="form-control" placeholder="Email" value={this.state.email} onChange={this.onChangeEmail} required />
                                                                    </div>
                                                                </div>
                                                                <div className="col-12 col-md-6">
                                                                    <div className="form-group">
                                                                        <label for=""> Password </label>
                                                                        <input type="password" className="form-control" placeholder="Password" value={this.state.password} onChange={this.onChangePassword} required />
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

                                                <th> First Name </th>
                                                <th> Last Name </th>
                                                <th> Email </th>
                                                <th> Type </th>
                                                <th> Branch </th>
                                                <th> Employee Id </th>
                                                <th> Picture </th>
                                                <th> Actions </th>
                                            </tr>
                                            <tbody>
                                                {this.state.teachers.map(teacher => (
                                                    <tr key={teacher._id}>

                                                        <td>{teacher.firstName} </td>
                                                        <td> {teacher.lastName} </td>
                                                        <td> {teacher.email} </td>
                                                        <td> {teacher.type} </td>
                                                        <td> {teacher.branch} </td>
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

                </div>
            </div>
        );
    }
}
