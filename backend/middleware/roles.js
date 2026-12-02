const { getDb } = require('../database/db');

const ADMIN_ROLES = ['main_admin', 'sub_admin', 'admin'];

const normalizeRole = (role) => {
  if (!role || typeof role !== 'string') return '';
  return role.trim().toLowerCase();
};

const isAdminRole = (role) => {
  return ADMIN_ROLES.includes(normalizeRole(role));
};

const isAdminEmail = async (email) => {
  if (!email || typeof email !== 'string') return false;
  const normalizedEmail = email.trim().toLowerCase();
  if (!normalizedEmail) return false;

  const db = getDb();
  if (!db) return false;

  const user = await db.collection('users').findOne({
    email: { $regex: `^${escapeRegex(normalizedEmail)}$`, $options: 'i' },
  });

  if (!user) return false;
  if (user.isDemo || user.demoUser) return false;

  return isAdminRole(user.role);
};

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

module.exports = {
  ADMIN_ROLES,
  normalizeRole,
  isAdminRole,
  isAdminEmail,
};