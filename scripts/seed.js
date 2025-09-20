require('dotenv').config();
const mongoose = require('mongoose');
const Supplier = require('../models/Supplier');
const Product = require('../models/Product');

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Supplier.deleteMany({});
  await Product.deleteMany({});

  const s1 = await Supplier.create({ name: 'Supplier A', address: 'HN', phone: '0123' });
  const s2 = await Supplier.create({ name: 'Supplier B', address: 'HCM', phone: '0456' });

  await Product.create({ name: 'Product 1', price: 100, quantity: 10, supplierId: s1._id });
  await Product.create({ name: 'Product 2', price: 50, quantity: 30, supplierId: s2._id });

  console.log('Seed done');
  process.exit();
})();

