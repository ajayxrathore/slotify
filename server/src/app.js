import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import testRoutes from "./routes/testRoutes.js";
import shopRoutes from "./routes/shopRoutes.js";
import serviceRoutes from "./routes/serviceRoutes.js";
import scheduleRoutes from "./routes/scheduleRoutes.js";
import slotRoutes from "./routes/slotRoutes.js"
import bookingRoutes from "./routes/bookingRoutes.js";
import { errorHandler, notFound } from "./middlewares/errorMiddleware.js";
const app = express();

app.use(cors({
    origin: "https://appointly-qsph.onrender.com",
    credentials: true,
  }))

app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/test", testRoutes);
app.use("/api/shops", shopRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/schedules", scheduleRoutes);
app.use("/api/slots", slotRoutes);
app.use("/api/bookings", bookingRoutes);
app.get('/',(req,res)=>{
  res.send("This server is managed by AJAY RATHORE")
})
app.use(notFound);
app.use(errorHandler);
export default app;
