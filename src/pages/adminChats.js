import React, { Component } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Navbar from '../components/navbar.component';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
export default class AdminChats extends Component {
    constructor(props) {
        super(props);
      
        this.state = {
          
            chats: [],


           
        }
    }
    componentDidMount() {
       
      
        axios.get('http://localhost:5000/chat/')
            .then(res => {
                if (res.data) {
                    this.setState({
                        chats:res.data
                    });
                }
                console.log(this.state.students);
            });
        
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
                                    Chatbox
                                </h1>
                            </div>
                            <hr />
                            
                            <div className="col-12">
                                   
                               
                                <table className="table table-hover mt-2">
                                    <tr>

                                        <th>Chat Id</th>
                                        <th>Start Chating</th>
                                        
                                    </tr>
                                    <tbody>
                                        {this.state.chats.map(chat => (
                                                    <tr>
                    
                                                        <td> {chat.email} </td>
                                                       
                                                      
                                                        <td>
                                                            <a href={"/singleChatScreen/" + chat.email} className="btn btn-primary"> <i className="fa fa-eye"></i> </a>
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
