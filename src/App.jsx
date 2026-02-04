import React, { useState, useEffect, use } from "react";
import viteLogo from '/vite.svg'
import './App.css'
import { useLocalStorage  } from "./hooks/useLocalStorage";


function App() {
  const {getval} = useLocalStorage("name","harsh")

  return (
   
  <div>Hello world</div>
  )
};

export default App
