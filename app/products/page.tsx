import { ProductForm } from "@/components/productform"
import {createProduct, getProducts, deleteProduct} from "@/lib/products"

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
    return (<div><ul className="text-white p-10">{products.map(p => <li key={p.id} className="flex gap-4 items-center">
      <form action={deleteProduct.bind(null, p.id)} method="POST">
        <input type="hidden" name="id" value={p.id}></input>
        <button className="bg-red-500 text-white px-4 py-2 rounded">Delete</button>
        {p.name}
        </form> 
        </li>)}</ul>


        <ProductForm />
        </div>)

}