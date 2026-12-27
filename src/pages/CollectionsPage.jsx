
import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCollections from "../components/ProductCollections";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  SlidersHorizontal,
  Search,
  X,
} from "lucide-react";

const CollectionsPage = () => {
  const [productsData, setProductsData] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(true);

  
const fetchProducts = async () => {
  try {
    const categories = [
      "mens-shirts",
      "mens-shoes",
      "mens-watches",
      "womens-dresses",
      "womens-shoes",
      "womens-bags",
      "womens-jewellery",
      "womens-watches",
    ];

    const responses = await Promise.all(
      categories.map((category) =>
        axios.get(`https://dummyjson.com/products/category/${category}`)
      )
    );

    const allProducts = responses.flatMap(
      (response) => response.data.products
    );

    setProductsData(allProducts);
  } catch (error) {
    console.log("CollectionsPageErrors->", error);
  } finally {
    setLoading(false);
  }
};


  useEffect(() => {
    fetchProducts();
  }, []);

  const categories = [
    "All",
    "Mens Shirts",
    "Mens Shoes",
    "Womens Dresses",
    "Womens Shoes",
    "Womens Bags",
    "Womens Jewellery",
  ];

  const categoryMap = {
    "Mens Shirts": "mens-shirts",
    "Mens Shoes": "mens-shoes",
    "Womens Dresses": "womens-dresses",
    "Womens Shoes": "womens-shoes",
    "Womens Bags": "womens-bags",
    "Womens Jewellery": "womens-jewellery",
  };

  const filteredProducts = productsData
    .filter((product) => {
      const matchesCategory =
        activeCategory === "All" ||
        product.category === categoryMap[activeCategory];

      const matchesSearch = product.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });

  return (
    <main className="min-h-screen bg-[#090909] text-white">

      {/* EDITORIAL HERO */}
      <section className="relative h-[420px] overflow-hidden sm:h-[520px]">
        <img
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=85&w=2000"
          alt="Trendora fashion collection"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-black/20" />

        <div className="relative mx-auto flex h-full max-w-[1440px] flex-col justify-center px-6 sm:px-10 lg:px-14">
          <p className="mb-6 text-[10px] uppercase tracking-[0.4em] text-[#D5C6A1] sm:text-xs">
            Trendora / The Edit / 2026
          </p>

          <h1 className="max-w-3xl text-5xl font-light leading-[1.08] tracking-tight sm:text-7xl lg:text-8xl">
            A world of
            <br />
            <span className="font-serif italic text-[#D5C6A1]">
              possibilities.
            </span>
          </h1>

          <p className="mt-7 max-w-md text-sm leading-7 text-white/65 sm:text-base">
            Explore pieces that speak without saying a word.
            Curated styles, timeless essentials and everything in between.
          </p>

          <a
            href="#collection"
            className="mt-9 flex w-fit items-center gap-4 border-b border-white/60 pb-3 text-[10px] uppercase tracking-[0.25em] transition hover:border-[#D5C6A1] hover:text-[#D5C6A1]"
          >
            Explore the collection
            <ArrowDown size={15} />
          </a>
        </div>

        <div className="absolute bottom-8 right-8 hidden text-right sm:block">
          <p className="text-[9px] uppercase tracking-[0.3em] text-white/50">
            Curated for you
          </p>
          <p className="mt-2 font-serif text-xl italic text-white/80">
            Style is personal.
          </p>
        </div>
      </section>

      {/* COLLECTION INTRO */}
      <section
        id="collection"
        className="mx-auto max-w-[1440px] px-6 pb-10 pt-12 sm:px-10 lg:px-14 lg:pt-16"
      >
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-[9px] uppercase tracking-[0.35em] text-[#D5C6A1]">
              Discover your style
            </p>

            <h2 className="text-4xl font-light tracking-tight sm:text-5xl">
              The Collections
              <span className="font-serif italic text-[#D5C6A1]">.</span>
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-6 text-white/45">
              From everyday essentials to statement pieces,
              discover something that feels uniquely yours.
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs text-white/45">
            <span className="h-px w-8 bg-white/30" />
            {productsData.length} curated pieces
          </div>
        </div>

        {/* CATEGORY NAVIGATION */}
        <div className="flex gap-7 overflow-x-auto border-b border-white/10 py-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`shrink-0 text-[10px] uppercase tracking-[0.2em] transition ${
                activeCategory === category
                  ? "text-[#D5C6A1]"
                  : "text-white/45 hover:text-white"
              }`}
            >
              {category}
              {activeCategory === category && (
                <span className="mt-2 block h-px w-full bg-[#D5C6A1]" />
              )}
            </button>
          ))}
        </div>

        {/* FILTER AND SORT TOOLBAR */}
        <div className="flex flex-wrap items-center justify-between gap-5 py-7">
          <div className="flex items-center gap-5">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-white/70 transition hover:text-[#D5C6A1]"
            >
              <SlidersHorizontal size={15} />
              Filters
            </button>

            <span className="h-4 w-px bg-white/15" />

            <p className="text-[10px] uppercase tracking-[0.15em] text-white/35">
              Showing {filteredProducts.length} pieces
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-[10px] uppercase tracking-[0.15em] text-white/35 sm:block">
              Sort by
            </span>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border-b border-white/20 bg-transparent py-2 text-[10px] uppercase tracking-[0.15em] text-white/75 outline-none"
            >
              <option className="bg-[#111]" value="featured">Featured</option>
              <option className="bg-[#111]" value="price-low">Price: Low to High</option>
              <option className="bg-[#111]" value="price-high">Price: High to Low</option>
              <option className="bg-[#111]" value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* SEARCH */}
        <div className="mb-8 flex items-center gap-3 border-b border-white/15 pb-3">
          <Search size={16} className="text-white/40" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search the collection..."
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/30"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery("")}>
              <X size={16} className="text-white/50" />
            </button>
          )}
        </div>

        {/* OPTIONAL FILTER PANEL */}
        {showFilters && (
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border border-white/10 p-5">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/50">
                Category filter
              </p>
              <p className="mt-2 text-sm text-white/80">
                Choose a category above to refine your collection.
              </p>
            </div>

            <button
              onClick={() => {
                setActiveCategory("All");
                setSearchQuery("");
                setSortBy("featured");
              }}
              className="text-[10px] uppercase tracking-[0.2em] text-[#D5C6A1] hover:text-white"
            >
              Reset filters
            </button>
          </div>
        )}

        {/* PRODUCT GRID */}
        {loading ? (
          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
              <div key={item} className="animate-pulse">
                <div className="aspect-[3/4] bg-white/5" />
                <div className="mt-4 h-3 w-2/3 bg-white/10" />
                <div className="mt-3 h-3 w-1/3 bg-white/10" />
              </div>
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-y-14">
            {filteredProducts.map((product) => (
              <ProductCollections
                key={product.id}
                product={product}
              />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center">
            <h3 className="font-serif text-3xl italic text-white/80">
              Nothing found.
            </h3>
            <p className="mt-3 text-sm text-white/40">
              Try another search or explore a different category.
            </p>
            <button
              onClick={() => {
                setActiveCategory("All");
                setSearchQuery("");
              }}
              className="mt-7 border-b border-[#D5C6A1] pb-2 text-[10px] uppercase tracking-[0.2em] text-[#D5C6A1]"
            >
              View all products
            </button>
          </div>
        )}
      </section>

      {/* EDITORIAL PROMO */}
      <section className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-14">
        <div className="relative min-h-[340px] overflow-hidden sm:min-h-[420px]">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=85&w=1800"
            alt="Fashion store editorial"
            className="absolute inset-0 h-full w-full object-cover opacity-40"
          />

          <div className="absolute inset-0 bg-black/50" />

          <div className="relative flex min-h-[340px] flex-col items-center justify-center px-6 text-center sm:min-h-[420px]">
            <p className="text-[9px] uppercase tracking-[0.4em] text-[#D5C6A1]">
              Beyond trends
            </p>

            <h2 className="mt-6 max-w-2xl text-4xl font-light leading-tight sm:text-6xl">
              Wear what
              <br />
              <span className="font-serif italic text-[#D5C6A1]">
                feels like you.
              </span>
            </h2>

            <p className="mt-5 max-w-md text-sm leading-6 text-white/60">
              Fashion changes. Your sense of style is what makes it yours.
            </p>

            <a
              href="#collection"
              className="mt-8 flex items-center gap-4 border-b border-white/50 pb-3 text-[10px] uppercase tracking-[0.25em] transition hover:border-[#D5C6A1] hover:text-[#D5C6A1]"
            >
              Find your style
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </section>

    </main>
  );
};

export default CollectionsPage;
