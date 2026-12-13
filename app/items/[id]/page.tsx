import { notFound, redirect } from "next/navigation"
import { getProduct } from "@/components/item7"

export default async function Itempage(){



const product =  getProduct("1")
if (!product) notFound()
if (product.movedTo) redirect(`/products/${product.movedTo}`)
    return (
        <div>hello item</div>
    )
}