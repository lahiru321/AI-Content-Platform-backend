const { v4: uuidv4 } = require('uuid');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const SALT_ROUNDS = parseInt(process.env.SALT_ROUNDS, 10) || 10;

const UserSchema = new mongoose.Schema(
  {
    _id: { type: String, default: () => uuidv4() },
    email: { type: String, required: true, unique: true, index: true },
    password_hash: { type: String, required: true, select: false },
    full_name: { type: String },
    first_name: { type: String },
    last_name: { type: String },
    is_deleted: { type: Boolean, default: false },
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
    toJSON: {
      transform(doc, ret) {
        ret.id = ret._id;
        delete ret._id;
        delete ret.__v;
        delete ret.password_hash;
        return ret;
      },
    },
  }
);

// Instance method to set password
UserSchema.methods.setPassword = async function (plain) {
  const hash = await bcrypt.hash(plain, SALT_ROUNDS);
  this.password_hash = hash;
  return this.password_hash;
};

// Instance method to verify password
UserSchema.methods.verifyPassword = async function (plain) {
  if (!this.password_hash) return false;
  return bcrypt.compare(plain, this.password_hash);
};

// Static helper to create user with hashed password
UserSchema.statics.createWithPassword = async function (attrs, plainPassword) {
  const hash = await bcrypt.hash(plainPassword, SALT_ROUNDS);
  const data = Object.assign({}, attrs, { password_hash: hash });
  return this.create(data);
};

module.exports = mongoose.model('User', UserSchema, 'users');
