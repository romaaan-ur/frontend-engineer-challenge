import { Outlet } from "react-router";

import { Illustration } from "./illustration";
import { Logo } from "@/shared/ui/logo";

export default function AuthLayout() {
  return (
    <div className="min-h-screen grid grid-cols-[560px_1fr]">
      <div className="flex flex-col bg-white">
        <header className="px-5 py-4">
          <Logo />
        </header>
        <Outlet />
      </div>
      <div className="flex flex-col bg-gradient-to-br from-[#EBEFF4] to-[#E4EBF3]">
        <div className="max-w-128 max-h-120 m-auto">
          <Illustration />
        </div>
      </div>
    </div>
  );
}
