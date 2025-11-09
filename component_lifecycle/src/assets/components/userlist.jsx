import { Component } from "react";



export class UserList extends Component {

    constructor() {
        super();
        this.state = { users: [] }
    }
    componentDidMount() {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then(data => data.json())
            .then(data => this.setState({ users: data }))
            .catch(err => console.error("Data not found..!!", err))
    }

    render() {

        const containerstyle = {
            fontFamily: "poppins,sans-serif",
            background: "linear-gradient(135deg, #A1FFCE , #FAFFD1)",
            minHeight: "30vh",
            width:"50rem",
            display: "flex",
            flexDirection: "column",
            marginLeft:"10px",
            borderRadius:"20px",
            boxShadow:"0px 0px 10px black"
        }
        const cardstyle={
            padding:"10px 0px 10px 20px ",
            lineHeight:"25px",
            marginLeft:"10px"
        }


        return <>
            <div style={containerstyle}>
                <div style={cardstyle}>
                    <h2>Users List:</h2>
                    <ul>
                        {this.state.users.map((user, index) => <li key={index}>Name: {user.name}</li>)}
                    </ul>
                </div>
            </div>
        </>
    }
}