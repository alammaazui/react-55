function Nav(props) {
    props.details

  return (
    <nav>
      <ul>
        {/* <li>
          <a href="">Home</a>
        </li>
        <li>
          <a href="">About</a>
        </li>
        <li>
          <a href="">Services</a>
        </li>
        <li>
          <a href="">Contact</a>
        </li> */}
        {props.details.map(( item ) => (
            <li>
                <a href={item.link}>{item.name}</a>
            </li>
        ))}
      </ul>
    </nav>
  );
}

function Home() {
  return (
    <>
      <Nav details = {[{ name : "home" ,link :"/home"} ,{ name : "about us" ,link :"/about" } , { name : "services" ,link :"/services"}  ]}></Nav>
     
    </>
  );
}

function AdminHome() {
  return (
    <>
      <Nav  details = {[{ name : "home" ,link :"/home"} ,{ name : "user" ,link :"/user" } , { name : "signout" ,link :"/signout"}  ]}></Nav>
    </>
  );
}
