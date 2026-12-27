
import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import MenPageUI from "../components/MenPageUI.jsx";

const MenPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { label: "All", value: "All" },
    { label: "Clothing", value: "mens-shirts" },
    { label: "Shoes", value: "mens-shoes" },
    { label: "Watches", value: "mens-watches" },
  ];

  const fetchMenProducts = async () => {
    try {
      const categoryEndpoints = [
        "mens-shirts",
        "mens-shoes",
        "mens-watches",
      ];

      const responses = await Promise.all(
        categoryEndpoints.map((category) =>
          axios.get(
            `https://dummyjson.com/products/category/${category}?limit=0`
          )
        )
      );

      const allProducts = responses.flatMap(
        (response) => response.data.products
      );

      setProducts(allProducts);
    } catch (error) {
      console.log("MenPageErrors->", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMenProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (activeCategory !== "All") {
      result = result.filter(
        (product) => product.category === activeCategory
      );
    }

    if (searchQuery.trim()) {
      result = result.filter((product) =>
        product.title
          .toLowerCase()
          .includes(searchQuery.toLowerCase())
      );
    }

    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, activeCategory, searchQuery, sortBy]);

  const featuredProducts = useMemo(
    () =>
      [...products]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 4),
    [products]
  );

  return (
    <MenPageUI
      products={filteredProducts}
      featuredProducts={featuredProducts}
      categories={categories}
      activeCategory={activeCategory}
      setActiveCategory={setActiveCategory}
      sortBy={sortBy}
      setSortBy={setSortBy}
      searchQuery={searchQuery}
      setSearchQuery={setSearchQuery}
      loading={loading}
    />
  );
};

export default MenPage;
