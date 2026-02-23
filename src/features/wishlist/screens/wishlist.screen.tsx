"use client";
import { useAppDispatch, useAppSelector } from "@/store/store";
import {
  faCartShopping,
  faHeart,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { toast } from "react-toastify";
import { removeProductFromWishlist } from "../server/wishlist.actions";
import { removeFromWishlist } from "@/features/wishlist/store/wishlist.slice";

export default function WishlistScreen() {
  const dispatch = useAppDispatch();

  const { count, items, error, isLoading } = useAppSelector(
    (state) => state.wishlist,
  );

  const handleRemove = async (id: string) => {
    try {
      dispatch(removeFromWishlist({ id }));
      await removeProductFromWishlist(id);
      toast.success("Product removed from wishlist");
    } catch (err) {
      toast.error("Failed to remove product");
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 py-8">
          {/* Page Header */}
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link href="/" className="hover:text-primary-600 transition">
              Home
            </Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">Wishlist</span>
          </nav>

          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                <span className="bg-red-50 text-white w-12 h-12 rounded-xl flex items-center justify-center">
                  <FontAwesomeIcon
                    icon={faHeart}
                    className="text-xl text-red-500"
                  />
                </span>
                My Wishlist
              </h1>
              <p className="text-gray-500 mt-2">
                {count} {count === 1 ? "item" : "items"} saved
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 bg-gray-50 border-b border-gray-100 text-sm font-medium text-gray-500">
            <div className="col-span-6">Product</div>
            <div className="col-span-2 text-center">Price</div>
            <div className="col-span-2 text-center">Status</div>
            <div className="col-span-2 text-center">Actions</div>
          </div>
          <div className="divide-y divide-gray-100">
            {items.map((product) => (
              <div
                key={product.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 md:px-6 md:py-5 items-center hover:bg-gray-50/50 transition-colors"
              >
                <div className="md:col-span-6 flex items-center gap-4">
                  <Link
                    href={`/products/${product.id}`}
                    className="w-20 h-20 rounded-xl bg-gray-50 border border-gray-100 overflow-hidden shrink-0"
                  >
                    <img
                      src={product.imageCover}
                      alt={product.title}
                      className="w-full h-full object-contain p-2"
                    />
                  </Link>
                  <div className="min-w-0">
                    <Link
                      href={`/products/${product.id}`}
                      className="font-medium text-gray-900 hover:text-primary-600 transition-colors line-clamp-2"
                    >
                      {product.title}
                    </Link>
                    <p className="text-sm text-gray-400 mt-1">
                      {product.category.name}
                    </p>
                  </div>
                </div>
                <div className="md:col-span-2 flex md:justify-center items-center gap-2">
                  <span className="md:hidden text-sm text-gray-500">Price</span>
                  <div className="text-right md:text-center">
                    <div className="font-semibold text-gray-900">
                      {product.price} EGP
                    </div>
                  </div>
                </div>
                <div className="md:col-span-2 flex md:justify-center">
                  <span className="md:hidden text-sm text-gray-500 mr-2">
                    Status
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-primary-50 text-primary-700">
                    <FontAwesomeIcon
                      icon={faCartShopping}
                      className="text-[10px]"
                    />
                    Saved
                  </span>
                </div>
                <div className="md:col-span-2 flex items-center gap-2 md:justify-center">
                  <button className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all bg-primary-600 text-white hover:bg-primary-700">
                    <FontAwesomeIcon
                      icon={faCartShopping}
                      className="text-xs"
                    />
                    <span className="md:hidden lg:inline">Add to Cart</span>
                  </button>
                  <button
                    onClick={() => handleRemove(product.id)}
                    className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-200 hover:bg-red-50 transition-all disabled:opacity-50"
                  >
                    <FontAwesomeIcon icon={faTrash} className="text-sm" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-8 flex items-center justify-between">
          <Link
            href={`/`}
            className="text-gray-500 hover:text-primary-600 text-sm font-medium transition-colors"
          >
            ← Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
