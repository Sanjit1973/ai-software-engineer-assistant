export default function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="min-h-screen bg-slate-900 text-white p-10">

      <h1 className="text-4xl font-bold mb-8">
        My Profile
      </h1>

      <div className="bg-slate-800 rounded-xl shadow-xl p-8 max-w-md">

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

        <h2 className="text-2xl font-bold text-center">
          {user?.name}
        </h2>

        <p className="text-center text-slate-300 mt-2">
          {user?.email}
        </p>

        <div className="mt-6 text-sm break-all text-slate-400">
          UID:
          <br />
          {user?.uid}
        </div>

      </div>

    </div>
  );
}