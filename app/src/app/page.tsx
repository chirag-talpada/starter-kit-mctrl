"use client";
import { Button } from "@/components/ui/button";
import { api } from "@/trpc/react";
import Image from "next/image";

export default function Home() {
  const res = api.example?.hello.useQuery({ name: "Chirag" });

  return (
    <div className="flex min-h-screen text-6xl items-center justify-center font-sans dark:bg-black">
      {res.data?.greeting ?? "loading..."}
      <div>
        <Button>Click me</Button>
      </div>
    </div>
  );
}
