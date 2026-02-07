import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export const Task2 = () => {

    const [color, setColor] = useState("red")

    const changecolor =()=>{
        setColor(color === "red" ? "yellow" : color ==="yellow"?"green" : "red")  

        if(color==="red") setColor("yellow")
            else if(color==="yellow") setColor("green")
        else setColor("red")
    }
    return (
        <div>

            <Link to="/">Home</Link>

            <div style={{
                width: "200px",
                height: "200px",
                backgroundColor: color
            }}>

            </div>
            <button onClick={changecolor}>Change Color</button>
        </div>
    )
}
