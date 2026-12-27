
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router";

// Category data
const categories = [
  {
    name: "Men",
    path: "/trendora/men",
    image:
      "https://images.unsplash.com/photo-1614252368727-99517bc90d7b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    name: "Women",
    path: "/trendora/women",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    name: "Collections",
    path: "/trendora/collections",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=700",
  },
  {
    name: "Accessories",
    path: "/accessories",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
  },
];

// Featured product data
const products = [
  {
    id: 1,
    name: "Essential Hoodie",
    description: "Everyday Essential",
    price: "₹2,499",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=700",
  },
  {
    id: 2,
    name: "Classic Tee",
    description: "Minimal & Versatile",
    price: "₹1,299",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700",
  },
  {
    id: 3,
    name: "Urban Trousers",
    description: "Built for Movement",
    price: "₹2,199",
    image:
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=700",
  },
  {
    id: 4,
    name: "Classic Cap",
    description: "Subtle Statement",
    price: "₹999",
    image:
      "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=700",
  },
];

const HomePage = () => {
  return (
    <div className="overflow-hidden bg-[#090909] text-white">

      {/* ================= HERO SECTION ================= */}

      <section className="relative mx-auto flex min-h-[520px] max-w-[1440px] items-center overflow-hidden px-6 py-16 sm:px-10 lg:min-h-[590px] lg:px-14">

        {/* Hero Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=1800"
            alt="Trendora fashion collection"
            className="h-full w-full object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090909] via-[#090909]/75 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/70 via-transparent to-[#090909]/20" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-xl">

          <p className="mb-5 text-[10px] tracking-[0.45em] text-white/70">
            THE NEW COLLECTION
          </p>

          <h1 className="text-5xl font-light leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            Wear Your
            <br />
            <span className="font-serif italic">Own Story.</span>
          </h1>

          <p className="mt-6 max-w-sm text-sm leading-6 text-white/65">
            Redefine your everyday style with timeless essentials.
            Designed for comfort, made for expression.
          </p>

          <Link
            to="/trendora/collections"
            className="mt-8 inline-flex items-center gap-5 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-black transition-all duration-300 hover:bg-white/80"
          >
            Explore Collection
            <ArrowRight size={17} />
          </Link>

          {/* Hero Highlights */}
          <div className="mt-16 flex flex-wrap gap-7 border-t border-white/20 pt-5 sm:gap-10">

            <div>
              <p className="text-xs">Premium Quality</p>
              <p className="mt-1 text-[11px] text-white/45">
                Crafted with care
              </p>
            </div>

            <div className="border-l border-white/20 pl-6">
              <p className="text-xs">Modern Design</p>
              <p className="mt-1 text-[11px] text-white/45">
                Made for everyday
              </p>
            </div>

            <div className="border-l border-white/20 pl-6">
              <p className="text-xs">Timeless Style</p>
              <p className="mt-1 text-[11px] text-white/45">
                Beyond trends
              </p>
            </div>

          </div>
        </div>

        {/* Hero Side Text */}
        <div className="absolute bottom-12 right-12 hidden max-w-[130px] lg:block">
          <p className="font-serif text-2xl italic leading-tight text-white/70">
            Style
            <br />
            Without
            <br />
            Limits.
          </p>
          <div className="mt-5 h-px w-10 bg-white/60" />
        </div>

      </section>


      {/* ================= CATEGORY SECTION ================= */}

      <section className="mx-auto max-w-[1440px] px-6 py-14 sm:px-10 lg:px-14">

        <div className="mb-7 flex items-end justify-between">

          <div>
            <p className="mb-2 text-[10px] tracking-[0.4em] text-white/50">
              DISCOVER YOUR STYLE
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl">
              Shop by Category
            </h2>
          </div>

          <Link
            to="/trendora/collections"
            className="hidden items-center gap-2 text-xs text-white/75 transition-colors hover:text-white sm:flex"
          >
            View All
            <ArrowRight size={15} />
          </Link>

        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">

          {categories.map((category) => (
            <Link
              key={category.name}
              to={category.path}
              className="group relative h-[210px] overflow-hidden rounded-md border border-white/10 sm:h-[280px] lg:h-[300px]"
            >

              <img
                src={category.image}
                alt={category.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

              <div className="absolute bottom-5 left-4 flex w-[calc(100%-32px)] items-center justify-between sm:bottom-6 sm:left-5 sm:w-[calc(100%-40px)]">

                <h3 className="text-base font-medium sm:text-lg">
                  {category.name}
                </h3>

                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/70 transition-all duration-300 group-hover:bg-white group-hover:text-black">
                  <ArrowUpRight size={16} />
                </span>

              </div>

            </Link>
          ))}

        </div>

      </section>


      {/* ================= EDITORIAL SECTION ================= */}

      <section className="grid border-y border-white/10 lg:grid-cols-2">

        {/* Editorial Image */}
        <div className="relative min-h-[350px] overflow-hidden sm:min-h-[440px]">

          <img
            src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1200"
            alt="Premium clothing fabric"
            className="absolute inset-0 h-full w-full object-cover opacity-70"
          />

          <div className="absolute inset-0 bg-black/35" />

          <div className="absolute bottom-10 left-7 max-w-md sm:bottom-14 sm:left-14">

            <p className="mb-4 text-[10px] tracking-[0.4em] text-white/60">
              THE TRENDORA PHILOSOPHY
            </p>

            <h2 className="font-serif text-5xl leading-[1.05] sm:text-6xl">
              Details
              <br />
              Make the
              <br />
              Difference.
            </h2>

            <Link
              to="/trendora/collections"
              className="mt-7 inline-flex items-center gap-4 rounded-full bg-white px-6 py-3 text-xs font-medium text-black transition-colors hover:bg-white/80"
            >
              Discover More
              <ArrowRight size={16} />
            </Link>

          </div>
        </div>

        {/* Editorial Content */}
        <div className="relative flex min-h-[350px] items-center justify-center overflow-hidden bg-[#111111] p-8 sm:min-h-[440px]">

          <img
            src="https://images.unsplash.com/photo-1551232864-3f0890e580d9?w=1000"
            alt="Minimal fashion collection"
            className="absolute inset-0 h-full w-full object-cover opacity-45"
          />

          <div className="absolute inset-0 bg-black/30" />

          <div className="relative max-w-sm text-center">

            <p className="font-serif text-5xl italic leading-tight sm:text-6xl">
              Less,
              <br />
              But Better.
            </p>

            <p className="mx-auto mt-6 max-w-xs text-xs leading-6 text-white/65">
              We believe great style isn't about having more.
              It's about choosing better.
            </p>

            <div className="mx-auto mt-7 h-px w-12 bg-white/60" />

          </div>

        </div>

      </section>


      {/* ================= FEATURED PRODUCTS ================= */}

      <section className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 lg:px-14">

        <div className="mb-8 flex items-end justify-between">

          <div>
            <p className="mb-2 text-[10px] tracking-[0.4em] text-white/50">
              HANDPICKED FOR YOU
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl">
              Featured Products
            </h2>
          </div>

          <Link
            to="/trendora/collections"
            className="flex items-center gap-2 text-xs text-white/75 transition-colors hover:text-white"
          >
            View All
            <ArrowRight size={15} />
          </Link>

        </div>

        <div className="grid grid-cols-2 gap-x-3 gap-y-8 lg:grid-cols-4 lg:gap-5">

          {products.map((product) => (
            <div key={product.id} className="group">

              {/* Product Image */}
              <Link
                to={`/product/${product.id}`}
                className="relative block aspect-[4/5] overflow-hidden rounded-md bg-[#171717]"
              >

                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <span className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/70 bg-black/20 transition-all duration-300 group-hover:bg-white group-hover:text-black">
                  <ArrowUpRight size={17} />
                </span>

              </Link>

              {/* Product Details */}
              <div className="mt-4 flex items-start justify-between gap-2">

                <div>
                  <Link
                    to={`/product/${product.id}`}
                    className="text-sm font-medium transition-colors hover:text-white/60"
                  >
                    {product.name}
                  </Link>

                  <p className="mt-1 text-[11px] text-white/45">
                    {product.description}
                  </p>

                  <p className="mt-2 text-sm font-medium">
                    {product.price}
                  </p>
                </div>

                <Link
                  to={`/product/${product.id}`}
                  aria-label={`View ${product.name}`}
                  className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/50 transition-all hover:bg-white hover:text-black"
                >
                  <ArrowUpRight size={15} />
                </Link>

              </div>

            </div>
          ))}

        </div>

      </section>


      {/* ================= BRAND STATEMENT ================= */}

      <section className="relative flex min-h-[320px] items-center justify-center overflow-hidden border-y border-white/10 px-6 py-20 text-center">

        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1400"
          alt="Trendora fashion statement"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />

        <div className="absolute inset-0 bg-[#090909]/65" />

        <div className="relative max-w-2xl">

          <p className="mb-5 text-[10px] tracking-[0.5em] text-white/50">
            MORE THAN JUST FASHION
          </p>

          <h2 className="font-serif text-4xl leading-tight sm:text-6xl">
            Be Yourself.
            <br />
            <span className="italic text-white/55">
              Wear It Proudly.
            </span>
          </h2>

          <Link
            to="/trendora/collections"
            className="mt-8 inline-flex items-center gap-3 border-b border-white/70 pb-2 text-xs tracking-wider transition-colors hover:text-white/60"
          >
            FIND YOUR STYLE
            <ArrowRight size={15} />
          </Link>

        </div>

      </section>


      {/* ================= FOOTER ================= */}

      <footer className="mx-auto max-w-[1440px] px-6 pb-7 pt-14 sm:px-10 lg:px-14">

        <div className="grid grid-cols-2 gap-10 border-b border-white/10 pb-12 md:grid-cols-4 lg:grid-cols-5">

          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">

            <Link
              to="/"
              className="text-xl font-semibold tracking-[0.3em]"
            >
              TRENDORA
            </Link>

            <p className="mt-4 font-serif text-lg italic text-white/55">
              Define Your
              <br />
              Own Style.
            </p>

          </div>

          {/* Shop */}
          <div>
            <h3 className="mb-5 text-sm font-medium">Shop</h3>

            <div className="flex flex-col gap-3 text-xs text-white/50">
              <Link to="/trendora/men" className="hover:text-white">Men</Link>
              <Link to="/trendora/women" className="hover:text-white">Women</Link>
              <Link to="/trendora/collections" className="hover:text-white">Collections</Link>
              <Link to="/trendora/accessories" className="hover:text-white">Accessories</Link>
            </div>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-5 text-sm font-medium">Support</h3>

            <div className="flex flex-col gap-3 text-xs text-white/50">
              <Link to="/shipping" className="hover:text-white">Shipping</Link>
              <Link to="/returns" className="hover:text-white">Returns</Link>
              <Link to="/size-guide" className="hover:text-white">Size Guide</Link>
              <Link to="/faq" className="hover:text-white">FAQ</Link>
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-5 text-sm font-medium">Company</h3>

            <div className="flex flex-col gap-3 text-xs text-white/50">
              <Link to="/about" className="hover:text-white">Our Story</Link>
              <Link to="/contact" className="hover:text-white">Contact</Link>
              <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-white">Terms</Link>
            </div>
          </div>

          {/* Newsletter */}
          <div className="col-span-2 lg:col-span-1">

            <h3 className="mb-3 text-sm font-medium">
              Join Our Community
            </h3>

            <p className="mb-4 text-xs leading-5 text-white/50">
              Get updates on new collections and exclusive offers.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex items-center rounded-full border border-white/20 bg-white/5 p-1"
            >

              <input
                type="email"
                placeholder="Your email address"
                aria-label="Email address"
                required
                className="min-w-0 flex-1 bg-transparent px-3 py-2 text-xs outline-none placeholder:text-white/35"
              />

              <button
                type="submit"
                aria-label="Subscribe"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-black transition-colors hover:bg-white/70"
              >
                <ArrowRight size={17} />
              </button>

            </form>

          </div>

        </div>

        {/* Copyright */}
        <div className="flex flex-col justify-between gap-4 pt-6 text-[10px] text-white/40 sm:flex-row sm:items-center">

          <p>© 2026 Trendora. All rights reserved.</p>

          <p>Designed for everyday expression.</p>

        </div>

      </footer>

    </div>
  );
};

export default HomePage;
