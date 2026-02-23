import Image from "next/image";
import logo from "@/assets/images/freshcart-logo.svg";
import miniLogo from "@/assets/images/mini-logo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faInstagram,
  faPinterestP,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";
import Link from "next/link";
export default function Footer() {
  return (
    <>
      <footer className="py-5 bg-white border-t border-gray-400/10">
        <div className="container">

          <div className="grid md:grid-cols-2 xl:grid-cols-5 gap-6 py-8">
          <div className="xl:col-span-2 space-y-3">
            <Image src={logo} alt="Fresh Cart Logo" />
            <p>
              FreshCart is a versatile e-commerce platform offering a wide range
              of products, from clothing to electronics. It provides a
              user-frindly expience for seamless shopping across diverse
              categories.
            </p>
            <ul className="flex gap-4 items-center text-lg *:text-gray-500 *:hover:text-primary-600 *:transition-colors *:duration-300">
              <li>
                <a href="#">
                  <FontAwesomeIcon icon={faFacebookF} />
                </a>
              </li>
              <li>
                <a href="#">
                  <FontAwesomeIcon icon={faTwitter} />
                </a>
              </li>
              <li>
                <a href="#">
                  <FontAwesomeIcon icon={faInstagram} />
                </a>
              </li>
              <li>
                <a href="#">
                  <FontAwesomeIcon icon={faPinterestP} />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-bold text-xl mb-4">Categories</h2>
            <ul className="space-y-3 *:hover:text-primary-600 *:transition-colors *:duration-200">
              <li>
                <Link href={"#"}>Man's Fashion</Link>
              </li>
              <li>
                <Link href={"#"}>women's Fashion</Link>
              </li>
              <li>
                <Link href={"#"}>Baby & Toys</Link>
              </li>
              <li>
                <Link href={"#"}>Beauty & Health</Link>
              </li>
              <li>
                <Link href={"#"}>Electronics</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-bold text-xl mb-4">Quick Links</h2>
            <ul className="space-y-3 *:hover:text-primary-600 *:transition-colors *:duration-200">
              <li>
                <Link href={"/about"}>About Us</Link>
              </li>
              <li>
                <Link href={"/contact"}>Contact Us</Link>
              </li>
              <li>
                <Link href={"/privacy-policy"}>Privacy Policy</Link>
              </li>
              <li>
                <Link href={"/terms"}>Terms of Service</Link>
              </li>
              <li>
                <Link href={"/shipping-policy"}>Shipping Policy</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-bold text-xl mb-4">Quick Links</h2>
            <ul className="space-y-3 *:hover:text-primary-600 *:transition-colors *:duration-200">
              <li>
                <Link href={"/account"}>My Account</Link>
              </li>
              <li>
                <Link href={"/orders"}>My Orders</Link>
              </li>
              <li>
                <Link href={"/wishlist"}>Wishlist</Link>
              </li>
              <li>
                <Link href={"/return-and-refunds"}>Returns & Refunds</Link>
              </li>
              <li>
                <Link href={"/help-center"}>Help Center</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex justify-between items-center py-3 border-t border-gray-400/20">
          <p>
            &copy; {new Date().getFullYear()} FreshCart eCommerce. All rights reserved.
          </p>
          <Image src={miniLogo} alt="mini logo" className="w-8"/>
        </div>

        </div>
      </footer>
    </>
  );
}
