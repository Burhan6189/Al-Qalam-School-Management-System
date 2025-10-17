import React, { Component } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Navbar from '../components/navbar.component';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
export default class FeeRecored extends Component {
    constructor(props) {
        super(props);
        this.onChangeStudentId = this.onChangeStudentId.bind(this);
        this.onChangeFees = this.onChangeFees.bind(this);
        this.onChangeBranch = this.onChangeBranch.bind(this);
        this.onChangingDate = this.onChangingDate.bind(this);
        this.onSubmit = this.onSubmit.bind(this);
        this.state = {
            studentId: '',
            fees: 0,
            branch: "",
            date: new Date(),
            feeses: [],
            studentName: '',
            classId: '',
        }
    }
    componentDidMount() {
        const id = window.location.href.split('/')[4];
        axios.get('http://localhost:5000/fee/singleStudentFee/' + id)
            .then(res => {
                if (res.data.length > 0) {
                    this.setState({
                        feeses: res.data
                    });
                }
                console.log(this.state.feeses);
            })
            .catch((error) => {
                console.log(error);
            });
        axios.get('http://localhost:5000/student/getSingleStudnet/' + id)
            .then(res => {
                if (res.data) {
                    this.setState({

                        studentId: res.data._id,
                        studentName: res.data.firstName + ' ' + res.data.lastName,
                        classId: res.data.classId,
                        branch: res.data.branch
                    })
                }
            });
    }

    onChangeStudentId(e) {
        this.setState({
            studentId: e.target.value
        });

    }
    onChangeFees(e) {
        this.setState({
            fees: e.target.value
        });
    }
    onChangeBranch(e) {
        this.setState({
            branch: e.target.value
        });

    }
    onChangingDate(date) {
        this.setState({
            date: date
        });
    }
    //for testing purposes
    onSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData()
        formData.append('studentId', this.state.studentId);
        formData.append('branch', this.state.branch);
        formData.append('fees', this.state.fees);
        formData.append('date', this.state.date);
        axios.post('http://localhost:5000/fee/addFee', formData)
            .then(res => window.location = '/feeRecored/'+this.state.studentId)
            .catch(res => console.log(res.data));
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
                                        <h3>{this.state.studentName}s Record</h3>
                                        <button type="button" className="btn btn-primary mb-2 mt-2" data-toggle="modal" data-target="#myModal">
                                            Add New Fee Record
                                        </button>


                                        <div className="modal fade" id="myModal">
                                            <div className="modal-dialog modal-lg">
                                                <div className="modal-content">


                                                    <div className="modal-header">
                                                        <h4 className="modal-title">Add New Fee Recored</h4>
                                                        <button type="button" className="close" data-dismiss="modal">&times;</button>
                                                    </div>


                                                    <div className="modal-body">
                                                        <form onSubmit={this.onSubmit}>
                                                            <div className="row">

                                                                <div className="col-12 col-md-6">
                                                                    <div className="form-group">
                                                                        <label for=""> Fees </label>
                                                                        <input type="text" className="form-control" placeholder="Fees" value={this.state.fees} onChange={this.onChangeFees} readonly />
                                                                    </div>
                                                                </div>
                                                                <div className="col-12 col-md-6">
                                                                    <div className="form-group">
                                                                        <label for=""> Branch </label>
                                                                        <input type="text" className="form-control" placeholder="Branch" value={this.state.branch} onChange={this.onChangeBranch} required />
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="row">
                                                                <div className="col-12 col-md-6">
                                                                    <div className="form-group">
                                                                        <label for=""> Date </label>
                                                                        <DatePicker

                                                                            selected={this.state.date}
                                                                            onChange={this.onChangeDate}
                                                                            required
                                                                            className="form-control"

                                                                        />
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
                                        <table id="example" class="table table-striped table-bordered">
                                            <tr>

                                                <th> Student Name </th>
                                                <th> Fee </th>
                                                <th> Date </th>
                                                <th> Branch </th>
                                              
                                            </tr>
                                            <tbody>
                                                {this.state.feeses.map(fees => (
                                                <tr key={fees._id}>

                                                    <td>{this.state.studentName} </td>
                                                    <td>{fees.fees} </td>
                                                    <td>{fees.date} </td>
                                                    <td> {fees.branch} </td>
                                                   
                                                   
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
