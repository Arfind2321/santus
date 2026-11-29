import { Outlet } from 'react-router';
import './AppShell.css';
import './snow.scss';
import Logo from './logo';

function App() {
  return (
    <div className="App">
      <div className='snow'></div>
      <div className="outLet">
        <Outlet ></Outlet>
      </div>
      <Logo></Logo>
    </div>
  );
}

export default App;
