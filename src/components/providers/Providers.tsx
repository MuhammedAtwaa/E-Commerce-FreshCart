"use client";

import { AppStore, createStore, PreloadedState } from "@/store/store";
import { ReactNode, useRef } from "react";
import { Provider } from "react-redux";
import { Bounce, ToastContainer } from "react-toastify";

type ProvidersProps = {
  children: ReactNode;
  preloadedState: PreloadedState
};

export default function Providers({ children , preloadedState }: ProvidersProps) {
  const storeRef = useRef<null|AppStore>(null)

  if(!storeRef.current){
    storeRef.current = createStore(preloadedState)
  }
  return (
    <>
      <Provider store={storeRef.current}>
        {children}
        <ToastContainer
          position="top-right"
          autoClose={2000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
          transition={Bounce}
        />
      </Provider>
    </>
  );
}
