
import demandeService from '../services/demande.service.js';

class DemandeController {
  async creer(req, res, next) {
    try {
      const demande = await demandeService.creerDemande(req.body);

      res.status(201).json({
        message: 'Demande créée avec succès.',
        data: demande
      });
    } catch (error) {
      next(error);
    }
  }

  async consulter(req, res, next) {
    try {
      const demande = await demandeService.consulterDemande(
        Number(req.params.id)
      );

      res.status(200).json({ data: demande });
    } catch (error) {
      next(error);
    }
  }

  async consulterParNpi(req, res, next) {
    try {
      const demandes = await demandeService.consulterDemandesUsager(
        req.params.npi
      );

      res.status(200).json({
        total: demandes.length,
        data: demandes
      });
    } catch (error) {
      next(error);
    }
  }

  async modifierStatut(req, res, next) {
    try {
      const { statut, motif_rejet } = req.body;

      const demande = await demandeService.modifierStatut(
        Number(req.params.id),
        statut,
        motif_rejet
      );

      res.status(200).json({
        message: 'Statut de la demande mis à jour.',
        data: demande
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new DemandeController();
