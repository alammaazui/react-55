import React, { useRef } from 'react';

// understand react hook
// 1) use Ref
const App = () => {

    let inputRef = useRef()
    let btnRef = useRef()

    let btnLogic = function(e){
        if(e.target.value.length >= 40){
            btnRef.current.disabled =true 
        }
        else{
            btnRef.current.disabled = false 
        } 
    }

    return (
        <div>
            <input ref={inputRef} type="text" onChange={(e)=>{btnLogic(e) }} />
            <button ref={btnRef} onClick={() => {inputRef.current.setAttribute('disabled' ,'') ; }}>Disable Input</button>        

        </div>
    );
}

export default App;
