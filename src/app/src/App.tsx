//import './App.css';
import Panel from './base/panel';
import Logo from './logo';

function App() {
  return (
    <div className="App">
      <Logo></Logo>
      <header className="App-header">
        
        <Panel>
           <div>
             <p>
                Edit <code>src/App.js</code> and save to reload.
              </p>
              <a
                className="App-link"
                href="https://reactjs.org"
                target="_blank"
                rel="noopener noreferrer"
              >
                Learn React
              </a>
           </div>
        </Panel>
      </header>
    </div>
  );
}

export default App;
