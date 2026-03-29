// export default function Input (props) {

//     console.log("props parameter value inside input comp : " , props);
//     let style = {

//         height :"30px",
//         width :"80%",
//         margin :"10px auto",
//         display : "block",
//         border : "2px solid blue" 

//     }

//     return(
//         <>
//          <input style={style} type={props.type}  placeholder={props.ph}/>
     
//         </>

//     )

// }

// let obj  = {ph :"test" ,type : "a"}

// let {ph , type} = obj 

export default function Input ({ph,type}) {

  
    let style = {

        height :"30px",
        width :"80%",
        margin :"10px auto",
        display : "block",
        border : "2px solid blue" 

    }

    return(
        <>
         <input style={style} type={type}  placeholder={ph}/>
     
        </>

    )

}