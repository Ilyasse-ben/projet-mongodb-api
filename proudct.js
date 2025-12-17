// models/MyProduct.js - VOTRE schéma personnalisé
const mongoose = require('mongoose');
const { Schema } = mongoose;

const myProductSchema = new Schema({
  // Champ ID numérique (votre id original)
  productId: {
    type: Number,
    required: true,
    index: true
  },
  
  name: {
    type: String,
    required: true,
    trim: true
  },
  
  shortDescription: {
    type: String,
    trim: true
  },
  
  fullDescription: {
    type: String,
    required: true
  },
  
  category: {
    type: String,
    required: true,
    enum: ['beauty', 'fragrances', 'skincare', 'autres'],
    default: 'beauty'
  },
  
  originalPrice: {
    type: Number,
    required: true,
    min: 0
  },
  
  discountRate: {
    type: Number,
    min: 0,
    max: 100,
    default: 0
  },
  
  currentPrice: {
    type: Number,
    min: 0
  },
  
  averageRating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0
  },
  
  stockQuantity: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  
  keywords: {
    type: [String],
    default: []
  },
  
  manufacturer: {
    type: String,
    required: true
  },
  
  productCode: {
    type: String,
    required: true,
    unique: true,
    uppercase: true
  },
  
  weightInGrams: {
    type: Number,
    min: 0
  },
  
  dimensions: {
    length: Number,
    width: Number,
    height: Number
  },
  
  warrantyDetails: {
    type: String,
    default: 'Sans garantie'
  },
  
  deliveryInfo: {
    type: String,
    default: 'Livraison standard'
  },
  
  availability: {
    type: String,
    enum: ['En stock', 'Rupture', 'Stock limité', 'Précommande'],
    default: 'En stock'
  },
  
  customerReviews: [{
    score: { type: Number, min: 1, max: 5 },
    comment: String,
    reviewDate: { type: Date, default: Date.now },
    customerName: String,
    customerEmail: String
  }],
  
  returnConditions: {
    type: String,
    default: '30 jours de retour'
  },
  
  minOrder: {
    type: Number,
    min: 1,
    default: 1
  },
  
  technicalInfo: {
    creationDate: Date,
    lastUpdate: Date,
    serialNumber: String,
    qrCodeLink: String
  },
  
  productImages: {
    type: [String],
    default: []
  },
  
  mainImage: {
    type: String,
    required: true
  },
  
  // Champs de gestion
  isActive: {
    type: Boolean,
    default: true
  },
  
  isFeatured: {
    type: Boolean,
    default: false
  },
  
  createdAt: {
    type: Date,
    default: Date.now
  },
  
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});


const MyProduct = mongoose.model('Products', myProductSchema);

module.exports = MyProduct;