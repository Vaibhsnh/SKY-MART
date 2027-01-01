import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, Trash2, ShieldCheck, Truck } from "lucide-react";
import { Link } from "react-router";

const MyCartUI = ({
  cartItems = [],
  subtotal = 0,
  shipping = 0,
  total = 0,
  onIncrease,
  onDecrease,
  onRemove,
  onCheckout,
}) => {
  const formatPrice = (price) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);

  if (cartItems.length === 0) {
    return (
      <main className="min-h-screen bg-[#090909] px-5 pt-32 pb-20 text-white">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-full border border-white/10 bg-white/[0.03]">
            <ShoppingBag size={38} strokeWidth={1} className="text-[#D5C6A1]" />
          </div>

          <p className="mb-3 text-xs uppercase tracking-[0.35em] text-[#D5C6A1]">
            Your Collection Awaits
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl">
            Your bag is <span className="italic text-[#D5C6A1]">empty.</span>
          </h1>

          <p className="mt-5 max-w-md text-sm leading-7 text-white/45">
            Looks like you haven't found your next favourite piece yet.
            Explore our collections and discover something exceptional.
          </p>

          <Link
            to="/trendora/collections"
            className="mt-9 inline-flex items-center gap-3 bg-[#D5C6A1] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-black transition hover:bg-[#e8d9b5]"
          >
            Explore Collections
            <ArrowRight size={16} />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#090909] px-5 pb-24 pt-28 text-white sm:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="mb-12 border-b border-white/10 pb-8">
          <p className="mb-3 text-xs uppercase tracking-[0.35em] text-[#D5C6A1]">
            Your Selection
          </p>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl">
              Shopping <span className="italic text-[#D5C6A1]">Bag.</span>
            </h1>

            <p className="text-sm text-white/45">
              {cartItems.length} {cartItems.length === 1 ? "item" : "items"} in your bag
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_380px] lg:gap-16">

          {/* Cart Items */}
          <section>
            <div className="mb-6 hidden grid-cols-[1fr_110px_110px] border-b border-white/10 pb-4 text-[10px] uppercase tracking-[0.2em] text-white/40 sm:grid">
              <span>Product Details</span>
              <span className="text-center">Quantity</span>
              <span className="text-right">Subtotal</span>
            </div>

            <div className="divide-y divide-white/10">
              {cartItems.map((item) => {
                const product = item.product;
                const quantity = item.quantity;

                return (
                  <article
                    key={product.id}
                    className="grid grid-cols-1 gap-5 py-7 sm:grid-cols-[1fr_110px_110px] sm:items-center"
                  >
                    {/* Product Details */}
                    <div className="flex min-w-0 gap-5">
                      <div className="h-32 w-24 shrink-0 overflow-hidden bg-[#151515] sm:h-36 sm:w-28">
                        <img
                          src={product.thumbnail}
                          alt={product.title}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="flex min-w-0 flex-col justify-center">
                        <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-[#D5C6A1]">
                          {product.category}
                        </p>

                        <h3 className="line-clamp-2 font-serif text-lg leading-snug sm:text-xl">
                          {product.title}
                        </h3>

                        <p className="mt-3 text-sm text-white/50">
                          {formatPrice(product.price)}
                        </p>

                        <button
                          onClick={() => onRemove(product.id)}
                          className="mt-4 flex w-fit items-center gap-2 text-[10px] uppercase tracking-[0.15em] text-white/40 transition hover:text-red-400"
                        >
                          <Trash2 size={13} />
                          Remove
                        </button>
                      </div>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-5 sm:justify-center">
                      <span className="text-[10px] uppercase tracking-widest text-white/40 sm:hidden">
                        Quantity
                      </span>

                      <div className="flex items-center border border-white/15">
                        <button
                          onClick={() => onDecrease(product.id)}
                          disabled={quantity <= 1}
                          className="p-2.5 text-white/60 transition hover:text-[#D5C6A1] disabled:opacity-30"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={13} />
                        </button>

                        <span className="min-w-8 text-center text-xs">
                          {quantity}
                        </span>

                        <button
                          onClick={() => onIncrease(product.id)}
                          className="p-2.5 text-white/60 transition hover:text-[#D5C6A1]"
                          aria-label="Increase quantity"
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                    </div>

                    {/* Item Total */}
                    <div className="flex items-center justify-between sm:justify-end">
                      <span className="text-[10px] uppercase tracking-widest text-white/40 sm:hidden">
                        Subtotal
                      </span>

                      <span className="text-sm font-medium">
                        {formatPrice(product.price * quantity)}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>

            <Link
              to="/collections"
              className="mt-8 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-white/50 transition hover:text-[#D5C6A1]"
            >
              <ArrowLeft size={15} />
              Continue Shopping
            </Link>
          </section>

          {/* Order Summary */}
          <aside className="h-fit border border-white/10 bg-[#101010] p-6 sm:p-8 lg:sticky lg:top-28">
            <p className="mb-2 text-[10px] uppercase tracking-[0.3em] text-[#D5C6A1]">
              Almost Yours
            </p>

            <h2 className="mb-8 font-serif text-3xl">
              Order <span className="italic text-[#D5C6A1]">Summary.</span>
            </h2>

            <div className="space-y-5 border-b border-white/10 pb-6 text-sm">
              <div className="flex justify-between text-white/55">
                <span>Subtotal</span>
                <span className="text-white">{formatPrice(subtotal)}</span>
              </div>

              <div className="flex justify-between text-white/55">
                <span>Shipping</span>
                <span className="text-white">
                  {shipping === 0 ? "Free" : formatPrice(shipping)}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between py-6">
              <span className="text-xs uppercase tracking-[0.15em]">
                Total
              </span>

              <span className="font-serif text-2xl text-[#D5C6A1]">
                {formatPrice(total)}
              </span>
            </div>

            <button
              onClick={onCheckout}
              className="flex w-full items-center justify-center gap-3 bg-[#D5C6A1] py-4 text-xs font-semibold uppercase tracking-[0.2em] text-black transition hover:bg-[#e8d9b5]"
            >
              Proceed to Checkout
              <ArrowRight size={16} />
            </button>

            <div className="mt-7 space-y-4 border-t border-white/10 pt-6">
              <div className="flex items-center gap-3 text-xs text-white/45">
                <ShieldCheck size={17} className="text-[#D5C6A1]" />
                Secure checkout experience
              </div>

              <div className="flex items-center gap-3 text-xs text-white/45">
                <Truck size={17} className="text-[#D5C6A1]" />
                Shipping calculated at checkout
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default MyCartUI;