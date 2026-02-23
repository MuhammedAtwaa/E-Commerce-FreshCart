"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation , Pagination , Autoplay  } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import sliderImg_1 from "../../../assets/images/home-slider-1.png";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";

export default function Slider() {
  return (
    <>
      <section className="relative">
        <Swiper
          slidesPerView={1}
          spaceBetween={0}
          modules={[Navigation , Pagination, Autoplay ]}
          navigation={{
            prevEl: '.custom-prev',
            nextEl: '.custom-next'
          }}
          pagination={{clickable: true}}
          autoplay={{delay: 5000}}
          loop={true}
        >
          <SwiperSlide>
            <div
              style={{
                backgroundImage: `url(${sliderImg_1.src})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
              className={"flex items-center justify-center"}
            >
              <div className="overlay py-20 text-white p-4 w-full bg-linear-to-r from-green-400/90 to-green-400/50">
                <div className="container h-full content-center">
                  <h2 className="text-white text-3xl font-bold mb-4 max-w-96 ">
                    Fresh Products Delivered to your Door
                  </h2>
                  <p >Get 20% off your first order</p>

                  <div className="mt-4">
                    <Link
                      href={`/products`}
                      className="btn bg-white border-2 border-white/50 text-green-500"
                    >
                      Shop Now
                    </Link>
                    <Link
                      href={`/deals`}
                      className="btn bg-transparent border-2 border-white/50 text-white ml-2"
                    >
                      View Deals
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div
              style={{
                backgroundImage: `url(${sliderImg_1.src})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
              className={" flex items-center justify-center"}
            >
              <div className="overlay py-20 text-white p-4 w-full bg-linear-to-r from-green-400/90 to-green-400/50">
                <div className="container h-full content-center">
                  <h2 className="text-white text-3xl font-bold mb-4 max-w-96">
                    Fresh Products Delivered to your Door
                  </h2>
                  <p>Get 20% off your first order</p>

                  <div className="mt-4">
                    <Link
                      href={`/products`}
                      className="btn bg-white border-2 border-white/50 text-green-500"
                    >
                      Shop Now
                    </Link>
                    <Link
                      href={`/deals`}
                      className="btn bg-transparent border-2 border-white/50 text-white ml-2"
                    >
                      View Deals
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div
              style={{
                backgroundImage: `url(${sliderImg_1.src})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
              className={" flex items-center justify-center"}
            >
              <div className="overlay py-20 text-white p-4 w-full bg-linear-to-r from-green-400/90 to-green-400/50">
                <div className="container h-full content-center">
                  <h2 className="text-white text-3xl font-bold mb-4 max-w-96">
                    Fresh Products Delivered to your Door
                  </h2>
                  <p>Get 20% off your first order</p>

                  <div className="mt-4">
                    <Link
                      href={`/products`}
                      className="btn bg-white border-2 border-white/50 text-green-500"
                    >
                      Shop Now
                    </Link>
                    <Link
                      href={`/deals`}
                      className="btn bg-transparent border-2 border-white/50 text-white ml-2"
                    >
                      View Deals
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>

        <button className="custom-prev absolute left-4 top-1/2 -translate-y-1/2 z-10 cursor-pointer bg-white/90 text-primary-400 rounded-full hover:bg-white p-2 hover:scale-105 transition-all duration-200"> 
        <FontAwesomeIcon icon={faChevronLeft} className="text-md "/>
        </button>

        <button className="custom-next absolute right-4 top-1/2 -translate-y-1/2 z-10 cursor-pointer bg-white/90 p-2 text-primary-400 rounded-full hover:bg-white hover:scale-105 transition-all duration-200"> 
        <FontAwesomeIcon icon={faChevronRight} className="text-md "/>
        </button>
      </section>
    </>
  );
}
