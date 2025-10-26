const express = require('express');
const app = express();
const dotenv = require('dotenv')
dotenv.config()

const connection = require('./app/config/db')
const blogRoutes = require('./app/routes/blogRoutes');

// ✅ ADD THESE MIDDLEWARES (Fixes req.body undefined)
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies

// Routes
app.use('/api/blogs', blogRoutes);

app.get('/', (req, res) => {
   res.send('API Working')
})

const PORT = process.env.PORT || 4000;

// ✅ REMOVE THE DUPLICATE app.listen(3000)
app.listen(PORT, () => {
   console.log(`🚀 Server Running On Port ${PORT}`);
})