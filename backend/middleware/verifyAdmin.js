const { isAdminEmail, isAdminRole } = require('./roles');

const verifyAdmin = async (req, res, next) => {
  try {
    const principal = req.user || req.decoded;
    const email = principal?.email;

    if (!email) {
      return res.status(401).send({ message: 'Unauthorized access: User identity missing' });
    }

    if (principal?.isDemoAdmin || principal?.isDemo) {
      return res.status(403).send({ message: 'Forbidden access: Demo session cannot perform admin mutations' });
    }

    const allowed = await isAdminEmail(email);
    if (!allowed && !isAdminRole(principal?.role)) {
      return res.status(403).send({ message: 'Forbidden access: Admins only' });
    }

    return next();
  } catch (error) {
    console.error('Authorization check error:', error.message);
    return res.status(500).send({ message: 'Authorization check failed' });
  }
};

module.exports = verifyAdmin;