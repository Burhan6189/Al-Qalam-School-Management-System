import React, { Component } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Navbar from '../components/navbar.component';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
export default class Events extends Component {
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
        this.onSubmit = this.onSubmit.bind(this);
        this.onUpdate = this.onSubmit.bind(this);
        this.abc = this.abc.bind(this);
        this.state = {
            id:'',
            title: '',
            startDate: new Date(),
            endDate: new Date(),
            picture: '',
            branch: '',
            description: '',
            newPicture:'',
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
        axios.get('http://localhost:5000/event')
            .then(res => {
                if (res.data.length > 0) {
                    this.setState({
                        events: res.data,

                    }, () => {

                        console.log("Our events" + this.state.events);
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
            alert(this.state.branch);
        });
    }
    onSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData()
        formData.append('title', this.state.title);
        formData.append('description', this.state.description);
        formData.append('branch', this.state.branch);
        formData.append('startDate', this.state.startDate);
        formData.append('endDate', this.state.endDate);
        formData.append('picture', this.state.picture);
        formData.append(
            'newPicture',
            this.state.picture,
            this.state.picture.name
        );
        // set headers to pass as final argument in axios post
        const headers = {
            // Authorization : "Bearer " + token,
            'Content-Type': 'multipart/form-data'
        }
        axios.post('http://localhost:5000/event/addNewEvent', formData, {
            headers: headers
        })
            .then(res => alert(res.data))
            .catch(res => alert(res.data));
        // window.location = '/staff';
    }
    onUpdate = (e) => {
        e.preventDefault();
        const formData = new FormData()
        formData.append('title', this.state.title);
        formData.append('description', this.state.description);
        formData.append('branch', this.state.branch);
        formData.append('startDate', this.state.startDate);
        formData.append('endDate', this.state.endDate);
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
        axios.post('http://localhost:5000/event/addNewEvent', formData, {
            headers: headers
        })
            .then(res => alert(res.data))
            .catch(res => alert(res.data));
        // window.location = '/staff';
    }
    abc=(e)=>{
        this.setState({
            picture:e.target.name,
            id:e.target.id,
        },()=>{
        e.preventDefault();
        alert(this.state.id);
        const formData = new FormData()
        formData.append('title', this.state.title);
        formData.append('description', this.state.description);
        formData.append('branch', this.state.branch);
        formData.append('startDate', this.state.startDate);
        formData.append('endDate', this.state.endDate);
        formData.append('picture', this.state.endDate);
        formData.append(
            'newPicture',
            this.state.newPicture,
            this.state.newPicture.name
        );
        // set headers to pass as final argument in axios post
        const headers = {
            // Authorization : "Bearer " + token,
            'Content-Type': 'multipart/form-data'
        }
        axios.post('http://localhost:5000/event/updateEvent/'+this.state.id, formData, {
            headers: headers
        })
            .then(res => alert(res.data))
            .catch(res => alert(res.data));
        })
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
                                        <button type="button" className="btn btn-primary mb-2 mt-2" data-toggle="modal" data-target="#myModal">
                                            Add New
                                        </button>


                                        <div className="modal fade" id="myModal">
                                            <div className="modal-dialog modal-lg">
                                                <div className="modal-content">


                                                    <div className="modal-header">
                                                        <h4 className="modal-title">Add New Event</h4>
                                                        <button type="button" className="close" data-dismiss="modal">&times;</button>
                                                    </div>


                                                    <div className="modal-body">
                                                        <form onSubmit={this.onSubmit}>
                                                            <div className="row">
                                                                <div className="col-12 col-md-6">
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
                                                                        <label for=""> Event Title </label>
                                                                        <input type="text" className="form-control" placeholder="Name" value={this.state.title} onChange={this.onChangeTitle} required />
                                                                    </div>
                                                                </div>
                                                                <div className="col-12 col-md-6">
                                                                    <div className="form-group">
                                                                        <label for=""> Start Date </label>
                                                                       
                                                                        <DatePicker

                                                                            selected={this.state.startDate}
                                                                            onChange={this.onChangeStartDate}
                                                                            required
                                                                            className="form-control"

                                                                        />
                                                                    </div>
                                                                </div>
                                                                <div className="col-12 col-md-6">
                                                                    <div className="form-group">
                                                                        <label for=""> End Date </label>

                                                                        <DatePicker

                                                                            selected={this.state.endDate}
                                                                            onChange={this.onChangeEndDate}
                                                                            required
                                                                            className="form-control"

                                                                        />
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="row">

                                                                <div className="col-12">

                                                                    <div className="form-group">
                                                                        <label for=""> Campus Picture </label>
                                                                        <input type="file" className="form-control" onChange={this.onChangePicture} required />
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

                                                                <input type="submit" name="" id="" className="btn btn-info " />
                                                                
                                                               
                                                            </div>
                                                        </form>
                                                    </div>


                                                </div>
                                            </div>
                                        </div>
                                        <div className="row">
                                            {this.state.events.map(data => (
                                                <div className="col-12 col-md-6 col-lg-4" key={data._id}>
                                                    <div className="card" style={{
                                                        height: 400,
                                                    }}>
                                                   
                                                        <img className="card-img-top img-fluid img-thumbnail" src={"/uploads/events/" + data.picture} />
                                                        <div className="card-body">
                                                            <h3 className="card-title text-center">{data.title}</h3>
                                                            <h4 className="card-title ">{data.branch}</h4>
                                                            <p className="card-text"><strong>Start Date :</strong>{`${data.startDate ? new Date(data.startDate).toLocaleString() : ""}`}</p>
                                                            <p className="card-text"><strong>End Date :</strong>{`${data.endDate ? new Date(data.endDate).toLocaleString() : ""}`}</p>
                                                            {/* <p className="card-text"><strong>Details :</strong>{data.description}</p> */}
                                                            <a href={"/singleEvent/"+data._id} className="btn btn-dark">Edit Event</a>
                                                            <div className="modal fade" id={"myModal"+data._id}>
                                                                <div className="modal-dialog modal-lg">
                                                                    <div className="modal-content">


                                                                        <div className="modal-header">
                                                                            <h4 className="modal-title">Update Event</h4>
                                                                            <button type="button" className="close" data-dismiss="modal">&times;</button>
                                                                        </div>


                                                                        <div className="modal-body">
                                                                            <form >
                                                                                <div className="row">
                                                                                    <div class="col-12">
                                                                                        <img src={"/uploads/events/"+data.picture} className="img-fluid mx-auto d-block h-100"  />
                                                                                    </div>
                                                                                    <div className="col-12 col-md-6">
                                                                                        <div className="form-group">
                                                                                            <label for=""> Branch </label>

                                                                                            <select
                                                                                                required
                                                                                                className='form-control'
                                                                                                value={data.branch}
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
                                                                                            <label for=""> Event Title </label>
                                                                                            <input type="text" className="form-control" placeholder="Name" value={data.title} onChange={this.onChangeTitle} required />
                                                                                        </div>
                                                                                    </div>
                                                                                    <div className="col-12 col-md-6">
                                                                                        <div className="form-group">
                                                                                            <label for=""> Start Date </label>
                                                                                            <label for=""> Date </label>
                                                                                            <DatePicker

                                                                                                selected={Date.parse(data.startDate)}
                                                                                                onChange={this.onChangeStartDate}
                                                                                                required
                                                                                                className="form-control"

                                                                                            />
                                                                                        </div>
                                                                                    </div>
                                                                                    <div className="col-12 col-md-6">
                                                                                        <div className="form-group">
                                                                                            <label for=""> End Date </label>

                                                                                            <DatePicker

                                                                                                 selected={Date.parse(data.endDate)}
                                                                                                onChange={this.onChangeEndDate}
                                                                                                required
                                                                                                className="form-control"

                                                                                            />
                                                                                        </div>
                                                                                    </div>
                                                                                </div>
                                                                                <div className="row">

                                                                                    <div className="col-12">

                                                                                        <div className="form-group">
                                                                                            <label for=""> Campus Picture </label>
                                                                                            <input type="file" className="form-control" onChange={this.onChangeNewPicture} required />
                                                                                        </div>

                                                                                    </div>
                                                                                    <div className="col-12">
                                                                                        <div className="form-group">
                                                                                            <label for=""> Event Description </label>
                                                                                            <input type="text" className="form-control" placeholder="Description" value={data.description} onChange={this.onChangeDescription} required />
                                                                                        </div>
                                                                                    </div>
                                                                                </div>



                                                                                <div className="form-group">
                                                                                
                                                                                <input type="button" onClick={this.abc} value="Update now"  name={data.picture} id={data._id} className="btn btn-info " />
                                                                                    {/* <input type="submit" name="" id="" value="Update" className="btn btn-info " /> */}
                                                                                </div>
                                                                            </form>
                                                                        </div>


                                                                    </div>
                                                                </div>
                                                            </div>
                                                            {/* <a href={"/singleEvent/" + data._id} class="btn btn-dark">Edit Event Details</a> */}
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
