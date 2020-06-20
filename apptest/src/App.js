import React from 'react';
import './App.css';
import InputText from './side'
import Hand from './handCard'

function List(props) {
  const { texts } = props;
   
  return (
    <ul>
      {texts.map(text => <li>{text}</li>)}
    </ul>
  );
}

function Block(props) {
  const { title, texts } = props;

  return (
    <div>
      <p>{title}</p>
      <List texts={texts} />
    </div>
  );
}

function App() {
  return (
    <div>
      <h1>React</h1>
      <Block title={"React 具有以下特性："} texts={['Virtual DOM 的機制', '元件化的開發']} />
      <Block title={"三大前端框架"} texts={['React', 'Vue', 'Angular']} />
      <Hand title={"標題"} text={'React'}/>
    </div>
  );
}


export default App;
