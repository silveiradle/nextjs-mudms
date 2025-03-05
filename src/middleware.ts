import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/utils/jwt";

export async function middleware(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  const route = req.nextUrl.pathname;

  if (!token && route.startsWith("/painel"))
    return NextResponse.redirect(new URL("/login", req.nextUrl.origin), 307);

  if (!token && route === "/login") return NextResponse.next();

  if (token && route === "/login")
    return NextResponse.redirect(new URL("/painel", req.nextUrl.origin), 307);

  if (token) {
    try {
      const decoded = await verifyToken(token);
      if (!decoded) throw new Error("Token inválido");

      const response = NextResponse.next();
      response.headers.set("user-data", JSON.stringify(decoded));
      return response;
    } catch (error) {
      console.log("Token inválido", error);

      const response = NextResponse.redirect(
        new URL("/login", req.nextUrl.origin),
        307
      );
      response.cookies.set("token", "", { maxAge: 0 }); // Remove o cookie do token
      return response;
    }
  }
}

export const config = {
  matcher: ["/painel/:path*", "/login"],
};
