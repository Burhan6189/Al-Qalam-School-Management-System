import React, { Component } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Navbar from '../components/navbar.component';
export default class Profile extends Component {
    constructor(props) {
        super(props);
        this.onChangeFirstName = this.onChangeFirstName.bind(this);
        this.onChangeLastName = this.onChangeLastName.bind(this);
        this.onChangeEmail = this.onChangeEmail.bind(this);
        this.onChangePassword = this.onChangePassword.bind(this);
        this.onChangeBranch = this.onChangeBranch.bind(this);
        this.onChangeNewPicture = this.onChangeNewPicture.bind(this);
        this.onChangeEmpId = this.onChangeEmpId.bind(this);
        this.onSubmit = this.onSubmit.bind(this);
        // this.onUpdate = this.onSubmit.bind(this);
        this.state = {
            id: '',
            type: '',
            firstName: "",
            lastName: "",
            email: '',
            password: '',
            picture: '',
            empId: '',
            newPicture: '',
            branch: '',
            teachers: [],
            branches: [],
            userType: '',
            userId:'',
        }
    }
    componentDidMount() {
        // console.log("dfgdf");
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
                userId:res.data._id.id,
              },()=>{
                axios.get('http://localhost:5000/auth/getStaffProfile/'+this.state.userId)
                .then(res => {
                        console.log("Data is ::"+res.data);
                        this.setState({
                            id: res.data._id,
                            firstName: res.data.firstName,
                            lastName: res.data.lastName,
                            email: res.data.email,
                            // password: res.data.passwordHash,
                            type: res.data.type,
                            picture: res.data.picture,
                            empId: res.data.empId,
                            branch: res.data.branch,
                        });
                })
                .catch((error) => {
                    console.log(error);
                });
              })
            })
          }
        });
        // const id = window.location.href.split('/')[4];
       
       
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
    onChangeNewPicture(e) {
        this.setState({
            newPicture: e.target.files[0]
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

    onSubmit = (e) => {
        e.preventDefault();

        const formData = new FormData()
        formData.append('firstName', this.state.firstName);
        formData.append('lastName', this.state.lastName);
        formData.append('email', this.state.email);
        formData.append('passwordHash', this.state.password);
        formData.append('type', this.state.type);
        formData.append('empId', this.state.empId);
        formData.append('branch', this.state.branch);
        formData.append('picture', this.state.picture);
        if (this.state.newPicture) {
            formData.append(
                'newPicture',
                this.state.newPicture,
                this.state.newPicture.name
            );
        }
        // set headers to pass as final argument in axios post
        const headers = {
            // Authorization : "Bearer " + token,
            'Content-Type': 'multipart/form-data'
        }
        axios.post('http://localhost:5000/auth/updateStaffProfile/' + this.state.id, formData)
            .then(res =>{
                alert(res.data);
                const emailDetails = {
                    to:this.state.email ,
                    subject: "Profile Updated",
                    message: "Dear "+this.state.firstName+" "+this.state.lastName+" Your profile has been updated."
                };
                console.log(emailDetails);
                axios.post('http://localhost:5000/email/sendMail/',emailDetails)
                .then(res => {
                     alert(res.data);  
                })
                .catch((error) => {
                    console.log(error);
                });
            })
            .catch(err => console.log(err));
        //  window.location = '/profile';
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
                                    <h3>{this.state.type}'s Record</h3>
                                    <div className="row">

                                        <div className="col-12 col-md-4">
                                            <img src={"/uploads/" + this.state.picture} className="img-fluid img-thumbnail" />
                                        </div>
                                        <div className="col-12 col-md-8">
                                            <form onSubmit={this.onSubmit}>
                                                <div className="row">
                                                    <div className="col-12">
                                                        <div className="form-group">
                                                            {/* <label for=""> Branch </label> */}

                                                            {/* <select
                                                                required
                                                                className='form-control'
                                                                value={this.state.branch}
                                                                onChange={this.onChangeBranch}>
                                                                {
                                                                    this.state.branches.map(function (user) {
                                                                        return <option
                                                                            key={user}
                                                                            value={user}
                                                                        >
                                                                            {user}
                                                                        </option>
                                                                    })
                                                                }
                                                            </select> */}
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
                                                            <input type="file" className="form-control" onChange={this.onChangeNewPicture} />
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
                                                            <input type="text" className="form-control" placeholder="Password" value={this.state.password} onChange={this.onChangePassword}  />
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="form-group">

                                                    <input type="submit" value="Update" name="" id="" className="btn btn-info " />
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
