import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const googleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);

      localStorage.setItem(
        "user",
        JSON.stringify({
          uid: result.user.uid,
          name: result.user.displayName,
          email: result.user.email,
          photo: result.user.photoURL,
        })
      );

      navigate("/");

    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex justify-center items-center">

      <div className="bg-slate-800 p-10 rounded-xl w-[420px] shadow-xl">

        <h1 className="text-3xl font-bold text-center text-white mb-3">
          AI Software Engineer
        </h1>

        <p className="text-slate-400 text-center mb-8">
          Sign in to continue
        </p>

        <button
          onClick={googleLogin}
          className="w-full bg-cyan-600 hover:bg-cyan-700 py-3 rounded-lg text-white text-lg"
        >
          Continue with Google
        </button>

      </div>

    </div>
  );
}