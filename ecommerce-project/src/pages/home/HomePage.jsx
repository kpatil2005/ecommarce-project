import { useEffect , useState } from 'react';
import axios from 'axios';
import './HomePage.css';
import { Header } from '../../components/Header';
import { ProductGrid } from './ProductGrid';



export function HomePage({cart}) {
    const [products , setProducts ] = useState([]);
    
     

    useEffect(() => {
        axios.get('/api/products')
            .then((response) => {
                setProducts(response.data);
            })
       
    },[]);

    return (
        <>
            <Header cart = {cart} />
            <link rel="icon" type="image/svg+xml" href="/home-favicon.png" />
            <title>E-commerce project</title>


            <div className="home-page">
               <ProductGrid products={products}/> 
            </div>
        </>

    );
}