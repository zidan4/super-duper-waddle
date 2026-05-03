import logo from './logo.svg';
import Header from './Header.js';
import Content from './Content.js';
import './App.css';

function App() {

  const name = "Dave";
  const func = () => {
    return "Hello World";
  }
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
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
      <Header></Header>
      <p>{name}</p>
      <p>{func()}</p>
      <Content></Content>
      </header>
    </div>
  );
}

export default App;
