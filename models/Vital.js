const mongoose = require("mongoose");

const vitalSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    bp: { type: String, required: true },
    sugar: { type: Number, required: true },
    weight: { type: Number, required: true },
    date: { type: Date, required: true },
    notes: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Vital", vitalSchema);
