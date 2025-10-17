import React, { Component } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Navbar from '../../components/navbar.component';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";

export default class AdminFeeRecored extends Component {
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
            branch: window.location.href.split('/')[4],
            date: new Date(),
            feeses: [],
            studentName: '',
            classId: '',
        }
    }
    componentDidMount() {
        
        axios.get('http://localhost:5000/fee/singleBranchStudentFee/' + this.state.branch)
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
        // axios.get('http://localhost:5000/student/getSingleStudnet/' + id)
        //     .then(res => {
        //         if (res.data) {
        //             this.setState({

        //                 studentId: res.data._id,
        //                 studentName: res.data.firstName + ' ' + res.data.lastName,
        //                 classId: res.data.classId,
        //                 branch: res.data.branch
        //             })
        //         }
        //     });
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
                                        <h3>{this.state.branch} Campus Fee Record</h3>
                                       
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
                                                    <td><a className="btn btn-info" href={"/singleStudent/"+fees.studentId}>View Student Profile</a> </td>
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
