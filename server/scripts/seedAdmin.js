/**
 * One-time script to create the initial admin user in MongoDB.
 * Run with: npm run seed:admin
 *
 * Reads SEED_ADMIN_NAME / SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD from .env.
 * If an admin with that email already exists, the script does nothing
 * (safe to re-run).
 */
require("dotenv").config();
const mongoose = require("mongoose");
const Admin = require("../models/Admin");

const run = async () => {
  const { MONGODB_URI, SEED_ADMIN_NAME, SEED_ADMIN_EMAIL, SEED_ADMIN_PASSWORD } = process.env;

  if (!MONGODB_URI) {
    console.error("MONGODB_URI is not set. Add it to server/.env first.");
    process.exit(1);
  }
  if (!SEED_ADMIN_EMAIL || !SEED_ADMIN_PASSWORD) {
    console.error("SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD must be set in server/.env.");
    process.exit(1);
  }

  await mongoose.connect(MONGODB_URI);

  const existing = await Admin.findOne({ email: SEED_ADMIN_EMAIL.toLowerCase().trim() });
  if (existing) {
    console.log(`Admin already exists for ${SEED_ADMIN_EMAIL} — nothing to do.`);
    await mongoose.disconnect();
    return;
  }

  await Admin.create({
    name: SEED_ADMIN_NAME || "Admin User",
    email: SEED_ADMIN_EMAIL,
    password: SEED_ADMIN_PASSWORD, // hashed automatically by the pre-save hook
  });

  console.log(`Admin created: ${SEED_ADMIN_EMAIL}`);
  await mongoose.disconnect();
};

run().catch((err) => {
  console.error("Seed failed:", err.message);
  process.exit(1);
});
