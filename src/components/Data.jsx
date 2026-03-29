export default function Data (){

    
    // setTimeout(()=>{
        let todos = [
            {
                id : 1,
                title : "task 1",
                status :false
            },
            {
                id : 2,
                title : "task 2",
                status :true
            },
            {
                id : 3,
                title : "task 3",
                status :false
            },
            {
                id : 4,
                title : "task 4",
                status :true
            },
            {
                id : 5,
                title : "task 5",
                status :false
            },
        ]
        // console.log(todos);
    // },3000)


        let style = {backgroundColor:"red",color:"white"}

    // <>
    //     <ul>
    //         <li>{todos[0].title}</li>
    //         <li>{todos[1].title}</li>
    //         <li>{todos[2].title}</li>
    //         <li>{todos[3].title}</li>
    //     </ul>
    // </>

    return(
        <>
            <ul style={style}> 
                {todos && todos.map((todo)=>(
                    <>
                        <li key={todo.id} >{todo.title}</li>
                        {
                        todo.status
                        ?
                        <button disabled>Completed</button>
                        :
                        <button>Mark Complete</button>
                        }
                    </>
                ) )}

            </ul>
        </>

    )

}