const express = require('express');
const router = express.Router();
const { connectToDatabase } = require('../models/db');
const { ObjectId } = require('mongodb');

// TAREA 4: Conectar a la base de datos
router.use(async (req, res, next) => {
    try {
        req.db = await connectToDatabase();
        next();
    } catch (error) {
        res.status(500).json({ error: 'Database connection failed' });
    }
});

// TAREA 5: Ruta GET /api/gifts
router.get('/', async (req, res) => {
    try {
        const gifts = await req.db.collection('gifts').find({}).toArray();
        res.json(gifts);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// TAREA 5: Ruta GET /api/gifts/:id
router.get('/:id', async (req, res) => {
    try {
        const gift = await req.db.collection('gifts').findOne({
            _id: new ObjectId(req.params.id)
        });
        
        if (!gift) {
            return res.status(404).json({ error: 'Gift not found' });
        }
        
        res.json(gift);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;