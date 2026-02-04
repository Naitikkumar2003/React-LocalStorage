import { useState,useEffect } from "react";


function timer() {
    let [time,settime]=useState(new Date())

  React.useEffect(()=>{
    const timer=setInterval(()=>{
      settime(new Date());
    },1000);
    })


  return ( <div> {time.getHours()} :  {time.getMinutes()}  : {time.getSeconds()}  </div>  );
}
export default timer;