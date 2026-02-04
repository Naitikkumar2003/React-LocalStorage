import { useEffect, useState } from "react";

export function Arrayorders(){
    let [list2, setList2] = useState([1,2,3,4]);

    return(
        <div>
      <ol>
        {list2.map((curr) => (
          <Li key={curr} curr={curr} />
        ))}
      </ol>
      <button onClick={() => setList2([...list2].reverse())}>Reverse</button>
    </div>

    );
    
}
function Li({ curr }) {
  const [input, setinput] = useState();
  console.log(input)
  return (
    <li>

      {curr}
      <input value={input} onChange={(e) => setinput(e.target.value)} />
    </li>
  );
  console.log(input)

}

const api=()=>{
  const [loading,setloading]=useState(false);
  useEffect(()=>{
    setloading(true);
    fetch("https://jsonplaceholder.typicode.com/todos/1")
    .then((response)=>response.json())
    .then((json)=>{
      setData(json);
      setLoading(false)
    });
  },[]);
  <div></div>
}

