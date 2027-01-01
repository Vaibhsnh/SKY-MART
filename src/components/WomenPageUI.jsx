
import React, { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  SlidersHorizontal,
  X,
  Sparkles,
} from "lucide-react";

import ProductCollections from "./ProductCollections";

const WomenPageUI = ({
  products,
  featuredProducts,
  categories,
  activeCategory,
  setActiveCategory,
  sortBy,
  setSortBy,
  searchQuery,
  setSearchQuery,
  loading,
}) => {
  const [showFilters, setShowFilters] = useState(false);

  // Scroll to catalogue section
  const scrollToCatalogue = () => {
    document.getElementById("women-catalogue")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  // Select category and navigate to catalogue
  const handleCategoryClick = (category) => {
    setActiveCategory(category);
    scrollToCatalogue();
  };

  return (
    <main className="bg-[#090909] text-white">

      {/* ==================== HERO SECTION ==================== */}
      <section className="relative min-h-[650px] md:min-h-[780px] flex items-center overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1627292441194-0280c19e74e4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
          alt="Women's fashion editorial"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/35 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-black/10" />

        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 pt-20">

          <div className="max-w-2xl">

            <span className="flex items-center gap-3 text-[10px] md:text-xs uppercase tracking-[0.35em] text-[#D5C6A1] mb-7">
              <span className="w-8 h-px bg-[#D5C6A1]" />
              The Women's Collection
            </span>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[88px] leading-[0.98] font-light tracking-tight">
              Elegance in
              <br />
              every <span className="font-serif italic text-[#D5C6A1]">detail.</span>
            </h1>

            <p className="mt-7 max-w-md text-sm md:text-base leading-7 text-white/70">
              Discover thoughtfully selected pieces that celebrate
              individuality, confidence and timeless style.
            </p>

            <button
              onClick={scrollToCatalogue}
              className="group mt-10 inline-flex items-center gap-5 border border-white/60 px-7 py-4 text-[10px] uppercase tracking-[0.25em] transition-all duration-300 hover:bg-white hover:text-black"
            >
              Explore Collection
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </button>

          </div>
        </div>

        <div className="absolute bottom-12 right-8 md:right-16 hidden md:flex items-center gap-4 text-[9px] tracking-[0.3em] uppercase text-white/50">
          <span className="w-12 h-px bg-white/40" />
          Discover Your Style
        </div>
      </section>


      {/* ==================== INTRODUCTION ==================== */}
      <section className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 py-24 md:py-32">

        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-end">

          <div>
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#D5C6A1]">
              Beyond Fashion
            </span>

            <h2 className="mt-6 text-4xl md:text-6xl font-light leading-tight">
              Style that speaks.
              <br />
              <span className="font-serif italic text-[#D5C6A1]">
                Without saying a word.
              </span>
            </h2>
          </div>

          <div className="md:pb-2">
            <p className="text-sm md:text-base leading-8 text-white/50 max-w-lg">
              From effortless everyday essentials to statement-making
              accessories, explore a collection designed to make every
              moment feel a little more extraordinary.
            </p>
          </div>

        </div>
      </section>


      {/* ==================== SHOP BY CATEGORY ==================== */}
      <section className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 pb-28">

        <div className="flex items-end justify-between mb-10">

          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#D5C6A1]">
              Find Your Expression
            </span>

            <h2 className="mt-3 text-3xl md:text-4xl font-light">
              Explore Categories
            </h2>
          </div>

          <button
            onClick={() => handleCategoryClick("All")}
            className="hidden sm:flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-white/50 hover:text-[#D5C6A1] transition"
          >
            View All
            <ArrowRight size={14} />
          </button>

        </div>


        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">

          {/* Clothing */}
          <button
            onClick={() => handleCategoryClick("womens-dresses")}
            className="group text-left"
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-[#171717]">

              <img
                src="https://images.unsplash.com/photo-1539008835657-9e8e9680c956?q=85&w=900&auto=format&fit=crop"
                alt="Women's clothing"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-4 md:bottom-7 md:left-7 right-4">
                <p className="text-[9px] uppercase tracking-[0.25em] text-[#D5C6A1]">
                  01 / Apparel
                </p>

                <div className="flex items-center justify-between mt-2">
                  <h3 className="text-lg md:text-2xl font-light">
                    Clothing
                  </h3>
                  <ArrowUpRight size={17} className="text-white/70 group-hover:text-[#D5C6A1] transition" />
                </div>
              </div>

            </div>
          </button>


          {/* Shoes */}
          <button
            onClick={() => handleCategoryClick("womens-shoes")}
            className="group text-left"
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-[#171717]">

              <img
                src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=85&w=900&auto=format&fit=crop"
                alt="Women's footwear"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-4 md:bottom-7 md:left-7 right-4">
                <p className="text-[9px] uppercase tracking-[0.25em] text-[#D5C6A1]">
                  02 / Footwear
                </p>

                <div className="flex items-center justify-between mt-2">
                  <h3 className="text-lg md:text-2xl font-light">
                    Shoes
                  </h3>
                  <ArrowUpRight size={17} className="text-white/70 group-hover:text-[#D5C6A1] transition" />
                </div>
              </div>

            </div>
          </button>


          {/* Bags */}
          <button
            onClick={() => handleCategoryClick("womens-bags")}
            className="group text-left"
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-[#171717]">

              <img
                src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=85&w=900&auto=format&fit=crop"
                alt="Women's handbags"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-4 md:bottom-7 md:left-7 right-4">
                <p className="text-[9px] uppercase tracking-[0.25em] text-[#D5C6A1]">
                  03 / Accessories
                </p>

                <div className="flex items-center justify-between mt-2">
                  <h3 className="text-lg md:text-2xl font-light">
                    Bags
                  </h3>
                  <ArrowUpRight size={17} className="text-white/70 group-hover:text-[#D5C6A1] transition" />
                </div>
              </div>

            </div>
          </button>


          {/* Jewellery */}
          <button
            onClick={() => handleCategoryClick("womens-jewellery")}
            className="group text-left"
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-[#171717]">

              <img
                src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?q=85&w=900&auto=format&fit=crop"
                alt="Women's jewellery"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-4 md:bottom-7 md:left-7 right-4">
                <p className="text-[9px] uppercase tracking-[0.25em] text-[#D5C6A1]">
                  04 / Fine Details
                </p>

                <div className="flex items-center justify-between mt-2">
                  <h3 className="text-lg md:text-2xl font-light">
                    Jewellery
                  </h3>
                  <ArrowUpRight size={17} className="text-white/70 group-hover:text-[#D5C6A1] transition" />
                </div>
              </div>

            </div>
          </button>

        </div>
      </section>


      {/* ==================== EDITORIAL BANNER ==================== */}
      <section className="relative min-h-[440px] md:min-h-[550px] overflow-hidden flex items-center">

        <img
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=85&w=2000&auto=format&fit=crop"
          alt="Women's fashion editorial"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent" />

        <div className="relative z-10 max-w-[1400px] mx-auto w-full px-6 md:px-12 lg:px-20 py-20">

          <div className="max-w-xl">

            <span className="text-[10px] uppercase tracking-[0.35em] text-[#D5C6A1]">
              The Art of Dressing
            </span>

            <h2 className="mt-6 text-4xl md:text-6xl font-light leading-tight">
              Own your look.
              <br />
              <span className="font-serif italic text-[#D5C6A1]">
                Define your story.
              </span>
            </h2>

            <p className="mt-6 text-sm leading-7 text-white/65 max-w-md">
              Fashion is more than what you wear. It's the confidence
              you carry and the story you choose to tell.
            </p>

            <button
              onClick={scrollToCatalogue}
              className="group mt-9 flex items-center gap-4 text-[10px] uppercase tracking-[0.25em] border-b border-[#D5C6A1]/60 pb-3 hover:text-[#D5C6A1] transition"
            >
              Discover The Collection
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-2"
              />
            </button>

          </div>
        </div>
      </section>


      {/* ==================== FEATURED PRODUCTS ==================== */}
      <section className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 py-28">

        <div className="flex items-end justify-between mb-10">

          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#D5C6A1]">
              Handpicked For You
            </span>

            <h2 className="mt-3 text-3xl md:text-4xl font-light">
              Featured Pieces
            </h2>
          </div>

          <button
            onClick={scrollToCatalogue}
            className="hidden sm:flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-white/50 hover:text-[#D5C6A1] transition"
          >
            Explore All
            <ArrowRight size={14} />
          </button>

        </div>


        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="aspect-[3/4] bg-white/5 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredProducts.map((product) => (
              <ProductCollections
                key={product.id}
                product={product}
              />
            ))}
          </div>
        )}

      </section>


      {/* ==================== PRODUCT CATALOGUE ==================== */}
      <section
        id="women-catalogue"
        className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 py-20 border-t border-white/10"
      >

        {/* Catalogue heading */}
        <div className="mb-12">

          <span className="text-[10px] uppercase tracking-[0.3em] text-[#D5C6A1]">
            Find What Moves You
          </span>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mt-4">

            <div>
              <h2 className="text-3xl md:text-5xl font-light">
                The Collection
              </h2>

              <p className="text-sm text-white/40 mt-3">
                Discover pieces that complement your individuality.
              </p>
            </div>

            <p className="text-xs text-white/40">
              {products.length} Products
            </p>

          </div>
        </div>


        {/* Category tabs */}
        <div className="flex items-center gap-6 md:gap-9 overflow-x-auto border-b border-white/10 pb-5 mb-7 scrollbar-hide">

          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => setActiveCategory(category.value)}
              className={`shrink-0 text-[10px] md:text-xs uppercase tracking-[0.2em] transition ${
                activeCategory === category.value
                  ? "text-[#D5C6A1]"
                  : "text-white/40 hover:text-white"
              }`}
            >
              {category.label}

              {activeCategory === category.value && (
                <span className="block h-px bg-[#D5C6A1] mt-3" />
              )}
            </button>
          ))}

        </div>


        {/* Search, filters and sorting */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">

          <div className="flex items-center gap-3">

            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 border px-4 py-3 text-[10px] uppercase tracking-[0.18em] transition ${
                showFilters
                  ? "border-[#D5C6A1] text-[#D5C6A1]"
                  : "border-white/15 text-white/60 hover:border-white/40"
              }`}
            >
              {showFilters ? <X size={14} /> : <SlidersHorizontal size={14} />}
              Filters
            </button>

            <div className="flex items-center gap-2 border border-white/15 px-3 py-3 w-full sm:w-64">
              <Search size={15} className="text-white/40 shrink-0" />

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full bg-transparent outline-none text-xs text-white placeholder:text-white/30"
              />

              {searchQuery && (
                <button onClick={() => setSearchQuery("")}>
                  <X size={14} className="text-white/40 hover:text-white" />
                </button>
              )}
            </div>

          </div>


          <div className="flex items-center gap-3">

            <span className="text-[10px] uppercase tracking-[0.15em] text-white/35 whitespace-nowrap">
              Sort By
            </span>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-[#111] border border-white/15 px-4 py-3 text-xs text-white/70 outline-none w-full sm:w-auto"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>

          </div>
        </div>


        {/* Filter panel */}
        {showFilters && (
          <div className="border border-white/10 bg-white/[0.025] p-5 md:p-7 mb-8">

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">

              <div>
                <h3 className="text-sm font-medium">
                  Product Categories
                </h3>

                <p className="text-xs text-white/40 mt-2">
                  Choose a category to narrow down your collection.
                </p>
              </div>

              <button
                onClick={() => {
                  setActiveCategory("All");
                  setSearchQuery("");
                  setSortBy("featured");
                }}
                className="text-[10px] uppercase tracking-[0.2em] text-[#D5C6A1] hover:text-white transition text-left"
              >
                Reset All
              </button>

            </div>

            <div className="flex flex-wrap gap-2 mt-6">

              {categories.map((category) => (
                <button
                  key={category.value}
                  onClick={() => setActiveCategory(category.value)}
                  className={`border px-4 py-2.5 text-[10px] uppercase tracking-[0.12em] transition ${
                    activeCategory === category.value
                      ? "border-[#D5C6A1] bg-[#D5C6A1]/10 text-[#D5C6A1]"
                      : "border-white/10 text-white/50 hover:border-white/30"
                  }`}
                >
                  {category.label}
                </button>
              ))}

            </div>

          </div>
        )}


        {/* Product grid */}
        {loading ? (

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
              <div
                key={item}
                className="aspect-[3/4] bg-white/5 animate-pulse"
              />
            ))}
          </div>

        ) : products.length > 0 ? (

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {products.map((product) => (
              <ProductCollections
                key={product.id}
                product={product}
              />
            ))}
          </div>

        ) : (

          <div className="py-24 text-center border border-white/10">

            <Sparkles
              size={28}
              className="mx-auto text-[#D5C6A1] mb-5"
            />

            <h3 className="text-xl font-light">
              No Products Found
            </h3>

            <p className="text-sm text-white/40 mt-3">
              Try changing your search or selecting another category.
            </p>

            <button
              onClick={() => {
                setActiveCategory("All");
                setSearchQuery("");
                setSortBy("featured");
              }}
              className="mt-7 text-[10px] uppercase tracking-[0.2em] text-[#D5C6A1] border-b border-[#D5C6A1]/50 pb-2 hover:text-white transition"
            >
              Clear All Filters
            </button>

          </div>

        )}

      </section>


      {/* ==================== FINAL EDITORIAL SECTION ==================== */}
      <section className="relative min-h-[400px] md:min-h-[500px] overflow-hidden flex items-center justify-center text-center">

        <img
          src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=85&w=2000&auto=format&fit=crop"
          alt="Women's fashion collection"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-black/65" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/80 via-transparent to-[#090909]/40" />

        <div className="relative z-10 px-6 py-20">

          <span className="text-[10px] uppercase tracking-[0.4em] text-[#D5C6A1]">
            Trendora / Women
          </span>

          <h2 className="mt-7 text-4xl md:text-6xl font-light leading-tight">
            Be effortlessly
            <br />
            <span className="font-serif italic text-[#D5C6A1]">
              unforgettable.
            </span>
          </h2>

          <p className="mt-6 text-sm text-white/55 max-w-md mx-auto leading-7">
            Your style. Your confidence. Your story.
            Make every detail count.
          </p>

          <button
            onClick={scrollToCatalogue}
            className="mt-9 inline-flex items-center gap-4 border border-white/50 px-7 py-4 text-[10px] uppercase tracking-[0.25em] hover:bg-white hover:text-black transition-all duration-300"
          >
            Explore Now
            <ArrowUpRight size={15} />
          </button>

        </div>
      </section>

    </main>
  );
};

export default WomenPageUI;
