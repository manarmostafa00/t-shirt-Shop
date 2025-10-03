import React, { Component } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import { Outlet } from "react-router-dom";
export default class MasterLayout extends Component {
  render() {
        const { currentUser, setCurrentUser } = this.props; // 👈 ناخدهم من الـ props
    return (
      <div>
<div className="d-flex flex-column min-vh-100">

      <Navbar currentUser={currentUser} setCurrentUser={setCurrentUser} />

      <main className="flex-grow-1 container py-5 mt-5">
        <Outlet />
      </main>


      <Footer />
    </div>
      </div>
    )
  }
}
