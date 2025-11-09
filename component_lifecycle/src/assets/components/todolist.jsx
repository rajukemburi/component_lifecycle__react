import { Component } from "react";


export class TodoList extends Component {

    constructor() {
        super();
        this.state = { todo: [], Loading: true }
    }



    componentDidMount() {
        fetch("https://jsonplaceholder.typicode.com/todos")
            .then(data => data.json())
            .then(data => {
                setTimeout(() => {
                    { const firstFive = data.splice(0, 5); this.setState({ todo: firstFive, Loading: false }) }
                }, 2000);
            })
            .catch(err => console.error("Data not fetched", err))
    }


    render() {


        const maindivstyle = {
            fontFamily: "poppins,sans-serif",
            background: "linear-gradient(135deg,#BB377D,#FBD3E9)",
            minHeight: "30vh",
            width: "50rem",
            display: "flex",
            flexDirection: "column",
            marginLeft: "10px",
            borderRadius: "20px",
            boxShadow: "0px 0px 10px black",
            transition:"all 0.3s ease"
        }
        const childdivstyle = {
            padding: "10px 0px 10px 20px ",
            lineHeight: "25px",
            marginLeft: "10px"
        }
        const loadingstyle = {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginTop: "40px"

        }




        return <>
            <div style={maindivstyle}>
                <div style={childdivstyle}>
                    {this.state.Loading ? <div style={loadingstyle}><img src="https://media.tenor.com/kMCwoAD4RNAAAAAj/loading-gif-loading.gif" alt="" height="50px" width="50px" /> <h2 style={{marginLeft:"12px"}}>loading...</h2> </div> : <div> <h2>ToDo:</h2>
                        <ul>
                            {this.state.todo.map((value) => <div key={value.id}> <li>{value.title}</li> </div>)}
                        </ul>
                    </div>}
                </div>
            </div>
        </>
    }
}