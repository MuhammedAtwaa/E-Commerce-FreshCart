"use client";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleDown,
  faBabyCarriage,
  faBars,
  faBolt,
  faCartShopping,
  faEllipsis,
  faMagnifyingGlass,
  faPerson,
  faPersonDress,
  faPhone,
  faRightFromBracket,
  faSuitcaseMedical,
  faUserPlus,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import {
  faAddressCard,
  faEnvelope,
  faHeart,
  faUser,
} from "@fortawesome/free-regular-svg-icons";
import { usePathname } from "next/navigation";
import Image from "next/image";
import logo from "@/assets/images/freshcart-logo.svg";
import { useState } from "react";
import { useSelector } from "react-redux";
import { AppState, useAppSelector } from "@/store/store";
import useLogout from "@/features/auth/hooks/useLogout";

export default function Navbar() {
  const { logout } = useLogout();
  const currentPath = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { numOfCartItems } = useAppSelector((state) => state.cart);

  function toggleMenu() {
    setIsMenuOpen(!isMenuOpen);
  }

  const { isAuthenticated } = useSelector(
    (appState: AppState) => appState.auth,
  );

  return (
    <>
      <header>
        <div className="container">
          {/* Top Navbar */}
          <div className="hidden lg:flex text-sm items-center justify-between border-b border-gray-300/50 py-2 ">
            <ul className="flex gap-5 items-center *:flex *:gap-2 *:items-center">
              <li>
                <FontAwesomeIcon icon={faPhone} />
                <a href="tel:+1 (800) 123-4567">+1 (800) 123-4567</a>
              </li>
              <li>
                <FontAwesomeIcon icon={faEnvelope} />
                <a href="mailto:support@freshcart.com">support@freshcart.com</a>
              </li>
            </ul>
            <ul className="flex gap-5 items-center">
              <li>
                <Link href="/track-order">Track Order</Link>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
              <li>
                <select>
                  <option>EGP</option>
                  <option>SAR</option>
                  <option>AED</option>
                </select>
              </li>
              <li>
                <select>
                  <option value="ar">العربية</option>
                  <option value="en">English</option>
                </select>
              </li>
            </ul>
          </div>

          {/* Main Navigation */}

          <nav className="flex justify-between items-center py-5 ">
            <h1>
              <Link href="/">
                <Image src={logo} alt={logo} />
              </Link>
            </h1>

            <search className="relative hidden lg:block">
              <input
                className="form-control xl:min-w-96 lg:min-w-75"
                placeholder="Search for products"
                type="text"
              />
              <FontAwesomeIcon
                className="absolute right-2 top-1/2 -translate-y-1/2"
                icon={faMagnifyingGlass}
              />
            </search>

            <ul className="hidden lg:flex gap-8 items-center">
              <li>
                <Link
                  className={`flex flex-col items-center gap-2 hover:text-primary-600 transition-colors duration-200 ${currentPath == "/wishlist" ? "text-green-400" : ""}`}
                  href="/wishlist"
                >
                  <FontAwesomeIcon className="text-xl" icon={faHeart} />
                  <span className="text-sm">Wishlist</span>
                </Link>
              </li>

              <li>
                <Link
                  className={`flex flex-col items-center gap-2 hover:text-primary-600 transition-colors duration-200 ${currentPath == "/cart" ? "text-green-400" : ""}`}
                  href="/cart"
                >
                  <div className="relative">
                    <FontAwesomeIcon
                      className="text-xl"
                      icon={faCartShopping}
                    />
                    <span className="absolute right-0 top-0 -translate-y-1/2 size-4 flex justify-center items-center rounded-full bg-primary-600 text-white text-sm">
                      {numOfCartItems}
                    </span>
                  </div>
                  <span className="text-sm">Cart</span>
                </Link>
              </li>

              <li>
                <Link
                  className={`flex flex-col items-center gap-2 hover:text-primary-600 transition-colors duration-200 ${currentPath == "/account" ? "text-green-400" : ""}`}
                  href="/account"
                >
                  <FontAwesomeIcon className="text-xl" icon={faUser} />
                  <span className="text-sm">Account</span>
                </Link>
              </li>

              {isAuthenticated ? (
                <li
                  onClick={logout}
                  className="flex flex-col items-center gap-2 cursor-pointer hover:text-primary-600 transition-colors duration-200"
                >
                  <FontAwesomeIcon
                    className="text-xl"
                    icon={faRightFromBracket}
                  />
                  <span className="text-sm">Logout</span>
                </li>
              ) : (
                <>
                  <li>
                    <Link
                      className={`flex flex-col items-center gap-2 hover:text-primary-600 transition-colors duration-200 ${currentPath == "/signup" ? "text-green-400" : ""}`}
                      href="/signup"
                    >
                      <FontAwesomeIcon className="text-xl" icon={faUserPlus} />
                      <span className="text-sm">Sign up</span>
                    </Link>
                  </li>

                  <li>
                    <Link
                      className={`flex flex-col items-center gap-2 hover:text-primary-600 transition-colors duration-200 ${currentPath == "/login" ? "text-green-400" : ""}`}
                      href="/login"
                    >
                      <FontAwesomeIcon
                        className="text-xl"
                        icon={faAddressCard}
                      />
                      <span className="text-sm">Login</span>
                    </Link>
                  </li>
                </>
              )}
            </ul>

            <button
              className="lg:hidden btn bg-primary-600 text-white"
              onClick={toggleMenu}
            >
              {isMenuOpen ? (
                <FontAwesomeIcon icon={faXmark} />
              ) : (
                <FontAwesomeIcon icon={faBars} />
              )}
            </button>
          </nav>
        </div>
        {/* Categories Navigation */}
        <nav className="hidden lg:block bg-gray-100 py-4">
          <div className="container flex gap-8 items-center">
            <div className="relative group">
              <button className="btn flex items-center gap-3 bg-primary-600 text-white hover:bg-primary-600/95">
                <FontAwesomeIcon icon={faBars} />
                <span>All Categories</span>
                <FontAwesomeIcon icon={faAngleDown} />
              </button>

              <menu className="hidden group-hover:block absolute top-10 bg-white shadow *:p-3 *:hover:bg-gray-100 rounded-lg divide-y-2 divide-gray-300/20 z-40">
                <li>
                  <Link className="flex gap-2 items-center" href="">
                    <FontAwesomeIcon
                      className="text-primary-600 text-lg"
                      icon={faPerson}
                    />
                    <span>Man's Fashion</span>
                  </Link>
                </li>
                <li>
                  <Link className="flex gap-2 items-center" href="">
                    <FontAwesomeIcon
                      className="text-primary-600 text-lg"
                      icon={faPersonDress}
                    />
                    <span>Women's Fashion</span>
                  </Link>
                </li>
                <li>
                  <Link className="flex gap-2 items-center" href="">
                    <FontAwesomeIcon
                      className="text-primary-600 text-lg"
                      icon={faBabyCarriage}
                    />
                    <span>Baby & Toys</span>
                  </Link>
                </li>
                <li>
                  <Link className="flex gap-2 items-center" href="">
                    <FontAwesomeIcon
                      className="text-primary-600 text-lg"
                      icon={faSuitcaseMedical}
                    />
                    <span>Beauty & Health</span>
                  </Link>
                </li>
                <li>
                  <Link className="flex gap-2 items-center" href="">
                    <FontAwesomeIcon
                      className="text-primary-600 text-lg"
                      icon={faBolt}
                    />
                    <span>Electronics</span>
                  </Link>
                </li>
                <li>
                  <Link className="flex gap-2 items-center" href="">
                    <FontAwesomeIcon
                      className="text-primary-600 text-lg"
                      icon={faEllipsis}
                    />
                    <span>View All Categories</span>
                  </Link>
                </li>
              </menu>
            </div>

            <ul className="flex gap-5">
              <li>
                <Link
                  className={currentPath == "/" ? "text-green-400" : ""}
                  href="/"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  className={
                    currentPath == "/recently-added" ? "text-green-400" : ""
                  }
                  href="/recently-added"
                >
                  Recently Added
                </Link>
              </li>
              <li>
                <Link
                  className={
                    currentPath == "/featured-products" ? "text-green-400" : ""
                  }
                  href="/featured-products"
                >
                  Featured Products
                </Link>
              </li>
              <li>
                <Link
                  className={currentPath == "/offers" ? "text-green-400" : ""}
                  href="/offers"
                >
                  Offers
                </Link>
              </li>
              <li>
                <Link
                  className={currentPath == "/brands" ? "text-green-400" : ""}
                  href="/brands"
                >
                  Brands
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        {/* OffCanvasa */}
        {isMenuOpen && (
          <>
            <div
              className=" background cursor-pointer fixed inset-0 z-30 bg-black/50"
              onClick={toggleMenu}
            ></div>
            <div className=" offcanvas space-y-5 fixed z-40 bg-white top-0 bottom-0 p-5 animate-slide-in">
              <div className="flex justify-between items-center border-b border-gray-300/50 pb-4">
                <Image src={logo} alt="logo" />
                <button className="btn rounded-full" onClick={toggleMenu}>
                  <FontAwesomeIcon icon={faXmark} />
                </button>
              </div>

              <search className="relative">
                <input
                  className="form-control min-w-64"
                  placeholder="Search for products"
                  type="text"
                />
                <FontAwesomeIcon
                  className="absolute right-2 top-1/2 -translate-y-1/2"
                  icon={faMagnifyingGlass}
                />
              </search>

              <div>
                <h2 className="text-xl font-bold">Main Menu</h2>

                <ul className="*:hover:bg-gray-100 transition-colors duration-200 space-y-2 mt-3">
                  <li>
                    <Link
                      className={`flex gap-2 px-2 py-3 transition-colors duration-200 ${currentPath == "/wishlist" ? "text-green-400 bg-primary-100" : ""}`}
                      href="/wishlist"
                    >
                      <FontAwesomeIcon className="text-xl" icon={faHeart} />
                      <span className="text-sm">Wishlist</span>
                    </Link>
                  </li>

                  <li>
                    <Link
                      className={`flex gap-2 px-2 py-3 transition-colors duration-200 ${currentPath == "/cart" ? "text-green-400 bg-primary-100" : ""}`}
                      href="/cart"
                    >
                      <div className="relative">
                        <FontAwesomeIcon
                          className="text-xl"
                          icon={faCartShopping}
                        />
                        <span className="absolute right-0 top-0 -translate-y-1/2 size-4 flex justify-center items-center rounded-full bg-primary-600 text-white text-sm">
                          {numOfCartItems}
                        </span>
                      </div>
                      <span className="text-sm">Cart</span>
                    </Link>
                  </li>

                  <li>
                    <Link
                      className={`flex gap-2 px-2 py-3 transition-colors duration-200 ${currentPath == "/account" ? "text-green-400 bg-primary-100" : ""}`}
                      href="/account"
                    >
                      <FontAwesomeIcon className="text-xl" icon={faUser} />
                      <span className="text-sm">Account</span>
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="border-t border-gray-300/40 pt-5">
                <h2 className="text-xl font-bold">Account</h2>
                <ul className="*:hover:bg-gray-100 transition-colors duration-200 space-y-2 mt-3">
                  {isAuthenticated ? (
                    <li
                      onClick={logout}
                      className="flex gap-2 px-2 py-3 transition-colors duration-200 cursor-pointer"
                    >
                      <FontAwesomeIcon
                        className="text-xl"
                        icon={faRightFromBracket}
                      />
                      <span className="text-sm">Logout</span>
                    </li>
                  ) : (
                    <>
                      <li>
                        <Link
                          className={`flex gap-2 px-2 py-3 transition-colors duration-200 ${currentPath == "/signup" ? "text-green-400 bg-primary-100" : ""}`}
                          href="/signup"
                        >
                          <FontAwesomeIcon
                            className="text-xl"
                            icon={faUserPlus}
                          />
                          <span className="text-sm">Sign up</span>
                        </Link>
                      </li>

                      <li>
                        <Link
                          className={`flex gap-2 px-2 py-3 transition-colors duration-200 ${currentPath == "/login" ? "text-green-400 bg-primary-100" : ""}`}
                          href="/login"
                        >
                          <FontAwesomeIcon
                            className="text-xl"
                            icon={faAddressCard}
                          />
                          <span className="text-sm">Login</span>
                        </Link>
                      </li>
                    </>
                  )}
                </ul>
              </div>
            </div>
          </>
        )}
      </header>
    </>
  );
}
