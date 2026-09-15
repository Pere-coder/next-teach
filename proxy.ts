import {cookies} from "next/headers";
import {NextResponse, NextRequest} from "next/server";
import { decrypt } from "@/lib/session";



const protectedRoutes = ["/dashboard", "/profile", "/settings"];
const publicRoutes = ["/", "/login", "/register"];


export default async function middleware(req: NextRequest) {
    const pathname = req.nextUrl.pathname;

    const isProtectedRoute = protectedRoutes.includes(pathname);
    const isPublicRoute = publicRoutes.includes(pathname);

    const sessionCookie = (await cookies()).get("session");

    if (sessionCookie) {
        const sessionId = await decrypt(sessionCookie.value);

        if (isProtectedRoute && !sessionId) {
            return NextResponse.redirect(new URL("/login", req.nextUrl));
        }
        if (isPublicRoute && typeof sessionId === "object" && sessionId !== null && "userId" in sessionId && sessionId.userId) {
            return NextResponse.redirect(new URL("/dashboard", req.nextUrl));
        }

        return NextResponse.next();
    }

}