export default function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="min-h-screen bg-slate-900 flex justify-center items-center p-6">

      <div className="bg-slate-800 rounded-2xl shadow-2xl p-8 w-full max-w-md text-center">

        <img
  src={user?.photo}
  alt="Profile"
  referrerPolicy="no-referrer"
  onError={(e) => {
    e.target.src =
      "https://ui-avatars.com/api/?name=" +
      encodeURIComponent(user?.name || "User");
  }}
  className="w-32 h-32 rounded-full mx-auto border-4 border-cyan-500 object-cover"
/>

        <h1 className="text-3xl font-bold text-white mt-6">
          {user?.name}
        </h1>

        <p className="text-slate-300 mt-2">
          {user?.email}
        </p>

        <div className="mt-8 border-t border-slate-700 pt-5">
          <p className="text-slate-400 text-sm">
            User ID
          </p>

          <p className="text-cyan-400 break-all mt-2 text-sm">
            {user?.uid}
          </p>
        </div>

      </div>

    </div>
  );
}