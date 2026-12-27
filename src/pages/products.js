import Header from "../components/header";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function Products() {
    let [products, setProducts] = useState([]);
    useEffect(() => {
        axios.get("https://dummyjson.com/products").then((R) => {
            setProducts(R.data.products);
        });
    }, []);
    return (
        <>
            <Header />
            <div className="d-flex flex-wrap justify-content-center gap-4">
                {products.map((prod) => (
                    <div className="card" key={prod.id} style={{width: "18rem"}}>
                        <div className="card-body">
                            <img src={prod.thumbnail} className="card-img-top" alt={prod.title} />
                            <h5 className="card-title">{prod.title}</h5>
                            <p className="card-text">${prod.price}</p>
                            <Link to={`/product/${prod.id}`} className="btn btn-primary"> View Details </Link>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}
