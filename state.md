# state

> 內部屬性  
> 只要狀態一改變就會觸發render()  
> 因此不要在render內進行state的修改

- 使用const設定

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

- 使用constructor設定

> 使用event handler做setState

```js
class App extends Component {
  state = { time: 0 }

  constructor(props) { //初始化
    super(props);
    this.state ={ //第一種:定義內部的變數
      test:"apple",
    };
    this.handleClick = this.handleClick.bind(this) //第二種:用bind的方法將this綁定至function中
  }
  handleClick() {
    return this.setState(prevState => ({ time: ++prevState.time }))
  }

  /* 使用arrow unction就不需要使用this
  handleClick = () => (
  this.setState(prevState => ({ time: ++prevState.time }))
  )
  */
  render() {
    return (
      <div>
        <button onClick={this.handleClick}>我是按鈕</button>
        <h4>我被點擊{this.state.time}次</h4>
        <h4>{this.state.test}</h4>
      </div>
    )
  }
}
```

### eg

> 讀取輸入並輸出

```js
class InputText extends React.Component{
    constructor(props){
        super(props);
        this.state ={
            input:"",
        }
    }
   
    changetxt = (e) =>{
        this.setState(
            {input:e.target.value}
        )

        console.log(e.target.value)
        return
    }
    render(){
        return(
            <div>
                <h4>{this.state.input}</h4>
                <input type="text" onChange={this.changetxt}></input>
            </div>
        );
    }
}
export default InputText;
```

> 使用遍覽需要設定index


```js
class InputText extends React.Component{
    constructor(props){
        super(props);
        this.state ={
            input:[],
        }
    }
   
    changetxt = (e) =>{
        this.state.input.push(e.target.value);
        this.setState(
            {input:this.state.input}
        )
        console.log(e.target.value)
        return
    }
    render(){
        const data = this.state.input.map((input, index)=>{
            return <li key={index}>{input}</li> //key值設定
        })
        return(
            <div>
                <ul>
                    {data}
                </ul>
                <h4>{this.state.input}</h4>
                <input type="text" onChange={this.changetxt}></input>
            </div>
        );
    }
}
```
