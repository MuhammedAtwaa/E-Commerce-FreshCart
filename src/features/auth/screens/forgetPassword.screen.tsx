import ForgetPasswordForm from "../components/forgetPassword/ForgetPasswordForm";
import ForgetPasswordHero from "../components/forgetPassword/ForgetPasswordHero";

export default function ForgetPasswordScreen() {
  return (
    <>
      <main className="py-12">
        <div className="container grid lg:grid-cols-2 gap-12">
          <ForgetPasswordHero />
          <ForgetPasswordForm />
        </div>
      </main>
    </>
  );
}
