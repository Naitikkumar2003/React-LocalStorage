import { useState,useEffect } from "react"


export function useLocalStorage(key,val) {
  const [state, setState] = useState({})

  useEffect (()=>{
    localStorage.setItem(key,val)
  },[]);

  function getval() {
    return state.val
    //return localStorage.getItem(key)
  }

  return {getval}
}
