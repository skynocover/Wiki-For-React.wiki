# hook

> 避免因為小元件而建立一個大型的component  
> 讓function可以模擬一些小功能

```js
// 閉包寫法
function counter() {
  let counter = 1
  return function() {
    return counter++
  }
}

// react 元件寫法
class App extends Component {
  state = { counter: 0 }
  
  handleClick = () => this.setState(prevState => ({ counter: prevState.counter + 1 }))
  
  render() {
    return (
      <div>
        <button onClick={this.handleClick}>計數器</button>
        <p>您點擊了{this.state.counter}次</p>
      </div>
    )
  }
}
```

## api

### useState

> 參考[state](state)

```js
import React, { useState } from 'react'

const Counter = () => {
  const [ count, setCount ] = useState(0)
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>計數器</button>
      <p>您點擊了{count}次</p>
    </div>
  )
}
```

### useEffect 

> Functional Component 可以模擬最基本的 Component life cycle

```js
import React, { useEffect } from 'react'

useEffect(() => {
  // do something
})
```

### useState + useEffect

```js
import React, { useState, useEffect }

function getTime() {
  const time = new Date()
  const hour = time.getHours()
  const minute = time.getMinutes()
  const second = time.getSeconds()
  return `${hour}：${minute}：${second}`
}

const Timer = () => {
  const [ time, setTime ] = useState('')

  useEffect(() => {
    const DateTimeNow = getTime()
    const id = setInterval(() => setTime(DateTimeNow), 1000)
    return () => clearInterval(id)
  })

  return (
    <h4>{time}</h4>
  )
}
```
