import { useState } from "react";
const InputTest = () => {
    const [txt, setTxt] = useState('')
    
    const textChange = (e) => {
        setTxt(e.target.value);
    }
    const textReset = () => {
        setTxt("");
    }
    return (
        <div>
            <input placeholder="내용입력" onChange={textChange} value={txt}/>
            <button onClick={textReset}>Reset</button >
            <div>
                <b>{txt}</b>
            </div>
        </div>
    )
}
export default InputTest