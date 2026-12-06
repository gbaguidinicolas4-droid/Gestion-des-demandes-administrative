
import express from 'express';
import demandeRoutes from './routes/demande.routes.js';
import errorMiddleware from './middlewares/error.middleware.js';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './config/swagger.js';
import { initDatabase } from './config/database.js';

const app = express();

app.use(express.json());

// Initialisation de PostgreSQL une seule fois par instance
const databaseReady = initDatabase();

app.use(async (req, res, next) => {
  try {
    await databaseReady;
    next();
  } catch (error) {
    next(error);
  }
});

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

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

app.use('/api/demandes', demandeRoutes);

app.use((req, res) => {
  res.status(404).json({
    message: 'Route introuvable.'
  });
});

app.use(errorMiddleware);

export default app;
