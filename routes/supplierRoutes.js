const express = require('express');
const router = express.Router();
const controller = require('../controllers/supplierController');

/**
 * @openapi
 * /suppliers:
 *   get:
 *     summary: Get suppliers list
 *     responses:
 *       200:
 *         description: list of suppliers
 */
router.get('/', controller.index);
router.get('/create', controller.showCreate);
router.post('/create', controller.create);
router.get('/edit/:id', controller.showEdit);
router.post('/edit/:id', controller.update);
router.post('/delete/:id', controller.remove);

module.exports = router;

