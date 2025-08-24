import React, { StrictMode, useState } from 'react'
import Star from './../Star/Star'

export default function  Contact() {

  
   return (
    <>
    <div className='contact vh-90 '>
      <div className="sec  ">
      <h1 className='fw-bold text-blue pb-3 text-center pt-5'>CONTACT SECTION</h1>
      <Star color={"text-blue"} bg-color={"bg-blue"}/>
      <div className="container">
         <form className='w-100 pb-2'>
      
      <input type="text" className="form-control form-control-lgborder-bottom border-0 mb-5
       w-50 mx-auto" id="UserName" placeholder='User Name' border-bottom border-0/>

    
      <input className="form-control form-control-lg border-bottom border-0 mb-5 w-50 mx-auto" type="number" Name="UserAge" id="UserAge"placeholder='User Age'  />

      
      <input type="email" Name="UserEmail" id="UserEmail" placeholder='User Email' className="form-control form-control-lg
       border-bottom border-0 mb-5 w-50 mx-auto"/>

      
      
    <input type="password" Name="UserPassword" id="UserPassword" placeholder='User password'  className="form-control form-control-lg  border-bottom border-0 mb-5 w-50 mx-auto" ></input>
       
       
        <button className='button w-40 p-2  '> send a message</button>
       
        </form>
      
      </div>
      </div>
      </div>
       
   </> 
  )
}
