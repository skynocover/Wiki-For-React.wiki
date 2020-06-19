# useReducer

```js
const [state, dispatch] = useReducer(reducer, initialState);

const initialState = { //初始值
  number: 0
};

function reducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return {
        number: state.number + action.value
      }
    case 'MINUS':
      return {
        number: state.number - action.value
      }
    default:
      return state;
}

//外部可傳入的action參數
dispatch({
  type: 'ADD',
  value: 87
})

```


