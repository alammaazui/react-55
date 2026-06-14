import React, { useState } from 'react';
// use State hook 
// const App = () => {

//     let count = 1

//     let inc = function(){
//         count =  count + 1
//         console.log("count : " , count );
//     }
//     let dec = function(){
//         count =  count - 1
//         console.log("count : " , count );
        
//     }

//     return (
//         <div>
//             <button onClick={()=>{dec()}}>Decrement</button>
//             <h1>value of count : {count}</h1>
//             <button onClick={()=>{inc()}}>Increment</button>
//         </div>
//     );
// }

// export default App;

const App = () => {


    let [count ,setCount]= useState(1)

    let inc = function(){
        setCount(count = count + 1)
        console.log("count : " , count );
    }
    let dec = function(){
        setCount(count = count - 1)
        console.log("count : " , count );
        
    }

    return (
        <div>
            <button onClick={()=>{dec()}}>Decrement</button>
            <h1>value of count : {count}</h1>
            <button onClick={()=>{inc()}}>Increment</button>
        </div>
    );
}

export default App;
