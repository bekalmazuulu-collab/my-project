import React from 'react'
import User from './User'
import Card from './Card'
function Profile() {
    let user = ["Asir", "Kutman", "Artur"]
    function Change (){
    user[1] = "Bek"
     console.log (user)
    }
    let products = [
       {
        title: "Alma",
        price: 50,
        id: 1,
        image: "https://images.stockcake.com/public/d/6/1/d614f56b-8227-4cda-a894-32f9b422bfd4_large/fresh-green-apple-stockcake.jpg"
       },
       {
        title: "orange",
        price: 120,
        id: 2,
        image: "https://www.shutterstock.com/shutterstock/photos/1928237930/display_1500/stock-photo-orange-fruit-isolate-orange-citrus-with-drops-on-white-background-whole-wet-orange-fruit-with-1928237930.jpg"
       },
       {
        title: "banana",
        price: 170,
        id: 3 ,
        image: "https://www.verywellhealth.com/thmb/PMqsavBad8jvsDFET2XIUnz6Tqw=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/VWH-GettyImages-2211234322-99156b32ce5f472099216564e9554854.jpg"
       }
    ]
  return (
    <div>Profile
        <div>
            {
                user.map((item,index)=> (
                    <User key={index} data={item}/>

                ))
            }
        </div>
            <button onClick={Change}>Change</button>

            <div>
                {
                    products.map((item)=>(
                       <Card key={item.id} data = {item}/>
                    ))
                }
            </div>
    </div>
  )
}
export default Profile