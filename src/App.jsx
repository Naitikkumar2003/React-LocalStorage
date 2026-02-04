// ...existing code...
import React, { useState, useEffect } from "react";
import viteLogo from '/vite.svg'
import './App.css'
import { useLocalStorage } from "./hooks/useLocalStorage";
import timer from './Timer';
import {Arrayorders} from './ArrayOrders'

function App() {
  return (
    <Arrayorders />

    
  );
}

export default App;
