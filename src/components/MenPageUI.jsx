
import React, { useState } from "react";
import ProductCollections from "./ProductCollections";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";

const MenPageUI = ({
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

  const scrollToCatalogue = () => {
    document.getElementById("men-catalogue")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const handleCategoryClick = (category) => {
    setActiveCategory(category);
    scrollToCatalogue();
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#090909] text-white">

      {/* ==================== HERO SECTION ==================== */}
      <section className="relative min-h-[600px] overflow-hidden sm:min-h-[680px]">

        <img
          src="https://plus.unsplash.com/premium_photo-1706806943506-ab5ab9f6b45a?q=80&w=1112&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
          alt="Trendora men's fashion campaign"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/45 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-black/10" />

        <div className="relative mx-auto flex min-h-[600px] max-w-[1440px] flex-col justify-center px-6 sm:min-h-[680px] sm:px-10 lg:px-14">

          <p className="mb-7 text-[9px] uppercase tracking-[0.4em] text-[#D5C6A1] sm:text-xs">
            Trendora / Men / The Collection
          </p>

          <h1 className="max-w-3xl text-6xl font-light leading-[1.02] tracking-tight sm:text-7xl lg:text-8xl">
            Defined by
            <br />
            <span className="font-serif italic text-[#D5C6A1]">
              your style.
            </span>
          </h1>

          <p className="mt-7 max-w-md text-sm leading-7 text-white/65 sm:text-base">
            Discover a considered collection of modern essentials,
            timeless silhouettes and statement pieces.
          </p>

          <button
            onClick={scrollToCatalogue}
            className="mt-10 flex w-fit items-center gap-5 border-b border-white/50 pb-3 text-[10px] uppercase tracking-[0.25em] transition hover:border-[#D5C6A1] hover:text-[#D5C6A1]"
          >
            Explore men's collection
            <ArrowDown size={15} />
          </button>

        </div>

        <div className="absolute bottom-10 right-10 hidden text-right sm:block">
          <p className="text-[9px] uppercase tracking-[0.3em] text-white/45">
            The modern wardrobe
          </p>

          <p className="mt-2 font-serif text-2xl italic text-white/85">
            Less, but better.
          </p>
        </div>

      </section>


      {/* ==================== INTRODUCTION ==================== */}
      <section className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 lg:px-14 lg:py-24">

        <div className="grid gap-8 md:grid-cols-2 md:items-end">

          <div>
            <p className="mb-5 text-[9px] uppercase tracking-[0.35em] text-[#D5C6A1]">
              The men's edit
            </p>

            <h2 className="text-4xl font-light tracking-tight sm:text-6xl">
              Made for
              <br />
              <span className="font-serif italic text-[#D5C6A1]">
                every version of you.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-white/45 md:ml-auto">
            From everyday essentials to the details that make
            an outfit unforgettable. Explore pieces designed
            to move with your lifestyle.
          </p>

        </div>

      </section>


      {/* ==================== SHOP BY CATEGORY ==================== */}
      <section className="mx-auto max-w-[1440px] px-6 pb-20 sm:px-10 lg:px-14">

        <div className="mb-9 flex items-end justify-between">

          <div>
            <p className="mb-3 text-[9px] uppercase tracking-[0.3em] text-[#D5C6A1]">
              Find your direction
            </p>

            <h2 className="text-3xl font-light sm:text-4xl">
              Shop by category
            </h2>
          </div>

          <span className="hidden text-[10px] uppercase tracking-[0.2em] text-white/35 sm:block">
            03 Categories
          </span>

        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

          {/* CLOTHING */}
          <button
            onClick={() => handleCategoryClick("mens-shirts")}
            className="group relative h-[400px] overflow-hidden text-left sm:h-[460px]"
          >

            <img
              src="https://images.unsplash.com/photo-1617137968427-85924c800a22?q=85&w=900"
              alt="Men's clothing"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />

            <div className="absolute bottom-7 left-7">

              <p className="mb-2 text-[9px] uppercase tracking-[0.3em] text-[#D5C6A1]">
                Everyday essentials
              </p>

              <div className="flex items-center gap-5">

                <h3 className="text-3xl font-light">
                  Clothing
                </h3>

                <ArrowUpRight className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />

              </div>

            </div>

          </button>


          {/* FOOTWEAR */}
          <button
            onClick={() => handleCategoryClick("mens-shoes")}
            className="group relative h-[400px] overflow-hidden text-left sm:h-[460px]"
          >

            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=85&w=900"
              alt="Men's footwear"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />

            <div className="absolute bottom-7 left-7">

              <p className="mb-2 text-[9px] uppercase tracking-[0.3em] text-[#D5C6A1]">
                Step into your style
              </p>

              <div className="flex items-center gap-5">

                <h3 className="text-3xl font-light">
                  Footwear
                </h3>

                <ArrowUpRight className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />

              </div>

            </div>

          </button>


          {/* WATCHES */}
          <button
            onClick={() => handleCategoryClick("mens-watches")}
            className="group relative h-[400px] overflow-hidden text-left sm:h-[460px]"
          >

            <img
              src="https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=85&w=900"
              alt="Men's watches"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />

            <div className="absolute bottom-7 left-7">

              <p className="mb-2 text-[9px] uppercase tracking-[0.3em] text-[#D5C6A1]">
                The finishing touch
              </p>

              <div className="flex items-center gap-5">

                <h3 className="text-3xl font-light">
                  Watches
                </h3>

                <ArrowUpRight className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />

              </div>

            </div>

          </button>

        </div>

      </section>


      {/* ==================== EDITORIAL BANNER ==================== */}
      <section className="mx-auto max-w-[1440px] px-6 pb-24 sm:px-10 lg:px-14">

        <div className="relative min-h-[390px] overflow-hidden sm:min-h-[470px]">

          <img
            src="https://images.unsplash.com/photo-1516257984-b1b4d707412e?q=90&w=1800"
            alt="Men's contemporary fashion"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />

          <div className="relative flex min-h-[390px] max-w-xl flex-col justify-center px-7 sm:min-h-[470px] sm:px-14">

            <p className="text-[9px] uppercase tracking-[0.35em] text-[#D5C6A1]">
              The new season edit
            </p>

            <h2 className="mt-6 text-4xl font-light leading-tight sm:text-6xl">
              Elevate your
              <br />
              <span className="font-serif italic text-[#D5C6A1]">
                everyday.
              </span>
            </h2>

            <p className="mt-6 max-w-sm text-sm leading-7 text-white/55">
              The right pieces make all the difference.
              Find your next wardrobe favourites.
            </p>

            <button
              onClick={scrollToCatalogue}
              className="mt-9 flex w-fit items-center gap-4 border-b border-white/50 pb-3 text-[10px] uppercase tracking-[0.2em] transition hover:border-[#D5C6A1] hover:text-[#D5C6A1]"
            >
              Discover the edit
              <ArrowRight size={15} />
            </button>

          </div>

        </div>

      </section>


      {/* ==================== FEATURED PRODUCTS ==================== */}
      <section className="mx-auto max-w-[1440px] px-6 pb-24 sm:px-10 lg:px-14">

        <div className="mb-10 flex items-end justify-between">

          <div>
            <p className="mb-3 text-[9px] uppercase tracking-[0.3em] text-[#D5C6A1]">
              Handpicked for you
            </p>

            <h2 className="text-3xl font-light sm:text-4xl">
              The standout pieces
            </h2>
          </div>

          <button
            onClick={scrollToCatalogue}
            className="hidden items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-white/55 transition hover:text-[#D5C6A1] sm:flex"
          >
            View all
            <ArrowUpRight size={15} />
          </button>

        </div>

        {loading ? (
          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="animate-pulse">
                <div className="aspect-[3/4] bg-white/5" />
                <div className="mt-4 h-3 w-2/3 bg-white/10" />
                <div className="mt-3 h-3 w-1/3 bg-white/10" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCollections
                key={product.id}
                product={product}
              />
            ))}
          </div>
        )}

      </section>


      {/* ==================== MEN'S CATALOGUE ==================== */}
      <section
        id="men-catalogue"
        className="mx-auto max-w-[1440px] px-6 pb-24 sm:px-10 lg:px-14"
      >

        <div className="border-b border-white/10 pb-9">

          <p className="mb-4 text-[9px] uppercase tracking-[0.3em] text-[#D5C6A1]">
            Explore the collection
          </p>

          <h2 className="text-4xl font-light sm:text-5xl">
            Men's catalogue
            <span className="font-serif italic text-[#D5C6A1]">.</span>
          </h2>

          <p className="mt-4 max-w-md text-sm leading-6 text-white/40">
            A collection of pieces made to complement your
            everyday wardrobe.
          </p>

        </div>


        {/* CATEGORY NAVIGATION */}
        <div className="flex gap-7 overflow-x-auto border-b border-white/10 py-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => setActiveCategory(category.value)}
              className={`shrink-0 text-[10px] uppercase tracking-[0.2em] transition ${
                activeCategory === category.value
                  ? "text-[#D5C6A1]"
                  : "text-white/45 hover:text-white"
              }`}
            >

              {category.label}

              {activeCategory === category.value && (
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
              {products.length} products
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
              <option value="featured" className="bg-[#111]">
                Featured
              </option>

              <option value="price-low" className="bg-[#111]">
                Price: Low to High
              </option>

              <option value="price-high" className="bg-[#111]">
                Price: High to Low
              </option>

              <option value="rating" className="bg-[#111]">
                Top Rated
              </option>
            </select>

          </div>

        </div>


        {/* SEARCH */}
        <div className="mb-7 flex items-center gap-3 border-b border-white/15 pb-3">

          <Search size={16} className="text-white/40" />

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search men's collection..."
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/30"
          />

          {searchQuery && (
            <button onClick={() => setSearchQuery("")}>
              <X size={16} className="text-white/50" />
            </button>
          )}

        </div>


        {/* FILTER PANEL */}
        {showFilters && (
          <div className="mb-8 flex flex-wrap items-center justify-between gap-5 border border-white/10 p-5">

            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/60">
                Refine your selection
              </p>

              <p className="mt-2 text-xs text-white/35">
                Choose a category using the navigation above.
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
              Reset all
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

        ) : products.length > 0 ? (

          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-y-14">

            {products.map((product) => (
              <ProductCollections
                key={product.id}
                product={product}
              />
            ))}

          </div>

        ) : (

          <div className="py-24 text-center">

            <h3 className="font-serif text-3xl italic text-white/80">
              No pieces found.
            </h3>

            <p className="mt-3 text-sm text-white/40">
              Try a different search or category.
            </p>

            <button
              onClick={() => {
                setActiveCategory("All");
                setSearchQuery("");
                setSortBy("featured");
              }}
              className="mt-7 border-b border-[#D5C6A1] pb-2 text-[10px] uppercase tracking-[0.2em] text-[#D5C6A1]"
            >
              Explore all products
            </button>

          </div>

        )}

      </section>


      {/* ==================== FINAL EDITORIAL SECTION ==================== */}
      <section className="mx-auto max-w-[1440px] px-6 pb-20 sm:px-10 lg:px-14">

        <div className="relative flex min-h-[400px] items-center justify-center overflow-hidden text-center">

          <img
            src="https://images.unsplash.com/photo-1488161628813-04466f872be2?q=85&w=1800"
            alt="Men's fashion editorial"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
          />

          <div className="absolute inset-0 bg-black/55" />

          <div className="relative px-6 py-16">

            <p className="text-[9px] uppercase tracking-[0.4em] text-[#D5C6A1]">
              Your style. Your statement.
            </p>

            <h2 className="mt-6 text-4xl font-light leading-tight sm:text-6xl">
              Don't follow the
              <br />
              <span className="font-serif italic text-[#D5C6A1]">
                ordinary.
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-md text-sm leading-6 text-white/55">
              Build a wardrobe that reflects who you are,
              not just what's trending.
            </p>

            <button
              onClick={scrollToCatalogue}
              className="mt-9 inline-flex items-center gap-4 border-b border-white/50 pb-3 text-[10px] uppercase tracking-[0.25em] transition hover:border-[#D5C6A1] hover:text-[#D5C6A1]"
            >
              Explore your style
              <ArrowUpRight size={15} />
            </button>

          </div>

        </div>

      </section>

    </main>
  );
};

export default MenPageUI;
