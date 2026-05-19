#!/usr/bin/env node
/**
 * gsc-auth.mjs — Autorisation OAuth2 Google (à lancer UNE SEULE FOIS)
 *
 * Prérequis :
 *   secrets/gsc-oauth-client.json  (téléchargé depuis Google Cloud Console)
 *
 * Usage :
 *   node scripts/gsc-auth.mjs
 *
 * Résultat :
 *   secrets/gsc-tokens.json  (refresh_token persistant)
 */

import { OAuth2Client } from 'google-auth-library';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'node:http';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');

const CLIENT_FILE = join(ROOT, 'secrets', 'gsc-oauth-client.json');
const TOKENS_FILE = join(ROOT, 'secrets', 'gsc-tokens.json');
const PORT = 4567;
const REDIRECT_URI = `http://localhost:${PORT}`;

const SCOPES = ['https://www.googleapis.com/auth/webmasters.readonly'];

if (!existsSync(CLIENT_FILE)) {
  console.error(
    '❌ Fichier introuvable : secrets/gsc-oauth-client.json\n' +
    '\n' +
    '   Étapes :\n' +
    '   1. console.cloud.google.com → APIs & Services → Identifiants\n' +
    '   2. Créer des identifiants → ID client OAuth 2.0\n' +
    '   3. Type : Application de bureau\n' +
    '   4. Télécharger le JSON → secrets/gsc-oauth-client.json\n'
  );
  process.exit(1);
}

const raw = JSON.parse(readFileSync(CLIENT_FILE, 'utf-8'));
const creds = raw.installed ?? raw.web;
if (!creds) {
  console.error('❌ Format JSON invalide. Vérifier que c\'est bien un OAuth2 client JSON.');
  process.exit(1);
}

const oauth2 = new OAuth2Client(creds.client_id, creds.client_secret, REDIRECT_URI);

const authUrl = oauth2.generateAuthUrl({
  access_type: 'offline',
  scope: SCOPES,
  prompt: 'consent',
});

console.log('');
console.log('╔════════════════════════════════════════════════╗');
console.log('║  GSC OAuth2 — Autorisation initiale (1 fois)  ║');
console.log('╚════════════════════════════════════════════════╝');
console.log('');
console.log('🌐 Ouvre ce lien dans ton navigateur :');
console.log('');
console.log('   ' + authUrl);
console.log('');
console.log('⏳ En attente de l\'autorisation sur http://localhost:' + PORT + ' ...');
console.log('');

const code = await new Promise((resolve, reject) => {
  const server = createServer((req, res) => {
    const url = new URL(req.url, `http://localhost:${PORT}`);
    const code = url.searchParams.get('code');
    const error = url.searchParams.get('error');

    if (error) {
      res.writeHead(400, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end('<h2>❌ Autorisation refusée.</h2><p>Tu peux fermer cette fenêtre.</p>');
      server.close();
      reject(new Error('Autorisation refusée : ' + error));
      return;
    }

    if (code) {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end('<h2>✅ Autorisation accordée !</h2><p>Tu peux fermer cette fenêtre et revenir au terminal.</p>');
      server.close();
      resolve(code);
    }
  });

  server.listen(PORT, () => {});
  server.on('error', reject);
});

const { tokens } = await oauth2.getToken(code);
writeFileSync(TOKENS_FILE, JSON.stringify(tokens, null, 2), 'utf-8');

console.log('✅ Tokens sauvegardés dans secrets/gsc-tokens.json');
console.log('');
console.log('Lance maintenant :');
console.log('  pnpm gsc         → rapport complet (7j + 28j + indexation)');
console.log('  pnpm gsc:inspect → indexation uniquement');
console.log('');
