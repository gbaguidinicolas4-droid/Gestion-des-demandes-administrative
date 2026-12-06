import Database from 'better-sqlite3';
import dotenv from 'dotenv';
import fs from 'node:fs';
import path from 'node:path';

// Charger les variables d'environnement
dotenv.config();

// Définir le chemin de la base de données
const databasePath = path.resolve(
  process.cwd(),
  process.env.DATABASE_PATH || './data/database.sqlite'
);

// Créer le dossier data s'il n'existe pas
fs.mkdirSync(path.dirname(databasePath), { recursive: true });

// Connexion à SQLite
const db = new Database(databasePath);

// Activer les clés étrangères
db.pragma('foreign_keys = ON');

// Création de la table des demandes
db.exec(`
  CREATE TABLE IF NOT EXISTS demandes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    npi TEXT NOT NULL
      CHECK (
        length(npi) = 10
        AND npi NOT GLOB '*[^0-9]*'
      ),

    type_acte TEXT NOT NULL
      CHECK (
        type_acte IN (
          'acte_naissance',
          'casier_judiciaire',
          'certificat_residence'
        )
      ),

    nombre_copies INTEGER NOT NULL
      CHECK (nombre_copies BETWEEN 1 AND 5),

    statut TEXT NOT NULL DEFAULT 'deposee'
      CHECK (
        statut IN (
          'deposee',
          'en_cours',
          'validee',
          'rejetee'
        )
      ),

    motif_rejet TEXT,

    date_creation TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,

    date_modification TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CHECK (
      statut != 'rejetee'
      OR (
        motif_rejet IS NOT NULL
        AND length(trim(motif_rejet)) > 0
      )
    )
  );
`);

// Index pour accélérer les recherches par NPI
db.exec(`
  CREATE INDEX IF NOT EXISTS idx_demandes_npi
  ON demandes(npi);
`);

// Index pour filtrer les demandes par statut
db.exec(`
  CREATE INDEX IF NOT EXISTS idx_demandes_statut
  ON demandes(statut);
`);

console.log('Base de données SQLite initialisée avec succès !');

export default db;