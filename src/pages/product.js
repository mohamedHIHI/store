import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import Header from "../components/header";

export default function Product() {
    let {id} = useParams();
    let [product, setProduct] = useState({});
    useEffect(() => {
        axios.get(`https://dummyjson.com/products/${id}`).then((R) => {
            setProduct(R.data);
        });
    }, []);
    return (
        <>
            <Header/>
            <div className="container mt-5">
                    <div className="card p-4">
                        <img src={product.thumbnail} alt={product.title} style={{ width: "300px" }}/>
                        <h2>{product.title}</h2>
                        <p>{product.description}</p>
                        <p><b>Price:</b> ${product.price}</p>
                        <p><b>Category:</b> {product.category}</p>
                        <p><b>Brand:</b> {product.brand}</p>
                        <p><b>Stock:</b> {product.stock}</p>
                    </div>
            </div>
        </>
    );
}
