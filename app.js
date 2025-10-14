// server.js
const express = require('express');
const app = express();
const navigationRoutes = require('./routes/navigation_routes.js')
const authRoutes = require('./routes/authorization.js');
const PORT = process.env.PORT || 3000;
const cors = require('cors');
const path = require('path');




// app.use(cors({
//     origin: 'http://localhost:5173',
//     methods: ['GET', 'POST', 'PUT', 'DELETE'],
//     allowedHeaders: ['Content-Type', 'Authorization'],
//     credentials: true // only if using cookies
// }));

app.use(express.json());

app.use((req, res, next) => {
    res.set('Cache-Control', 'no-store');
    next();
});

// Serve static files from dist
app.use(express.static(path.join(__dirname, 'dist')));



app.use('/api', navigationRoutes);


app.use('/api/user', authRoutes)


// Fallback: serve index.html for any unknown route (for SPA routing)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});




// Start server
// Start server and bind to all interfaces
app.listen(PORT, '0.0.0.0', () => {
    console.log(`✅ Server running on port ${PORT}`);
});
