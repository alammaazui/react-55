## React JS 
- Installation  
```
npm create vite@latest


```
- File Structure
```
\node_modules
\public
\src
index.html
```       
- JSX 
-  Functional Component
   - Create
   ```
   export default Card () {

        return (
            <></>
        )

   }
   ```
   - Call
   ```
   export default App () {
        
        Card()
        
        return (
            <Card/>
            <Card></Card>
        )

   }
   ```
# Props
React props are used to transfer data from parent component to child component.

## App.jsx (Parent)
```
export default function App (){

  
    return (
        <>
        
            <Input ph ={'enter username'} type={"text"}/>
            <Input ph ={'enter password'} type={"password"}/>
            <Input ph ={'enter email'} type={"email"}/>
        </>
    )
}
```
## Input.jsx (Child Comp)
```
export default function Input (props) {

    console.log("props parameter value inside input comp : " , props);
    let style = {

        height :"30px",
        width :"80%",
        margin :"10px auto",
        display : "block",
        border : "2px solid blue" 

    }

    return(
        <>
         <input style={style} type={props.type}  placeholder={props.ph}/>
     
        </>

    )

}
```



    


