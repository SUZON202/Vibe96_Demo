const express = require('express');
const { ObjectId } = require('mongodb');
const router = express.Router();
const verifyToken = require('../middleware/verifyToken');
const verifyAdmin = require('../middleware/verifyAdmin');
const { getDb } = require('../database/db');

// AddProduct.jsx ও UpdateProduct.jsx থেকে আসা ফিল্ড নিরাপদভাবে বাছাই করা
const pickProductFields = (body = {}) => {
  const out = {};

  if (typeof body.name === 'string') {
    const trimmedName = body.name.trim();
    if (trimmedName.length > 0) {
      out.name = trimmedName;
    }
  }

  if (typeof body.category === 'string') {
    out.category = body.category.trim();
  }

  if (typeof body.description === 'string') {
    out.description = body.description.trim();
  }

  if (typeof body.image === 'string') {
    out.image = body.image.trim();
  }

  if (body.price !== undefined && body.price !== null && body.price !== '') {
    const numericPrice = Number(body.price);
    if (Number.isFinite(numericPrice) && numericPrice >= 0) {
      out.price = numericPrice;
    }
  }

  if (typeof body.available === 'boolean') {
    out.available = body.available;
  }

  return out;
};

const validId = (req, res, next) => {
  if (!ObjectId.isValid(req.params.id)) {
    return res.status(400).send({ message: 'Invalid product id' });
  }
  return next();
};

// সব প্রোডাক্ট দেখা
router.get('/', async (req, res) => {
  try {
    const products = await getDb().collection('products').find({}).toArray();
    return res.send(products);
  } catch (error) {
    console.error('Failed to load products:', error.message);
    return res.status(500).send({ message: 'Failed to load products' });
  }
});

// নির্দিষ্ট একটি প্রোডাক্ট দেখা
router.get('/:id', validId, async (req, res) => {
  try {
    const product = await getDb()
      .collection('products')
      .findOne({ _id: new ObjectId(req.params.id) });

    if (!product) {
      return res.status(404).send({ message: 'Product not found' });
    }

    return res.send(product);
  } catch (error) {
    console.error('Failed to load product:', error.message);
    return res.status(500).send({ message: 'Failed to load product' });
  }
});

// নতুন প্রোডাক্ট যোগ করা (শুধুমাত্র অ্যাডমিন)
router.post('/', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const doc = pickProductFields(req.body);
    if (!doc.name || doc.price === undefined) {
      return res.status(400).send({ message: 'Valid name and non-negative price are required' });
    }

    const newProduct = {
      ...doc,
      available: typeof doc.available === 'boolean' ? doc.available : true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await getDb().collection('products').insertOne(newProduct);
    return res.status(201).send(result);
  } catch (error) {
    console.error('Failed to add product:', error.message);
    return res.status(500).send({ message: 'Failed to add product' });
  }
});

// প্রোডাক্ট আপডেট করা (শুধুমাত্র অ্যাডমিন)
router.put('/:id', verifyToken, verifyAdmin, validId, async (req, res) => {
  try {
    const doc = pickProductFields(req.body);
    if (Object.keys(doc).length === 0) {
      return res.status(400).send({ message: 'No valid fields to update' });
    }

    const result = await getDb()
      .collection('products')
      .updateOne(
        { _id: new ObjectId(req.params.id) },
        {
          $set: {
            ...doc,
            updatedAt: new Date(),
          },
        }
      );

    if (result.matchedCount === 0) {
      return res.status(404).send({ message: 'Product not found' });
    }

    return res.send(result);
  } catch (error) {
    console.error('Failed to update product:', error.message);
    return res.status(500).send({ message: 'Failed to update product' });
  }
});

// প্রোডাক্ট ডিলিট করা (শুধুমাত্র অ্যাডমিন)
router.delete('/:id', verifyToken, verifyAdmin, validId, async (req, res) => {
  try {
    const result = await getDb()
      .collection('products')
      .deleteOne({ _id: new ObjectId(req.params.id) });

    if (result.deletedCount === 0) {
      return res.status(404).send({ message: 'Product not found' });
    }

    return res.send(result);
  } catch (error) {
    console.error('Failed to delete product:', error.message);
    return res.status(500).send({ message: 'Failed to delete product' });
  }
});

module.exports = router;