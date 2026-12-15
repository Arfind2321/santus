import { Outlet } from 'react-router';
import './AppShell.css';
import Logo from './logo';

function AppShell() {
  return (
    <div className="App">
      <div className="snow-stage" aria-hidden="true">
        <span className="flake"></span>
        <span className="flake"></span>
        <span className="flake"></span>
        <span className="flake"></span>
        <span className="flake"></span>
        <span className="flake"></span>
        <span className="flake"></span>
        <span className="flake"></span>
        <span className="flake"></span>
        <span className="flake"></span>
        <span className="flake"></span>
        <span className="flake"></span>
        <span className="flake"></span>
        <span className="flake"></span>
        <span className="flake"></span>
        <span className="flake"></span>
        <span className="flake"></span>
        <span className="flake"></span>
        <span className="flake"></span>
        <span className="flake"></span>
        <span className="flake"></span>
        <span className="flake"></span>
        <span className="flake"></span>
        <span className="flake"></span>
        <span className="flake"></span>
        <span className="flake"></span>
        <span className="flake"></span>
        <span className="flake"></span>
        <span className="flake"></span>
        <span className="flake"></span>
      </div>
      <div className="outLet">
        <Outlet ></Outlet>
      </div>
      <Logo></Logo>
    </div>
  );
}

export default AppShell;
