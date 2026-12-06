
import express from 'express';
import demandeRoutes from './routes/demande.routes.js';
import errorMiddleware from './middlewares/error.middleware.js';
import { initDatabase } from './config/database.js';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './config/swagger.js';

const app = express();
let databaseReady;

async function databaseMiddleware(req, res, next) {
  try {
    databaseReady ??= initDatabase();
    await databaseReady;
    next();
  } catch (error) {
    databaseReady = undefined;
    next(error);
  }
}

app.use(express.json());

// Documentation Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Route principale
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'API de gestion des demandes administratives opérationnelle.',
    endpoints: {
      creer: 'POST /api/demandes',
      consulter: 'GET /api/demandes/:id',
      consulterParNpi: 'GET /api/demandes/npi/:npi',
      modifierStatut: 'PATCH /api/demandes/:id/statut'
    }
  });
});

// Routes des demandes
app.use('/api/demandes', databaseMiddleware, demandeRoutes);

// Route introuvable
app.use((req, res) => {
  res.status(404).json({
    message: 'Route introuvable.'
  });
});

// Gestion des erreurs
app.use(errorMiddleware);

export default app;
