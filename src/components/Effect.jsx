import { useEffect, useState } from "react"

export default function () {
    console.log("at line 4");
    let [s1,setS1]= useState("value")
    let [s2,setS2]= useState(false)

    useEffect(()=>{
        console.log("calling API data ");

    },[s2])
    
    console.log("at line 9");
    return (
        <>
            <button onClick={()=>{setS1("new value ")}}>update s1</button>
            <h1>{s1}</h1>
            <button onClick={()=>{setS2((val)=>!val )}}>Reload API</button>
        </> 
    )

}