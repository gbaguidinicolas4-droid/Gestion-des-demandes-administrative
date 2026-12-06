
import { Router } from 'express';
import demandeController from '../controllers/demande.controller.js';

const router = Router();

/**
 * @swagger
 * /api/demandes:
 *   post:
 *     summary: Créer une demande administrative
 *     tags: [Demandes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - npi
 *               - type_acte
 *               - nombre_copies
 *             properties:
 *               npi:
 *                 type: string
 *                 example: "1234567890"
 *               type_acte:
 *                 type: string
 *                 enum: [acte_naissance, casier_judiciaire, certificat_residence]
 *               nombre_copies:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: Demande créée
 *       400:
 *         description: Données invalides
 */
router.post('/', demandeController.creer);

/**
 * @swagger
 * /api/demandes/npi/{npi}:
 *   get:
 *     summary: Consulter les demandes par NPI
 *     tags: [Demandes]
 *     parameters:
 *       - in: path
 *         name: npi
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Demandes trouvées
 */
router.get('/npi/:npi', demandeController.consulterParNpi);

/**
 * @swagger
 * /api/demandes/{id}:
 *   get:
 *     summary: Consulter une demande par son identifiant
 *     tags: [Demandes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Demande trouvée
 *       404:
 *         description: Demande introuvable
 */
router.get('/:id', demandeController.consulter);

/**
 * @swagger
 * /api/demandes/{id}/statut:
 *   patch:
 *     summary: Modifier le statut d'une demande
 *     tags: [Demandes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               statut:
 *                 type: string
 *                 example: validee
 *     responses:
 *       200:
 *         description: Statut modifié
 *       400:
 *         description: Statut invalide
 */
router.patch('/:id/statut', demandeController.modifierStatut);

export default router;
