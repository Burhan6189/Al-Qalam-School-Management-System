import React, { Component } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Navbar from '../components/navbar.component';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
export default class Notification extends Component {
    constructor(props) {
        super(props);
        this.onChangeMessage = this.onChangeMessage.bind(this);
        this.onChangeSubject = this.onChangeSubject.bind(this);
        this.onSubmit = this.onSubmit.bind(this);
      
        this.state = {
            students: [],
            teachers: [],
            message:'',
            subject:'',

        }
    }
    componentDidMount() {
        axios.get('http://localhost:5000/auth/staff/Teacher')
            .then(res => {
                console.log(res.data);
                if (res.data.length > 0) {
                    this.setState({
                        teachers:res.data.map(user=>user.email),
                        
                    }, () => {
                        console.log(this.state.teachers);
                    });
                }
            });
    }
    onSubmit = (e) => {
        const emailDetails = {
            to:this.state.teachers ,
            subject: this.state.subject,
            message: this.state.message
        };
        console.log(emailDetails);
        axios.post('http://localhost:5000/email/sendMail/',emailDetails)
        .then(res => {
             alert(res.data);  
        })
        .catch((error) => {
            console.log(error);
        });
        // window.location = '/staff';
    }
    onChangeSubject(e){
        this.setState({
            subject:e.target.value
        })
    }
    onChangeMessage(e){
        this.setState({
            message:e.target.value
        })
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
                                    Notifications
                                </h1>
                            </div>
                            <hr />

                            <div className="col-12">

                                <button type="button" className="btn btn-info mb-2 mt-2" data-toggle="modal" data-target="#myModal">
                                    Add New Notification
                                </button>


                                <div className="modal fade" id="myModal">
                                    <div className="modal-dialog modal-lg">
                                        <div className="modal-content">


                                            <div className="modal-header">
                                                <h4 className="modal-title">New Notification</h4>
                                                <button type="button" className="close" data-dismiss="modal">&times;</button>
                                            </div>


                                            <div className="modal-body">
                                                <form onSubmit={this.onSubmit}>
                                                    <div className="row">
                                                        <div className="col-12">
                                                            <div className="form-group">
                                                                <label for=""> Subject </label>
                                                                <input type="text" className="form-control" placeholder="Subject" value={this.state.subject} onChange={this.onChangeSubject} required />
                                                            </div>
                                                        </div>
                                                        <div className="col-12">
                                                            <div className="form-group">
                                                                <label for=""> Message </label>
                                                                <input type="text" className="form-control" placeholder="Message" value={this.state.message} onChange={this.onChangeMessage} required />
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
                               
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        );
    }
}
