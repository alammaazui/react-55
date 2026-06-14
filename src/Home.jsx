import Nav from "./Nav";

export default function Home () {

    return(
        <>  
            <Nav></Nav>
            <h1>Welcome to Home Component in React </h1>
        </>
    )
}


function add () {

    console.log( 2 + 2 )

}

add()

function addV1 (n1,n2) {

    console.log( n1 + n2 )

}

addV1(5,2)
addV1(5,2)