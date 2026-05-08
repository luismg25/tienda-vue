// Imagen por defecto si el producto no tiene imagen definida
const DEFAULT_IMAGE = '/imgs/no-image.jpg'

// Carga de forma asíncrona los coches del JSON
export async function getProducts() {
    const response = await fetch('/data/coches.json')
    if (!response.ok) throw new Error('Error al cargar los productos')
    const data = await response.json()
    return data.map(p => ({ ...p, imagen: p.imagen || DEFAULT_IMAGE }))
}

// Obtiene un coche concreto por su id
export async function getProductById(id) {
    const products = await getProducts()
    return products.find(p => p.id === id) || null
}

// Obtiene una lista de coches filtrando por categoría
export const getProductsByCategory = async (categoria) => {
    const coches = await getProducts();
    return coches.filter(coche => coche.categoria.toLowerCase() === categoria.toLowerCase());
}

// Obtiene las categorías del JSON
export async function getCategories() {
    const response = await fetch('/data/categorias.json')
    if (!response.ok) throw new Error('Error al cargar las categorías')
    return await response.json()
};