import { useEffect, useState } from 'react';
import axios from 'axios';
import './HomePage.css';
import { Header } from '../../components/Header';
import { ProductGrid } from './ProductGrid';
import { useSearchParams } from 'react-router';



export function HomePage({ cart, loadCart }) {
    const [products, setProducts] = useState([]);
    const [searchParams] = useSearchParams();
    const search = searchParams.get('search');



    useEffect(() => {
        const getHomeData = async () => {
            const urlPath = search ? `/api/products?search=${search}` : '/api/products';
            const response = await axios.get(urlPath);
            setProducts(response.data);
        };
        getHomeData();
    }, [search]);

    return (
        <>
            <Header cart={cart} />
            <link rel="icon" type="image/svg+xml" href="/home-favicon.png" />
            <title>E-commerce project</title>


            <div className="home-page">
                <ProductGrid products={products} loadCart={loadCart} />
            </div>
        </>

    );
}