import React from 'react'
import img1 from "../../assets/img1.jpg"
import img2 from "../../assets/img2.jpg"
import img3 from "../../assets/img3.jpg"
import  PortifolioImg  from '../PortifolioImg/PortifolioImg';

export default function Portfolio() { 
 let arr=[img1,img2,img3,img1,img2,img3] //{/* array for images we repeated img bec we have 3 lines */ }
  return (
    <>
    <section className='porto mt-5'>
<h1 className='porttit d-flex justify-content-center align-items-center pt-5 fw-bold fs-1 mb-3'>PORTFOLIO COMPONENT</h1>
<div className="container ">
  <div className="row gy-2 gx-2">
    
     {arr.map(img=><PortifolioImg data={img}></PortifolioImg>)} 
     {/* arrow func as like func */}
    
  </div>
</div>
    </section>
    </>
    
  )
}
  
