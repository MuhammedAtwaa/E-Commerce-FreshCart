import {
  faEnvelope,
  faLock,
  faShieldHalved,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function ForgetPasswordHero() {
  return (
    <>
      {/* Left Side */}

      <div className=" hidden lg:block">
        <div className="space-y-6 flex flex-col justify-center pt-3">
          <div className="w-full h-96 bg-linear-to-br from-primary-50 via-green-50 to-emerald-50 rounded-2xl shadow-lg flex items-center justify-center relative overflow-hidden ">
            <div className="absolute top-8 left-8 w-24 h-24 rounded-full bg-primary-100/50"></div>
            <div className="absolute bottom-12 right-10 w-32 h-32 rounded-full bg-green-100/50"></div>
            <div className="absolute top-20 right-20 w-16 h-16 rounded-full bg-emerald-100/50"></div>
            <div className="relative flex flex-col items-center gap-6 z-10">
              <div className="w-28 h-28 rounded-3xl bg-white shadow-xl flex items-center justify-center rotate-3 hover:rotate-0 transition-transform duration-300">
                <div className="w-20 h-20 rounded-2xl bg-primary-100 flex items-center justify-center">
                  <FontAwesomeIcon
                    icon={faLock}
                    className=" text-primary-600 text-4xl"
                  />
                </div>
              </div>
              <div className="absolute -left-16 top-4 w-14 h-14 rounded-xl bg-white shadow-lg flex items-center justify-center -rotate-12">
                <FontAwesomeIcon
                  icon={faEnvelope}
                  className=" text-primary-500 text-xl"
                />
              </div>
              <div className="absolute -right-16 top-8 w-14 h-14 rounded-xl bg-white shadow-lg flex items-center justify-center rotate-12">
                <FontAwesomeIcon
                  icon={faShieldHalved}
                  className="text-green-500 text-xl"
                />
              </div>
              <div className="flex gap-3">
                <div className="w-3 h-3 rounded-full bg-primary-400 animate-pulse"></div>
                <div className="w-3 h-3 rounded-full bg-primary-500 animate-pulse [animation-delay:150ms]"></div>
                <div className="w-3 h-3 rounded-full bg-primary-600 animate-pulse [animation-delay:300ms]"></div>
              </div>
            </div>
          </div>

          <div className="content text-center space-y-4">
            <h2 className="text-3xl font-bold mb-3">Reset Your Password</h2>
            <p className="text-lg font-light">
              Don't worry, it happens to the best of us. We'll help you get back
              into your account in no time.
            </p>
            <div className="flex justify-center items-center gap-8 text-xs">
              <div className="flex items-center gap-1 text-gray-600 font-light text-sm">
                <div className="icon">
                  <FontAwesomeIcon
                    icon={faEnvelope}
                    className="text-primary-600"
                  />
                </div>
                <span>Email Verification</span>
              </div>
              <div className="flex items-center gap-1 text-gray-600 font-light text-sm">
                <div className="icon">
                  <FontAwesomeIcon
                    icon={faShieldHalved}
                    className="text-primary-600"
                  />
                </div>
                <span>Secure Reset</span>
              </div>
              <div className="flex items-center gap-1 text-gray-600 font-light text-sm">
                <div className="icon">
                  <FontAwesomeIcon icon={faLock} className="text-primary-600" />
                </div>
                <span>Encrypted</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
