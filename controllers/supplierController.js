const Supplier = require('../models/Supplier');

exports.index = async (req, res) => {
  const suppliers = await Supplier.find().sort({ createdAt: -1 });
  res.render('suppliers/index', { suppliers });
};

exports.showCreate = (req, res) => {
  res.render('suppliers/create');
};

exports.create = async (req, res) => {
  try {
    await Supplier.create(req.body);
    res.redirect('/suppliers');
  } catch (err) {
    res.status(400).send(err.message);
  }
};

exports.showEdit = async (req, res) => {
  const supplier = await Supplier.findById(req.params.id);
  if (!supplier) return res.redirect('/suppliers');
  res.render('suppliers/edit', { supplier });
};

exports.update = async (req, res) => {
  try {
    await Supplier.findByIdAndUpdate(req.params.id, req.body);
    res.redirect('/suppliers');
  } catch (err) {
    res.status(400).send(err.message);
  }
};

exports.remove = async (req, res) => {
  try {
    await Supplier.findByIdAndDelete(req.params.id);
    res.redirect('/suppliers');
  } catch (err) {
    res.status(400).send(err.message);
  }
};
 
