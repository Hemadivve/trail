import {Component} from 'react'
export default class DefaultProps extends Component{
    constructor(props){
        super(props);
    }
    static defaultProps={
        email:"princebabu@gmail.com",
        gender:"M"
    }
    render(){
        console.log(this.props);//{mobileNo:7894561237} 
        return<div>{this.props.gender}</div>
    }
}