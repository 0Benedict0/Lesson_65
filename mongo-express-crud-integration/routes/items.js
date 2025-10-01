const express = require('express');
const router = express.Router();
const Item = require('../models/Item');

// --------- CREATE one ------- //
router.post('/add', async (req, res, next) => {
  try {
    const { title, description } = req.body;
    const item = await Item.create({ title, description });
    res.json({ success: true, item });
  } catch (err) {
    next(err);
  }
});

//  ------ CREATE many  -------//
router.post('/addMany', async (req, res, next) => {
  try {
    const items = await Item.insertMany(req.body.items || []);
    res.json({ success: true, count: items.length, items });
  } catch (err) {
    next(err);
  }
});

// ------ READ (with projection support via query ?fields=title,description) -------//
router.get('/api', async (req, res, next) => {
  try {
    let projection = null;
    if (req.query.fields) {
      projection = {};
      req.query.fields.split(',').forEach(f => projection[f.trim()] = 1);
    }
    const items = await Item.find({}, projection).sort({ createdAt: -1 });
    res.json({ success: true, count: items.length, items });
  } catch (err) {
    next(err);
  }
});

// ------------- UPDATE one ----------- //
router.put('/update/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await Item.updateOne({ _id: id }, { $set: req.body });
    res.json({ success: true, result });
  } catch (err) {
    next(err);
  }
});

// ------ UPDATE many --------//
router.put('/updateMany', async (req, res, next) => {
  try {
    const { filter, update } = req.body;
    const result = await Item.updateMany(filter, { $set: update });
    res.json({ success: true, result });
  } catch (err) {
    next(err);
  }
});

// ------- REPLACE one ------------- //
router.put('/replace/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const replacement = req.body;
    const result = await Item.replaceOne({ _id: id }, replacement);
    res.json({ success: true, result });
  } catch (err) {
    next(err);
  }
});

// --------  DELETE one --------//
router.delete('/delete/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await Item.deleteOne({ _id: id });
    res.json({ success: true, result });
  } catch (err) {
    next(err);
  }
});

// --------- DELETE many  ------ ///
router.delete('/deleteMany', async (req, res, next) => {
  try {
    const { filter } = req.body;
    const result = await Item.deleteMany(filter || {});
    res.json({ success: true, result });
  } catch (err) {
    next(err);
  }
});

// --------- RENDER view ----------//
router.get('/', async (req, res, next) => {
  try {
    const items = await Item.find({}).sort({ createdAt: -1 }).lean();
    res.render('items', { items });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
