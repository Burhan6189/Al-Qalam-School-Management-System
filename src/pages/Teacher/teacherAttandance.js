import React, { Component } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Navbar from '../../components/navbar.component';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
export default class TeacherAttendanceTeacher extends Component {
    constructor(props) {
        super(props);

        this.state = {
            id: '',
            atc: []


        }
    }
    componentDidMount() {
        axios.get('http://localhost:5000/auth/checkAuthTwo')
            .then(res => {
                if (res.data === false) {
                    window.location = '/login';
                }
                else {
                    this.setState({
                        id: res.data._id.id,
                    }, () => {
                        axios.get('http://localhost:5000/teacherAttandance/getAtc/' + this.state.id)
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
                    })
                }
            });
        
    }

    // Student's Information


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
                                    My Attendance Record
                                </h1>
                            </div>
                            <div className="col-12">
                                <div className="card">
                                    <div className="card-body">
                                        <table className="table table-hover">
                                            <tr>
                                                <th> Date </th>
                                                <th> Status </th>

                                            </tr>
                                            <tbody>
                                                {this.state.atc?.map(att => (
                                                    <tr key={att._id}>

                                                      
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

                </div>
            </div>
        );
    }
}
