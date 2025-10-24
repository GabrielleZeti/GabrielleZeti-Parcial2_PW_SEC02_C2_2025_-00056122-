import { cuentas } from '../data/cuentasData.js';

//GET /cuentas listar todas las cuentas
export const getAllCuentas = (req, res) => {
    try {
        res.json({
            count: cuentas.length,
            data: cuentas
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET /cuenta/:id-obtener cuenta por id
export const getCuentaById = (req, res) => {
    try {
        const { id } = req.params;
        const cuenta = cuentas.find(c => c.id === id);

        res.json({
            finded: !!cuenta,
            account: cuenta || null
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET /cuentas?queryParam=valor-buscar por parametro
export const searchCuentas = (req, res) => {
    try {
        const { id, nombre, genero } = req.query;
        let resultados = [];

        if (id) {
            resultados = cuentas.filter(c => c.id === id);
        } else if (nombre) {
            resultados = cuentas.filter(c =>
                c.nombre.toLowerCase().includes(nombre.toLowerCase())
            );
        } else if (genero) {
            resultados = cuentas.filter(c =>
                c.genero.toLowerCase() === genero.toLowerCase()
            );
        }

        const response = {
            finded: resultados.length > 0,
            count: resultados.length
        };

        if (resultados.length === 1) {
            response.account = resultados[0];
        } else if (resultados.length > 1) {
            response.data = resultados;
        }

        res.json(response);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET /cuentasBalance-balance total
export const getCuentasBalance = (req, res) => {
    try {
        const cuentasActivas = cuentas.filter(c => c.isActive);
        const totalBalance = cuentasActivas.reduce((sum, cuenta) =>
            sum + cuenta.balance, 0
        );

        res.json({
            status: cuentasActivas.length > 0,
            accountBalance: totalBalance.toFixed(2),
            activeAccounts: cuentasActivas.length
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};