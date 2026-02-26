import logo from './logo.svg';
import './App.css';
import { useState, useEffect } from 'react';



function Header(props) {
  return (
    <header>
      <h1>{props.title}</h1>
      <p>{props.text}</p>
    </header>
  );
}

function Search(props) {
  const submit = (e) => {
    e.preventDefault();
  };
  return (
    <form onSubmit={submit}>
      <input type="search" placeholder="Choose your ingredient..." />
      <button>{props.search}</button>
    </form>
  )
}

function Main(props) {
  return (
    <main>
    </main>
  );
}


function Footer(props) {
  return (
    <footer>
      <p>{props.footer}{new Date().getFullYear()}</p>
    </footer>
  )
}

function App() {
  return (
    <div>
      <Header title="Eat Your Food" text="and like it." />
      <Search search="search" />
      <Main text="and like it."/>
      <Footer footer="Copyright ddreamwaxx " />
    </div>
  );
}

export default App;
