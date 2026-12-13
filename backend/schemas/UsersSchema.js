const { Schema } = require("mongoose");

const UsersSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, trim: true },
    password: { type: String, required: true }, // bcrypt hash
  },
  { timestamps: true }
);

module.exports = { UsersSchema };