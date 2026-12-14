import {createProduct, getProducts} from "@/lib/products"

export default async function Product() {
    const res = await fetch("https://fakestoreapi.com/products")
    if (!res.ok) throw new Error("Failed to load products")
    // console.log("res", await res.json())

    // const products : {price: number; title: string}[] = await res.json()
    // for (const product of products) {
    //     const createdProduct = await createProduct({name: product.title, price: Math.round(product.price * 100)})
    //     if (!createdProduct) throw new Error("Failed to create product")
        
    // }
    const products = await getProducts()
    return <ul className="text-white">{products.map(p => <li key={p.price}>{p.name}</li>)}</ul>
}