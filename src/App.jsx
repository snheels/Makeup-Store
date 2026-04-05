import { useState } from "react";
import { useEffect } from "react";
import CardSkeletonComp from "./components/CardSkeletonComp";
import { Link } from "react-router-dom";
import CardComp from "./components/CardComp";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  async function getProducts() {
    const url = "http://makeup-api.herokuapp.com/api/v1/products.json";
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }
      const result = await response.json();
      setProducts(result.slice(0, 8));
    } catch (error) {
      console.error(error.message);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    getProducts();
  }, []);

  if (loading) {
    return <CardSkeletonComp />;
  }

  return (
    <>
      <div className="flex justify-between mb-5 mt-20 ms-5 me-5">
        <h5 className="text-xl font-bold text-[#F875AA]">Match Your Color</h5>
        <Link to="/products">
          <button className="text-body text-[#F875AA] border border-default hover:bg-neutral-secondary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary-soft shadow-xs font-medium leading-5 rounded-full text-sm px-4 py-2.5 focus:outline-none">
            Lihat Semua
          </button>
        </Link>
      </div>
      <CardComp data={products} type="product" />
    </>
  );
}

export default App;