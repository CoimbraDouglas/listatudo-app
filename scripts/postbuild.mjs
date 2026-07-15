// GitHub Pages não tem rewrite de servidor: para o React Router funcionar ao
// atualizar/entrar direto numa rota (ex.: /listatudo-app/lista/nova), servimos
// uma cópia do index.html como 404.html. O GitHub devolve o 404.html para
// caminhos desconhecidos (sem redirecionar a URL), o app carrega e a rota resolve.
import { copyFileSync, existsSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const dist = resolve(here, '..', 'dist');
const index = resolve(dist, 'index.html');
const notFound = resolve(dist, '404.html');

if (!existsSync(index)) {
  console.error('postbuild: dist/index.html não encontrado — rode o build antes.');
  process.exit(1);
}
copyFileSync(index, notFound);
// Desliga o Jekyll do GitHub Pages (senão ele pode ignorar arquivos do build).
writeFileSync(resolve(dist, '.nojekyll'), '');
console.log('postbuild: dist/404.html + dist/.nojekyll criados (SPA fallback + no-Jekyll).');
