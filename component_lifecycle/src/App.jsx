import { Component } from "react";
import {UserList} from "./assets/components/userlist";
import {TodoList} from "./assets/components/todolist";
import { PostList } from "./assets/components/PostList";
import {ProductsList} from "./assets/components/updating"

export class App extends Component {
  render() {
    return <>

      <div style={{display:'flex',flexDirection:'column',gap:"40px",alignItems:"center",cursor:'pointer',marginTop:"30px"}}>
        {/* <div> <h1 style={{textAlign:"center ",color:"blue"}}>ComponentDidMount()...!!</h1></div> */}
        <div ><UserList /></div>
        <div><TodoList /></div>
        <div><PostList /></div>
        <div><ProductsList/></div>

        
        
        
      </div>

    </>
  }
}