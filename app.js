// server.js
const express = require('express');
const app = express();
const navigationRoutes = require('./routes/navigation_routes.js')
const authRoutes = require('./routes/authorization.js');
const PORT = process.env.PORT || 3000;
const cors = require('cors');

app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true // only if using cookies
}));

app.use(express.json());

app.use('/api', navigationRoutes);


app.use('/api/user', authRoutes)



// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});