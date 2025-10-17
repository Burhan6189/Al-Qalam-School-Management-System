import React from 'react'

export default function AddNewUser() {
    return (
        <div className="login-form-bg h-100">
            <div className="container h-100">
                <div className="row justify-content-center h-100">
                    <div className="col-xl-6">
                        <div className="form-input-content">
                            <div className="card login-form mb-0">
                                <div className="card-body pt-5">
                                    <a className="text-center" href="index.html"> <h4>Add New User</h4></a>

                                    <form className="mt-5 mb-5 login-input">
                                        <div className="form-group">
                                            <select name="" id="" className="form-control">
                                                <option value="">---Select Type---</option>
                                                <option value=""> Principle </option>
                                                <option value=""> Teacher </option>
                                                <option value="">Admin</option>
                                            </select>
                                        </div>
                                        <div className="form-group">
                                            <input type="email" className="form-control" placeholder="Email" />
                                        </div>
                                        <div className="form-group">
                                            <input type="password" className="form-control" placeholder="Password" />
                                        </div>
                                        <button className="btn login-form__btn submit w-100">Sign In</button>
                                    </form>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
