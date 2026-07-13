import React from 'react'
import Cardd from './Cardd'

function Products() {
    let Products = [
    {
        title: "Apple",
        price: 50,
        id: 1,
        image: "https://cdn.pixabay.com/photo/2022/10/18/12/04/apple-7530087_1280.jpg"
    },
    {
        title: "Banana",
        price: 150,
        id: 2,
        image: "https://product.hstatic.net/1000396957/product/1233_ebf16c54b9ac451197e8ace92139507f_master.jpg"
    },
    {
        title: "Orange",
        price: 120,
        id: 3,
        image: "https://seniors-guide-media.s3.amazonaws.com/wp-content/uploads/2025/02/16224538/cara-oranges-bhofack2.jpg"
    },
    {
        title: "Grape",
        price: 160,
        id: 4,
        image: "https://cdn.britannica.com/45/190245-050-CCAFE09B/grapefruits-pomelos.jpg"
    },
    {
        title: "Pear",
        price: 140,
        id: 5,
        image: "https://upload.wikimedia.org/wikipedia/commons/c/cf/Pears.jpg"
    },
    {
        title: "Peach",
        price: 170,
        id: 6,
        image: "https://cdn.agclassroom.org/media/uploads/lp790/lesson-cover-peaches-whats-all-the-fuzz-about.jpg"
    },
    {
        title: "Watermelon",
        price: 195,
        id: 7,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_73Tz-0A-KHMf-7dooTy0FcmLLUKYhpp7J4-x520AuX-r81DqBcWtfzM&s=10"
    },
    {
        title: "Melon",
        price: 199,
        id: 8,
        image: "https://www.thespruceeats.com/thmb/cPgmSUeos7VD7XfpKUNTFRt7Uvo=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-121800191-baf933eb16644a219767dfbed55fad7f.jpg"
    },
    {
        title: "Strawberry",
        price: 155,
        id: 9,
        image: "https://static0.backyardbossimages.com/wordpress/wp-content/uploads/2020/01/Depositphotos_5398699_l-2015.jpg?q=50&fit=crop&w=735&dpr=1.5"
    },
    {
        title: "Cherry",
        price: 100,
        id: 10,
        image: "https://draxe.com/wp-content/uploads/2018/11/DrAxeCherriesThumbnail.jpg"
    },
    {
        title: "Potato",
        price: 120,
        id: 11,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2yRpmLUaKWudNbU2xmr8w6t-v13Q2tlNzScD8OKb5_NDzyyVKFj-bNaer&s=10"
    },
    {
        title: "Tomato",
        price: 125,
        id: 12,
        image: "https://acquagarden.co.uk/cdn/shop/products/acquagarden-tomato-alicante-30702451785883.jpg?v=1724296507&width=1080"
    },
    {
        title: "Cucumber",
        price: 130,
        id: 13,
        image: "https://www.thedailymeal.com/img/gallery/are-cucumbers-a-fruit-if-so-what-are-pickles/l-intro-1680297622.jpg"
    },
    {
        title: "Carrot",
        price: 133,
        id: 14,
        image: "https://extension.usu.edu/nutrition/images/carrot-head.png"
    },
    {
        title: "Onion",
        price: 131,
        id: 15,
        image: "https://upload.wikimedia.org/wikipedia/commons/a/a2/Mixed_onions.jpg"
    },
]
  return (
    <div>
        <h1>Products..</h1>
        <div className='products'>
            {
                 Products.map((item)=>(
                       <Cardd key={item.id} data = {item}/>
                    ))
            }
        </div>
    </div>
  )
}
export default Products