"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Users, Calendar, Settings } from "lucide-react";
import clsx from "clsx";

export default function ProLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navItems = [
    { name: "dashboard", href: "/dashboard", icon: Home },
    { name: "patients", href: "/patients", icon: Users },
    { name: "calendar", href: "/calendar", icon: Calendar },
    { name: "settings", href: "/settings", icon: Settings },
  ];

  return (
    <div className="flex h-screen flex-col bg-[#F2F1FA] md:flex-row">
      {/* Sidebar (Desktop) */}
      <aside className="hidden w-24 flex-col items-center justify-center bg-[#F2F2F7] md:flex">
        <nav className="flex h-[80%] flex-col items-center justify-around">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname.startsWith(item.href);

            return (
              <Link
                key={item.name}
                href={item.href}
                className={clsx(
                  "flex h-[70px] w-[70px] items-center justify-center rounded-full bg-white shadow-sm transition-all",
                  isActive
                    ? "border-2 border-[#9896D4]"
                    : "text-gray-400 hover:text-gray-600"
                )}
              >
                <Icon
                  size={32}
                  className={isActive ? "text-[#9896D4]" : "currentColor"}
                  strokeWidth={isActive ? 2.5 : 2}
                />
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">{children}</main>

      {/* Bottom Bar (Mobile) */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-center bg-transparent px-5 pb-6 md:hidden">
        <div className="flex gap-3 rounded-[50px] bg-[#F2F2F7]/90 p-2.5 shadow-lg backdrop-blur-md">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname.startsWith(item.href);

            return (
              <Link
                key={item.name}
                href={item.href}
                className={clsx(
                  "flex h-[60px] w-[60px] items-center justify-center rounded-full bg-white shadow-sm transition-all",
                  isActive && "shadow-md"
                )}
              >
                <Icon
                  size={28}
                  className={isActive ? "text-[#9896D4]" : "text-gray-400"}
                  strokeWidth={isActive ? 2.5 : 2}
                />
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
