
import dotenv from 'dotenv';
import pg from 'pg';

dotenv.config();

const { Pool } = pg;

// Connexion à PostgreSQL sur Neon
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  },
  max: 5,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000
});

// Création de la table des demandes
export async function initDatabase() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS demandes (
      id SERIAL PRIMARY KEY,

      npi VARCHAR(10) NOT NULL
        CHECK (npi ~ '^[0-9]{10}$'),

      type_acte VARCHAR(50) NOT NULL
        CHECK (
          type_acte IN (
            'acte_naissance',
            'casier_judiciaire',
            'certificat_residence'
          )
        ),

      nombre_copies INTEGER NOT NULL
        CHECK (nombre_copies BETWEEN 1 AND 5),

      statut VARCHAR(20) NOT NULL DEFAULT 'deposee'
        CHECK (
          statut IN (
            'deposee',
            'en_cours',
            'validee',
            'rejetee'
          )
        ),

      motif_rejet TEXT,

      date_creation TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

      date_modification TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

      CHECK (
        statut != 'rejetee'
        OR (
          motif_rejet IS NOT NULL
          AND length(trim(motif_rejet)) > 0
        )
      )
    );
  `);

  await pool.query(`
    CREATE INDEX IF NOT EXISTS idx_demandes_npi
    ON demandes(npi);
  `);

  await pool.query(`
    CREATE INDEX IF NOT EXISTS idx_demandes_statut
    ON demandes(statut);
  `);

  console.log('Base de données PostgreSQL initialisée avec succès !');
}

export default pool;
