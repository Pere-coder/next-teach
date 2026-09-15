"use server";

import {z} from "zod";
import { createSession , deleteSession} from "@/lib/session";
import {redirect} from "next/navigation";



const testUser = {
  id: "1",
  email: "testuser@email.com",
  password: "12345678",
};


const loginSchema = z.object({
    email: z.string().email({message: "Invalid email address"}),
    password: z.string().min(8, {message: "Password must be at least 8 characters long"}).trim(),
})


export async function loginAction(prevState: any , formData: FormData) {
    const parsedData = loginSchema.safeParse(Object.fromEntries(formData));

    if (!parsedData.success) {
        return { success: false, errors: parsedData.error.flatten().fieldErrors };
    }

    const {email, password} = parsedData.data;

    if (email !== testUser.email || password !== testUser.password) {
        return { success: false, errors: { email: ["Invalid email or password"] } };
    }   

    await createSession(testUser.id);
    redirect("/dashboard");
}

export async function logoutAction() {
    await deleteSession();
    redirect("/");
}