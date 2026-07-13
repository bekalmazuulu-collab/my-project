import React from 'react'
function Card({data}) {
  return (
    <div>
        <img src={data.image} alt="" />
        <h4>{data.title}</h4>
        <p>{data.price}</p>

    </div>
  )
}

export default Card