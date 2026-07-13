import React from 'react'
function Cardd({data}) {
  return (
    <div className='card'>
        <img src={data.image} alt="" />
        <h4>{data.title}</h4>
        <p>{data.price} KGS..</p>
    </div>
  )
}
export default Cardd