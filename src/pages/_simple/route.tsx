import { Logo } from "@/shared/ui/logo";
import { Link, Outlet } from "react-router";

export default function PasswordFlowLayout() {
  return (
    <div className="bg-white h-screen grid grid-rows-[auto_1fr] px-5 py-4">
      <header>
        <Link to="/">
          <Logo />
        </Link>
      </header>
      <div className="flex items-center justify-center">
        <Outlet />
      </div>
    </div>
  );
}
