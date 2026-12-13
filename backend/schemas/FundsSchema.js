const { Schema } = require("mongoose");

const FundsSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "user", required: true, unique: true },
    openingBalance: { type: Number, default: 0 },
    availableCash: { type: Number, default: 0 },
    usedMargin: { type: Number, default: 0 },
    payin: { type: Number, default: 0 },
    transactions: [
      {
        type: { type: String, enum: ["ADD", "WITHDRAW"] },
        amount: Number,
        date: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

module.exports = { FundsSchema };