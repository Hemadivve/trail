import { Component } from "react";
// import { hotelCards } from "../../data";
 export class FoodCards extends Component{
    constructor(props){
        super(props);
    }
    render(){
        console.log(this.props);
        return <div id="hotelCards" style={{border:"2px solid gray",boxShadow:"inset 0px 0px 10px gray,inset 0px 0px 20px gray,inset 0px 0px 30px gray,inset 0px 0px 40px gray"}}>
            <h1>{this.props.title}</h1>
            <img src={this.props.src} 
                alt={this.props.title}  
                style={{width:"200px"}} 
            />
            <p>{this.description}</p>
        </div>
    }
}
export default FoodCards;