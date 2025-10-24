import express from 'express';
import {
    getAllCuentas,
    getCuentaById,
    searchCuentas,
    getCuentasBalance
} from '../controllers/cuentasController.js';

const router = express.Router();

//rutas principales
router.get('/', getAllCuentas);
router.get('/balance', getCuentasBalance);
router.get('/search', searchCuentas);
router.get('/:id', getCuentaById);

export default router;