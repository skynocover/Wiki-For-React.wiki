# useRef

> 在元件中儲存某個值，即使元件重新執行時還能保留  
> 常被使用在存取 DOM 物件

```js
const ref = React.useRef(initialValue); //設定

ref.current //取值
```

## eg

```js
fuction App() {
  const divRef = React.useRef(null);
  
  useEffect(() => {
    console.log(divRef.current);
  });
  
  return <div ref={divRef} />;
}
```