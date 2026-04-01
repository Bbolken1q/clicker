import { useEffect, useState } from 'react'
import './App.css'
import ClickerElement from './components/cookie'
import ItemElement from './components/item'



function App() {
  const [count, setCount] = useState(0)
  const [clickValue, setClickValue] = useState(1)
  const [autoClickValue, setautoClickValue] = useState(0)

  const addScore = (score: number = 1) => {
    // TODO: implement partial
    // console.log(count)
    setCount(prev => prev + score)
  }

  useEffect(() => {
    const interval = setInterval(() => {
      addScore(autoClickValue)
      console.log(autoClickValue)
    }, 1000)

    return () => clearInterval(interval)
  }, [autoClickValue])

  return (
    <>
      <ItemElement
        name="upgrade 1"
        price={10}
        upgradeValues={{clickUpgrade: 1, autoclickUpgrade: 0}}
        priceIncreasePercentage={115}
        count={count}
        setAutoClickValue={setautoClickValue}
        setClickValue={setClickValue}
        setCount={setCount}
      />

      <ItemElement
        name="upgrade 2"
        price={1}
        upgradeValues={{clickUpgrade: 0, autoclickUpgrade: 1}}
        priceIncreasePercentage={115}
        count={count}
        setAutoClickValue={setautoClickValue}
        setClickValue={setClickValue}
        setCount={setCount}
      />
      <span>{count}</span>
      <ClickerElement onClick={() => {addScore(clickValue); console.log("acv: ", autoClickValue)}} />
    </>
  )
}

export default App
