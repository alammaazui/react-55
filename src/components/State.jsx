import { useEffect, useState } from "react";

let updatecount = 0;

export default function State() {
  updatecount++;
  console.log(`component mounted count ${updatecount}`);
  // let count = 1

  let [count, setCount] = useState(1);

  let [data, setData] = useState({});
  console.log("before");
  useEffect(() => {
    console.log("calling api ");
  }, []);
  console.log("after");

  const inc = () => {
    // count = count + 1
    // console.log("count : ",count);
    // console.log("test");

    count = count + 1;
    setCount(count);
  };

  return (
    <>
      <h1>State Component Mounted </h1>
      <hr />
      <h2>count : {count}</h2>
      <hr />
      <button
        onClick={() => {
          inc();
        }}
      >
        Increment
      </button>

      <hr />
      <h1>Login Form</h1>
      <input
        onChange={(e) => {
          setData({ ...data, email: e.target.value });
        }}
        type="text"
        placeholder="Enter Email"
      />
      <input
        onChange={(e) => {
          setData({ ...data, password: e.target.value });
        }}
        type="password"
        placeholder="Enter Password"
      />
      <button
        onClick={() => {
          console.log("data :", data);
        }}
      >
        print value{" "}
      </button>
    </>
  );
}
