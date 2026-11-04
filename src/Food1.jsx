import './Food.css'
const Food1 = ({ id, name, picture, rating }) => {
    return (
        <div class="Food">
            <div >{id}</div>
            <div >{name}</div>
            <img src={picture} />
            <div>{rating}</div>
        </div>
    )
}
export default Food1