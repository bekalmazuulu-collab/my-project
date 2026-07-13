import React, { Component } from "react";
class MyComponent extends Component {
    constructor(props){
        super(props)
          this.state = {
          timer: 4
  };
  }
  handle = () => {
    this.setState({ timer: this.state.timer + 1 });
  };
  card = () => {
    if (this.state.timer > 0) {
      this.setState({ timer: this.state.timer - 1 });
    }
  };
  card1 = () => {
    this.setState({ timer: this.state.timer + 10 });
  };
  multiply = () => {
    const num = prompt("Санды киргиз:");
      this.setState({timer: this.state.timer * num});
  };
   multiply1 = () => {
    const num1 = prompt("Санды киргиз:");
      this.setState({timer: this.state.timer / num1 });
  };
  render() {
    return (
      <div>
        <h1>My Component</h1>
        <h2>{this.state.timer}</h2>

      <div className="container">
        <button onClick={this.handle}>+1</button>
        <button onClick={this.card}>-1</button>
        <button onClick={this.card1}>+10</button>

        <button onClick={this.multiply}>*</button>
        <button onClick={this.multiply1}>/</button>
      </div>
      </div>
   
    );
  }
}
export default MyComponent;








//  import React, { Component } from "react";
// class MyComponent extends Component {
//     constructor(props){
//         super(props)
//          this.state ={
//             number: 1,
//             otherNumber: 10
//          }
//   }
//   numbers = () => {
//   const temp = this.state.number
//   this.setState({number:this.state.otherNumber,otherNumber:temp})
//   }
//    numberss = () => {
//   const temp = this.state.number
//   this.setState({number:this.state.number+1})
//   }
//   reset = () => {
//     if (this.state.number > 20){
//         alert("To big")
//     }
//   this.setState({number: 1})
//   }
// render (){
//     return(
//         <div>
//             <button onClick={this.numbers}>Switch</button>
//             <button onClick={this.numberss}>+1</button>
//             <button onClick={this.reset}>Reset</button>
//             <h2>{this.state.number}</h2>
//             <h2>{this.state.otherNumber}</h2>
//         </div>
//     )
// }
// }
// export default MyComponent;
