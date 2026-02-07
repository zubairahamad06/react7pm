import React, { useEffect, useRef, useState } from 'react'
import { Etheme } from './Etheme'

export const Refer = () => {

    // const count = useRef(0)
    // const[num,setNum] = useState(0)

    // const click = () => {
    //     count.current = count.current + 1
    //     console.log(count.current);
        
    // }

    const [value,setValue] =useState("") 
    const prevvalue = useRef("")


    useEffect(()=>{
        prevvalue.current = value
    })




    return (
        <div>
            {/* <button onClick={click}>Click me</button>
            <button onClick={()=>setNum(num+1)}>Add</button> */}


            <input type="text" placeholder='Enter something' onChange={(e)=>setValue(e.target.value)} />

            <p>Current Value : {value}</p>
            <p>Previous Value : {prevvalue.current}</p>
           
        </div>
    )
}
