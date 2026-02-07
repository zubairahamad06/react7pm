import React from 'react'
import { Filetwo } from './Filetwo'
import { Usercard } from './Usercard'
import { Link } from 'react-router-dom'

export const Fileone = () => {


  const users = [
                    
    { name: "Sanjay", age: 25, role: "Developer" } ,                    
    { name: "SAnthosh", age: 23, role: "Designer" },
    { name: "Sujith", age: 24, role: "Analyst" }
  ]

  return (
    <div>
<Link to="task2">Task2</Link>

      {users.map((user,index) =>(
        <Usercard key={index} name = {user.name} age = {user.age} role = {user.role}></Usercard>
      ))}



      {/* <Filetwo name="Dinesh" age = "22" role = "Developer"></Filetwo> */}


      {/* <Usercard name = "Sanjay" age = "25" role = "Developer" ID = "0124554"></Usercard>
      <Usercard name = "Dhanush" age = "24" role = "Designer" ID = "4536125"></Usercard>
      <Usercard name = "Dinesh" age = "23" role = "Engineer" ID = "9851455"></Usercard> */}



<Filetwo color = "red"></Filetwo>
<Filetwo color = "blue"></Filetwo>
<Filetwo color = "green"></Filetwo>




    </div>
  )
}

