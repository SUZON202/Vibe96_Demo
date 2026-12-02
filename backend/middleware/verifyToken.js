const admin = require('firebase-admin');

let firebaseInitialized = false;

const initFirebaseAdmin = () => {
  if (admin.apps.length > 0) {
    firebaseInitialized = true;
    return true;
  }

  const rawServiceAccount = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (!rawServiceAccount) {
    return false;
  }

  try {
    const parsedCert =
      typeof rawServiceAccount === 'string'
        ? JSON.parse(rawServiceAccount)
        : rawServiceAccount;

    if (parsedCert && typeof parsedCert.private_key === 'string') {
      parsedCert.private_key = parsedCert.private_key.replace(/\\n/g, '\n');
    }

    admin.initializeApp({
      credential: admin.credential.cert(parsedCert),
    });
    firebaseInitialized = true;
    return true;
  } catch (error) {
    console.error('Firebase Admin initialization error:', error.message);
    return false;
  }
};

initFirebaseAdmin();

const verifyToken = async (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';

  if (!token) {
    return res.status(401).send({ message: 'Unauthorized access: Missing token' });
  }

  // Reject client-side demo placeholder tokens on protected server routes
  if (token === 'demo-admin-token' || token.startsWith('demo-')) {
    return res.status(401).send({ message: 'Unauthorized access: Demo token not allowed' });
  }

  if (!firebaseInitialized && !initFirebaseAdmin()) {
    return res.status(503).send({ message: 'Authentication service unavailable' });
  }

  try {
    const decoded = await admin.auth().verifyIdToken(token);
    const normalizedUser = {
      uid: decoded.uid,
      email: decoded.email ? decoded.email.trim().toLowerCase() : '',
      role: decoded.role || null,
    };

    req.user = normalizedUser;
    req.decoded = normalizedUser;
    return next();
  } catch (error) {
    return res.status(401).send({ message: 'Invalid or expired token' });
  }
};

module.exports = verifyToken;