
import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';

describe('API de gestion des demandes administratives', () => {

  it('doit répondre avec un message sur la route principale', async () => {
    const response = await request(app).get('/');

    expect(response.status).toBe(200);
    expect(response.body.message).toBeDefined();
  });

  it('doit refuser un NPI invalide', async () => {
    const response = await request(app)
      .post('/api/demandes')
      .send({
        npi: '12345',
        type_acte: 'acte_naissance',
        nombre_copies: 1
      });

    expect(response.status).toBe(400);
    expect(response.body.message).toContain('NPI');
  });

  it('doit refuser un type d’acte invalide', async () => {
    const response = await request(app)
      .post('/api/demandes')
      .send({
        npi: '1234567890',
        type_acte: 'carte_identite',
        nombre_copies: 1
      });

    expect(response.status).toBe(400);
    expect(response.body.message).toContain('Type');
  });

  it('doit refuser un nombre de copies supérieur à 5', async () => {
    const response = await request(app)
      .post('/api/demandes')
      .send({
        npi: '1234567890',
        type_acte: 'acte_naissance',
        nombre_copies: 6
      });

    expect(response.status).toBe(400);
    expect(response.body.message).toContain('copies');
  });

});




