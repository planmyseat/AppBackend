import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectToMongoDb from './db/connectToMongoDb.js';
import authRoutes from './routes/auth.route.js';
import adminRoutes from './routes/admin.route.js';

dotenv.config();
const app = express();

// Connect to MongoDB
 connectToMongoDb();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.send('Welcome to the Seating Plan App API');
}
);

app.use("/api/auth",authRoutes)  // Authentication routes
app.use("/api/admin",adminRoutes)  // Admin routes

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});