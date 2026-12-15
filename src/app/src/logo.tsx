import { Link } from 'react-router';
import './logo.css';

function Logo() {
  return (
    <Link to='/'><img src="/logo512.png" className="App-logo" alt="logo" /></Link>
  );
}

export default Logo;