const Product = require('./proudct');

async function seedProducts() {
  try {
    const res = await fetch('https://dummyjson.com/products');
    const data = await res.json();

    await Product.deleteMany({});

    const formattedProducts = data.products.map(p => ({
        productId: p.id,
        name: p.title,
        shortDescription: p.description?.slice(0, 100),
        fullDescription: p.description,
        category: 'autres',
        originalPrice: p.price,
        discountRate: p.discountPercentage || 0,
        averageRating: p.rating || 0,
        stockQuantity: p.stock || 0,
        manufacturer: p.brand || 'Inconnu',
        productCode: `SKU-${p.id}`,
        mainImage: p.thumbnail,
        productImages: p.images || []
        }));

    await Product.insertMany(formattedProducts);
    console.log('Produits insérés avec succès');
  } catch (err) {
    console.error(err);
  }
}

module.exports = seedProducts;
