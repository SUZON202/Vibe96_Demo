const express = require('express');
const { ObjectId } = require('mongodb');
const router = express.Router();
const verifyToken = require('../middleware/verifyToken');
const verifyAdmin = require('../middleware/verifyAdmin');
const { isAdminRole, normalizeRole } = require('../middleware/roles');
const { getDb } = require('../database/db');

const ALLOWED_USER_ROLES = ['user', 'admin', 'main_admin', 'sub_admin'];

// সব ইউজার দেখা (শুধুমাত্র অ্যাডমিনদের জন্য)
router.get('/', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const usersCollection = getDb().collection('users');
    const users = await usersCollection.find({}).toArray();
    return res.send(users);
  } catch (error) {
    console.error('Failed to fetch users:', error.message);
    return res.status(500).send({ message: 'Failed to load users' });
  }
});

// নতুন ইউজার তৈরি (ডিফল্ট role: 'user' ফিক্সড)
router.post('/', verifyToken, async (req, res) => {
  try {
    const { name, email, photoURL } = req.body || {};
    const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
    const tokenEmail = (req.user?.email || req.decoded?.email || '').trim().toLowerCase();

    if (!normalizedEmail) {
      return res.status(400).send({ message: 'Valid email is required' });
    }

    if (tokenEmail !== normalizedEmail) {
      return res.status(403).send({ message: 'Forbidden access: Email mismatch' });
    }

    const usersCollection = getDb().collection('users');
    const existingUser = await usersCollection.findOne({ email: normalizedEmail });

    if (existingUser) {
      return res.send({ message: 'User already exists', insertedId: null });
    }

    // ক্লায়েন্ট থেকে যাই আসুক, সব নতুন ইউজার ডিফল্টভাবে 'user' হবে
    const newUser = {
      name: typeof name === 'string' ? name.trim() : '',
      email: normalizedEmail,
      photoURL: typeof photoURL === 'string' ? photoURL.trim() : '',
      role: 'user',
      createdAt: new Date(),
    };

    const result = await usersCollection.insertOne(newUser);
    return res.send(result);
  } catch (error) {
    console.error('Failed to create user:', error.message);
    return res.status(500).send({ message: 'Failed to create user' });
  }
});

// রোল চেক করা (নিজের রোল অথবা অ্যাডমিন হলে যেকোনো ইউজারের রোল)
router.get('/role/:email', verifyToken, async (req, res) => {
  try {
    const targetEmail = decodeURIComponent(req.params.email || '').trim().toLowerCase();
    const requesterEmail = (req.user?.email || req.decoded?.email || '').trim().toLowerCase();

    if (!targetEmail) {
      return res.status(400).send({ message: 'Valid email parameter is required' });
    }

    const usersCollection = getDb().collection('users');
    const requester = await usersCollection.findOne({ email: requesterEmail });
    const isAdmin = isAdminRole(requester?.role);

    if (!isAdmin && requesterEmail !== targetEmail) {
      return res.status(403).send({ message: 'Forbidden access' });
    }

    const user = await usersCollection.findOne({ email: targetEmail });
    return res.send({
      role: user?.role || 'user',
      isAdmin: isAdminRole(user?.role),
    });
  } catch (error) {
    console.error('Failed to check user role:', error.message);
    return res.status(500).send({ message: 'Failed to check user role' });
  }
});

// ইউজার রোল আপডেট করা (শুধুমাত্র অ্যাডমিনদের জন্য)
router.patch('/:id/role', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    if (!ObjectId.isValid(id)) {
      return res.status(400).send({ message: 'Invalid user ID' });
    }

    const requestedRole = normalizeRole(req.body?.role);
    if (!ALLOWED_USER_ROLES.includes(requestedRole)) {
      return res.status(400).send({ message: 'Invalid role specified' });
    }

    const usersCollection = getDb().collection('users');
    const result = await usersCollection.updateOne(
      { _id: new ObjectId(id) },
      { $set: { role: requestedRole, updatedAt: new Date() } }
    );

    if (result.matchedCount === 0) {
      return res.status(404).send({ message: 'User not found' });
    }

    return res.send(result);
  } catch (error) {
    console.error('Failed to update user role:', error.message);
    return res.status(500).send({ message: 'Failed to update user role' });
  }
});

module.exports = router;