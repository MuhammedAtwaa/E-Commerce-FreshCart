"use client";

import Link from "next/link";
import { Product } from "../../types/Products.type";
import Rating from "@/components/ui/Rating";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRotateLeft,
  faBolt,
  faCartShopping,
  faCheck,
  faMinus,
  faPlus,
  faShieldHalved,
  faSpinner,
  faTruckFast,
  faHeart as faHeartSolid,
} from "@fortawesome/free-solid-svg-icons";
import { faHeart as faHeartReguler } from "@fortawesome/free-regular-svg-icons";
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/image-gallery.css";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/store";
import {
  addProductToCart,
  getLoggedUserCart,
} from "@/features/cart/server/cart.acions";
import { setCartInfo } from "@/features/cart/store/cart.slice";
import { toast } from "react-toastify";
import {
  addProductToWishlist,
  getLoggedUserWishlist,
  removeProductFromWishlist,
} from "@/features/wishlist/server/wishlist.actions";
import { setWishlistInfo } from "@/features/wishlist/store/wishlist.slice";

export default function ProductInfo({ product }: { product: Product }) {
  const {
    id,
    title,
    description,
    images,
    ratingsAverage,
    ratingsQuantity,
    price,
    priceAfterDiscount,
    quantity,
    category,
    subcategory,
    brand,
  } = product;

  const dispatch = useAppDispatch();
  const onSale = priceAfterDiscount ? priceAfterDiscount < price : false;
  const discountPercentage = priceAfterDiscount
    ? Math.round(((price - priceAfterDiscount) / price) * 100)
    : 0;

  const isLowStock = quantity > 0 && quantity < 10;

  const [count, setCount] = useState(() => {
    const saved = localStorage.getItem("count");
    return saved ? JSON.parse(saved) : 1;
  });

  useEffect(() => {
    localStorage.setItem("count", JSON.stringify(count));
  }, [count]);

  const [cartStatus, setCartStatus] = useState<"idle" | "loading" | "success">(
    "idle",
  );
  const [wishlistStatus, setWishlistStatus] = useState<
    "idle" | "loading" | "success"
  >("idle");

  const wishlist = useAppSelector((state) => state.wishlist.items || []);
  const isWishlisted = wishlist.some((item: any) => item.id === id);

  const handleToggleWishlist = async () => {
    try {
      setWishlistStatus("loading");
      if (!isWishlisted) {
        const response = await addProductToWishlist({ productId: id });
        if (response.status === "success") {
          const wishlistInfo = await getLoggedUserWishlist();
          dispatch(setWishlistInfo(wishlistInfo));
          setWishlistStatus("success");
          setTimeout(() => setWishlistStatus("idle"), 1000);
        }
      } else {
        const response = await removeProductFromWishlist(id);
        if (response.status === "success") {
          const wishlistInfo = await getLoggedUserWishlist();
          dispatch(setWishlistInfo(wishlistInfo));
          setWishlistStatus("success");
          setTimeout(() => setWishlistStatus("idle"), 1000);
        }
      }
    } catch (error) {
      toast.error("failed to update wishlist");
      setWishlistStatus("idle");
    }
  };

  const handleAddToCart = async () => {
    try {
      setCartStatus("loading");
      const response = await addProductToCart({ productId: id });
      if (response.status === "success") {
        const cartInfo = await getLoggedUserCart();
        dispatch(setCartInfo(cartInfo));
        setCartStatus("success");
        setTimeout(() => setCartStatus("idle"), 1500);
      } else {
        setCartStatus("idle");
      }
    } catch (error) {
      toast.error("failed to add product to cart");
      setCartStatus("idle");
    }
  };
  return (
    <>
      <section id="product-detail" className="py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Product Images - wider layout */}
            <div id="product-images" className="lg:w-1/4">
              <div className="bg-white rounded-xl shadow-sm p-4 sticky top-4">
                <ImageGallery
                  items={images.map((image) => {
                    return {
                      original: image,
                      thumbnail: image,
                    };
                  })}
                  showFullscreenButton={false}
                  showNav={false}
                  showPlayButton={false}
                />
              </div>
            </div>
            {/* Product Info */}
            <div id="product-info" className="lg:w-3/4">
              <div className="bg-white rounded-xl shadow-sm p-6">
                {/* Category & Brand Badges */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <Link
                    href={""}
                    className="bg-primary-50 text-primary-700 text-xs px-3 py-1.5 rounded-full hover:bg-primary-100 transition"
                  >
                    {category.name}
                  </Link>
                  <span className="bg-gray-100 text-gray-700 text-xs px-3 py-1.5 rounded-full">
                    {brand.name}
                  </span>
                </div>

                {/* Title */}
                <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3">
                  {title}
                </h1>

                {/* Ratings */}
                <div className="flex items-center gap-3 mb-4">
                  <Rating rating={ratingsQuantity} />
                  <span className="text-sm text-gray-600">
                    {ratingsAverage} ({ratingsQuantity} reviwes)
                  </span>
                </div>

                {/* Price Section */}
                <div className="flex items-center flex-wrap gap-3 mb-6">
                  <span className="text-3xl font-bold text-gray-900">
                    {priceAfterDiscount || price} EGP
                  </span>
                  {onSale && (
                    <>
                      <span className="text-lg text-gray-400 line-through">
                        {price}
                      </span>
                      <span className="bg-red-500 text-white text-sm px-3 py-1 rounded-full font-medium">
                        Save {discountPercentage}%
                      </span>
                    </>
                  )}
                </div>

                {/* Stock Status */}
                <div className="flex items-center gap-2 mb-6">
                  {quantity > 0 ? (
                    <span
                      className={`flex items-center gap-1.5 text-sm  px-3 py-1.5 rounded-full bg-green-50 text-green-700`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${isLowStock ? "bg-yellow-600" : "bg-green-500"}  `}
                      ></span>
                      {isLowStock
                        ? `only ${quantity} left - order soon!`
                        : "In Stock"}
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full bg-red-50 text-red-700">
                      <span className="w-2 h-2 rounded-full bg-red-500"></span>
                      Out of Stock
                    </span>
                  )}
                </div>

                {/* Description */}

                <div className="border-t border-gray-100 pt-5 mb-6">
                  <p className="text-gray-600 leading-relaxed">{description}</p>
                </div>

                {/* Quantity Selector */}

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Quantity
                  </label>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border-2 border-gray-200 rounded-lg overflow-hidden">
                      <button
                        id="decrease-qty"
                        onClick={() => {
                          if (count > 1) setCount(count - 1);
                        }}
                        disabled={count <= 1}
                        className={`px-4 py-3 transition flex items-center justify-center
                         ${
                           count <= 1
                             ? "bg-gray-200 h-12 text-gray-400 cursor-not-allowed"
                             : "text-gray-600 h-12 hover:bg-gray-100 hover:text-primary-600"
                         }
                          `}
                      >
                        <FontAwesomeIcon icon={faMinus} />
                      </button>
                      <input
                        type="number"
                        min={1}
                        value={count}
                        onChange={(e) => {
                          setCount(+e.target.value);
                        }}
                        className="w-16 text-center border-0 focus:ring-0 focus:outline-none text-lg font-medium"
                        id="quantity"
                      />
                      <button
                        onClick={() => {
                          setCount(count + 1);
                        }}
                        id="increase-qty"
                        className="px-4 py-3 text-gray-600 hover:bg-gray-100 hover:text-primary-600 transition disabled:opacity-50"
                      >
                        <FontAwesomeIcon icon={faPlus} />
                      </button>
                    </div>
                    <span className="text-sm text-gray-500">
                      {quantity} available
                    </span>
                  </div>
                </div>

                {/* Total Price */}
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Total Price:</span>
                    <span className="text-2xl font-bold text-primary-600">
                      {count * (priceAfterDiscount || price)} EGP
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 mb-6">
                  <button
                    onClick={handleAddToCart}
                    disabled={cartStatus === "loading"}
                    className="flex-1 text-white py-3.5 px-6 rounded-xl font-medium hover:bg-primary-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary-600/25 bg-primary-600"
                  >
                    {cartStatus === "idle" && (
                      <>
                        <FontAwesomeIcon icon={faCartShopping} /> Add to Cart
                      </>
                    )}
                    {cartStatus === "loading" && (
                      <FontAwesomeIcon icon={faSpinner} spin />
                    )}
                    {cartStatus === "success" && (
                      <FontAwesomeIcon icon={faCheck} />
                    )}
                  </button>

                  <button
                    id="buy-now"
                    className="flex-1 bg-gray-900 text-white py-3.5 px-6 rounded-xl font-medium hover:bg-gray-800 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                  >
                    <FontAwesomeIcon icon={faBolt} /> Buy Now
                  </button>
                </div>

                {/* Wihlist & Share */}
                <div className="flex gap-3 mb-6">
                  <button
                    onClick={handleToggleWishlist}
                    disabled={wishlistStatus === "loading"}
                    className={`flex-1 py-3 px-4 rounded-xl font-medium transition flex items-center justify-center gap-2 ${isWishlisted ? "bg-red-50 border border-red-300 text-red-600" : "border-2 border-gray-200 text-gray-700 hover:border-primary-300 hover:text-primary-600"}`}
                  >
                    {wishlistStatus === "idle" && (
                      <>
                        <FontAwesomeIcon
                          icon={isWishlisted ? faHeartSolid : faHeartReguler}
                          className={isWishlisted ? "text-red-500" : ""}
                        />
                        {isWishlisted && "In Wishlist"}
                      </>
                    )}
                    {wishlistStatus === "loading" && (
                      <FontAwesomeIcon icon={faSpinner} spin />
                    )}
                    {wishlistStatus === "success" && (
                      <>
                        <FontAwesomeIcon
                          icon={isWishlisted ? faHeartSolid : faHeartReguler}
                          className={isWishlisted ? "text-red-500" : ""}
                        />
                        {isWishlisted && "In Wishlist"}
                      </>
                    )}
                  </button>
                </div>

                {/* Trust Badges */}
                <div className="border-t border-gray-100 pt-6">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center shrink-0">
                        <FontAwesomeIcon icon={faTruckFast} />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 text-sm">
                          Free Delivery
                        </h4>
                        <p className="text-xs text-gray-500">Orders over $50</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center shrink-0">
                        <FontAwesomeIcon icon={faArrowRotateLeft} />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 text-sm">
                          30 Days Return
                        </h4>
                        <p className="text-xs text-gray-500">Money back</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center shrink-0">
                        <FontAwesomeIcon icon={faShieldHalved} />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 text-sm">
                          Secure Payment
                        </h4>
                        <p className="text-xs text-gray-500">100% Protected</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
