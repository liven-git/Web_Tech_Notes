import React, { useEffect, useState } from "react";

function Example() {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);

  const productsPerPage = 10;

  useEffect(() => {
    const controller = new AbortController();
    const skip = (currentPage - 1) * productsPerPage;

    fetch(
      `https://dummyjson.com/products?limit=${productsPerPage}&skip=${skip}`,
      { signal: controller.signal }
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        setProducts(data.products ?? []);
        setTotalProducts(data.total ?? 0);
      })
      .catch((error) => {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      });

    return () => controller.abort();
  }, [currentPage]);

  const totalPages = Math.max(1, Math.ceil(totalProducts / productsPerPage));

  return (
    <>
      <h3>All products</h3>
      {products.map((product) => (
        <div
          key={product.id}
          style={{ border: "1px solid", padding: "10px", marginBottom: "8px" }}
        >
          <p>{product.title}</p>
          <p>${product.price}</p>
        </div>
      ))}

      <button
        type="button"
        disabled={currentPage <= 1}
        onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
      >
        Previous
      </button>

      <span>
        {" "}
        Page {currentPage} of {totalPages}{" "}
      </span>

      <button
        type="button"
        disabled={currentPage >= totalPages}
        onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
      >
        Next
      </button>
    </>
  );
}

export default Example;