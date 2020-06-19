# css

```js
import styles from './Xxx.module.scss';

function Xxx() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>css module(模組化樣式)</h1>
      <p className={styles.description}>使用 css module 讓樣式也能和元件綁在一起，封裝在各個元件內，如此元件樣式之間就不會互相汙染影響</p>
    </div>
  )
}
```