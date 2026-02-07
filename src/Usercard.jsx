import React from 'react'
import { Fileone } from './Fileone'

export const Usercard = ({name,age,role}) => { 



  return (
    <div>
        <h2>{name}</h2>
        <h3>Age : {age}</h3>
        <h3>Role : {role}</h3>
    


    </div>
  )
}
