const mongoose = require('mongoose');

module.exports = () => {
    try {
        mongoose.connect(process.env.DB);
        console.log('Connected to database');
    } catch (error) {
        console.log('Error connecting to database', error);
    }
};

