import ForgetPasswordHero from "../components/forgetPassword/ForgetPasswordHero";
import ResetPasswordForm from "../components/forgetPassword/ResetPasswordForm";

export default function ResetPasswordScreen() {
  return (
    <>
      <main className="py-12">
        <div className="container grid lg:grid-cols-2 gap-12">
          <ForgetPasswordHero />
          <ResetPasswordForm/>
        </div>
      </main>
    </>
  );
}
