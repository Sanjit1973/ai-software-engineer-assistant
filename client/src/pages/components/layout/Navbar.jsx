import { Bell, Search, UserCircle2 } from "lucide-react";

export default function Navbar() {
  return (
    <div className="flex justify-between items-center mb-8">

      <div>
        <h1 className="text-3xl font-bold">
          AI Software Engineer Assistant
        </h1>

        <p className="text-slate-400 mt-1">
          Welcome Back 👋
        </p>
      </div>

      <div className="flex items-center gap-4">

        <Search className="cursor-pointer" />

        <Bell className="cursor-pointer" />

        <UserCircle2 size={34} />

      </div>

    </div>
  );
}