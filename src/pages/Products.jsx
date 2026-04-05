import CardComp from "../components/CardComp";
import PaginationComp from "../components/PaginationComp";
import DropdownComp from "../components/DropdownComp";
import SearchComp from "../components/SearchComp";
import SidebarComp from "../components/SidebarComp";
import CardSkeletonComp from "../components/CardSkeletonComp";
import { useEffect, useState } from "react";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [currentPage, setCurrentPage] = useState(1);
  const [postsPerPage] = useState(8);

  const lastPostIndex = currentPage * postsPerPage;
  const firstPostIndex = lastPostIndex - postsPerPage;
  const currentPosts = products.slice(firstPostIndex, lastPostIndex);

  async function getProducts(
    url = "http://makeup-api.herokuapp.com/api/v1/products.json"
  ) {
    try {
      setLoading(true);
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }
      const result = await response.json();

      setProducts(result);
      setCurrentPage(1);
    } catch (err) {
      console.error(err);
    }finally{
      setLoading(false);
    }
  }

  useEffect(() => {
    getProducts();
  }, []);


  function processSort(type) {
    let productNew = [...products];

    if (type === "harga termurah") {
      productNew.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
    } else if (type === "harga termahal") {
      productNew.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
    } else if (type === "A-Z") {
      productNew.sort((a, b) => a.name.localeCompare(b.name));
    } else if (type === "Z-A") {
      productNew.sort((a, b) => b.name.localeCompare(a.name));
    }

    setProducts(productNew);
    setCurrentPage(1);
  }

  function handleFilter(type, category) { 
    const params = new URLSearchParams(); 
    if (type) params.append("product_type", type); 
    if (category) params.append("product_category", category); 
    const url = `http://makeup-api.herokuapp.com/api/v1/products.json?${params.toString()}`; 
    getProducts(url); 
  }
  

  return (
    <div className="p-6">
      {loading ? (
        <CardSkeletonComp />
      ) : (
        <>
          <div className="flex justify-center gap-5 mt-8">
            <SearchComp />
            <DropdownComp processSort={processSort} />
          </div>

          <div className="flex gap-5 mt-5">
            <SidebarComp onFilter={handleFilter} />

            <div className="flex-1">
              {products.length === 0 ? (
                <p className="text-center mt-10">
                  Produk tidak ditemukan!!
                </p>
              ) : (
                <>
                  <CardComp data={currentPosts} />

                  <PaginationComp
                    totalPosts={products.length}
                    postsPerPage={postsPerPage}
                    currentPage={currentPage}
                    setCurrentPage={setCurrentPage}
                  />
                </>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}