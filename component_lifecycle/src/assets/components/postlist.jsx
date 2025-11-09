import { Component } from "react";
import axios from "axios";


export class PostList extends Component {

    constructor() {
        super();
        this.state = { postTitle: [], isHovered: true}
    }

    componentDidMount() {

        axios.get("https://jsonplaceholder.typicode.com/posts")
            .then((response) => { const firstFive = response.data.splice(0, 5); this.setState({ postTitle: firstFive }) })
            .catch(err => console.error("Data not found", err))

        // fetch("https://jsonplaceholder.typicode.com/users")
        //         .then(data => data.json())
        //         .then(data => this.setState({postTitle:data}))
        //         .catch(err => console.error("Data not found..!!", err))
    }

    render() {

    
        const containerstyle = {
            fontFamily: "poppins,sans-serif",
            background: "linear-gradient(135deg,skyblue,yellow)",
            minHeight: "30vh",
            width: "50rem",
            display: "flex",
            flexDirection: "column",
            marginLeft: "10px",
            borderRadius: "20px",
            boxShadow: "0px 0px 10px black"
            
        }
        const cardstyle = {
            padding: "10px 0px 10px 20px ",
            lineHeight: "25px",
            marginLeft: "10px",
            cursor: "pointer"
        }



        return <>
            <div style={containerstyle} onMouseEnter={() => this.setState({ isHovered: true })} onMouseMove={() => this.setState({ isHovered: "false" })}>
                <div style={cardstyle}>
                    <h2>Post Titles:</h2>
                    <ul>
                        {this.state.postTitle.map((data, index) => <div key={index}> <li>{data.title}</li> </div>)}
                    </ul>
                </div>
            </div>
        </>
    }
}