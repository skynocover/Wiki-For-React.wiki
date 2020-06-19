# state

> 元件的內部狀態

- 設定

```js
const [狀態名稱, 更新狀態的函式名稱] = React.useState(狀態的初始值);
```

eg:

```js
function App() {
  const [number, setNumber] = React.useState(0); 
  //const [number, setNumber] = React.useState(() => 1 + 2 + 3); 也可以用function
  
  return (
    <div>
      <p>{number} 個人說讚</p>
      認同請按讚加分享 <button onClick={() => setNumber(number + 1)}>讚</button>
    </div>
  );
}
```