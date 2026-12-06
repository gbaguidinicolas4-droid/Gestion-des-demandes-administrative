import swaggerJsdoc from 'swagger-jsdoc';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isVercel = process.env.VERCEL === '1';

const serverUrl = isVercel
  ? `https://${process.env.VERCEL_URL}`
  : 'http://localhost:3000';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API de gestion des demandes administratives',
      version: '1.0.0',
      description: 'API permettant de créer, consulter et modifier les demandes d’actes administratifs.'
    },
    servers: [
      {
        url: serverUrl,
        description: isVercel ? 'Serveur en ligne' : 'Serveur local'
      }
    ],
    tags: [
      {
        name: 'Demandes',
        description: 'Gestion des demandes administratives'
      }
    ]
  },
  apis: [path.resolve(__dirname, '../routes/*.js')]
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;