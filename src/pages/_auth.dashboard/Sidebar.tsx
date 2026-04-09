import { cn } from "@/shared/lib/ui/utils";
import { Button } from "@/shared/ui/button";
import { FilledTruck, OutlineTruck, OutlineTruck1, Telegram } from "@/shared/ui/icon";
import { Logo } from "@/shared/ui/logo";
import type { ReactNode } from "react";
import { Link } from "react-router";

interface MenuItemProps {
  label: string;
  Icon: ReactNode;
  active?: boolean;
}

function MenuItem(props: MenuItemProps) {
  return (
    <Link to="/">
      <div
        className={cn(
          "flex gap-3 px-3 font-medium",
          props.active ? "text-accent" : "text-tertiary",
        )}
      >
        <div>{props.Icon}</div>
        {props.label}
      </div>
    </Link>
  );
}

export function Sidebar() {
  return (
    <div className="flex flex-col">
      <div className="px-5 py-4">
        <Logo />
      </div>
      <div className="flex-1 flex flex-col gap-4 py-2">
        <MenuItem
          active
          label="Внутри биржи"
          Icon={<OutlineTruck1 className="fill-accent" />}
        />
        <MenuItem
          label="Между биржами"
          Icon={<OutlineTruck className="fill-tertiary" />}
        />
        <MenuItem
          label="DEX-арбитраж"
          Icon={<FilledTruck className="fill-tertiary" />}
        />
      </div>
      <div className="px-4 py-5">
        <Button
          variant="ghost"
          className="w-full p-2 justify-start font-medium"
        >
          <Telegram className="fill-primary size-6" />
          Помощь
        </Button>
      </div>
    </div>
  );
}
