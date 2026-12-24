"use client";

import { Button } from "@/components/ui/button";
import { MoonIcon, SunIcon } from "@radix-ui/react-icons";
import { useTheme } from "next-themes";

export function ModeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      type="button"
      size="icon"
      className="px-2"
      aria-label="Toggle theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      {/* Both render and CSS picks one: the server doesn't know the theme. */}
      <SunIcon className="hidden h-[1.2rem] w-[1.2rem] dark:block" />
      <MoonIcon className="h-[1.2rem] w-[1.2rem] dark:hidden" />
    </Button>
  );
}
