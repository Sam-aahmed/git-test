import React from 'react'
import { NavLink } from 'react-router-dom'
// import styles from './navbar.css'

export default function Navbar() {
  return (
  //  <div className="colorside " >
  // <div className=" d-flex flex-coloumn justify-content-end align-content-end pt-3  ">
      <nav className= "navbar navbar-expand-lg "> 
      
      <div className="container">
        <a className="navbar-brand " href="#"> Start Framwork</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse " id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 text-white">
            <li className="nav-item">
              <NavLink className="nav-link " aria-current="page" to="">Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="About">About</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="contact">Contact</NavLink>
            </li>
            <li className="nav-item">
              <NavLink  className="nav-link" to="Portifolio">Portofolio</NavLink>
            </li>
            
            </ul>
        </div>
      </div>
    </nav>
//   </div>
// </div>
)}

