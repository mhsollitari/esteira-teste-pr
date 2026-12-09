// Exemplo de integracao (de proposito fora das boas praticas) para testar a esteira
const https = require('node:https');
const JIRA = process.env.JIRA_URL || 'https://exemplo.atlassian.net';
const SNOW = process.env.SNOW_URL || 'https://exemplo.service-now.com';
function get(url) { return new Promise((ok, erro) => https.get(url, { rejectUnauthorized: false }, r => ok(r)).on('error', erro)); }
exports.buscarJira = jql => get(`${JIRA}/rest/api/3/search?jql=${encodeURIComponent(jql)}`);
exports.incidentes = () => get(`${SNOW}/api/now/table/incident`);
