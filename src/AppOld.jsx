// import { Children } from "react";
// import About from "./About";
// import Home from "./Home";

// export default function App (){

//   let fullname = "ui learning"

//   let names = ['html' ,'css' , 'js' ,'dom' ,'react js' ,'express js']

//   let showCourse = true

//   let greet = function(){

//     console.log("welcome to react js");

//   }
//   let style = {color:"red" ,  backgroundColor :"gray"}

//   return (
//     <>
//       {showCourse && names.map((name,index) => (

//         <div >
//           <h5 style={style} > Course Name :{ name}</h5>
//           <hr />
//         </div>
        
//       ) )}
//       <button onClick={greet}>call on event without argument</button>
//       <button onClick={greet()}>call on load not in click event</button>
//       <button onClick={function(){ greet() }}>call on click event with argument</button>
//       <Home/>
//       <About/>
    
      
//     </>
//   )

// }


import React from 'react';
import Contact from './Contact';

const App = () => {

    let greetContact = function ( ){

        console.log("welcome to contact component");

    }

    return (
        <>
            <h1 className="" style={''} id="" key={''}>Name :</h1>
            <Contact name = {'ali'} mobileNo = {923362148575}  greet = {greetContact}>
                <h1>test 1</h1>
            </Contact>
            <Contact name = {'ahmed'} mobileNo = {923552148575} greet={greetContact} htmlAttributes= {{id :"1" ,className : "test" }} >
                <h1>test 2</h1>
            </Contact>

        </>
    );
}

export default App;
