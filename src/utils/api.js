
export const fetchProduct = async (barcode) => {
    try {
        const response = await fetch(`https://world.openfoodfacts.org/api/v0/product/${barcode}.json`);

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const data = await response.json();

        if (data.status === 0) {
            return { found: false };
        }

        const product = data.product;

        return {
            found: true,
            name: product.product_name || 'Unknown Product',
            brand: product.brands || 'Unknown Brand',
            image: product.image_front_url || product.image_url || '',
            ingredients: product.ingredients_text || 'No ingredients listed',
            nutriscore: product.nutriscore_grade || 'unknown',
            nova_group: product.nova_group,
            calories: product.nutriments?.['energy-kcal_100g'] || 0,
            sugar: product.nutriments?.sugars_100g || 0,
            fat: product.nutriments?.fat_100g || 0,
            protein: product.nutriments?.proteins_100g || 0,
        };

    } catch (error) {
        console.error("Error fetching product:", error);
        throw error;
    }
};
