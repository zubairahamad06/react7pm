import React, { useEffect, useState } from 'react'
import { use } from 'react'

export const Effect = () => {

  // const [count,setCount] = useState(0)
  // const [time,setTime] = useState(0)


  //   useEffect(()=>{
  //     console.log("Count Changed:",count);

  //   },[count])

  // useEffect(()=>{
  //     const timer = setInterval(()=>{
  //         setTime(t =>t+1)

  //     },1000)

  //        return ()=> clearInterval(timer)
  // },[])


  // useEffect(()=>{

  //   const timer  = setTimeout(()=>{
  //     document.body.style.backgroundColor = "yellow"
  //   },3000)

  // },[])

  // const [name, setName] = useState("")
  // const [role, setRole] = useState("")

  // useEffect(() => {
  //   localStorage.setItem("Username", name)
  //   localStorage.setItem("Role", role)

  // }, [name, role])

  // const [count,setCount] = useState(0)
  // const [sum,setSum] = useState(0)


  // useEffect(()=>{
  //   console.log("Output Rendered");
    
  // })

  //   useEffect(()=>{
  //   console.log("Output Rendered");
    
  // },[count,sum])



  // const words = ["Hello","Welcome","Hey"]   

  // const [index,setIndex] = useState(0)

  // useEffect(()=>{
  //   const timer = setInterval(()=>{
  //     setIndex((i)=>(i+1) % words.length) 
  //   },3000)

  //   return () =>clearInterval(timer)
  // },[])

  return (
    <div>

{/* 
      <h2>{count}</h2>
      <button onClick={()=>setCount(count+1)}>Increase</button>


            <h2>{sum}</h2>
      <button onClick={()=>setSum(sum+1)}>Increase</button> */}
      {/* <h2>{count}</h2>
        <button onClick={()=>setCount(count+1)}>Increase</button> */}

      {/* <h2>Time : {time}</h2> */}

      {/* <h2>Color changes after 3 secondds</h2> */}

      {/* <input type="text" placeholder='Enter your name' onChange={(e) => setName(e.target.value)} />
      <input type="text" placeholder='Enter your name' onChange={(e) => setRole(e.target.value)} /> */}

{/* 
      <div>
        <h2>Count: {count}</h2>
        <button onClick={() => setCount(count + 1)}>Increase</button>

        <h2>{num}</h2>
        <button onClick={()=>setNum(num+1)}>Num</button>
      </div> */}
    </div>
  )
}



