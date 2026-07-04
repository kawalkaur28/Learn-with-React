import { useState } from "react"

const App = () => {
  let [count, setCount] = useState(0)
  
  let addCount = () => {
    setCount(count=> count+1)
    setCount(count=> count+1)
    setCount(count=> count+1)
    setCount(count=> count+1)
    setCount(count=> count+1)
  }

  let removeCount = () => {
    setCount(count=> count-1)
    setCount(count=> count-1)
    setCount(count=> count-1)
    setCount(count=> count-1)
    setCount(count=> count-1)
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen gap-4">
      <h1 className="text-2xl font-bold">Counter: {count}</h1>
      <div>
        {/* <button className="btn mr-2" onClick={() => setCount(count + 1)}> Increment<span className="text-xl">+</span> </button> */}
        {/* <button className="btn" onClick={() => setCount(count - 1)}> Decrement <span className="text-xl">-</span></button> */}
        <button className="btn mr-2" onClick={addCount}> Increment<span className="text-xl">+</span> </button>
        <button className="btn" onClick={removeCount}> Decrement <span className="text-xl">-</span></button>
      </div>
    </div>
  )
}

export default App
