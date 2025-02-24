import { restrictAccess } from "@/middlewares/restrictAccess";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
 const accessError = restrictAccess(req);
  if (accessError) return accessError;

  return new Response(
    JSON.stringify({
      status: [
        { label: "Game Server", status: "online" },
        { label: "Data Server", status: "online" },
        { label: "Join Server", status: "offline" },
      ],
    }),
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
}