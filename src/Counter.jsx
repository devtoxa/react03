import { useState } from 'react'
const Counter = () => {
    const [number, setNumber] = useState(0)
    const onIncrease = () => {
        setNumber(number + 1);
    }
    const onDecrease = () => {
        setNumber(number - 1);
    }
    const onValueChange = (v) => {
        setNumber(number + v);
    }
    return (
        <div>
            <h1>Counter : {number}</h1>
            <button onClick={onIncrease}>+1</button>
            <button onClick={onDecrease}>-1</button>
            <button onClick={()=>onValueChange(2)}>증가</button>
            <button onClick={()=>onValueChange(-2)}>증가</button>
        </div>
    )
}

export default Counter;