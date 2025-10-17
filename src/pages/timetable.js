import React, { Component } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Navbar from '../components/navbar.component';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
export default class TimeTable extends Component {
    constructor(props) {
        super(props);
        this.onChangeBranch = this.onChangeBranch.bind(this);
        this.onSubmit = this.onSubmit.bind(this);
        this.onChangePicture = this.onChangePicture.bind(this);
        this.onClickClassId = this.onClickClassId.bind(this);
        this.onChangeSeason = this.onChangeSeason.bind(this);
        this.onChangeNote = this.onChangeNote.bind(this);
        this.onChangeClassId = this.onChangeClassId.bind(this);
        this.onDeleteTimeTable = this.onDeleteTimeTable.bind(this);
        this.state = {
            timetables: [],
            branches: [],
            classs: [],
            branch: '',
            adminBranch: window.location.href.split('/')[4],
            classId: '',
            season: '',
            picture: '',
            note: ''
        }
    }
    componentDidMount() {
        
        // alert(window.location.href.split('/')[4]);
        if (this.state.adminBranch !==undefined) {
            this.setState({
                branch: this.state.adminBranch
            });
            axios.get('http://localhost:5000/timetable/byBranchName/' + this.state.adminBranch)
                .then(res => {
                    console.log(res.data);
                    if (res.data.length > 0) {
                        this.setState({
                            timetables: res.data,
                        });
                    }
                });
            axios.get('http://localhost:5000/classs/' + this.state.adminBranch)
                .then(res => {
                    if (res.data.length > 0) {
                        this.setState({
                            classs: res.data,

                        }, () => {
                            this.setState({
                                classId: res.data[0].name
                            });
                        });
                    }
                });

        }
        else {
            // alert("Dfgdfg");
            axios.get('http://localhost:5000/branch/')
            .then(res => {
                if (res.data.length > 0) {
                    this.setState({
                        branches: res.data,
                        branch: res.data[0].name
                    });
                }
            });
            axios.get('http://localhost:5000/timetable/')
                .then(res => {
                    if (res.data.length > 0) {
                        this.setState({
                            timetables: res.data,
                        });
                    }
                });
        }


    }
    onSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData()

        formData.append('classId', this.state.classId);
        formData.append('season', this.state.season);
        formData.append('note', this.state.note);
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
        axios.post('http://localhost:5000/timetable/addNewTimetable', formData, {
            headers: headers
        })
            .then(res => alert("New Timetable added"))
            .catch(res => alert(res.data));
        // window.location = '/staff';
    }
    onChangePicture(e) {
        this.setState({
            picture: e.target.files[0]
        });
    }
    onChangeSeason(e) {
        this.setState({
            season: e.target.value
        });
    }
    onChangeNote(e) {
        this.setState({
            note: e.target.value
        });
    }
    onChangeBranch(e) {

        this.setState({
            branch: e.target.value
        }, () => {

            if (this.state.adminBranch === undefined) {
                axios.get('http://localhost:5000/classs/' + this.state.branch)
                    .then(res => {
                        if (res.data.length > 0) {
                            this.setState({
                                classs: res.data,

                            }, () => {
                                this.setState({
                                    classId: res.data[0]._id
                                });
                            });
                        }
                    });
                this.setState({
                    classs: this.state.classs.filter(el => el.branch === this.state.branch)
                })
            }
        });

    }
    onChangeClassId(e) {
        this.setState({
            classId: e.target.value
        }, () => {
            // here we call anything
        });
    }
    onClickClassId(e) {
        this.setState({
            classId: e.target.value
        }, () => {
            // here we update the id
            console.log(this.state.classId);
        });
    }
    onDeleteTimeTable(id) {

        axios.delete('http://localhost:5000/timetable/del/' + id)
            .then(res => alert(res.data))
            .catch((error) => console.log(error));
        this.setState({
            timetables: this.state.timetables.filter(el => el._id !== id)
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
                                <h1 className="display-4 text-center">
                                    Timetable
                                </h1>
                            </div>
                            <hr />

                            <div className="col-12">

                                <button type="button" className="btn btn-info mb-2 mt-2" data-toggle="modal" data-target="#myModal">
                                    Add New Timetable
                                </button>


                                <div className="modal fade" id="myModal">
                                    <div className="modal-dialog modal-lg">
                                        <div className="modal-content">


                                            <div className="modal-header">
                                                <h4 className="modal-title">New Syllabus</h4>
                                                <button type="button" className="close" data-dismiss="modal">&times;</button>
                                            </div>


                                            <div className="modal-body">
                                                <form onSubmit={this.onSubmit}>
                                                    <div className="row">
                                                        {this.state.adminBranch === undefined && (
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
                                                        )}
                                                        {this.state.adminBranch !== undefined && (
                                                            <div className="col-12 col-md-6">
                                                                <div className="form-group">
                                                                    <label for=""> Branch </label>
                                                                    <input type="text" className="form-control" placeholder="Branch" value={this.state.adminBranch} required />

                                                                </div>
                                                            </div>
                                                        )}

                                                        <div className="col-12 col-md-6">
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
                                                                <label for=""> Season </label>
                                                                <select
                                                                    required
                                                                    className='form-control'
                                                                    value={this.state.season}
                                                                    onChange={this.onChangeSeason}>
                                                                    <option>
                                                                        Select
                                                                    </option>
                                                                    <option value="Winter">
                                                                        Winter
                                                                    </option>
                                                                    <option value="Spring">
                                                                        Spring
                                                                    </option>
                                                                    <option value="Summer">
                                                                        Summer
                                                                    </option>
                                                                    <option value="Autumn">
                                                                        Autumn
                                                                    </option>

                                                                </select>
                                                            </div>
                                                        </div>
                                                        <div className="col-12 col-md-6">
                                                            <div className="form-group">
                                                                <label for=""> Picture </label>
                                                                <input type="file" className="form-control" placeholder="City" onChange={this.onChangePicture} required />
                                                            </div>

                                                        </div>
                                                        <div className="col-12">
                                                            <div className="form-group">
                                                                <label for=""> Notes </label>
                                                                <input type="text" className="form-control" placeholder="Notes" value={this.state.note} onChange={this.onChangeNote} required />
                                                            </div>

                                                        </div>
                                                    </div>
                                                    <div className="form-group">
                                                        <input type="submit" value="Add Now" name="" id="" className="btn btn-info " />
                                                    </div>
                                                </form>
                                            </div>


                                        </div>
                                    </div>
                                </div>
                                <table className="table table-hover">
                                    <tr>

                                        <th>Branch</th>
                                        <th>Class</th>
                                        <th>Season </th>
                                        <th>View Details</th>
                                        <th>Delete</th>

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
                                                <td>
                                                    <a onClick={() => { this.onDeleteTimeTable(timetable._id) }} className="btn btn-danger"> <i className="fa fa-remove text-light"></i> </a>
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
