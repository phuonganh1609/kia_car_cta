import express from "express";
import cors from "cors";
import appointmentRoute from "./routes/appointment.route.js";

const app = express();
const corsOptions = {
  origin: function (origin, callback) {
    // Allow requests with no origin (mobile apps, Postman, etc.)
    if (!origin) return callback(null, true);

    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      console.log("CORS blocked origin:", origin);
      callback(null, false);
    }
  },
  credentials: true, // Allow cookies and credentials
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
};
// Middleware
app.use(cors(corsOptions));
app.use(express.json());

// Health Check
app.get("/ping", (req, res) => {
  res.send("pong");
});

// Routes
app.use("/api/appointments", appointmentRoute);
// Error handling middlewares (must be after all routes)
app.use(notFound);
app.use(errorHandler);


export default app;