const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const UserSchema = new mongoose.Schema({
  name: { type: String },
  email: { type: String, index: true, unique: true, sparse: true },
  phone: { type: String, index: true },
  passwordHash: String,
  role: { type: String, enum: ["admin","candidate","captain","worker"], default: "worker" },
  orgId: { type: mongoose.Types.ObjectId, ref: "Org" },
  booths: [{ type: mongoose.Types.ObjectId, ref: "Booth" }],
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

UserSchema.methods.setPassword = async function(password) {
  this.passwordHash = await bcrypt.hash(password, 12);
}
UserSchema.methods.validatePassword = async function(password) {
  return bcrypt.compare(password, this.passwordHash);
}

module.exports = mongoose.model("User", UserSchema);
