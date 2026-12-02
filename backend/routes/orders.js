const express = require('express');
const { ObjectId } = require('mongodb');
const router = express.Router();
const verifyToken = require('../middleware/verifyToken');
const verifyAdmin = require('../middleware/verifyAdmin');
const { isAdminEmail } = require('../middleware/roles');
const { getDb } = require('../database/db');

// Orders.jsx এ যে status মানগুলো ব্যবহার হয় সেগুলো এখানে মিলিয়ে নাও
const ALLOWED_STATUS = ['pending', 'preparing', 'ready', 'delivered', 'completed', 'cancelled'];

const getRequesterEmail = (req) =>
  (req.user?.email || req.decoded?.email || '').trim().toLowerCase();

// নিজের অর্ডার (অথবা অ্যাডমিন হলে সব অর্ডার) দেখা
router.get('/', verifyToken, async (req, res) => {
  try {
    const email = getRequesterEmail(req);
    if (!email) {
      return res.status(401).send({ message: 'Unauthorized access: Email missing' });
    }

    const admin = await isAdminEmail(email);
    const query = admin ? {} : { customerEmail: email };
    const result = await getDb().collection('orders').find(query).sort({ createdAt: -1 }).toArray();
    return res.send(result);
  } catch (error) {
    console.error('Failed to load orders:', error.message);
    return res.status(500).send({ message: 'Failed to load orders' });
  }
});

// নির্দিষ্ট একটি অর্ডার দেখা (মালিক বা অ্যাডমিন)
router.get('/:id', verifyToken, async (req, res) => {
  try {
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).send({ message: 'Invalid order id' });
    }

    const email = getRequesterEmail(req);
    const order = await getDb()
      .collection('orders')
      .findOne({ _id: new ObjectId(req.params.id) });

    if (!order) {
      return res.status(404).send({ message: 'Order not found' });
    }

    const orderOwnerEmail = (order.customerEmail || '').trim().toLowerCase();
    const admin = await isAdminEmail(email);

    if (orderOwnerEmail !== email && !admin) {
      return res.status(403).send({ message: 'Forbidden access' });
    }

    return res.send(order);
  } catch (error) {
    console.error('Failed to load order:', error.message);
    return res.status(500).send({ message: 'Failed to load order' });
  }
});

// নতুন অর্ডার তৈরি (সার্ভার-সাইড দাম যাচাইসহ)
router.post('/', verifyToken, async (req, res) => {
  try {
    const requesterEmail = getRequesterEmail(req);
    if (!requesterEmail) {
      return res.status(401).send({ message: 'Unauthorized access: Email missing' });
    }

    const rawItems = Array.isArray(req.body?.items) ? req.body.items : [];
    if (rawItems.length === 0) {
      return res.status(400).send({ message: 'Order must contain at least one item' });
    }

    const db = getDb();
    const productsCollection = db.collection('products');
    const verifiedItems = [];
    let computedSubtotal = 0;

    for (const item of rawItems) {
      const quantity = Number(item?.quantity);
      if (!Number.isInteger(quantity) || quantity <= 0) {
        return res.status(400).send({ message: 'Each item must have a valid positive quantity' });
      }

      const productId = item?.productId || item?._id;
      let productDoc = null;

      if (productId && ObjectId.isValid(productId)) {
        productDoc = await productsCollection.findOne({ _id: new ObjectId(productId) });
      } else if (typeof item?.name === 'string' && item.name.trim()) {
        productDoc = await productsCollection.findOne({ name: item.name.trim() });
      }

      if (!productDoc) {
        return res.status(400).send({ message: 'One or more ordered items do not exist' });
      }

      const unitPrice = Number(productDoc.price);
      if (!Number.isFinite(unitPrice) || unitPrice < 0) {
        return res.status(400).send({ message: 'Invalid product price in database' });
      }

      const lineTotal = Number((unitPrice * quantity).toFixed(2));
      computedSubtotal = Number((computedSubtotal + lineTotal).toFixed(2));

      verifiedItems.push({
        productId: String(productDoc._id),
        name: productDoc.name,
        unitPrice,
        quantity,
        lineTotal,
      });
    }

    const submittedEmail =
      typeof req.body?.customerEmail === 'string' && req.body.customerEmail.trim()
        ? req.body.customerEmail.trim().toLowerCase()
        : requesterEmail;

    const admin = await isAdminEmail(requesterEmail);
    if (submittedEmail !== requesterEmail && !admin) {
      return res.status(403).send({ message: 'Forbidden access: Cannot place order for another email' });
    }

    const newOrder = {
      customerEmail: submittedEmail,
      customerName:
        typeof req.body?.customerName === 'string' && req.body.customerName.trim()
          ? req.body.customerName.trim()
          : requesterEmail,
      items: verifiedItems,
      totalAmount: computedSubtotal,
      status: 'pending',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await db.collection('orders').insertOne(newOrder);
    return res.status(201).send({
      ...result,
      totalAmount: computedSubtotal,
      status: 'pending',
    });
  } catch (error) {
    console.error('Failed to create order:', error.message);
    return res.status(500).send({ message: 'Failed to create order' });
  }
});

// অর্ডার স্ট্যাটাস আপডেট (শুধুমাত্র অ্যাডমিন)
router.patch('/:id', verifyToken, verifyAdmin, async (req, res) => {
  try {
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).send({ message: 'Invalid order id' });
    }

    const status = typeof req.body?.status === 'string' ? req.body.status.trim().toLowerCase() : '';
    if (!ALLOWED_STATUS.includes(status)) {
      return res.status(400).send({ message: 'Invalid status value' });
    }

    const result = await getDb()
      .collection('orders')
      .updateOne(
        { _id: new ObjectId(req.params.id) },
        {
          $set: {
            status,
            updatedAt: new Date(),
          },
        }
      );

    if (result.matchedCount === 0) {
      return res.status(404).send({ message: 'Order not found' });
    }

    return res.send(result);
  } catch (error) {
    console.error('Failed to update order:', error.message);
    return res.status(500).send({ message: 'Failed to update order' });
  }
});

module.exports = router;