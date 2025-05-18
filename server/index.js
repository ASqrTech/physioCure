require('dotenv').config();
const express = require('express');
const app= express();
const cors = require('cors');
const connection = require('./db');
const userRoutes = require('./routes/userRoute');
const appointmentRoutes = require('./routes/appointmentRouter');
const physioRoutes = require('./routes/physioRoute'); // Add the physio routes

//database connection
connection();
//middleware

app.use(express.json());
app.use(cors());
app.get('/', (req, res) => {
    res.send('Hello World!'); // Or render a view, or send any other response
});

// Routes
app.use('/api/physio', physioRoutes); // Add the physio routes
app.use('/api', userRoutes);
app.use('/api/appointment', appointmentRoutes);


const port = process.env.PORT || 8080;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})
