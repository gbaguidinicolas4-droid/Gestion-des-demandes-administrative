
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

  async creerDemande({ npi, type_acte, nombre_copies }) {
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

    const resultat = await db.query(`
      INSERT INTO demandes (npi, type_acte, nombre_copies)
      VALUES ($1, $2, $3)
      RETURNING id
    `, [npi, type_acte, nombre_copies]);

    return this.consulterDemande(resultat.rows[0].id);
  }

  async consulterDemande(id) {
    const resultat = await db.query(
      'SELECT * FROM demandes WHERE id = $1',
      [id]
    );

    if (resultat.rows.length === 0) {
      throw new Error('Demande introuvable.');
    }

    return resultat.rows[0];
  }

  async consulterDemandesUsager(npi) {
    if (!/^\d{10}$/.test(npi)) {
      throw new Error('NPI invalide.');
    }

    const resultat = await db.query(`
      SELECT * FROM demandes
      WHERE npi = $1
      ORDER BY date_creation DESC, id DESC
    `, [npi]);

    return resultat.rows;
  }

  async modifierStatut(id, nouveauStatut, motif_rejet = null) {
    const demande = await this.consulterDemande(id);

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

    await db.query(`
      UPDATE demandes
      SET statut = $1,
          motif_rejet = $2,
          date_modification = CURRENT_TIMESTAMP
      WHERE id = $3
    `, [
      nouveauStatut,
      nouveauStatut === STATUTS.REJETEE ? motif_rejet.trim() : null,
      id
    ]);

    return this.consulterDemande(id);
  }
}

export default new DemandeService();
