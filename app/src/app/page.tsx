"use client";
import { Button } from "@/components/ui/button";
import { Test, TestQuery, TestQueryVariables } from "@/gql/graphql";
import { api } from "@/trpc/react";
import { useClient } from "urql";

export default function Home() {
  const res = api.example?.hello.useQuery({ name: "Chirag" });
  const client = useClient();

  // const resData = useQuery<TestQuery, TestQueryVariables>({
  //   query: Test,
  //   variables: {},
  //   requestPolicy: "cache-and-network"
  // });

  const fecthData = async () => {
    const abc = await client.query<TestQuery, TestQueryVariables>(Test, {});
    console.log(abc.data);
  };

  return (
    <div className="flex min-h-screen text-6xl items-center justify-center font-sans dark:bg-black">
      {res.data?.greeting ?? "loading..."}
      <div>
        <Button onClick={fecthData}>Click me</Button>
      </div>
    </div>
  );
}
