import React, { useState } from 'react'

function Greeting({name}){
    return (
        <h1>Greetings {name}</h1>
    );
}

function Header(){
    return (
        <h1>Ace 🥰</h1>
    )
}

function Card({title, description}){
    return (
        <div>
            <h1>{title}</h1>
            <hr />
            <p>{description}</p>
        </div>
    )
}

export default function App() {
    const [count, setCount] = useState(0);
  return (
    <div>
        <Header></Header>
        <Greeting name={"Arwin"}></Greeting>
        <Greeting name={"Hyun"}></Greeting>


        <h1>CARDS</h1>

        <Card title={"The Great Arwin 001"} description={"Sample desc 001"}></Card>
        <Card title={"The Great Arwin 002"} description={"Sample desc 002"}></Card>

        <h1>COUNTER</h1>

         <button onClick={()=>{setCount(count - 1)}}>-</button>
            <h2>{count <= 0 ? 0: count}</h2>
         <button onClick={()=>{setCount(count + 1)}}>+</button>
    </div>


  )
}
