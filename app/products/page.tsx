export default async function Product() {
    const res = await fetch("https://fakestoreapi.com/products")
    if (!res.ok) throw new Error("Failed to load products")
    // console.log("res", await res.json())

    const products : {id: number; title: string}[] = await res.json()
    return <ul className="text-white">{products.map(p => <li key={p.id}>{p.title}</li>)}</ul>
}