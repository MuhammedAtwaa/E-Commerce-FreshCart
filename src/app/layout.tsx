import { ReactNode } from "react";
import "../styles/globals.css";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import "../lib/fontawesome";
import { Exo } from "next/font/google";
import Providers from "@/components/providers/Providers";
import { verifytoken } from "@/features/auth/server/auth.actions";
import { getLoggedUserCart } from "@/features/cart/server/cart.acions";
import { CartState } from "@/features/cart/store/cart.slice";
import StoreFeatures from "@/components/shared/StoreFeatures";
import { WishlistState } from "@/features/wishlist/store/wishlist.slice";
import { getLoggedUserWishlist } from "@/features/wishlist/server/wishlist.actions";

const exo = Exo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-exo",
});

let defualtCartState: CartState = {
  cartId: null,
  numOfCartItems: 0,
  totalCartPrice: 0,
  products: [],
  error: null,
  isLoading: false,
};

let defualtWishlistState: WishlistState = {
  items: [],
  count: 0,
  isLoading: false,
  error: null,
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const authValues = await verifytoken();

  let cartState = defualtCartState;

  if (authValues.isAuthenticated) {
    try {
      const cartResponse = await getLoggedUserCart();
      defualtCartState = {
        cartId: cartResponse.cartId,
        totalCartPrice: cartResponse.data.totalCartPrice,
        products: cartResponse.data.products,
        numOfCartItems: cartResponse.numOfCartItems,
        isLoading: false,
        error: null,
      };
    } catch (error) {
      cartState = defualtCartState;
    }
  }

  let WishlistState = defualtWishlistState;

  if (authValues.isAuthenticated) {
    try {
      const wishlistResponse = await getLoggedUserWishlist();
      defualtWishlistState = {
        items: wishlistResponse.data,
        count: wishlistResponse.count,
        isLoading: false,
        error: null,
      };
    } catch (error) {
      WishlistState = defualtWishlistState;
    }
  }

  return (
    <>
      <html lang="en">
        <body className={`${exo.className} font-medium`}>
          <Providers
            preloadedState={{
              auth: authValues,
              cart: cartState,
              wishlist: WishlistState,
            }}
          >
            <Navbar />
            {children}
            <StoreFeatures />
            <Footer />
          </Providers>
        </body>
      </html>
    </>
  );
}
