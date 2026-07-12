// // import { signInWithPopup } from "firebase/auth";
// // import { auth, provider } from "../firebase";
// // import { useNavigate } from "react-router-dom";

// // export default function Login() {
// //   const navigate = useNavigate();

// //   const googleLogin = async () => {
// //     try {
// //       const result = await signInWithPopup(auth, provider);

// //       localStorage.setItem(
// //         "user",
// //         JSON.stringify({
// //           uid: result.user.uid,
// //           name: result.user.displayName,
// //           email: result.user.email,
// //           photo: result.user.photoURL,
// //         })
// //       );

// //       navigate("/");

// //     } catch (err) {
// //       console.error(err);
// //       alert(err.message);
// //     }
// //   };

// //   return (
// //     <div className="min-h-screen bg-slate-900 flex justify-center items-center">

// //       <div className="bg-slate-800 p-10 rounded-xl w-[420px] shadow-xl">

// //         <h1 className="text-3xl font-bold text-center text-white mb-3">
// //           AI Software Engineer
// //         </h1>

// //         <p className="text-slate-400 text-center mb-8">
// //           Sign in to continue
// //         </p>

// //         <button
// //           onClick={googleLogin}
// //           className="w-full bg-cyan-600 hover:bg-cyan-700 py-3 rounded-lg text-white text-lg"
// //         >
// //           Continue with Google
// //         </button>

// //       </div>

// //     </div>
// //   );
// // }


// import React from "react";
// import { signInWithPopup } from "firebase/auth";
// import { auth, provider } from "../firebase";

// export default function Login() {

//   const handleLogin = async () => {
//     try {
//       const result = await signInWithPopup(auth, provider);

//       console.log(result.user);

//       alert("Login Successful");

//     } catch (error) {
//       alert(error.message);
//     }
//   };


//   return (
//     <div className="min-h-screen flex items-center justify-center bg-slate-900">

//       <div className="bg-slate-800 p-8 rounded-xl shadow-lg w-[400px]">

//         <h1 className="text-3xl font-bold text-white text-center mb-6">
//           AI Software Engineer
//         </h1>


//         <button
//           onClick={handleLogin}
//           className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg"
//         >
//           Continue with Google
//         </button>

//       </div>

//     </div>
//   );
// }

import { signInWithRedirect, getRedirectResult } from "firebase/auth";
import { auth, provider } from "../firebase";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";


export default function Login() {

  const navigate = useNavigate();


  useEffect(() => {

    getRedirectResult(auth)
      .then((result)=>{

        if(result){

          localStorage.setItem(
            "user",
            JSON.stringify({
              uid: result.user.uid,
              name: result.user.displayName,
              email: result.user.email,
              photo: result.user.photoURL
            })
          );

          navigate("/");

        }

      })
      .catch((error)=>{
        alert(error.message);
      });

  },[]);



  const handleLogin = async()=>{

    try{

      await signInWithRedirect(auth, provider);

    }
    catch(error){

      alert(error.message);

    }

  };


return (

<div className="min-h-screen flex items-center justify-center bg-slate-900">


<div className="bg-slate-800 p-8 rounded-xl shadow-lg w-[400px]">


<h1 className="text-3xl font-bold text-white text-center mb-6">
AI Software Engineer
</h1>


<button

onClick={handleLogin}

className="w-full bg-cyan-600 hover:bg-cyan-700 text-white py-3 rounded-lg"

>

Continue with Google

</button>


</div>


</div>

);

}