// Carga de forma asíncrona los coches del JSON
export const getProducts = async () => {
    try {
        const response = await fetch('/data/coches.json');

        if (!response.ok) {
            throw new Error('Error al cargar la lista de coches');
        }

        const data = await response.json();

        // Se procesan los coches y asigna imagen por defecto si es necesario
        return data.map(coche => {
            return {
                ...coche,
                imagen: coche.imagen ? coche.imagen : '/imgs/no-image.jpg'
            };
        });

    } catch (error) {
        console.error("Hubo un problema al obtener los productos:", error);
        return [];
    }
};

// Obtiene un coche concreto por su id
export const getProductById = async (id) => {
    const coches = await getProducts();
    return coches.find(coche => coche.id === parseInt(id));
};

// Obtiene una lista de coches filtrando por categoría
export const getProductsByCategory = async (categoria) => {
    const coches = await getProducts();
    return coches.filter(coche => coche.categoria.toLowerCase() === categoria.toLowerCase());
};