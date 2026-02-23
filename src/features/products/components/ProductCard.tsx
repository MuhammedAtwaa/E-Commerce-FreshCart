"use client";
import { useState } from "react";
import { Product } from "../types/Products.type";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowsRotate,
  faEye,
  faPlus,
  faSpinner,
  faCheck,
} from "@fortawesome/free-solid-svg-icons";
import { faHeart as faHeartRegular } from "@fortawesome/free-regular-svg-icons";
import { faHeart as faHeartSolid } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import Rating from "@/components/ui/Rating";
import {
  addProductToCart,
  getLoggedUserCart,
} from "@/features/cart/server/cart.acions";
import { toast } from "react-toastify";
import { setCartInfo } from "@/features/cart/store/cart.slice";
import { useAppDispatch, useAppSelector } from "@/store/store";
import {
  addProductToWishlist,
  removeProductFromWishlist,
  getLoggedUserWishlist,
} from "@/features/wishlist/server/wishlist.actions";
import { setWishlistInfo } from "@/features/wishlist/store/wishlist.slice";

export default function ProductCard({ info }: { info: Product }) {
  const {
    id,
    category,
    title,
    imageCover,
    ratingsAverage,
    ratingsQuantity,
    price,
    priceAfterDiscount,
  } = info;

  const dispatch = useAppDispatch();
  const wishlist = useAppSelector((state) => state.wishlist.items || []);
  const isWishlisted = wishlist.some((item: any) => item.id === id);

  const [cartStatus, setCartStatus] = useState<"idle" | "loading" | "success">("idle");
  const [wishlistStatus, setWishlistStatus] = useState<"idle" | "loading" | "success">("idle");

  const onSale = priceAfterDiscount ? priceAfterDiscount < price : false;
  const discountPercentage = priceAfterDiscount
    ? Math.round(((price - priceAfterDiscount) / price) * 100)
    : 0;

  const handleAddToCart = async () => {
    try {
      setCartStatus("loading");
      const response = await addProductToCart({ productId: id });
      if (response.status === "success") {
        toast.success(response.message);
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

  const handleToggleWishlist = async () => {
    try {
      setWishlistStatus("loading");
      if (!isWishlisted) {
        const response = await addProductToWishlist({ productId: id });
        if (response.status === "success") {
          toast.success("Added to wishlist");
          const wishlistInfo = await getLoggedUserWishlist();
          dispatch(setWishlistInfo(wishlistInfo));
          setWishlistStatus("success");
          setTimeout(() => setWishlistStatus("idle"), 1000);
        }
      } else {
        const response = await removeProductFromWishlist(id);
        if (response.status === "success") {
          toast.success("Removed from wishlist");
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

  return (
    <div
      id="product-card"
      className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md hover:-translate-y-2 transition duration-400"
    >
      <div className="relative">
        <img
          src={imageCover}
          alt={title}
          className="w-full h-60 object-contain bg-white"
        />
        <div className="absolute top-3 left-3">
          {onSale && (
            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded">
              -{discountPercentage}%
            </span>
          )}
        </div>
        <div className="absolute top-3 right-3 flex flex-col space-y-2">
          {/* Wishlist button */}
          <button
            onClick={handleToggleWishlist}
            disabled={wishlistStatus === "loading"}
            className="bg-white h-8 w-8 rounded-full flex items-center justify-center transition disabled:opacity-70 "
          >
            {wishlistStatus === "idle" && (
              <FontAwesomeIcon
                icon={isWishlisted ? faHeartSolid : faHeartRegular}
                className={`text-lg transition ${
                  isWishlisted ? "text-red-500 " : "text-gray-600 hover:text-red-500  transition-colors duration-200"
                }`}
              />
            )}
            {wishlistStatus === "loading" && (
              <FontAwesomeIcon icon={faSpinner} spin className="text-gray-600 " />
            )}
            {wishlistStatus === "success" && (
              <FontAwesomeIcon
                icon={isWishlisted ? faHeartSolid : faHeartRegular}
                className={`text-lg transition  ${
                  isWishlisted ? "text-red-500" : "text-gray-600 "
                }`}
              />
            )}
          </button>

          <button className="bg-white h-8 w-8 rounded-full flex items-center justify-center transition text-gray-600 hover:text-primary-700 disabled:opacity-70">
            <FontAwesomeIcon icon={faArrowsRotate} />
          </button>
          <Link
            href={`/products/${info.id}`}
            className="bg-white h-8 w-8 rounded-full flex items-center justify-center transition text-gray-600 hover:text-primary-700 disabled:opacity-70"
          >
            <FontAwesomeIcon icon={faEye} />
          </Link>
        </div>
      </div>
      <div className="py-3 px-2">
        <div className="text-xs text-gray-500 mb-1">{category.name} </div>
        <h3 className="font-medium mb-1 cursor-pointer">
          <Link className="line-clamp-2" href={``}>
            {title}
          </Link>
        </h3>
        <div className="flex items-center mb-2">
          <div className="flex text-amber-400 mr-2">
            <Rating rating={ratingsAverage} />
          </div>
          <span className="text-xs text-gray-500 ">
            {ratingsAverage} ({ratingsQuantity} reviews)
          </span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-lg font-bold text-primary-600">
              {priceAfterDiscount || price} EGP
            </span>
            {onSale && (
              <span className="text-sm text-gray-500 line-through ml-2">
                {price} EGP
              </span>
            )}
          </div>
          {/* Add to Cart button */}
          <button
            onClick={handleAddToCart}
            disabled={cartStatus === "loading"}
            className="h-10 w-10 rounded-full flex items-center justify-center transition bg-primary-600 text-white hover:bg-primary-700 disabled:opacity-70"
          >
            {cartStatus === "idle" && <FontAwesomeIcon icon={faPlus} />}
            {cartStatus === "loading" && <FontAwesomeIcon icon={faSpinner} spin />}
            {cartStatus === "success" && <FontAwesomeIcon icon={faCheck} />}
          </button>
        </div>
      </div>
    </div>
  );
}