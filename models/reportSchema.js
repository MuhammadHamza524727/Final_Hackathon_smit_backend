// const mongoose = require("mongoose");

// const reservationSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   event: { type: String, required: true },
//   phone: { type: String, required: true },
//   email: { type: String, required: true },
//   people: { type: Number, required: true },
//   status: {
//     type: String,
//     enum: ['pending', 'accepted', 'rejected'],
//     default: 'pending'
//   },
//   date: { type: Date, required: true },
//   // user: req.user.id
// }, { timestamps: true });

// const Reservation = mongoose.model("Reservation", reservationSchema);
// module.exports = Reservation



const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    reportType: { type: String, required: true },
    fileUrl: { type: String, required: true }, // Cloudinary / local URL
    date: { type: Date, required: true },
    time: { type: String, required: true },
    aiSummary: {
      en: String,
      ur: String,
    },
    abnormalValues: [
      {
        name: String,
        value: String,
        normal: String,
      },
    ],
    aiSuggestions: [String],
    doctorQuestions: [String],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Report", reportSchema);
