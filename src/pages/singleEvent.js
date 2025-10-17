import React, { Component } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Navbar from '../components/navbar.component';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
export default class SingleEvent extends Component {
    constructor(props) {
        super(props);
        this.onChangeTitle = this.onChangeTitle.bind(this);
        this.onChangeStartDate = this.onChangeStartDate.bind(this);
        this.onChangeEndDate = this.onChangeEndDate.bind(this);
        this.onChangePicture = this.onChangePicture.bind(this);
        this.onChangeNewPicture = this.onChangeNewPicture.bind(this);
        this.onChangeDescription = this.onChangeDescription.bind(this);
        this.onChangeBranch = this.onChangeBranch.bind(this);
        this.onChangeDescription = this.onChangeDescription.bind(this);
        this.onUpdate = this.onUpdate.bind(this);
        this.state = {
            id: window.location.href.split('/')[4],
            title: '',
            startDate:new Date,
            endDate: new Date,
            picture: '',
            branch: '',
            description: '',
            newPicture: '',
            events: [],
            branches: []
        }
    }
    componentDidMount() {
        axios.get('http://localhost:5000/branch')
            .then(res => {
                if (res.data.length > 0) {
                    this.setState({
                        branches: res.data,
                        branch: res.data[0].name
                    }, () => {

                        console.log("Our Branches" + this.state.branches);
                    });
                }

            })
            .catch((error) => {
                console.log(error);
            });
        const id = window.location.href.split('/')[4];
        axios.get('http://localhost:5000/event/singleEvent/' + id)
            .then(res => {
                if (res.data) {
                    this.setState({
                        title: res.data.title,
                        startDate:new Date (res.data.startDate),
                        endDate: new Date(res.data.endDate),
                        description: res.data.description,
                        branch: res.data.branch,
                        picture: res.data.picture
                    });
                }

            })
            .catch((error) => {
                console.log(error);
            });
    }

    onChangeTitle(e) {
        this.setState({
            title: e.target.value
        });
    }
    onChangeStartDate(date) {
        this.setState({
            startDate: date
        });
    }
    onChangeEndDate(date) {
        this.setState({
            endDate: date
        });
    }
    onChangePicture(e) {
        this.setState({
            picture: e.target.files[0]
        });
    }
    onChangeNewPicture(e) {
        this.setState({
            newPicture: e.target.files[0]
        });
    }
    onChangeDescription(e) {
        this.setState({
            description: e.target.value
        });
    }
    onChangeBranch(e) {
        this.setState({
            branch: e.target.value
        }, () => {
            //here we update the branch
            // alert(this.state.branch);
        });
    }

    onUpdate = (e) => {

        e.preventDefault();
        // alert(this.state.id);
        const formData = new FormData()
        formData.append('title', this.state.title);
        formData.append('description', this.state.description);
        formData.append('branch', this.state.branch);
        // formData.append('startDate', (this.state.startDate));
        // formData.append('endDate', (this.state.endDate));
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
        axios.post('http://localhost:5000/event/updateEvent/' + this.state.id, formData)
            .then(res => alert("Event Updated"))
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
                                        <h3>Events Record</h3>




                                        <div className="row">
                                            <form onSubmit={this.onUpdate} >
                                                <div className="row">
                                                    <div class="col-12">
                                                        <img src={"/uploads/events/" + this.state.picture} className="img-fluid mx-auto d-block h-100" />
                                                    </div>
                                                   
                                                    <div className="col-12">
                                                        <div className="form-group">
                                                            <label for=""> Event Title </label>
                                                            <input type="text" className="form-control" placeholder="Name" value={this.state.title} onChange={this.onChangeTitle} required />
                                                        </div>
                                                    </div>
                                                    {/* <div className="col-12 col-md-6">
                                                        <div className="form-group">
                                                            <label for=""> Start Date </label>
                                                            <label for=""> Date </label>
                                                            <DatePicker

                                                                selected={this.state.startDate}
                                                                onChange={this.onChangeStartDate}
                                                              
                                                                className="form-control"

                                                            />
                                                        </div>
                                                    </div> */}
                                                    {/* <div className="col-12 col-md-6">
                                                        <div className="form-group">
                                                            <label for=""> End Date </label>

                                                            <DatePicker

                                                                selected={this.state.endDate}
                                                                onChange={this.onChangeEndDate}
                                                                // required
                                                                className="form-control"

                                                            />
                                                        </div>
                                                    </div> */}
                                                </div>
                                                <div className="row">

                                                    <div className="col-12">

                                                        <div className="form-group">
                                                            <label for=""> Event Picture </label>
                                                            <input type="file" className="form-control" onChange={this.onChangeNewPicture} />
                                                        </div>

                                                    </div>
                                                    <div className="col-12">
                                                        <div className="form-group">
                                                            <label for=""> Event Description </label>
                                                            <input type="text" className="form-control" placeholder="Description" value={this.state.description} onChange={this.onChangeDescription} required />
                                                        </div>
                                                    </div>
                                                </div>



                                                <div className="form-group">
                                                    <input type="submit" name="" id="" value="Update" className="btn btn-info " />
                                                </div>
                                            </form>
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
            </div >
        );
    }
}
