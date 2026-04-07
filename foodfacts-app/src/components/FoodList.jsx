import FoodCard from "./FoodCard";

function FoodList({ products }) {
  return (
    <div>
      {products.map((item) => (
        <FoodCard key={item._id || item.id} product={item} />
      ))}
    </div>
  );
}

export default FoodList;