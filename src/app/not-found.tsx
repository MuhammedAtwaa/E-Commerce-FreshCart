import {
  faAppleWhole,
  faCarrot,
  faCartShopping,
  faHouse,
  faLemon,
  faSeedling,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#fafbfc] flex items-center justify-center px-4 pt-16 pb-10 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[10%] left-[5%] text-green-200 text-4xl animate-float6">
          <FontAwesomeIcon icon={faAppleWhole} />
        </div>
        <div className="absolute top-[20%] right-[10%] text-green-200 text-3xl animate-float8">
          <FontAwesomeIcon icon={faCarrot} />
        </div>
        <div className="absolute bottom-[25%] left-[8%] text-green-200 text-3xl animate-float7">
          <FontAwesomeIcon icon={faLemon} />
        </div>
        <div className="absolute bottom-[15%] right-[15%] text-green-200 text-4xl animate-float9">
          <FontAwesomeIcon icon={faSeedling} />
        </div>
        <div className="absolute top-[50%] left-[15%] text-green-100 text-2xl animate-float6">
          <FontAwesomeIcon icon={faAppleWhole} />
        </div>
        <div className="absolute bottom-[40%] right-[15%] text-green-100 text-2xl animate-float9">
          <FontAwesomeIcon icon={faCarrot} />
        </div>
        <div className="absolute top-0 right-0 w-125 h-125 bg-linear-to-bl from-primary-100/40 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-100 h-100 bg-linear-to-tr from-primary-100/30 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-xl w-full">
        <div className="flex justify-center mb-10">
          <div className="relative">
            <div className="absolute inset-0 w-64 h-52 sm:w-72 sm:h-60 bg-primary-100/50 rounded-4xl blur-2xl"></div>
            <div className="relative w-64 h-52 sm:w-72 sm:h-60">
              <div className="absolute inset-x-0 top-4 mx-auto w-52 h-40 sm:w-60 sm:h-44 bg-white rounded-3xl shadow-xl shadow-gray-200/60 border border-gray-100 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-linear-to-br from-primary-50/80 via-transparent to-primary-100/40"></div>
                <FontAwesomeIcon
                  icon={faCartShopping}
                  className="relative text-6xl sm:text-7xl text-primary-400/80"
                />
              </div>
              <div className="absolute -top-2 -right-2 sm:top-0 sm:right-0">
                <div className="relative">
                  <div className="absolute -inset-2 rounded-full bg-white shadow-lg"></div>
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-linear-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-lg shadow-primary-500/40">
                    <span className="text-xl sm:text-2xl font-black text-white tracking-tight">
                      404
                    </span>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 flex items-center justify-center gap-4">
                <div className="w-2.5 h-2.5 rounded-full bg-primary-400"></div>
                <div className="w-8 h-4 border-b-[3px] border-primary-400 rounded-b-full"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-primary-400"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4 tracking-tight">
            Oops! Nothing Here
          </h1>
          <p className="text-gray-500 text-lg leading-relaxed max-w-md mx-auto">
            Looks like this page went out of stock! Don't worry, there's plenty
            more fresh content to explore.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 mt-8">
          <Link
            href={`/`}
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-primary-600 hover:bg-primary-700 text-white py-4 px-8 rounded-2xl font-bold text-lg transition-all duration-300 shadow-lg shadow-primary-600/25 hover:shadow-xl hover:shadow-primary-600/30 hover:-translate-y-1"
          >
            <FontAwesomeIcon
              icon={faHouse}
              className="group-hover:scale-110 transition-transform duration-300"
            />
            Go to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
