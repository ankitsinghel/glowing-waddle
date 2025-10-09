"use client";

import React from "react";
import { useTheme } from "@/context/ThemeContext";
import { signIn, signOut } from "next-auth/react";
import { Button } from "../ui/button";

export default function HeaderClient({ session }: { session: any }) {
  const {
    primaryColor,
    secondaryColor,
    accentColor,
    textColor,
    backgroundColor,
  } = useTheme();

  const headerStyle: React.CSSProperties = {
    backgroundColor: backgroundColor,
    color: textColor,
  };

  const linkStyle: React.CSSProperties = {
    color: primaryColor,
  };

  const actionStyle: React.CSSProperties = {
    color: primaryColor,
    background: "transparent",
    padding: 0,
  };

  return (
    <header style={headerStyle} className="w-full border-b">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <a href="/" style={linkStyle} className="text-lg font-semibold">
              Discuss
            </a>
          </div>

          <nav className="hidden md:flex md:items-center md:space-x-6">
            <a href="/" style={linkStyle} className="text-sm hover:underline">
              Home
            </a>
            <a
              href="/discuss"
              style={linkStyle}
              className="text-sm hover:underline"
            >
              Discuss
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex md:items-center md:gap-4">
              {session ? (
                <>
                  {session.user?.name ? (
                    <span style={{ color: textColor }} className="text-sm">
                      {session.user.name}
                    </span>
                  ) : null}
                  <button
                    onClick={() => signOut()}
                    style={actionStyle}
                    className="text-sm"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <button
                  onClick={() => signIn()}
                  style={actionStyle}
                  className="text-sm cursor-pointer"
                >
                  Login
                </button>
              )}
            </div>

            <details className="md:hidden relative">
              <summary className="flex h-10 w-10 items-center justify-center rounded-md text-sm hover:bg-accent/60 dark:hover:bg-accent/30">
                <span className="sr-only">Open menu</span>
                <svg
                  className="h-5 w-5"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </summary>

              <div className="absolute right-0 z-50 mt-2 w-48 rounded-md border bg-popover p-2 shadow-lg">
                <nav className="flex flex-col gap-2">
                  <a
                    href="/"
                    style={linkStyle}
                    className="px-2 py-2 text-sm hover:underline"
                  >
                    Home
                  </a>
                  <a
                    href="/discuss"
                    style={linkStyle}
                    className="px-2 py-2 text-sm hover:underline"
                  >
                    Discuss
                  </a>
                  <div className="border-t pt-2">
                    {session ? (
                      <Button
                         variant={"ghost"}
                        onClick={() => signOut()}
                        style={actionStyle}
                        className="text-sm bg-red-400"
                      >
                        Logout
                      </Button>
                    ) : (
                      <button
                        onClick={() => signIn()}
                        style={actionStyle}
                        className="text-sm"
                      >
                        Login
                      </button>
                    )}
                  </div>
                </nav>
              </div>
            </details>
          </div>
        </div>
      </div>
    </header>
  );
}
