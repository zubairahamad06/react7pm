import React from 'react'

 const Child = ({props}) => {
    console.log("Child rendered");
    
  return (
    <div>
        <button onClick={props}>Child Button</button>
    </div>
  )
}
export default React.memo(Child)
