import logo from './logo.svg';
import './App.css';
import Time from './components/ex1';
import App2 from './components/ex2';
import React from 'react';
import UserList from './components/UserList';
import App1 from './context/UserContext.jsx';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <Time />
        <App2 />
        <UserList />
        <div>
          <h1>TP - Appel API avec useEffect</h1> <UserList />
        </div>
        <App1/>

      </header>
    </div>

  );
}

export default App;
