
import './App.css'
import MyComponent from './About'
import Contact from './Contact'
import Info from './Info'
function App() {
  let  title = "Alma"
  return (
    <>
     <div>
      <h2 style={{color:"red"}}>{title}</h2>
      {/* <MyComponent></MyComponent> */}
     <div className='container'>
      <Info name = "Haski" age={10} image="" active={true}></Info>
      <Info name = "Bars" age={15} image="" active={false}></Info>
      <Info name = "Cat" age={8} image="" active={true}></Info>
      {/* <Contact name="Asir" age={17} image="https://cameralabs.org/media/lab15/sentybr/15/57_035fbc82bcb76ce3ae74aa164f47b30a.jpg"></Contact>
      <Contact name="Bek"  age={19} image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSakMR7SzPcNXN-vN-OVJfaY4tADxfFkrLLXxfwj1RwUw&s"></Contact> */}
     </div>
     </div>
    </>
  )
} 
export default App
