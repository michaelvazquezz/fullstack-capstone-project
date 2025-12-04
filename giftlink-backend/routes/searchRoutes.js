const express = require('express');
const router = express.Router();
const { connectToDatabase } = require('../models/db');

router.use(async (req, res, next) => {
    try {
        req.db = await connectToDatabase();
        next();
    } catch (error) {
        res.status(500).json({ error: 'Database connection failed' });
    }
});

router.get('/', async (req, res) => {
    try {
        const { name, category, condition, age } = req.query;
        const query = {};
        
        // Filtro por nombre
        if (name) {
            query.name = { $regex: name, $options: 'i' };
        }
        
        // TAREA 6: Filtro por categoría
        if (category) {
            query.category = category;
        }
        
        // Filtro por condición
        if (condition) {
            query.condition = condition;
        }
        
        // Filtro por edad
        if (age) {
            query.age = parseInt(age);
        }
        
        const gifts = await req.db.collection('gifts').find(query).toArray();
        res.json(gifts);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;