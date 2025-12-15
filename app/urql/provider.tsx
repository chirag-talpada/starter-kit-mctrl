"use client";
import React, { useEffect } from "react";
import { initUrqlClient } from "./initializeClient";
import { UrqlProvider as NextUrqlProvider } from "@urql/next";
import { getHasuraJwtToken } from "@/services/auth.service";

const UrqlProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setToken] = React.useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const token = await getHasuraJwtToken();
      setToken(token.token);
    })();
  }, []);

  const client = initUrqlClient(token);

  return (
    <NextUrqlProvider client={client.urqlClient} ssr={client.ssrCache}>
      {children}
    </NextUrqlProvider>
  );
};

export default UrqlProvider;
