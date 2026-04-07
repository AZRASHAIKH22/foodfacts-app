function FoodCard({ product }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "15px",
        margin: "10px",
        width: "200px",
        display: "inline-block",
        background: "#f9f9f9",
      }}
    >
      <img
        src={product.image_front_url || "https://via.placeholder.com/150"}
        alt="food"
        style={{ width: "100%", borderRadius: "10px" }}
      />

      <h3>{product.product_name || "No Name"}</h3>
      <p>{product.brands || "Unknown Brand"}</p>

      <p>Calories: {product.nutriments?.energy || "N/A"}</p>
      <p>Fat: {product.nutriments?.fat || "N/A"}</p>
      <p>Sugar: {product.nutriments?.sugars || "N/A"}</p>
    </div>
  );
}

export default FoodCard;