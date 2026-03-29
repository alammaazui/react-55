export default function Card() {

  let is_user = false

  let blog_data = [
    {
      id: 1,
      title: "title of blog 1",
      description: "description of blog 1",
    },
    {
      id: 2,
      title: "title of blog 2",
      description: "description of blog 2",
    },
    {
      id: 3,
      title: "title of blog 3",
      description: "description of blog 3",
    },
  ];
  if(is_user){
      return (
        <>
          <h1>Card Component</h1>
          <hr />
          {blog_data.map((item) => (
            <div>
              <h1>{item.title}</h1>
              <p>{item.description}</p>
            </div>
          ))}
        </>
      ) 

  }
  else{
      return(
        <h1>go to login</h1>
      )

  }
}
