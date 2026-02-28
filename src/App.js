import logo from './logo.svg';
import './App.css';
import { useState, useEffect } from 'react';
import React from 'react';
import { ReactionBarSelector } from '@charkour/react-reactions';


//npm reaction bar component
const Component = (Reaction) => {
  return <ReactionBarSelector />;
};



//Header component
function Header(props) {
  return (
    <header>
      <h1>{props.title}</h1>
      <p>{props.text}</p>
    </header>
  );
}


//Search component
function Search(props) {
  const submit = (e) => {
    e.preventDefault();
  };
  return (
    <form id="search" onSubmit={submit}>
      <input type="search" placeholder="current value of..." />
      <button>{props.search}</button>
    </form>
  )
}


//Display data
function DisplayCoin(data) {
  return (
    <div>
      <h1>hello</h1>
      <button>Test</button>
    </div>
  )
}

//fetch request
function GetData() {
  const [data, setData] = useState("Bitcoin");
  useEffect(() => {
    fetch(`https://api.coinlore.net/api/tickers/?start=100&limit=100`)
    .then((response) => response.json())
    .then(setData);}, []);
    console.log(data);
    if (data)
      return (
    <DisplayCoin name={data.name} />)
}


//Footer component
function Footer(props) {
  return (
    <footer>
      <p>{props.footer}{new Date().getFullYear()}</p>
    </footer>
  )
}



//Output
function App() {
  //fetch request

  return (
    <div>
      <Header title="Current value of cryptocurrencies" text="find the value of your favorite coin" />
      <Search search="search" />
      <Footer footer=" ddreamwaxx.com © "/>
    </div>
  );
}

export default App;
