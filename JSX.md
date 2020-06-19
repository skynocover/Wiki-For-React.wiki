# JSX

> JSX 語法寫起來類似 HTML 但執行前會先被 babel 轉譯為 JavaScript

```js
<div className="App">
  <h1>Hello CodeSandbox</h1>
  <h2>Start editing to see some magic happen!</h2>
</div>
```

> 經過babel轉譯如下

```js
React.createElement(
  "div",
  {
    className: "App"
  },
  React.createElement(
    "h1",
    null,
    "Hello CodeSandbox"
  ),
  React.createElement(
    "h2",
    null,
    "Start editing to see some magic happen!"
  )
);
```

## 嵌入javascript函式

> 使用{}

```js
function App() {
  const who = 'CodeSandbox';
  const title = <h1>Hello CodeSandbox</h1>;
  
  return (
    <div className="App">
      {title}
      <h1>Hello {who}</h1>
      <h2>Start editing to see some magic happen!</h2>
    </div>
  );
}
```

若為空值或bool則忽略,以下五種等價

```html
<div></div>

<div>{false}</div>

<div>{null}</div>

<div>{undefined}</div>

<div>{true}</div>
```

## 元素屬性

- JSX 屬性名稱遵守小駝峰式命名法；HTML 屬性名稱全部小寫
- JSX 屬性值用 {} 包起來；HTML 屬性值用 "" 包起來
- JSX 屬性值要給定事件發生時要執行的函式；HTML 屬性值要給定事件發生時要執行的 JavaScript 程式碼

### 駝峰命名

- html

```html
<input maxlength="20" autofocus type="password" placeholder="請輸入密碼" >
```

- javascript

> html的元素要改寫 autoFocus maxLength,其餘不用  
> class要改寫成className

```js
function App() {
  return (
    <div className="App">
      <input maxLength="20" autoFocus type="password" placeholder="請輸入密碼" />
    </div>
  );
}
```

### 執行函式

- html

```html
<div className="App">
    <button onclick="window.alert()">點我</button>
</div>
```
- js

``` JavaScript
<div className="App">
    <button onClick={function() { window.alert(); }}>點我</button>
    <button onClick={() => { window.alert(); }}>點我</button> // 如果沒有函式名稱
</div>
```

- 推薦用法

```js
const handleClick = e => {
    window.alert(e.target);
    e.preventDefault();
  };

  return (
    <div className="App">
      <button onClick={handleClick}>點我</button>
    </div>
  );
```

### 利用物件宣告的方式

```js
const attributes = {
    type: "password",
    placeholder: "請輸入密碼"
};

return (
    <div className="App">
      <input maxLength="20" autoFocus type="password" placeholder="請輸入密碼" />
      <input maxLength="20" autoFocus {...attributes} />
    </div>
);
```

## 自閉

```html
<div></div>
空值時等同
<div />

若沒有結尾標籤則必須自己加
<input />
```
