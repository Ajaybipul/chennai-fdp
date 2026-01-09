const express = require('express');
const app = express();
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const userRouter = require('./routes/userRouter');
const cors = require('cors');
const cookieParser = require('cookie-parser');
dotenv.config();

const PORT = process.env.PORT || 8080;


connectDB();

// Middleware 
app.use(express.json());
app.use(cors({
  origin: 'http://localhost:5173',   // ⬅️ your React app origin
  credentials: true,                 // ⬅️ allow cookies
}));

app.use(cookieParser()); //




app.get('/', (req, res) => {
  res.send('Hello, World!');
  // Example error to test error handling

});

// Import routes

app.use('/api/users', userRouter);


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});







