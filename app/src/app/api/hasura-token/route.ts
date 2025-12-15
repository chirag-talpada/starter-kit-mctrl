import { auth } from "@/lib/auth";
import jwt from "jsonwebtoken";

export async function GET(req: Request) {
  const session = await auth.api.getSession({ headers: req.headers });
  const expiresInSeconds = Math.floor(((session?.session.expiresAt.getTime() as number) - Date.now()) / 1000);

  if (!session?.user) {
    return new Response("Unauthorized", { status: 401 });
  }

  const token = jwt.sign(
    {
      "https://hasura.io/jwt/claims": {
        "x-hasura-allowed-roles": ["user", "admin", "public"],
        "x-hasura-default-role": "admin",
        "x-hasura-role": "admin",
        "x-hasura-user-id": session.user.id.toString()
      }
    },
    "0d29df18aa261d2cfdf2c9d5ec4b6d6d", // ✅ ONLY the key
    {
      algorithm: "HS256",
      expiresIn: Math.max(expiresInSeconds, 1)
    }
  );

  return Response.json({ token });
}
