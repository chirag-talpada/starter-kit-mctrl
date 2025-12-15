"use client";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { redirect } from "next/navigation";

const page = () => {
  const onLogout = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          redirect("/login"); // redirect to login page
        }
      }
    });
  };

  return (
    <div>
      Dashbaord<Button onClick={() => onLogout()}>Logout</Button>
    </div>
  );
};

export default page;
