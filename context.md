# context

> context 可以讓我們用有別於 props 的方式來傳遞資料。

> 我們可以透過 context 決定資料要傳遞的範圍，並且在需要該份資料的元件中取得，完全不會影響中間的原件。

## 建立

- 名稱可以自由建立,通常使用大駝峰
- defaultContext為預設值

```js
const MyContext = React.createContext(defaultContext);
```

## 設定

```js
<MyContext.Provider value={contextValue}>
</MyContext.Provider>
```

## 取用

```js
const contextValue = useContext(MyContext);
```
