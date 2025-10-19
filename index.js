const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/userRoutes');
const connectDB = require('./config/db');
const dotenv = require('dotenv')
dotenv.config();
const cookieParser = require("cookie-parser");
connectDB()
const jwt= require('jsonwebtoken')


const allowedOrigins =
  process.env.NODE_ENV === "production"
    ? [process.env.PROD_CLIENT_URL]
    : [process.env.CLIENT_URL];

const app = express();

app.use(cors({
  origin: ["http://localhost:5173", "https://final-hackathon-smit-two.vercel.app"], 
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));


app.use("/uploads", express.static("uploads"));
// app.use("/api/reports", reportRoutes);
// app.use(
//   cors({
//     origin: function (origin, callback) {
//       if (!origin || allowedOrigins.includes(origin)) {
//         callback(null, true);
//       } else {
//         callback(new Error("Not allowed by CORS"));
//       }
//     },
//     credentials: true,
//     methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
//     allowedHeaders: ["Content-Type", "Authorization"],
//   })
// );

// app.options(".*", cors());

app.use((req, res, next) => {
  console.log("➡️", req.method, req.path, "from", req.headers.origin);
  next();
});

app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', require("./routes/userRoutes"));
app.use('/auth', require("./routes/userRoutes"));

app.use("/uploads", express.static("uploads"));


app.use('/api/reservations', require("./routes/reservationRoutes"));
app.use('/api/admin/reservation_list',require('./routes/reservationRoutes'))
app.use('/api/admin/reservations',require('./routes/reservationRoutes'))
app.use('/api/admin/reservations/rejected',require('./routes/reservationRoutes'))

app.use('/api/user',require('./routes/userRoutes'))

app.use("/api/user",require('./routes/reservationRoutes'))
app.use("/api/authentication",require('./routes/reservationRoutes'))

app.use("/get-reservation",require('./routes/reservationRoutes'))

app.use("/api/user-order",require('./routes/UserOrderRoutes'))
app.use("api/user",require('./routes/UserOrderRoutes'))

app.use("/api/users", require('./routes/userRoutes'));

app.use("/api/pay",require('./routes/pay.routes') );

app.get("/", (req, res) => {
  res.send("API is working ");
});


app.get("/auth/check", (req, res) => {
  try {
    const token = req.cookies.token;
    console.log(token,"token milgya hai")
    if (!token) return res.json({ authenticated: false });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log(decoded,"decoded variable")
    res.json({ authenticated: true, role: decoded.role });
  } catch (err) {
    console.error("JWT verify error:", err.message);

    res.json({ authenticated: false });
  }
});



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
