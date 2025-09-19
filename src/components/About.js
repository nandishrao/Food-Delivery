import React from "react";
import UserClass from "./UserClass";

class About extends React.Component{
    constructor(props){
        super(props)
        console.log("parent constructor")
    }
    componentDidMount(){
        console.log("parent component mounted")
    }
    render(){
        console.log("parent render")
        return(
            <div>
            <h1>hello</h1>
    
         <UserClass/>
        
        </div>
        )
    }
}
export default About