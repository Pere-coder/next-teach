"use client"

import { useActionState } from "react"
import { useFormStatus} from "react-dom"
import { createProductAction } from "@/app/products/action"



function SubmitButton() {
    const {pending} = useFormStatus()
    return <button type="submit" disabled={pending} className="bg-blue-500 text-white px-4 py-2 rounded">{pending ? "Creating..." : "Create Product"}</button>
}

export function ProductForm() {
    const [state, formAction] = useActionState(createProductAction, {})
    return (
        <form action={formAction}>
            <input type="text" name="name" placeholder="Product Name" className="border border-gray-300 rounded px-2 py-1 mb-2 w-full" />
            {state.errors?.name && <p className="text-red-500"><p>{state.errors?.name?.[0]}</p></p>}
            <input type="number" name="price" placeholder="Product Price" className="border border-gray-300 rounded px-2 py-1 mb-2 w-full" />
            {state.errors?.price && <p className="text-red-500"><p>{state.errors?.price?.[0]}</p></p>}
            <SubmitButton />
        </form>
    )
}