import {
  faClock,
  faShieldHalved,
  faTruck,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import loginImqge from "@/assets/images/loginImqge.png";

export default function LoginHero() {
  return (
    <>
      {/* Left Side */}

      <div className="py-27 hidden lg:block">
        <div className="space-y-8  flex flex-col justify-center ">
          <div className="img rounded-2xl shadow ">
            <Image
              src={loginImqge}
              alt="login image"
              className="w-full h-96 object-cover rounded-2xl shadow-lg"
            />
          </div>
          <div className="content text-center space-y-4">
            <h2 className="text-3xl font-bold mb-3">
              FreshCart - Your One-Stop Shop for Fresh Products
            </h2>
            <p className="text-lg font-light">
              Join thousands of happy customers who trust FreshCart for their
              daily grocery needs
            </p>
            <div className="flex justify-center items-center gap-8 text-xs">
              <div className="flex items-center gap-1 text-gray-600 font-light text-sm">
                <div className="icon">
                  <FontAwesomeIcon
                    icon={faTruck}
                    className="text-primary-600"
                  />
                </div>
                <span>Free Delivery</span>
              </div>
              <div className="flex items-center gap-1 text-gray-600 font-light text-sm">
                <div className="icon">
                  <FontAwesomeIcon
                    icon={faShieldHalved}
                    className="text-primary-600"
                  />
                </div>
                <span>Secure Payment</span>
              </div>
              <div className="flex items-center gap-1 text-gray-600 font-light text-sm">
                <div className="icon">
                  <FontAwesomeIcon
                    icon={faClock}
                    className="text-primary-600"
                  />
                </div>
                <span>24/7 Support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
