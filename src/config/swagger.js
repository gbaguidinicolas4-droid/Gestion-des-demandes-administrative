
import swaggerJsdoc from 'swagger-jsdoc';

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
        url: 'http://localhost:3000',
        description: 'Serveur local'
      }
    ],
    tags: [
      {
        name: 'Demandes',
        description: 'Gestion des demandes administratives'
      }
    ]
  },
  apis: ['./src/routes/*.js']
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;
