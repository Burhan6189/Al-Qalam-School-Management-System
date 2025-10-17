import React, { Component } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Navbar from '../components/navbar.component';
export default class Classes extends Component {
    constructor(props) {
        super(props);
        this.onChangeName = this.onChangeName.bind(this);
        this.onChangeSection = this.onChangeSection.bind(this);
        this.onChangeTeacherId = this.onChangeTeacherId.bind(this);
        this.onChangeFees = this.onChangeFees.bind(this);
        this.onChangeBranch = this.onChangeBranch.bind(this);
        this.onClickTeachers = this.onClickTeachers.bind(this);

        this.onSubmit = this.onSubmit.bind(this);
        this.state = {
            name: "",
            branch: "",
            fees: 0,
            teacherId: '',
            section: '',
            teachers: [],
            branches: [],
            classs: [],

        }
    }
    componentDidMount() {
        axios.get('http://localhost:5000/branch/')
            .then(res => {
                if (res.data.length > 0) {
                    this.setState({
                        branches: res.data,
                        branch: res.data[0].name
                    });
                }
            });
        axios.get('http://localhost:5000/classs/')
            .then(res => {
                if (res.data.length > 0) {
                    this.setState({
                        classs: res.data
                    });
                }
            });

        // axios.get('http://localhost:5000/auth/staff/Teacher')
        //     .then(res => {
        //         if (res.data.length > 0) {
        //             this.setState({
        //                 teachers: res.data
        //             });
        //         }
        //         console.log(this.state.teachers);
        //     })
        //     .catch((error) => {
        //         console.log(error);
        //     });


    }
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


    }
    onChangeFees(e) {
        this.setState({
            fees: e.target.value
        });

    }
    onClickTeachers = () => {
        alert(this.state.branch);



    }
    onChangeBranch = (e) => {

        this.setState({
            branch: e.target.value
        }, () => {
            axios.get('http://localhost:5000/auth/teachers/' + e.target.value)
                .then(res => {
                    if (res.data.length > 0) {
                        this.setState({
                            teachers: res.data,
                            teacherId: res.data[0]._id
                        });
                    }
                })
                .catch((error) => {
                    console.log(error);
                });
                this.setState({
                    teachers: this.state.teachers.filter(el => el.branch === this.state.branch)
                })
        });
    }
    // onChangeBranch(e) {
    //     alert(this.state.branch);
    //     this.setState({
    //         branch: e.target.value
    //     });


    // }
    onSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData()
        formData.append('name', this.state.name);
        formData.append('section', this.state.section);
        formData.append('branch', this.state.branch);
        formData.append('teacherId', this.state.teacherId);
        formData.append('fees', Number(this.state.fees));
        console.log(formData.data);
        axios.post('http://localhost:5000/classs/addClass', formData)
            .then(res => window.location = '/classes')
            .catch(res => alert("Class Not Created"));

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
                                        <h3>Our Classes Record</h3>
                                        <button type="button" className="btn btn-primary mb-2 mt-2" data-toggle="modal" data-target="#myModal">
                                            Add New Class
                                        </button>


                                        <div className="modal fade" id="myModal">
                                            <div className="modal-dialog modal-lg">
                                                <div className="modal-content">


                                                    <div className="modal-header">
                                                        <h4 className="modal-title">Add New Class</h4>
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
                                                                <div className="col-12">
                                                                    <div className="form-group">
                                                                        <label for=""> Teachers </label>

                                                                        <select
                                                                            required
                                                                            className='form-control'
                                                                            // onClick={this.onClickTeachers}
                                                                            value={this.state.teacherId}
                                                                            onChange={this.onChangeTeacherId}>
                                                                            {
                                                                                this.state.teachers.map(function (user) {

                                                                                    return <option
                                                                                        key={user._id}
                                                                                        value={user._id}
                                                                                    >
                                                                                        {user.firstName + ' ' + user.lastName}
                                                                                    </option>

                                                                                })
                                                                            }
                                                                        </select>
                                                                    </div>
                                                                </div>
                                                                <div className="col-12 col-md-6">
                                                                    <div className="form-group">
                                                                        <label for="">Class Name </label>
                                                                        <input type="text" className="form-control" placeholder="Name" value={this.state.name} onChange={this.onChangeName} required />
                                                                    </div>
                                                                </div>
                                                                <div className="col-12 col-md-6">
                                                                    <div className="form-group">
                                                                        <label for="">Class Section </label>
                                                                        <input type="text" className="form-control" placeholder="Section" value={this.state.section} onChange={this.onChangeSection} required />
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="row">
                                                                <div className="col-12">
                                                                    <div className="form-group">
                                                                        <label for=""> Fees </label>
                                                                        <input type="number" className="form-control" placeholder="Fees" value={this.state.fees} onChange={this.onChangeFees} required />
                                                                    </div>
                                                                </div>

                                                            </div>


                                                            <div className="form-group">

                                                                <input type="submit" value="Add New" name="" id="" className="btn btn-info " />
                                                            </div>
                                                        </form>
                                                    </div>


                                                </div>
                                            </div>
                                        </div>
                                        <table className="table table-hover">
                                            <tr>

                                                <th> Class </th>
                                                <th> Branch </th>
                                                <th> Section </th>
                                                <th> Fees </th>
                                                <th> View Details </th>
                                            </tr>
                                            <tbody>
                                                {this.state.classs.map(clas => (
                                                    <tr>

                                                        <td>{clas.name} </td>
                                                        <td> {clas.branch} </td>
                                                        <td> {clas.section} </td>
                                                        <td> {clas.fees} </td>
                                                        <td>
                                                            <a href={"/singleClass/" + clas._id} className="btn btn-primary"> <i className="fa fa-pencil"></i> </a>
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
