import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import { Link } from 'react-router';
import './Notfound.css';

export function Notfound({ cart }) {
  return (
    <>
      <title>404 — IndoBazar</title>
      <Header cart={cart} />
      <div className="notfound-page">
        <h1>404</h1>
        <p>Oops! This page doesn't exist.</p>
        <Link to="/" className="notfound-btn">Go back to the store</Link>
      </div>
      <Footer />
    </>
  );
}
