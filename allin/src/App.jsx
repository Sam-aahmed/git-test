import React from 'react'
import { RouterProvider } from 'react-router'
import { createBrowserRouter } from 'react-router-dom'
import Home from './components/Home/Home';
import Portfolio from './components/Portfolio/Portfolio';
import NotFound from './components/Notfound/NotFound';
import "bootstrap/dist/css/bootstrap.css"  
import About from './components/About/About';
import Contact from './components/Contact/Contact';
import Layout from './components/Layout/Layout';

export default function App() {
    
   let router = createBrowserRouter([{path:"",element:<Layout/>,children:[
    {index:true,element:<Home/>},
     {path:"About",element:<About/>},
      {path:"portfolio",element:<Portfolio/>},
       {path:"Contact",element:<Contact/>},
        {path:"*",element:<NotFound/>,},  //to let import appear select compon and ctrl w space //
  ] }])                                      //copy cntrl w c
                                               // paste cntrl w v
                                               //cut  cmtrl w x

  return (
<>
  <RouterProvider router={router}></RouterProvider>
   </>
  )
}
