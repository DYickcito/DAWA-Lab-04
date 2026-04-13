const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.render('index', { titulo: 'Inicio' });
});

router.get('/catalogo', (req, res) => {
    const juegos = [
        { nombre: 'Valorant', genero: 'Shooter Táctico', plataforma: 'PC' },
        { nombre: 'Roblox', genero: 'Sandbox', plataforma: 'Multiplataforma' },
        { nombre: 'Clash Royale', genero: 'Estrategia', plataforma: 'Móvil' }
    ];
    res.render('catalogo', { titulo: 'Catálogo de Juegos', juegos: juegos });
});

router.get('/acerca', (req, res) => {
    res.render('acerca', { titulo: 'Acerca de' });
});

module.exports = router;