import React from 'react'

function contact(props) {
    console.log (props)
  return (
    <div style={{width:"350px",height:"280px",backgroundColor:"red",border:"6px solid green "}}>unfo
        <h2>{props.name}</h2>
        <h2>{props.age}</h2>
        <img style={{width:"75%"}} src={props.image}/>
    </div>
  )
}
export default contact