import { useState } from 'react'
import './App.css'
import Accordian from './Accordian'

function App() {
   const item =[{
     title:"java script",
     content:"Learn variables, function variables in javascript",
   },
  {
    title:"React js overview",
    content:"Understand components state and props in react js",
  },
{
  title:"Node js",
  content:"Basic of server side development with node js",
},
{
  title:"Full stack",
  content:"Build full stack apps with react and node js"
}]

  return (
    <>
      <Accordian item={item}/>
    </>
  )
}

export default App
