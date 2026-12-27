
import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";

const ProductCollections = ({ product }) => {
  return (
    <Link
      to={`/product/${product.id}`}
      className="group block"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-[#151515]">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/10" />

        <div className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-3 items-center justify-center rounded-full bg-[#D5C6A1] text-black opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight size={18} />
        </div>

        <span className="absolute left-3 top-3 bg-black/70 px-3 py-1.5 text-[8px] uppercase tracking-[0.2em] text-white/80">
          Trendora Edit
        </span>
      </div>

      <div className="flex items-start justify-between gap-3 pt-4">
        <div className="min-w-0">
          <p className="mb-2 text-[9px] uppercase tracking-[0.2em] text-white/35">
            {product.category.replaceAll("-", " ")}
          </p>

          <h3 className="truncate text-xs font-medium text-white/85 transition group-hover:text-[#D5C6A1] sm:text-sm">
            {product.title}
          </h3>
        </div>

        <p className="shrink-0 text-xs text-white/80">
          ${product.price}
        </p>
      </div>

      <p className="mt-2 text-[10px] text-white/35">
        ★ {product.rating} / 5
      </p>
    </Link>
  );
};

export default ProductCollections;
