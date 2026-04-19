import React from 'react';
import { useState } from 'react'

function App() {
  
let [Counter,setCounter]=useState(0)
const addvalue = ()=> {
  // setCounter(Counter + 1)
  if(Counter < 20){
    setCounter(Counter + 1)
  }
}

const decvalue = ()=>{
//  setCounter(Counter - 1)
  if(Counter > 0){
    setCounter(Counter - 1)
  }
}

  return (
    <>
      <h1>counter=[{Counter}]</h1>
      <button onClick = {addvalue}>
        addvalue
      </button>
      <button onClick = {decvalue}>
        decvalue
      </button>
    </>
  )
}

export default App
