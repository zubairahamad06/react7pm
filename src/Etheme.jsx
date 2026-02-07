import React, { useEffect, useState } from 'react'
import { data } from 'react-router-dom'

export const Etheme = () => {


    // useEffect(()=>{
    //     const hour = new Date().getHours();
    //     if (hour>=5 && hour<12){
    //         document.body.style.backgroundColor = "red"
    //     }
    //     else if(hour >=12 && hour <17){
    //          document.body.style.backgroundColor = "blue"
    //     }
    //      else if(hour >=17 && hour <20){
    //          document.body.style.backgroundColor = "green"
    //     }
    //     else{
    //         document.body.style.backgroundColor = "yellow"
    //     }
    // },[])

    const [items, setItems] = useState([])
    const [items1, setItems1] = useState([])

    const [count, setCount] = useState(1)



    useEffect(() => {
        fetch("/data.json")
            .then(res => res.json())
            .then(data => setItems(data))


    }, [])


    useEffect(() => {
        fetch("/data1.json")
            .then(res => res.json())
            .then(data => setItems1(data))
    })

    return (
        <div>

            {count === 1 && (
                <div>
                    {items.map(item => (
                        <p key={item.id}>{item.title}</p>
                    ))}

                    <button onClick={()=>setCount(count+1)}>Next</button>
                </div>
            )}


            {count === 2 &&(
                <div>
                    {items1.map(item =>(

                        <div>
                            <p key={item.id}>{item.title}</p>
                            <img src={item.image} alt="" />

                        </div>
                    ))}

                    <button onClick={()=>setCount(count-1)}>Prev</button>

                </div>
            )}



        </div>
    )
}
