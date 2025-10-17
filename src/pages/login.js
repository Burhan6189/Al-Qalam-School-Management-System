import React, { Component } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
export default class Login extends Component {
    constructor(props) {
        super(props);
        this.onChangeEmail = this.onChangeEmail.bind(this);
        this.onChangePassword = this.onChangePassword.bind(this);
        this.onSubmit = this.onSubmit.bind(this);
        this.state = {
            email: '',
            password: '',
            loggedIn:this.props.status,
        }
    }
    componentDidMount() {       
        axios.get('http://localhost:5000/auth/checkAuthTwo')
            .then(res => {
                if(res.data===true)
                {
                    window.location = '/';
                }
              
            });
            
    }

    onChangeEmail(e) {
        this.setState({
            email: e.target.value
        });
    }
    onChangePassword(e) {
        this.setState({
            password: e.target.value
        });
    }
    onSubmit = (e) => {
        e.preventDefault();
       
        const formData = new FormData();
        formData.append('email', this.state.email);
        formData.append('password', this.state.password);

        axios.post('http://localhost:5000/auth/login',formData,{
            withCredentials:true
        })
            .then(res => window.location = '/')
            .catch(err => alert("User Email/Password is not correct"));
        //  window.location = '/';
    }
    render() {

        return (
            <div className="row mb-5 py-4 bg-dark" style={{
                backgroundImage:
                    "url('https://wallpaperaccess.com/full/2314950.jpg')",
                height: '100vh',
                marginTop: '-70px',
                fontSize: '50px',
                backgroundSize: 'cover',
                backgroundRepeat: 'no-repeat',
            }}>
                <div className="col-12 mt-5 mb-5">
                    <div class="login-form-bg h-100">
                        <div class="container h-100">
                            <div class="row justify-content-center h-100">
                                <div class="col-xl-6">
                                    <div class="form-input-content">
                                        <div class=" login-form mb-0">
                                            <div class="card-body pt-5" style={{ 
                                                backgroundColor:'#ffffff4d',
                                                
                                             }}>
                                                {/* <a class="text-center" href="#"><h4>Login Form</h4></a> */}
                                                <img src={"/logo.png"} className="mx-auto d-block mt-3" width="100" />
                                                <form class="mt-5 login-input px-5 py-2 mt-2" onSubmit={this.onSubmit} >
                                                    <input type="email" className="form-control mt-2" placeholder="Your Email" value={this.state.email} onChange={this.onChangeEmail} required />
                                                    <input type="password" className="form-control mt-2" placeholder="Your Password" value={this.state.password} onChange={this.onChangePassword} required />
                                                    <button class="btn btn-info btn-block">Sign In</button>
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

