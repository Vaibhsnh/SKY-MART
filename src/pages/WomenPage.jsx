
import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import WomenPageUI from "../components/WomenPageUI";

const WomenPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [searchQuery, setSearchQuery] = useState("");

  // Available women's product categories
  const categories = [
    { label: "All", value: "All" },
    { label: "Clothing", value: "womens-dresses" },
    { label: "Shoes", value: "womens-shoes" },
    { label: "Bags", value: "womens-bags" },
    { label: "Jewellery", value: "womens-jewellery" },
    { label: "Watches", value: "womens-watches" },
  ];

  // Fetch women's fashion products
  const fetchWomenProducts = async () => {
    try {
      const categoryEndpoints = [
        "womens-dresses",
        "womens-shoes",
        "womens-bags",
        "womens-jewellery",
        "womens-watches",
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
      console.log("WomenPageErrors->", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWomenProducts();
  }, []);

  // Filter, search and sort products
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

  // Select top-rated products for the featured section
  const featuredProducts = useMemo(
    () =>
      [...products]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 4),
    [products]
  );

  return (
    <WomenPageUI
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

export default WomenPage;
