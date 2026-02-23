import SignupForm from "../components/signup/signupForm";
import SignupHero from "../components/signup/signupHero";



export default function SignupScreen() {
  return (
    <>
      <main className="py-12">
        <div className="container grid lg:grid-cols-2 gap-12">
          <SignupHero/>
          <SignupForm/>
        </div>
      </main>
    </>
  );
}
