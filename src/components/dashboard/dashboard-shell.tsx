"use client";

import { Menu } from "lucide-react";
import { ReactNode, useState } from "react";
import Header from "./header/header";
import { Button } from "@/components/ui/button";

export default function DashboardShell({
  sidebar,
  children,
}: {
  sidebar: ReactNode;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="h-full w-full">
      {open ? (
        <button
          type="button"
          aria-label="Close dashboard menu"
          className="fixed inset-0 z-30 bg-black/40 md:hidden"
          onClick={() => setOpen(false)}
        />
      ) : null}
      <div
        className={`fixed top-0 left-0 z-40 h-screen transition-transform md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {sidebar}
      </div>
      <div className="w-full md:ml-[300px]">
        <div className="fixed z-[20] md:left-[300px] left-0 top-0 right-0">
          <div className="flex items-center md:hidden absolute left-3 top-1/2 -translate-y-1/2 z-10">
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Open dashboard menu"
              onClick={() => setOpen(true)}
            >
              <Menu className="h-4 w-4" />
            </Button>
          </div>
          <Header />
        </div>
        <div className="w-full mt-[75px] p-4">{children}</div>
      </div>
    </div>
  );
}
