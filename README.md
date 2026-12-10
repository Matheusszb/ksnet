# KS NET ILIMITADA — site oficial

Site estático com páginas HTML geradas no build, CSS e JavaScript sem dependências de produção. O APK é servido diretamente. Não há banco de dados, login ou checkout.

## Executar localmente

Requer Node.js 20 ou superior.

```bash
npm run dev
```

Abra `http://localhost:4173`. O servidor recompila os arquivos de `src/` e `public/` ao salvar. No PowerShell que bloqueia `npm.ps1`, use `npm.cmd run dev`.

Para gerar e verificar a versão de publicação:

```bash
npm run build
npm run check
```

O resultado fica em `dist/`. Cada rota tem HTML próprio, inclusive a página 404.

## Atualizar conteúdo comercial

| Informação | Arquivo |
|---|---|
| Telefone, nome e mensagens gerais | `src/data/empresa.js` |
| Planos de internet e TV | `src/data/planos.js` |
| Combos | `src/data/combos.js` |
| APK, versão, tamanho e compatibilidade | `src/data/aplicativo.js` |

### Adicionar planos de internet

O array `planosInternet` começa vazio para evitar a publicação de ofertas não confirmadas. Insira objetos como este **somente após a confirmação comercial**:

```js
{
  nome: 'Nome confirmado',
  preco: 0, // substitua pelo valor confirmado em reais
  acessos: 1,
  validade: 30,
  beneficios: ['Benefício confirmado']
}
```

O card, preço formatado e mensagem de contratação pelo WhatsApp são gerados automaticamente. Remover um objeto remove o card. Os planos de TV e combos também são editados em seus arrays centrais.

### Revenda

O texto e a chamada da página estão em `src/pages/sections.js`, na função `resellerSection`. Inclua valores e condições somente depois de confirmados com a empresa.

## Substituir o APK

1. Troque `public/downloads/ks-net-ilimitada.apk` pelo novo arquivo oficial.
2. Confira `versionName` e `minSdkVersion` no manifesto do APK e atualize `src/data/aplicativo.js`.
3. Atualize o tamanho em MB e a data da última atualização quando confirmada. Hoje a data aparece como “Não informada”, pois a data de envio do arquivo não comprova a data de lançamento.
4. Execute `npm run build` e `npm run check`, depois teste o download no navegador.

O arquivo enviado para este projeto foi verificado: versão `5.1.0`, aproximadamente `42,9 MB`, Android mínimo `7.1` (API 25). A captura exibida foi editada para ocultar IP, usuário e dados de conexão. O arquivo original `painel.webp` está ignorado pelo Git e **não** é copiado para `dist/`.

## Google Analytics 4

Defina `GA4_MEASUREMENT_ID` no ambiente do build com o ID público do fluxo web (formato `G-...`). Exemplo no PowerShell:

```powershell
$env:GA4_MEASUREMENT_ID='G-SEU-ID'
npm.cmd run build
```

Quando configurado, o site envia o evento personalizado `apk_download` ao clicar no botão de baixar. Ele mede **cliques**, não confirma downloads terminados ou instalações. Confira os eventos em Tempo real ou DebugView no GA4. O site não publica contador numérico. Revise o texto da política de privacidade antes de ativar a medição e ajuste sua gestão de consentimento conforme sua operação.

## Publicar na Vercel

1. Envie o projeto para um repositório GitHub. Confirme que o APK em `public/downloads/` é o arquivo oficial e que nenhuma captura com dados privados será versionada.
2. Importe o repositório na Vercel. `vercel.json` define o comando `npm run build` e a pasta `dist`.
3. Configure `SITE_URL` com o domínio HTTPS definitivo, sem barra final, por exemplo `https://seu-dominio.com.br`. O build gera URLs canônicas e `sitemap.xml` com esse endereço. Se `SITE_URL` não estiver definido, o build usa `VERCEL_PROJECT_PRODUCTION_URL` quando a Vercel disponibilizar essa variável; habilite a exposição das variáveis de sistema nas configurações do projeto. Localmente, sem essas variáveis, o sitemap existe sem URLs para evitar inventar um domínio.
4. Configure `GA4_MEASUREMENT_ID` se desejar medir cliques no download.
5. Faça o deploy e confira as páginas, o APK e `https://seu-dominio.com.br/sitemap.xml`.

### Domínio e SSL

Em *Project Settings → Domains*, adicione o domínio personalizado e siga os registros DNS pedidos pela Vercel. Quando a validação terminar, abra o site com `https://`, confira o cadeado e a validade do certificado no navegador. Atualize `SITE_URL` se o domínio principal mudar e publique novamente.

### Google Search Console e Bing Webmaster Tools

Adicione a propriedade do domínio na ferramenta, confirme a posse pelo método recomendado e envie `https://seu-dominio.com.br/sitemap.xml`. O arquivo `robots.txt` aponta para o sitemap quando `SITE_URL` está configurado. Os metadados e JSON-LD são gerados por página; não há avaliações ou dados comerciais inventados. Se usar Bing Webmaster Tools, repita o processo de verificação e envio do sitemap.

## Estrutura

```text
public/images/             marca oficial, captura tratada, imagem de TV e favicon
public/downloads/          APK oficial
src/data/                  preços, contatos e metadados editáveis
src/components/            navegação e componentes de planos
src/pages/                 conteúdo das seções e páginas
src/styles/                estilos responsivos e camada estática do redesign
src/scripts/               navegação móvel e evento opcional do GA4
scripts/build.mjs          geração das páginas estáticas e arquivos de SEO
scripts/dev.mjs            servidor local com recompilação
scripts/check.mjs          verificações principais
dist/                      saída gerada, não versionada
```

## Informações pendentes

- Valores, acessos, validades e benefícios confirmados dos planos individuais de internet.
- Valores, condições e benefícios de revenda.
- Domínio definitivo para `SITE_URL`.
- Data oficial da última atualização do APK.
- ID de medição do GA4, se a empresa optar pela integração.
- Confirmação jurídica e comercial sobre o catálogo autorizado da KS Play TV e revisão final dos textos legais.

Os efeitos usam Canvas 2D e CSS. Em `src/scripts/energy.js`, a lista `sources` associa cada região ao formato do percurso, à cor e à duração do ciclo em segundos. Os estados de interação, reflexos e divisores estão em `src/styles/energy.css`. A animação acompanha a visibilidade das regiões, o estado da aba e a preferência de movimento reduzido do navegador. A arte de TV e a captura tratada acompanham a logomarca oficial fornecida.
Os prompts e a origem de cada recurso visual estão em `ASSETS.md`.
