import { Component } from "react";

export class ProductsList extends Component {

    constructor() {
        super();
        this.state = { users: [], products: [], category: "all" }
    }


    componentDidUpdate(preprops, prevState) {

        if (prevState.category !== this.state.category) {

            if (this.state.category === "all") {
                this.setState({ users: this.state.products })
            } else {
                const filterData = this.state.products.filter((item) => item.category === this.state.category);
                this.setState({ users: filterData })
            }

        }

    }



    // Data Fetching 
    componentDidMount() {
        fetch("https://fakestoreapi.com/products")
            .then(data => data.json())
            .then(data => this.setState({ users: data, products: data }))
            .catch(err => console.error("Data not fetched", err))
    }


    // onclick calling
    category = (value) => {
        this.setState({ category: value })
    }



    //  Drop down   
    handleSelectCategory = (event) => {
        this.setState({ category: event.target.value });
    }



    render() {
        const maindiv = {
            display: "flex",
            flexWrap: "wrap",
            gap: "50px",
            justifyContent:"space-evenly",
            textAlign:'cetnter',
            marginTop: "100px",
            backgroundColor: "brown",
            borderRadius: "20px",
            padding: "30px",
            boxShadow: "0px 00px 10px black"
        }

        const maincontainer = {
            display: "flex",
            justifyContent: "space-between",
            backgroundColor: "brown",
            height: "100px",
            alignItems: "center",
            borderRadius: "20px",
            boxShadow: "0px 00px 10px black"
        }
        const buttondiv = {
            display: "flex",
            gap: "50px",
            justifyContent: "start",
            marginLeft: "30px"
        }
        const dropdown = {
            marginRight: "50px",

        }
        const cardstyle={
            backgroundColor:"white",
            padding:"10px",
            borderRadius:"10px",
            boxShadow: "0px 00px 10px black"

        }










        return <>
            
            <div style={maincontainer}>
                <div style={buttondiv}>
                    <button onClick={() => this.category("all")} style={{ padding: '5px', borderRadius: "10px", width: "70px" }} >All</button>
                    <button onClick={() => this.category("men's clothing")} style={{ padding: '5px', borderRadius: "10px" }}>Mens Clothing</button>
                    <button onClick={() => this.category("women's clothing")} style={{ padding: '5px', borderRadius: "10px" }}>Women's Clothing</button>
                    <button onClick={() => this.category("electronics")} style={{ padding: '5px', borderRadius: "10px" }}>Electonics</button>
                    <button onClick={() => this.category("jewelery")} style={{ padding: '5px', borderRadius: "10px" }}>Jewelery</button>
                </div>
                <div style={dropdown}>
                    <select onChange={this.handleSelectCategory} style={{ padding: "5px", borderRadius: "10px" }}>
                            <option value="all">All</option>
                            <option value="men's clothing">Mens</option>
                            <option value="women's clothing">Women's</option>
                            <option value="electronics">Electronics</option>
                            <option value="jewelery">Jewelery</option>
                    </select>
                </div>

            </div>

            <div style={maindiv}>
                {this.state.users.map((product) => <div key={product.id} style={cardstyle}><img src={product.image} alt="" height="150px" width="180px"  style={{backgroundColor:"white",borderRadius:'10px',padding:"10px",boxShadow:"0px 0px 10px black",marginTop:"10px"}} />
                    <h4>Price:${product.price}</h4></div>)}
            </div>
        </>
    }
}