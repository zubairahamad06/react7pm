import React, { useCallback, useState } from 'react'
import Child  from './Child';

export const Callback = () => {


    const [count, setCount] = useState(0)

    const click = useCallback(() => {
        console.log("Parent Function Called");

    }, [])
    return (
        <div>
            <h1>Count : {count}</h1>
            <button onClick={()=>setCount(count+1)}>Increament</button>

            <Child props ={click}></Child>
        </div>
    )
}
