export function getProduct(id: string) {

    if (id !== "1") {
        return null
    }
    return {
        id: 1,
        name: "Product 1",
        movedTo: null,
    }
    
}