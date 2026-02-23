import {
  faShieldHalved,
  faStar,
  faTruckFast,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import reviewAuthorImg from "@/assets/images/review-author.png";

export default function SignupHero() {
  return (
    <>
      {/* Left Side */}

      <div className="space-y-8 py-10">
        <div className="welcome-msg">
          <h2 className="font-bold text-4xl">
            Welcome to <span className="text-primary-600">FreshCart</span>
          </h2>
          <p className="text-xl mt-2">
            Join thousands of happy customers who enjoy fresh groceries
            delivered right to their doorstep.
          </p>
        </div>

        <ul className="space-y-7 *:flex *:items-center *:gap-3">
          <li>
            <div className="icon size-12 rounded-full bg-primary-200 text-lg flex justify-center items-center text-primary-600">
              <FontAwesomeIcon icon={faStar} />
            </div>
            <div className="content">
              <h3 className="font-semibold">Premium Quality</h3>
              <p className="text-gray-600">
                Premium quality products sourced from trusted suppliers.
              </p>
            </div>
          </li>
          <li>
            <div className="icon size-12 rounded-full bg-primary-200 text-lg flex justify-center items-center text-primary-600">
              <FontAwesomeIcon icon={faTruckFast} />
            </div>
            <div className="content">
              <h3 className="font-semibold">Fast Delivery</h3>
              <p className="text-gray-600">
                Same-day delivery available in most areas.
              </p>
            </div>
          </li>
          <li>
            <div className="icon size-12 rounded-full bg-primary-200 text-lg flex justify-center items-center text-primary-600">
              <FontAwesomeIcon icon={faShieldHalved} />
            </div>
            <div className="content">
              <h3 className="font-semibold">Secure Shopping</h3>
              <p className="text-gray-600">
                Your data and payments are completely secure.
              </p>
            </div>
          </li>
        </ul>

        <div className="review p-5 bg-white rounded-xl shadow">
          <div className="flex items-center gap-3">
            <Image
              className="size-12 rounded-full"
              src={reviewAuthorImg}
              alt="Review Author img"
            />
            <div>
              <h3>Sarah Johnson</h3>
              <FontAwesomeIcon icon={faStar} className="text-yellow-400" />
              <FontAwesomeIcon icon={faStar} className="text-yellow-400" />
              <FontAwesomeIcon icon={faStar} className="text-yellow-400" />
              <FontAwesomeIcon icon={faStar} className="text-yellow-400" />
              <FontAwesomeIcon icon={faStar} className="text-yellow-400" />
            </div>
          </div>
          <blockquote>
            <p className="text-gray-600 italic mt-4">
              "FreshCart has transformed my shopping experience. The quality of
              the products is outstanding, and the delivery is always on time.
              Highly recommend!"
            </p>
          </blockquote>
        </div>
      </div>
    </>
  );
}
