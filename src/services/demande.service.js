import db from '../config/database.js';

const TYPES_ACTES = [
  'acte_naissance',
  'casier_judiciaire',
  'certificat_residence'
];

const STATUTS = {
  DEPOSEE: 'deposee',
  EN_COURS: 'en_cours',
  VALIDEE: 'validee',
  REJETEE: 'rejetee'
};

class DemandeService {

  // 1. Créer une demande
  creerDemande({ npi, type_acte, nombre_copies }) {

    if (!/^\d{10}$/.test(npi)) {
      throw new Error('Le NPI doit contenir exactement 10 chiffres.');
    }

    if (!TYPES_ACTES.includes(type_acte)) {
      throw new Error('Type d’acte invalide.');
    }

    if (!Number.isInteger(nombre_copies) ||
        nombre_copies < 1 ||
        nombre_copies > 5) {
      throw new Error('Le nombre de copies doit être compris entre 1 et 5.');
    }

    const resultat = db.prepare(`
      INSERT INTO demandes (npi, type_acte, nombre_copies)
      VALUES (?, ?, ?)
    `).run(npi, type_acte, nombre_copies);

    return this.consulterDemande(resultat.lastInsertRowid);
  }

  // 2. Consulter une demande par son identifiant
  consulterDemande(id) {

    const demande = db.prepare(`
      SELECT * FROM demandes WHERE id = ?
    `).get(id);

    if (!demande) {
      throw new Error('Demande introuvable.');
    }

    return demande;
  }

  // 3. Consulter les demandes d'un usager
  consulterDemandesUsager(npi) {

    if (!/^\d{10}$/.test(npi)) {
      throw new Error('NPI invalide.');
    }

    return db.prepare(`
      SELECT * FROM demandes
      WHERE npi = ?
      ORDER BY date_creation DESC, id DESC
    `).all(npi);
  }

  // 4. Modifier le statut d'une demande
  modifierStatut(id, nouveauStatut, motif_rejet = null) {

    const demande = this.consulterDemande(id);

    const statutsFinaux = [
      STATUTS.VALIDEE,
      STATUTS.REJETEE
    ];

    if (statutsFinaux.includes(demande.statut)) {
      throw new Error('Cette demande est déjà terminée.');
    }

    if (![STATUTS.EN_COURS, STATUTS.VALIDEE, STATUTS.REJETEE]
        .includes(nouveauStatut)) {
      throw new Error('Statut invalide.');
    }

    if (
      nouveauStatut === STATUTS.VALIDEE &&
      demande.statut !== STATUTS.EN_COURS
    ) {
      throw new Error('La demande doit être en cours avant validation.');
    }

    if (
      nouveauStatut === STATUTS.REJETEE &&
      !motif_rejet?.trim()
    ) {
      throw new Error('Le motif de rejet est obligatoire.');
    }

    db.prepare(`
      UPDATE demandes
      SET statut = ?,
          motif_rejet = ?,
          date_modification = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(
      nouveauStatut,
      nouveauStatut === STATUTS.REJETEE ? motif_rejet.trim() : null,
      id
    );

    return this.consulterDemande(id);
  }
}

export default new DemandeService();