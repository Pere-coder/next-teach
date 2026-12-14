import { eq } from "drizzle-orm"
import { db } from "@/db"
import { products } from "@/db/schema"


export async function createProduct(data : {name: string; price: number}){
    const [product] = await db.insert(products).values(data).returning()
    return product
}



export async function getProduct(id: number) {
  const [product] = await db.select().from(products).where(eq(products.id, id))
  return product   // undefined if not found
}


export async function getProducts() {
  const productsList = await db.select().from(products)
  return productsList
}