const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv://pasimduamarakoon1239_db_user:42PSU0o5EEGm4JAJ@cluster0.dwqcmaq.mongodb.net/smilecare?retryWrites=true&w=majority")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const appointmentSchema = new mongoose.Schema({
    name: String,
    email: String,
    service: String,
    date: String,
    time: String
});

const Appointment = mongoose.model("Appointment", appointmentSchema);

const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: "*" }
});

io.on("connection", (socket) => {
    console.log("Admin Connected");
});

app.post("/book", async (req, res) => {
    const newAppointment = new Appointment(req.body);
    await newAppointment.save();

    io.emit("newAppointment"); // 🔥 REAL TIME TRIGGER

    res.send("Appointment Saved Successfully");
});

app.get("/all", async (req, res) => {
  try {
    const data = await Appointment.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Error fetching data" });
  }
});

app.delete("/delete/:id", async (req, res) => {
    await Appointment.findByIdAndDelete(req.params.id);
    io.emit("newAppointment"); // 🔥 update after delete
    res.json({ message: "Deleted Successfully" });
});

server.listen(5000, () => {
    console.log("Server running on port 5000");
});