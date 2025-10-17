import React, { Component } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Navbar from '../components/navbar.component';
export default class Branches extends Component {
    constructor(props) {
        super(props);
        this.onChangeName = this.onChangeName.bind(this);
        this.onChangeLocation = this.onChangeLocation.bind(this);
        this.onChangePhone = this.onChangePhone.bind(this);
        this.onChangePicture = this.onChangePicture.bind(this);
        this.onSubmit = this.onSubmit.bind(this);
        this.state = {
            name: '',
            location: "",
            phone: "",
            picture: '',
            branches: []
        }
    }
    componentDidMount() {
        axios.get('http://localhost:5000/branch')
            .then(res => {
                if (res.data.length > 0) {
                    this.setState({
                        branches: res.data
                    });
                }
                console.log(this.state.branches);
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
    render() {
        return (
            <div>
            <Navbar />
            <div class="content-body">
                <div class="container-fluid">
                    <div className="row">
                        <div className="col-12">
                            <div className="card">
                                <div className="card-body">
                                    <h3>Branches Record</h3>
                                    <button type="button" className="btn btn-primary mb-2 mt-2" data-toggle="modal" data-target="#myModal">
                                        Add New
                                    </button>


                                    <div className="modal fade" id="myModal">
                                        <div className="modal-dialog modal-lg">
                                            <div className="modal-content">


                                                <div className="modal-header">
                                                    <h4 className="modal-title">Add New Branch</h4>
                                                    <button type="button" className="close" data-dismiss="modal">&times;</button>
                                                </div>


                                                <div className="modal-body">
                                                    <form onSubmit={this.onSubmit}>
                                                        <div className="row">
                                                            <div className="col-12">
                                                                <div className="form-group">
                                                                    <label for=""> Campus Name </label>
                                                                    <input type="text" className="form-control" placeholder="Name" value={this.state.name} onChange={this.onChangeName} required />
                                                                </div>
                                                            </div>
                                                            <div className="col-12">
                                                                <div className="form-group">
                                                                    <label for=""> Location </label>
                                                                    <input type="text" className="form-control" placeholder="Location" value={this.state.location} onChange={this.onChangeLocation} required />
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="row">
                                                            <div className="col-12">
                                                                <div className="form-group">
                                                                    <label for=""> Phone </label>
                                                                    <input type="text" className="form-control" placeholder="Phone" value={this.state.phone} onChange={this.onChangePhone} required />
                                                                </div>
                                                            </div>
                                                            <div className="col-12">

                                                                <div className="form-group">
                                                                    <label for=""> Campus Picture </label>
                                                                    <input type="file" className="form-control" onChange={this.onChangePicture} required />
                                                                </div>

                                                            </div>
                                                        </div>



                                                        <div className="form-group">

                                                            <input type="submit" name="" id="" className="btn btn-info " />
                                                        </div>
                                                    </form>
                                                </div>


                                            </div>
                                        </div>
                                    </div>
                                    <div className="row">
                                        {this.state.branches.map(data => (
                                            <div className="col-12 col-md-6">
                                                <div className="card" style={{
                                                    height: 450,
                                                }}>
                                                    <img className="card-img-top img-fluid img-thumbnail" src={"/uploads/branches/" + data.picture} />
                                                    <div className="card-body">
                                                        <h4 className="card-title">{data.name}</h4>
                                                        <p className="card-text">{data.location} | <a href="#" >{data.phone}</a></p>
                                                        <a href={"/singleBranch/" + data._id+"/"+data.name} class="btn btn-dark">View Campus Life</a>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    {/* <table className="table table-hover">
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
                                    </table> */}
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
