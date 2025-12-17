const express = require('express');
const router = express.Router();
const Product = require('../proudct'); // ajuste le chemin si besoin

// GET /api/products
router.get('/', async (req, res) => {
  try {
    /* ===============================
       1. Extraction des paramètres
    =============================== */
    let {
      page = 1,
      limit = 10,
      category,
      search,
      sort
    } = req.query;

    page = parseInt(page);
    limit = parseInt(limit);

    /* ===============================
       2. Construction du filtre MongoDB
    =============================== */
    const filter = {};

    // Filtrage par catégorie
    if (category) {
      filter.category = category;
    }

    // Recherche par nom / description
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { fullDescription: { $regex: search, $options: 'i' } }
      ];
    }

    /* ===============================
       3. Tri
    =============================== */
    let sortOption = {};

    if (sort) {
      // ex: sort=price  | sort=-price
      if (sort.startsWith('-')) {
        sortOption[sort.substring(1)] = -1;
      } else {
        sortOption[sort] = 1;
      }
    } else {
      // tri par défaut
      sortOption.createdAt = -1;
    }

    /* ===============================
       4. Pagination
    =============================== */
    const skip = (page - 1) * limit;

    /* ===============================
       5. Exécution des requêtes
    =============================== */
    const products = await Product.find(filter)
      .sort(sortOption)
      .skip(skip)
      .limit(limit);

    const totalProducts = await Product.countDocuments(filter);
    const totalPages = Math.ceil(totalProducts / limit);

    /* ===============================
       6. Réponse JSON
    =============================== */
    res.status(200).json({
      success: true,
      page,
      limit,
      totalProducts,
      totalPages,
      products
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur serveur',
      error: error.message
    });
  }
});
router.get('/stats', async (req, res) => {
  try {
    /* ======================================================
       EXERCICE 6.1
       Statistiques globales par catégorie
    ====================================================== */
    const statsByCategory = await Product.aggregate([
      {
        $group: {
          _id: "$category",
          totalProducts: { $sum: 1 },
          averagePrice: { $avg: "$originalPrice" },
          maxPrice: { $max: "$originalPrice" },
          minPrice: { $min: "$originalPrice" }
        }
      },
      {
        $sort: { averagePrice: -1 }
      },
      {
        $project: {
          _id: 0,
          categoryName: "$_id",
          totalProducts: 1,
          averagePrice: { $round: ["$averagePrice", 2] },
          maxPrice: 1,
          minPrice: 1
        }
      }
    ]);

    /* ======================================================
       EXERCICE 6.2
       Top 5 produits les mieux notés (prix > 500)
    ====================================================== */
    const topRatedProducts = await Product.aggregate([
      {
        $match: {
          originalPrice: { $gt: 500 }
        }
      },
      {
        $sort: { averageRating: -1 }
      },
      {
        $limit: 5
      },
      {
        $project: {
          _id: 0,
          title: "$name",
          price: "$originalPrice",
          rating: "$averageRating"
        }
      }
    ]);

    /* ======================================================
       EXERCICE 6.3
       Stock total et valeur totale par marque
    ====================================================== */
    const brandStockStats = await Product.aggregate([
      {
        $group: {
          _id: "$manufacturer",
          totalStock: { $sum: "$stockQuantity" },
          totalValue: {
            $sum: {
              $multiply: ["$originalPrice", "$stockQuantity"]
            }
          }
        }
      },
      {
        $sort: { totalValue: -1 }
      },
      {
        $project: {
          _id: 0,
          brand: "$_id",
          totalStock: 1,
          totalValue: { $round: ["$totalValue", 2] }
        }
      }
    ]);

    /* ======================================================
       RÉPONSE GLOBALE
    ====================================================== */
    res.status(200).json({
      success: true,
      statsByCategory,
      topRatedProducts,
      brandStockStats
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Erreur lors du calcul des statistiques",
      error: error.message
    });
  }
});

module.exports = router;

