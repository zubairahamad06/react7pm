import React, { useState } from 'react'


export const Task1 = () => {

    // const [show, setShow] = useState("password")
    // const showhide = () => {
    //     setShow(show === "password" ? "text" : "password")
    // }


  

    const [display, setDisplay] = useState("none")

    const box = {
        width: "200px",
        height: "200px",
        backgroundColor: "black",
        margin: "20px",
        display: display
    }

    return (
        <div>
              <h3>Task 2</h3>
            {/* <input type={show ? "text": "password"} placeholder='Enter your password' />
        <button onClick={()=>setShow(!show)}>{show ? "Hide" : "show"}</button> */}
            {/* <input type={show} placeholder='Enter your password' />
            <button onClick={showhide}>{show === "password" ? "show" : "Hide"}</button>
            <button>Reset</button> */}

            <button onClick={() => setDisplay(display === "none" ? "block" : "none")}>{display === "none" ? "Show" : "Hide"}</button>
            <div style={box}></div>

        </div>
    )
}
