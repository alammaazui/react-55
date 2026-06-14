export default function Contact ({children,name , mobileNo ,greet , htmlAttributes}) {
    console.log(children);

    greet()
    return(
        <>
            <h1 className="" style={''} id="" key={''}>Name :  {name}</h1>
            <h1 {...htmlAttributes} >Contact :  {mobileNo}</h1>
        </>
    )
}
// export default function Contact (props) {
//     console.log("props parameter : " , props );
//     return(
//         <>
//             <h1>Name :  {props.name}</h1>
//             <h1>Contact :  {props.mobileNo}</h1>
//         </>
//     )
// }