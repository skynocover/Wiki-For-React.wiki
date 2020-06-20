# component

> 元件必須使用大駝峰命名  
> 將重複的code取出重構(使用[props](props)重複利用)  
> 可以用class產生也能用function  
> 使用function可以節省記憶體的使用  

```js
function App() {
  return (
    <div>
      <h1>React</h1>
      <div>
        <p>React 具有以下特性：</p>
        <ul>
          <li>Virtual DOM 的機制</li>
          <li>元件化的開發</li>
        </ul>
      </div>
      <div>
        <p>三大前端框架：</p>
        <ul>
          <li>React</li>
          <li>Vue</li>
          <li>Angular</li>
        </ul>
      </div>
    </div>
  );
}
```

- 修改後

```js
function Block1() {
  return (
    <div>
      <p>React 具有以下特性：</p>
      <List1 />
    </div>
  );
}

function Block2() {
  return (
    <div>
      <p>三大前端框架</p>
      <List2 />
    </div>
  );
}

function App() {
  return (
    <div>
      <h1>React</h1>
      <Block1 />
      <Block2 />
    </div>
  );
}
```

## render

```js
const rootElement = document.getElementById("root");
ReactDOM.render(<App />, rootElement);
```

## construct

- 建立一個constructor, 必須要有super(), 若沒有super()會報錯
- 而需不需要super(props), 則看你會不會用到props
- 通常我們會在constructor內設定state初始值
- 若要改變state, 必須使用setState()
- 一定要有render