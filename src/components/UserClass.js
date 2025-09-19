import React from "react"
import ReactDOM from "react-dom/client";

class UserClass extends React.Component{
    constructor (props){
        super(props)
        
        this.state={
            userinfo:{
                name: "Dummy",
                location:"default location",
            }
        }
      
        console.log("child constructor")
    } 
   async componentDidMount(){
        const data = await fetch("https://api.github.com/users/nandishrao")
        const json= await data.json()

        this.setState({
            userinfo:json,
        })

        console.log(json)
       

    }   
    render (){
         const { name , bio , id , avatar_url }=this.state.userinfo
        console.log(name)
     
                console.log("child render")
        return (<div>
            <img src={avatar_url}/>
            <h3>{ name }</h3>
            <h3>{ bio }</h3>
            <h3>{ id }</h3>
        </div>)

        
    }
}

export default UserClass
// nkn ley nan ondh dina software engineer agge agthini 
// 