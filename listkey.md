# list & key

## 使用list

- javascript

```js
class App extends Component {
  state = {
    list: ['item1', 'item2', 'item3']
  }
  
  render() {
    return (
      <ul>
        {this.state.list.map(element => <li>{element}</li>)}
      </ul>
    )
  }
}
```

- html

```html
<ul>
  <li>Item1</li>
  <li>Item2</li>
  <li>Item3</li>
</ul>
```

## key

> 為了標記元件是否要重繪而設計  
> 偉每個元件設定一個key

```js
class App extends Component {
  state = {
    list: [
      {
        key: "Item1",
        value: "Item1"
      },
      {
        key: "Item2",
        value: "Item2"
      },
      {
        key: "Item3",
        value: "Item3"
      }
    ]
  };

  handleListDelete = key => {
    this.setState(prevState => ({
      list: prevState.list.filter(el => el.value !== key)
    }));
  };

  render() {
    return (
      <ul>
        {this.state.list.map(el => (
          <li key={el.key} onClick={() => this.handleListDelete(el.key)}>
            {el.value}
          </li>
        ))}
      </ul>
    );
  }
}
```


