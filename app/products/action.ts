"use server"
import {z} from "zod"
import {revalidatePath} from "next/cache"
import { redirect } from "next/navigation"
import {createProduct} from "@/lib/products"


const schema = z.object(
    {
        name: z.string().min(1, "Name is required"),
        price: z.coerce.number().positive("Price must be above 0").transform(p => Math.round(p * 100)),
    }
)

type State = { errors?: {name?: string[]; price?: string[]}}



export async function createProductAction(_prev: State, formData: FormData): Promise<State> {
    const result = schema.safeParse(Object.fromEntries(formData))

    if (!result.success) return { errors: z.flattenError(result.error).fieldErrors }

    await createProduct(result.data)
    revalidatePath("/products")
    redirect("/products")

}