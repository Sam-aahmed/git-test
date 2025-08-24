import React from 'react'

export default function Footer() {
  return (
    <div className="bottom-fixed ">
      
      <div className="allin ps-5">
      <div className=" coloumn d-flex  me-auto justify-content-center  align-content-center ">
        <div className="first">
          <h2>Location</h2>
          <p>2215 John Daniel Drive</p>
          <p>Clark, MO 65243</p>
        </div>
        <div className="sec">
          <h3>AROUND THE WEB</h3>
          <ul className=' icons list-unstyled d-flex justify-content-center'>
            <li><i class="fa-brands fa-facebook"></i></li>
            <li><i class="bi bi-twitter"></i></li>
            <li><i class="bi bi-linkedin"></i></li>
            <li><i class="bi bi-browser-chrome"></i></li>
          </ul>
        </div>
        <div className="third">
          <h3>ABOUT FREELANCER</h3>
          <p className="where w-100">Freelance is a free to use, licensed Bootstrap theme created by Route</p>
        </div>
      </div>
      </div>
      <div className="loweerside text-center p-2">
        Copyright © Your Website 202
      </div>
    </div>
   )
}
