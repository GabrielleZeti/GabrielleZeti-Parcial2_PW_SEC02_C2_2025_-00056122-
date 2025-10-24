import express from 'express';
import cors from 'cors';
import cuentasRoutes from './routes/cuentasRoutes.js';

const app = express();
const PORT = 3130;

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use('/cuentas', cuentasRoutes);

//prueba
app.get('/', (req, res) => {
    res.json({
        message: 'API de Cuentas - Examen II Programacion Web',
        endpoints: {
            todasLasCuentas: 'GET /cuentas',
            cuentaPorId: 'GET /cuentas/:id',
            buscarCuentas: 'GET /cuentas/search?param=valor',
            balanceTotal: 'GET /cuentas/balance'
        }
    });
});

//rutas no encontradas
app.use('*', (req, res) => {
    res.status(404).json({ error: 'Ruta no encontrada' });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
    console.log(`📊 Endpoints disponibles:`);
    console.log(`   http://localhost:${PORT}/cuentas`);
    console.log(`   http://localhost:${PORT}/cuentas/balance`);
    console.log(`   http://localhost:${PORT}/cuentas/1`);
    console.log(`   http://localhost:${PORT}/cuentas/search?genero=femenino`);
});