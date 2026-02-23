import React from 'react'
import ForgetPasswordHero from '../components/forgetPassword/ForgetPasswordHero'
import VerifyCodeForm from '../components/forgetPassword/VerifyCodeForm'

export default function VerifyCodeScreen() {
  return <>
  <main className="py-12">
      <div className="container grid lg:grid-cols-2 gap-12">
        <ForgetPasswordHero />
        <VerifyCodeForm/>
      </div>
    </main>
  </>
}
