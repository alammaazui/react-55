export default function Home () {


    let getvalue = function (event){
        console.log(event.target.value);
    }

    const handleSubmit = (event)=>{
        event.preventDefault()
        try {
            

        } catch (error) {
            
        }

    }
    let count = 1
    return (
        <>
            
            <form onSubmit={(e)=>{handleSubmit(e)}}>
                <input type="text" placeholder="Enter Title" />
                <br />
                <input type="text" placeholder="Enter Author" />
                <br />
                <textarea type="text" placeholder="Enter Description" />
                <br />
                <input type="submit" value="post blog" />
                <br />
            </form>
            <hr />
            <input type="text" onInput={(e)=>{getvalue(e)}} />
            <hr />
            <button onClick={()=>{
                
                count++
                console.log(count);
            }} >click me </button>
        </>
        
    )

}