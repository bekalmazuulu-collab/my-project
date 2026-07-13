import React from 'react'
function Info(props) {
    console.log (props)
  return (
    <div class={`info ${active ? "green": "red"}`}>
        <img src={props.image}/>
        <h3>{props.name}</h3>
        <p>{props.age}</p>
    </div>
  )
}









export default Info