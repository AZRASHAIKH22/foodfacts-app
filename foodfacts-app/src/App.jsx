import { useState } from "react";
import SearchBar from "./components/SearchBar";
import FoodList from "./components/FoodList";

function App() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (query) => {
    if (!query) return;

    setLoading(true);

    try {
      const response = await fetch(
        `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&search_simple=1&json=1`
      );

      const data = await response.json();

      // Show all products (safe handling)
      const products = data.products || [];

      setResults(products);
    } catch (error) {
      console.log("Error fetching data:", error);
    }

    setLoading(false);
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>Food Facts 🍕</h1>
      <h2>My Food App</h2>

      <SearchBar onSearch={handleSearch} />

      {/* Loading state */}
      {loading && <p>Loading...</p>}

      {/* No results */}
      {!loading && results.length === 0 && (
        <p>No results found</p>
      )}

      {/* Results */}
      {!loading && results.length > 0 && (
        <FoodList products={results} />
      )}
    </div>
  );
}

export default App;