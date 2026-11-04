import { useState } from 'react'
const Say = () => {
    const [message, setMessage] = useState("안녕");
    const [color, setColor] = useState('black');
    const onEnter = (m) => {
        setMessage(m);
    }
    const changeColor = (e) => {
        console.log(e.target.value)
        setColor(e.target.value);
    }
    return (
        <div>
            <div>
                입장이면 message에 반갑습니다 <br />
                퇴장이면 meesage 안녕히가세요 <br />
            </div>
            <h1 style={{ color }}>message{message}</h1>
            <button onClick={() => { onEnter("입장") }}>입장</button>
            <button onClick={() => { onEnter("퇴장") }}>퇴장</button>
            <button value="yellow" onClick={changeColor}>노랑</button>
            <button value="blue" onClick={changeColor}>파랑</button>
            <button value="black" onClick={changeColor}>검정</button>
            <button value="pink" onClick={changeColor}>핑크</button>
        </div>
    )
}
export default Say;