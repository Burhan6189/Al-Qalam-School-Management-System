import React, { Component } from 'react';
import Navbar from '../components/navbar.component';
import axios from 'axios';
export default class Home extends Component {
  constructor(props) {
    super(props);
    this.state = {
      userType: '',
      userId: '',
      branch: ''
    }
  }
  componentDidMount() {
    axios.get('http://localhost:5000/auth/checkAuthTwo')
      .then(res => {
        if (res.data === false) {
          window.location = '/school';
        }
        else {
          this.setState({
            userType: res.data._type.type
          }, () => {
            this.setState({
              userId: res.data._id.id,
            }, () => {
              console.log(this.state.userId);
              axios.get('http://localhost:5000/auth/getStaffProfile/' + this.state.userId)
                .then(res => {
                  console.log("Data is ::" + res.data);
                  this.setState({
                    branch: res.data.branch,
                  });
                })
                .catch((error) => {
                  console.log(error);
                });
            })
          })
        }
      });

  }

  render() {

    return (
      <div>
        <Navbar />
        <div class="content-body">
          <div class="container-fluid mt-3">
            <div class="card">
              <div class="card-body">
                <div className="row">
                  <div className="col-12">
                    <h1 className="text-center display-3 mt-2 mb-2">
                      {this.state.userType}'s Panel
                    </h1>
                    <hr />
                  </div>
                </div>
                {/* Principle Routes */}
                {this.state.userType === 'Principal' && (
                  <div class="row">
                    <div class="col-lg-4 col-sm-6">
                      <a href="/admissions">
                        <div class="card gradient-1">
                          <div class="card-body">
                            <h3 class="card-title text-white"> Admissions Record </h3>
                            <div class="d-inline-block">
                              <h2 class="text-white">  </h2>
                            </div>
                            <span class="float-right display-5 opacity-5"><i class="fa fa-user-o"></i></span>
                          </div>
                        </div>
                      </a>
                    </div>
                    <div class="col-lg-4 col-sm-6">
                      <a href="/staff/Teacher/Main">
                        <div class="card gradient-1">
                          <div class="card-body">
                            <h3 class="card-title text-white"> Teachers Record</h3>
                            <div class="d-inline-block">
                              <h2 class="text-white">  </h2>
                            </div>
                            <span class="float-right display-5 opacity-5"><i class="fa fa-users"></i></span>
                          </div>
                        </div>
                      </a>
                    </div>
                    <div class="col-lg-4 col-sm-6">
                      <a href="/staff/Admin/Main">
                        <div class="card gradient-2">
                          <div class="card-body">
                            <h3 class="card-title text-white"> Admins Record </h3>
                            <div class="d-inline-block">
                              <h2 class="text-white"></h2>
                            </div>
                            <span class="float-right display-5 opacity-5"><i class="fa fa-check"></i></span>
                          </div>
                        </div>
                      </a>
                    </div>
                    <div class="col-lg-4 col-sm-6">
                      <a href="/notify">
                        <div class="card gradient-3">
                          <div class="card-body">
                            <h3 class="card-title text-white"> Post Notification</h3>
                            <div class="d-inline-block">
                              <h2 class="text-white"></h2>
                            </div>
                            <span class="float-right display-5 opacity-5"><i class="fa fa-pencil"></i></span>
                          </div>
                        </div>
                      </a>
                    </div>
                    <div class="col-lg-4 col-sm-6">
                      <a href="/timetable">
                        <div class="card gradient-4">
                          <div class="card-body">
                            <h3 class="card-title text-white"> View Time Table </h3>
                            <div class="d-inline-block">
                              <h2 class="text-white"></h2>
                            </div>
                            <span class="float-right display-5 opacity-5"><i class="fa fa-clock-o"></i></span>
                          </div>
                        </div>
                      </a>
                    </div>
                    <div class="col-lg-4 col-sm-6">
                      <a href="/ourStudents/Main">
                        <div class="card gradient-4">
                          <div class="card-body">
                            <h3 class="card-title text-white"> Our Students </h3>
                            <div class="d-inline-block">
                              <h2 class="text-white">2</h2>
                            </div>
                            <span class="float-right display-5 opacity-5"><i class="fa fa-pencil"></i></span>
                          </div>
                        </div>
                      </a>
                    </div>
                    <div class="col-lg-4 col-sm-6">
                      <a href="/events">
                        <div class="card gradient-4">
                          <div class="card-body">
                            <h3 class="card-title text-white"> Shecdule Events </h3>
                            <div class="d-inline-block">
                              <h2 class="text-white">2</h2>
                            </div>
                            <span class="float-right display-5 opacity-5"><i class="fa fa-pencil"></i></span>
                          </div>
                        </div>
                      </a>
                    </div>
                    <div class="col-lg-4 col-sm-6">
                      <a href="/sylabus">
                        <div class="card gradient-4">
                          <div class="card-body">
                            <h3 class="card-title text-white"> Syllabus </h3>
                            <div class="d-inline-block">
                              <h2 class="text-white"></h2>
                            </div>
                            <span class="float-right display-5 opacity-5"><i class="fa fa-folder-o"></i></span>
                          </div>
                        </div>
                      </a>
                    </div>

                    <div class="col-lg-4 col-sm-6">
                      <a href="/classes">
                        <div class="card gradient-4">
                          <div class="card-body">
                            <h3 class="card-title text-white">Our Classes </h3>
                            <div class="d-inline-block">
                              <h2 class="text-white"></h2>
                            </div>
                            <span class="float-right display-5 opacity-5"><i class="fa fa-users"></i></span>
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>
                )}
                {/* Admins Options */}
                {this.state.userType === 'Admin' && (
                  <div class="row">
                    <div class="col-lg-4 col-sm-6">
                      <a href="/profile">
                        <div class="card gradient-3">
                          <div class="card-body">
                            <h3 class="card-title text-white"> My Profile</h3>
                            <div class="d-inline-block">
                              <h2 class="text-white"></h2>
                            </div>
                            <span class="float-right display-5 opacity-5"><i class="fa fa-pencil"></i></span>
                          </div>
                        </div>
                      </a>
                    </div>
                    <div class="col-lg-4 col-sm-6">
                      <a href={"/admn/"+this.state.branch}>
                        <div class="card gradient-1">
                          <div class="card-body">
                            <h3 class="card-title text-white"> Admission Record </h3>
                            <div class="d-inline-block">
                              <h2 class="text-white"> 50 </h2>
                            </div>
                            <span class="float-right display-5 opacity-5"><i class="fa fa-user-o"></i></span>
                          </div>
                        </div>
                      </a>
                    </div>
                   
                  
                    <div class="col-lg-4 col-sm-6">
                      <a href={"/admn_feeRecord"+this.state.branch}>
                        <div class="card gradient-3">
                          <div class="card-body">
                            <h3 class="card-title text-white"> Fee Record </h3>
                            <div class="d-inline-block">
                              <h2 class="text-white"></h2>
                            </div>
                            <span class="float-right display-5 opacity-5"><i class="fa fa-pencil"></i></span>
                          </div>
                        </div>
                      </a>
                    </div>
                    <div class="col-lg-4 col-sm-6">
                      <a href={"/admn_timetable/" + this.state.branch}>
                        <div class="card gradient-4">
                          <div class="card-body">
                            <h3 class="card-title text-white"> View Time Table </h3>
                            <div class="d-inline-block">
                              <h2 class="text-white"></h2>
                            </div>
                            <span class="float-right display-5 opacity-5"><i class="fa fa-clock-o"></i></span>
                          </div>
                        </div>
                      </a>
                    </div>
                    <div class="col-lg-4 col-sm-6">
                      <a href={"/admn_students/"+this.state.branch}>
                        <div class="card gradient-4">
                          <div class="card-body">
                            <h3 class="card-title text-white"> Our Students </h3>
                            <div class="d-inline-block">
                              <h2 class="text-white">2</h2>
                            </div>
                            <span class="float-right display-5 opacity-5"><i class="fa fa-pencil"></i></span>
                          </div>
                        </div>
                      </a>
                    </div>
                    <div class="col-lg-4 col-sm-6">
                      <a href={"/admn_events/"+this.state.branch}>
                        <div class="card gradient-4">
                          <div class="card-body">
                            <h3 class="card-title text-white"> Shecdule Events </h3>
                            <div class="d-inline-block">
                              <h2 class="text-white">2</h2>
                            </div>
                            <span class="float-right display-5 opacity-5"><i class="fa fa-pencil"></i></span>
                          </div>
                        </div>
                      </a>
                    </div>
                    <div class="col-lg-4 col-sm-6">
                      <a href={"/admn_sylabus/" + this.state.branch}>
                        <div class="card gradient-4">
                          <div class="card-body">
                            <h3 class="card-title text-white"> Syllabus </h3>
                            <div class="d-inline-block">
                              <h2 class="text-white"></h2>
                            </div>
                            <span class="float-right display-5 opacity-5"><i class="fa fa-folder-o"></i></span>
                          </div>
                        </div>
                      </a>
                    </div>

                    <div class="col-lg-4 col-sm-6">
                      <a href={"/admn_events/"+this.state.branch}>
                        <div class="card gradient-4">
                          <div class="card-body">
                            <h3 class="card-title text-white">Our Classes </h3>
                            <div class="d-inline-block">
                              <h2 class="text-white"></h2>
                            </div>
                            <span class="float-right display-5 opacity-5"><i class="fa fa-users"></i></span>
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>
                )}

                {this.state.userType === 'Teacher' && (
                  <div class="row">
                    <div class="col-lg-4 col-sm-6">
                      <a href={"/classRoom"}>
                        <div class="card gradient-3">
                          <div class="card-body">
                            <h3 class="card-title text-white"> My Class Room</h3>
                            <div class="d-inline-block">
                              <h2 class="text-white"></h2>
                            </div>
                            <span class="float-right display-5 opacity-5"><i class="fa fa-pencil"></i></span>
                          </div>
                        </div>
                      </a>
                    </div>
                    <div class="col-lg-4 col-sm-6">
                      <a href="/teacherAttandance">
                        <div class="card gradient-3">
                          <div class="card-body">
                            <h3 class="card-title text-white"> My Attandance</h3>
                            <div class="d-inline-block">
                              <h2 class="text-white"></h2>
                            </div>
                            <span class="float-right display-5 opacity-5"><i class="fa fa-pencil"></i></span>
                          </div>
                        </div>
                      </a>
                    </div>
                    <div class="col-lg-4 col-sm-6">
                      <a href="/profile">
                        <div class="card gradient-3">
                          <div class="card-body">
                            <h3 class="card-title text-white"> My Profile</h3>
                            <div class="d-inline-block">
                              <h2 class="text-white"></h2>
                            </div>
                            <span class="float-right display-5 opacity-5"><i class="fa fa-pencil"></i></span>
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>
                )}
                <hr />

              </div>
            </div>
          </div>
        </div>
      </div>

    );
  }
}
