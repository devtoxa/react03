import { useState } from "react";
const InputSample = () => {
    const [data, setData] = useState({ name: '', nickname: '', phone: '' })
    const onChangeData = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value
        });
    }
    const onResetData = () => {
        setData({
            name: '',
            nickname: '',
            phone: ''
        })
    }
    return (
        <div>
            <h3>InputSample</h3>
            <input name="name" placeholder="이름" value={data.name} onChange={onChangeData} />
            <input name="nickname" placeholder="닉네임" value={data.nickname} onChange={onChangeData} />
            <input name="phone" placeholder="전화번호" value={data.phone} onChange={onChangeData} />
            <button onClick={onResetData}>reset</button>
            <div>
                <b>나의 소개</b> <br />
                이름:  {data.name} <br />
                닉네임: {data.nickname}<br />
                전화번호  {data.phone}    <br />
            </div>
        </div>



    )
}
export default InputSample