import React, { Component } from 'react';
import axios from 'axios';
export default class Index extends Component {
  constructor(props) {
    super(props);
    this.onChangeEmail = this.onChangeEmail.bind(this);
    this.onSubmit = this.onSubmit.bind(this);
    this.state = {
      email: '',
      chatExist: false,
      events :[]
    }

  }
  componentDidMount() {
    axios.get('http://localhost:5000/chat/checkChatToken')
      .then(res => {
        // alert();
        if (res.data.email !== undefined) {
          this.setState({
            email: res.data.email,
            chatExist: true
          })
        }

      });
      axios.get('http://localhost:5000/event/')
      .then(res => {
          console.log(res.data);
          if (res.data.length > 0) {
              this.setState({
                events: res.data
              }, () => {
                  const sort = this.state.events.sort((a, b) => (a > b ? -1 : 1))
                  console.log("sort" + sort.date)
              });
          }
      })
      .catch((error) => {
          console.log(error);
      });

  }
  onChangeEmail(e) {
    this.setState({
      email: e.target.value
    });
  }
  onSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData()

    formData.append('email', this.state.email);
    // set headers to pass as final argument in axios post
    const headers = {
      // Authorization : "Bearer " + token,
      'Content-Type': 'multipart/form-data'
    }
    axios.post('http://localhost:5000/chat/addChat', formData, {
      headers: headers
    })
      .then(res => {
        alert("New Chat Created");
        window.location.reload(false);
      })
      .catch(res => alert(res.data));
    // window.location = '/staff';
  }
  render() {
    return (
      <div class="site-wrap" id="home-section">

        <div class="site-mobile-menu site-navbar-target">
          <div class="site-mobile-menu-header">
            <div class="site-mobile-menu-close mt-3">
              <span class="icon-close2 js-menu-toggle"></span>
            </div>
          </div>
          <div class="site-mobile-menu-body"></div>
        </div>



        <header class="site-navbar site-navbar-target" role="banner">

          <div class="container mb-3">
            <div class="d-flex align-items-center">
              <div class="site-logo mr-auto">
                <a href="index.html">Al-Qalam<span class="text-primary">.</span></a>
              </div>
              <div class="site-quick-contact d-none d-lg-flex ml-auto ">
                <div class="d-flex site-info align-items-center mr-5">
                  <span class="block-icon mr-3"><span class="icon-map-marker text-yellow"></span></span>
                  <span>Mehmoodabad, JPJ, <br /> Pakistan</span>
                </div>
                <div class="d-flex site-info align-items-center">
                  <span class="block-icon mr-3"><span class="icon-clock-o"></span></span>
                  <span>8:00AM - 4:00PM</span>
                  <a href="/login" class="btn btn-warning ml-5 mt-2 text-white"> Login </a>
                  {/* <a href="/chat" class="btn btn-warning ml-5 mt-2 text-white">  </a> */}
                  {this.state.chatExist === false && (
                    <button type="button" class="btn btn-warning ml-5 mt-2 text-white" data-toggle="modal" data-target="#myModal">
                      Live Chat
                    </button>
                  )}{this.state.chatExist === true &&
                  (
                  <a class="btn btn-warning ml-5 mt-2 text-white" href="/chatScreen">Chat</a>
                  )
                  }


                  <div class="modal" id="myModal">
                    <div class="modal-dialog">
                      <div class="modal-content">
                        <div class="modal-header">
                          <h4 class="modal-title">Start Chat</h4>
                          <button type="button" class="close" data-dismiss="modal">&times;</button>
                        </div>
                        <div class="modal-body">
                          <form className="form-group" onSubmit={this.onSubmit}>
                            <div className="row">
                              <div className="col-12">
                                <input type="email" className="form-control" onChange={this.onChangeEmail} value={this.state.email} placeholder="Enter Email to start Chat" requierd />
                              </div>
                              <div className="col-12">
                                <input type="submit" className="btn btn-warning ml-5 mt-2 text-white" value="Start Live Chat" />
                              </div>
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






        </header>

        <div class="ftco-blocks-cover-1">

          <div class="site-section-cover overlay">
            <div class="container">
              <div class="row align-items-center ">
                <div class="col-md-5 mt-5 pt-5">
                  <span class="text-cursive h5 text-red">Welcome To Our Website</span>
                  <h1 class="mb-3 font-weight-bold text-teal">Bring Fun Life To Your Kids</h1>
                  <p>Amazing Playground for your kids</p>
                  <a href="login.html" class="btn btn-warning text-white"> Login </a>
                </div>
                <div class="col-md-6 ml-auto align-self-end">
                  <img src="landingpage/images/kid_transparent.png" alt="Image" class="img-fluid" />

                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="site-section">
          <div class="container">
            <div class="row">
              <div class="col-lg-4">
                <div class="block-2 red">
                  <span class="wrap-icon">
                    <span class="icon-home"></span>
                  </span>
                  <h2>Indoor Games</h2>
                  <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Minima nesciunt, mollitia, hic enim id culpa.</p>
                </div>
              </div>
              <div class="col-lg-4">
                <div class="block-2 yellow">
                  <span class="wrap-icon">
                    <span class="icon-person"></span>
                  </span>
                  <h2>Outdoor Game And Event</h2>
                  <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Minima nesciunt, mollitia, hic enim id culpa.</p>
                </div>
              </div>
              <div class="col-lg-4">
                <div class="block-2 teal">
                  <span class="wrap-icon">
                    <span class="icon-cog"></span>
                  </span>
                  <h2>Camping for Kids</h2>
                  <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Minima nesciunt, mollitia, hic enim id culpa.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="site-section bg-light">
          <div class="container">
            <div class="row">
              <div class="col-md-6 mb-5 mb-md-0">
                <img src="landingpage/images/img_1.jpg" alt="Image" class="img-fluid" />
              </div>
              <div class="col-md-5 ml-auto pl-md-5">
                <span class="text-cursive h5 text-red">About Us</span>
                <h3 class="text-black">Bring Fun Life To Your Kids</h3>
                <p><span>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Et harum, magni sequi nostrum maxime enim.</span><span>Magnam id atque dicta deleniti, ipsam ipsum distinctio. Facilis praesentium voluptatem accusamus, earum veritatis, laudantium.</span></p>
              </div>
            </div>
          </div>
        </div>


        <div class="site-section bg-info">
          <div class="container">
            <div class="row mb-5">
              <div class="col-12 text-center">
                <span class="text-cursive h5 text-red d-block">Activities You Like</span>
                <h2 class="text-white">Our Events</h2>
              </div>
            </div>
            <div class="row">
            {this.state.events.map((event,key)=>(
              <div class="col-lg-4 mb-4 mb-lg-0 mb-5 mt-5">
                <div class="package text-center bg-white">
                  <span class="img-wrap"><img src={"/uploads/events/"+event.picture} alt="Image" class="img-fluid" /></span>
                  <h3 class="text-teal">{event.title}</h3>
                  <p>{event.description}</p>
                  
                </div>
              </div>
            ))}
              
              
            </div>
          </div>
        </div>

        <div class="site-section">
          <div class="container">
            <div class="row mb-5">
              <div class="col-12 text-center">
                <span class="text-cursive h5 text-red d-block">Our Gallery</span>
                <h2 class="text-black">Gallery Of The Kids</h2>
              </div>
            </div>
            <div class="row">
              <div class="col-md-3 mb-4">
                <a href="landingpage/images/img_1.jpg" data-fancybox="gal"><img src="landingpage/images/img_1.jpg" alt="Image" class="img-fluid" /></a>
              </div>
              <div class="col-md-3 mb-4">
                <a href="landingpage/images/img_2.jpg" data-fancybox="gal"><img src="landingpage/images/img_2.jpg" alt="Image" class="img-fluid" /></a>
              </div>
              <div class="col-md-3 mb-4">
                <a href="landingpage/images/img_3.jpg" data-fancybox="gal"><img src="landingpage/images/img_3.jpg" alt="Image" class="img-fluid" /></a>
              </div>
              <div class="col-md-3 mb-4">
                <a href="landingpage/images/img_4.jpg" data-fancybox="gal"><img src="landingpage/images/img_4.jpg" alt="Image" class="img-fluid" /></a>
              </div>

              <div class="col-md-3 mb-4">
                <a href="landingpage/images/img_5.jpg" data-fancybox="gal"><img src="landingpage/images/img_5.jpg" alt="Image" class="img-fluid" /></a>
              </div>
              <div class="col-md-3 mb-4">
                <a href="landingpage/images/img_2.jpg" data-fancybox="gal"><img src="landingpage/images/img_3.jpg" alt="Image" class="img-fluid" /></a>
              </div>
              <div class="col-md-3 mb-4">
                <a href="landingpage/images/img_2.jpg" data-fancybox="gal"><img src="landingpage/images/img_2.jpg" alt="Image" class="img-fluid" /></a>
              </div>
              <div class="col-md-3 mb-4">
                <img src="landingpage/images/img_1.jpg" alt="Image" class="img-fluid" />
              </div>
            </div>
          </div>
        </div>

        {/* <div class="site-section bg-light">
          <div class="container">
            <div class="row mb-5">
              <div class="col-12 text-center">
                <span class="text-cursive h5 text-red d-block">Events</span>
                <h2 class="text-black">What Our Client Says About Us</h2>
              </div>
            </div>
            <div class="row justify-content-center">
              <div class="col-md-12">
                <div class="testimonial-3-wrap">


                  <div class="owl-carousel nonloop-block-13">
                    <div class="testimonial-3 d-flex">
                      <div class="vcard-wrap mr-5">
                        <img src="landingpage/images/person_1.jpg" alt="Image" class="vcard img-fluid" />
                      </div>
                      <div class="text">
                        <h3>Jeff Woodland</h3>
                        <p class="position">Partner</p>
                        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquam earum libero rem maxime magnam. Similique esse ab earum, autem consectetur.</p>
                      </div>
                    </div>

                    <div class="testimonial-3 d-flex">
                      <div class="vcard-wrap mr-5">
                        <img src="landingpage/images/person_3.jpg" alt="Image" class="vcard img-fluid" />
                      </div>
                      <div class="text">
                        <h3>Jeff Woodland</h3>
                        <p class="position">Partner</p>
                        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquam earum libero rem maxime magnam. Similique esse ab earum, autem consectetur.</p>
                      </div>
                    </div>

                    <div class="testimonial-3 d-flex">
                      <div class="vcard-wrap mr-5">
                        <img src="landingpage/images/person_2.jpg" alt="Image" class="vcard img-fluid" />
                      </div>
                      <div class="text">
                        <h3>Jeff Woodland</h3>
                        <p class="position">Partner</p>
                        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquam earum libero rem maxime magnam. Similique esse ab earum, autem consectetur.</p>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div> */}

        {/* <div class="site-section bg-white" id="contact-section">
          <div class="container">
            <div class="row justify-content-center text-center">
              <div class="col-7 text-center mb-5">
                <h2>Get In Touch Using The Contact Form</h2>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nemo assumenda, dolorum necessitatibus eius earum voluptates sed!</p>
              </div>
            </div>
            <div class="row">
              <div class="col-lg-8 mb-5" >
                <form action="#" method="post">
                  <div class="form-group row">
                    <div class="col-md-6 mb-4 mb-lg-0">
                      <input type="text" class="form-control" placeholder="First name" />
                    </div>
                    <div class="col-md-6">
                      <input type="text" class="form-control" placeholder="First name" />
                    </div>
                  </div>

                  <div class="form-group row">
                    <div class="col-md-12">
                      <input type="text" class="form-control" placeholder="Email address" />
                    </div>
                  </div>

                  <div class="form-group row">
                    <div class="col-md-12">
                      <textarea name="" id="" class="form-control" placeholder="Write your message." cols="30" rows="10"></textarea>
                    </div>
                  </div>
                  <div class="form-group row">
                    <div class="col-md-6 mr-auto">
                      <input type="submit" class="btn btn-block btn-primary text-white py-3 px-5" value="Send Message" />
                    </div>
                  </div>
                </form>
              </div>
              <div class="col-lg-4 ml-auto">
                <div class="bg-white p-3 p-md-5">
                  <h3 class="text-black mb-4">Contact Info</h3>
                  <ul class="list-unstyled footer-link">
                    <li class="d-block mb-3">
                      <span class="d-block text-black">Address:</span>
                      <span>34 Street Name, City Name Here, Pakistan</span></li>
                    <li class="d-block mb-3"><span class="d-block text-black">Phone:</span><span>+1 242 4942 290</span></li>
                    <li class="d-block mb-3"><span class="d-block text-black">Email:</span><span>info@yourdomain.com</span></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div> */}


        <div class="site-section py-5 bg-warning">
          <div class="container">
            <div class="row justify-content-center">
              <div class="col-md-12 d-flex">
                <h2 class="text-white m-0">Bring Fun Life To Your Kids</h2>
                <a href="#" class="btn btn-primary btn-custom-1 py-3 px-5 ml-auto">Get Started</a>
              </div>
            </div>
          </div>
        </div>



        <footer class="site-footer">
          <div class="container">
            <div class="row">
              <p className="text-center">Al Right Reserved by Al-Qalam School systems-2022</p>
            </div>
            <div class="row pt-5 mt-5 text-center">

            </div>
          </div>
        </footer>

      </div>
    );
  }
}
