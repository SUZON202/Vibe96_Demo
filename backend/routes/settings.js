const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/verifyToken');
const verifyAdmin = require('../middleware/verifyAdmin');
const { getDb } = require('../database/db');

const ALLOWED_KEYS = [
  'restaurantName',
  'taxRate',
  'deliveryFee',
  'contactEmail',
  'contactPhone',
  'address',
  'logo',
  'currency',
  'openingTime',
  'closingTime',
];

function pickAndValidateSettings(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { error: 'Request body must be a JSON object' };
  }

  const safeData = {};

  for (const key of ALLOWED_KEYS) {
    if (!Object.prototype.hasOwnProperty.call(body, key) || body[key] === undefined) {
      continue;
    }

    const value = body[key];

    if (key === 'taxRate' || key === 'deliveryFee') {
      const num = Number(value);
      if (!Number.isFinite(num) || num < 0 || num > 10000) {
        return { error: `Invalid numeric value for ${key}` };
      }
      safeData[key] = Number(num.toFixed(2));
    } else if (typeof value === 'string') {
      const trimmed = value.trim();
      if (trimmed.length > 300) {
        return { error: `${key} exceeds maximum length` };
      }
      safeData[key] = trimmed;
    } else {
      return { error: `Invalid type for ${key}` };
    }
  }

  if (Object.keys(safeData).length === 0) {
    return { error: 'No valid settings fields provided' };
  }

  return { data: safeData };
}

async function saveSettings(req, res) {
  try {
    const { data, error } = pickAndValidateSettings(req.body);

    if (error) {
      return res.status(400).send({ message: error });
    }

    const updatePayload = {
      ...data,
      updatedAt: new Date(),
    };

    const result = await getDb().collection('settings').updateOne(
      { _id: 'main' },
      {
        $set: updatePayload,
        $setOnInsert: { _id: 'main', createdAt: new Date() },
      },
      { upsert: true }
    );

    return res.send({ success: true, result });
  } catch (error) {
    console.error('Failed to update settings:', error.message);
    return res.status(500).send({ message: 'Failed to save settings' });
  }
}

router.get('/', async (req, res) => {
  try {
    const settings = await getDb().collection('settings').findOne({ _id: 'main' });
    return res.send(settings || {});
  } catch (error) {
    console.error('Failed to load settings:', error.message);
    return res.status(500).send({ message: 'Failed to load settings' });
  }
});

router.post('/', verifyToken, verifyAdmin, saveSettings);
router.patch('/', verifyToken, verifyAdmin, saveSettings);

module.exports = router;