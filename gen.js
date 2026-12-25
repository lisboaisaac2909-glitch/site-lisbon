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

  // Abre no Chrome quando ele está instalado: o Samsung Internet não repassa ao app
  // a permissão de notificação do site, e o app ficava pedindo para ativar.
  const la = path.join(dir, 'app/src/main/java', ...twa.packageId.split('.'), 'LauncherActivity.java');
  let src = fs.readFileSync(la, 'utf8');
  const metodo = `
    @Override
    protected com.google.androidbrowserhelper.trusted.TwaLauncher createTwaLauncher() {
        String chrome = "com.android.chrome";
        try {
            android.content.pm.ApplicationInfo ai = getPackageManager().getApplicationInfo(chrome, 0);
            if (ai.enabled) {
                return new com.google.androidbrowserhelper.trusted.TwaLauncher(this, chrome, getTaskId());
            }
        } catch (android.content.pm.PackageManager.NameNotFoundException e) {
            // Sem Chrome: usa o navegador padrão.
        }
        return super.createTwaLauncher();
    }
`;
  const fim = src.lastIndexOf('}');
  src = src.slice(0, fim) + metodo + '}\n';
  fs.writeFileSync(la, src);
  console.log('CHROME_OK');
  console.log('PROJETO_OK');
})().catch(e => { console.error(e); process.exit(1); });
