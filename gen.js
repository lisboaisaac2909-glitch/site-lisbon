// Gera o projeto Android (Trusted Web Activity) do app LISBON STAFF.
const path = require('path');
const fs = require('fs');
const {TwaManifest, TwaGenerator, ConsoleLog} = require('@bubblewrap/core');
(async () => {
  const log = new ConsoleLog('gen');
  const murl = 'https://lisbonservice.com.br/trabalhe-conosco/conta/manifest.webmanifest';
  const wm = await (await fetch(murl)).json();
  const twa = TwaManifest.fromWebManifestJson(new URL(murl), wm);
  twa.packageId = 'br.com.lisbonservice.trabalhos';
  twa.name = 'LISBON STAFF';
  twa.launcherName = 'LISBON STAFF';
  twa.appVersionName = process.env.VERSAO || '1.0.0';
  twa.appVersionCode = parseInt(process.env.CODIGO || '1', 10);
  twa.signingKey = {path: path.resolve('upload.keystore'), alias: 'upload'};
  twa.enableNotifications = true;
  twa.fallbackType = 'customtabs';
  const dir = path.resolve('projeto');
  fs.mkdirSync(dir, {recursive: true});
  await twa.saveToFile(path.join(dir, 'twa-manifest.json'));
  await new TwaGenerator().createTwaProject(dir, twa, log);
  console.log('PROJETO_OK');
})().catch(e => { console.error(e); process.exit(1); });
