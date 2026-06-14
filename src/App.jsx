
import React, { useEffect, useState } from 'react';

// useEffect Hook
const App = () => {
    const [name ,setName] = useState('ali')
    const [refresh ,setRefresh] = useState(false)
    console.log("start ");
    useEffect(()=>{
        
        console.log("requesting API ");

    } , [refresh] )
    
    console.log("after api ");
    return (
        <div>
            <h1>Name : {name}</h1>
            <button onClick={() => {setName('ali ahmed')}}>update name</button>
            <button onClick={() => {setRefresh((state)=>!state)}}>recall API</button>
        </div>
    );
}

export default App;
