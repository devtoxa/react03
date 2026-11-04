import './Food.css'
const Food = ({ food }) => {
    return (
        <div class="Food">
            <div class="id">{food.id}</div>
            <div class="name">{food.name}</div>
            <img class="image" src={food.image} />
            <div class="rating">{food.rating}</div>
        </div>
    )
}
export default Food