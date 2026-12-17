"use server"
import { eq } from "drizzle-orm"
import { db } from "@/db"
import { products } from "@/db/schema"
import { cache } from "react"

export async function createProduct(data : {name: string; price: number}){
    const [product] = await db.insert(products).values(data).returning()
    return product
}



export async function getProduct(id: number) {
  const [product] = await db.select().from(products).where(eq(products.id, id))
  return product   // undefined if not found
}


// export const getProducts = cache(async () => {
//   const productsList = await db.select().from(products)
//   return productsList
// })

export const getProducts = async () => {
  const productsList = await db.select().from(products)
  return productsList
}

export async function deleteProduct(id: number){
  await db.delete(products).where(eq(products.id, id))
  return 
}