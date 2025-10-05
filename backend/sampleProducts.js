const mongoose = require('mongoose');
const Product = require('./models/Product'); 
require('dotenv').config();

const products = [
  {
    name: "Emily's Enchante",
    description: "A captivating floral bouquet with notes of jasmine and amber. Elegant and enchanting.",
    price: 119,
    image: "https://mycosiq.com/cdn/shop/files/emilys-enchante-edp-perfume-100ml-747202.jpg?v=1733500525&width=823"
  },
  {
    name: "Musk Mirage",
    description: "Smooth musk layered with warm spices, ideal for evening elegance.",
    price: 135,
    image: "https://mycosiq.com/cdn/shop/files/muskmirage100ml-406655.jpg?v=1733556404&width=823"
  },
  {
    name: "Oud Royale",
    description: "Rich oriental fragrance with oud, rose, and vanilla – luxurious and timeless.",
    price: 159,
    image: "https://mycosiq.com/cdn/shop/files/OudRoyale100ml.jpg?v=1740841487&width=823"
  },
  {
    name: "Aqua Blush",
    description: "A refreshing aquatic scent with a hint of citrus and lily – perfect for daily wear.",
    price: 105,
    image: "https://mycosiq.com/cdn/shop/files/AquaBlushPerfume100ml.jpg?v=1733500600&width=823"
  },
  {
    name: "Velvet Oud",
    description: "Deep and mysterious – this oud blend is luxurious with smoky and leathery undertones.",
    price: 149,
    image: "https://mycosiq.com/cdn/shop/files/VelvetOudPerfume100ml.jpg?v=1733500639&width=823"
  }
];

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected');
    return Product.insertMany(products);
  })
  .then(() => {
    console.log('Products added successfully');
    return mongoose.disconnect();
  })
  .catch((err) => {
    console.error(err);
    mongoose.disconnect();
  });
