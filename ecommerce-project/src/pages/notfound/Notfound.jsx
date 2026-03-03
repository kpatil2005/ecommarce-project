import React from 'react'
import { Header } from '../../components/Header';
import './Notfound.css';

export function Notfound({cart}) {
    return (
       <div>
       <Header cart={cart}/>
       <p>404 page note found</p>
       </div> 
    )
}


