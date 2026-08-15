import 'dotenv/config';
import { neon } from '@neondatabase/serverless';

// Inicializa a conexão com a URL do seu arquivo .env
export const sql = neon(process.env.DATABASE_URL);