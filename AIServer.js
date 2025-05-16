require('dotenv').config();

// =====================================================================
// Connect Middleware
// =====================================================================
const express = require('express');
const cors = require('cors');
const multer = require('multer');



// =====================================================================
// Initial Setup
// =====================================================================
const app = express();
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse form data
app.use(cors()); // Allow Cross-Origin Requests



const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}...`);
    console.log(`http://localhost:${PORT}`);
});



// =====================================================================
// Serve Static Files From 'client' Directory
// =====================================================================
app.use(express.static('client'));



// =====================================================================
// 🌟 Authentication Routes
// =====================================================================

// Password Hashing:
// const bcrypt = require('bcrypt');
// const session = require('express-session');
// const hashedPassword = await bcrypt.hash('plainPassword', 12);

// Middlewares:
// app.use(session({
//     secret: 'key',
//     resave: false,
//     saveUninitialized: true
// }));

// Password Verification:
// const match = await bcrypt.compare('plainPassword', hashedPassword);

// Session Setup:
// const session = require('express-session');
// app.use(session ({
//     secret: 'key',
//     resave: false,
//     saveUninitialized: true 
// }));

// Login & Setup
// app.post('/session', (req, res) => {
//     req.session.userId = user._id;
// });



// =====================================================================
// 🌟 Database Connection, Schema, etc.
// =====================================================================

// 🌟 Quick Mongoose Model Setup
// const mongoose = require('mongoose');
// const ExampleSchema = new mongoose.Schema({
//   name: String,
//   value: Number
// });
// const ROUTE = mongoose.model('Example', ExampleSchema);
// module.exports = Example;

// 🌟 Quick Sequelize Model Setup
// const Sequelize = require('sequelize');
// const db = new Sequelize('postgres://user:password@host/database');
// const ExampleSchema = db.define('Photo', {
//     name: Sequelize.STRING,
//     value: Sequelize.STRING
// });



// =====================================================================
// Crud, ENDPOINT: create element : Create => Post
// =====================================================================
app.post('/ROUTE', async (req, res) => {
    const { name, value } = req.body;
    try {
        const BUTTERNUT = await Butternut.create({ name, value });
        res.status(201).json({ message: 'Created!', BUTTERNUT });
    } catch (err) {
        res.status(500).json({ message: 'Server error: C' });
    }
});



// =====================================================================
// cRud, ENDPOINT: retrieve element : Read => Get
// =====================================================================

// Retrieve All
app.get('/ROUTE', async (req, res) => {
    try {
        const ZUCCHINI = await Zucchini.findAll();
        res.status(200).json({ message: 'Retrieving items...', ZUCCHINI});
    } catch (err) {
        res.status(500).json({ message: 'Server error: R1' });
    }
});

// Retrieve One
app.get('/ROUTE/:id', async (req, res) => {
    try {
        const SUMMER = await Summer.findByPk(req.params.id);
        if (SUMMER) res.status(200).json(resource);
        else res.status(404).json({ message: 'Not Found.'});
    } catch (err) {
        res.status(500).json({ message: 'Server error: R2' });
    }
});



// =====================================================================
// crUd, ENDPOINT: update elements : Update => Put
// =====================================================================
app.put('/ROUTE/:id', async (req, res) => {
    try {
        const { name, value } = req.body;
        const SPAGHETTI = await SPAGHETTI.findByPk(req.params.id);
    } catch (err) {
        res.status(500).json({ message: 'Server error: U' })
    }

    if (SPAGHETTI) {
        resource.name = "";
        resource.text = "";
        await resource.save();
        res.status(200).json(resource);
        res.json({ message: 'Updated!' });
    } else {
        res.status(404).json({ message: 'Resource not found' });
    }
});


// =====================================================================
// cruD, ENDPOINT: delete element : Delete => Delete
// =====================================================================
app.delete('/ROUTE/:id', async (req, res) => {
    const ACORN = await Acorn.findByPk(req.params.id);

    try {
        if (ACORN) {
            await resource.destroy();
            res.status(204).send();
            res.json({ message: 'Delete Successful!' });
        } else {
            res.status(404).json({ message: 'Resource not found' });
        }
        res.json({ message: 'Deleted!' });
    } catch (err) {
        res.status(500).json({ message: 'D' })
    }
});

