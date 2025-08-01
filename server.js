const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");

const app = express();
const PORT = 5000;

// Replace with your real MongoDB Atlas URI 
const MONGO_URI = "mongodb+srv://karmukilannataraj:karmukilan@cluster0.rakvhpi.mongodb.net/karmukilan?retryWrites=true&w=majority&appName=Cluster0";

mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log(" Connected to MongoDB Atlas"))
.catch((err) => console.error(" MongoDB connection error:", err));

app.use(cors());
app.use(bodyParser.json());

// Mongoose Schema & Model
const bookingSchema = new mongoose.Schema({
  hall: String,
  date: String,
  from: String,
  to: String,
  occasion: String,
  studentIncharge: String,
  facultyIncharge: String,
  podium: Boolean,
  mics: Number,
  projector: Boolean,
  remarks: String,
}, { timestamps: true });

const Booking = mongoose.model("Booking", bookingSchema);

// POST endpoint
app.post("/api/book", async (req, res) => {
  try {
    const newBooking = new Booking(req.body);
    await newBooking.save();
    res.status(200).json({ message: " Booking saved to MongoDB" });
  } catch (error) {
    console.error("Error saving booking:", error);
    res.status(500).json({ message: " Failed to save booking" });
  }
});
app.get("/api/bookings", async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.status(200).json(bookings);
  } catch (error) {
    console.error("Error fetching bookings:", error);
    res.status(500).json({ message: "❌ Failed to fetch bookings" });
  }
});

app.listen(PORT, () => {
  console.log(` Server running on http://localhost:${PORT}`);
});
