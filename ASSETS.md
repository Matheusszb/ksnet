# Origem dos recursos visuais

| Arquivo | Origem |
|---|---|
| `public/images/logo.webp`, `public/images/favicon.png` | Conversão e redução da logomarca oficial `logo.png`, sem redesenho. |
| `public/images/aplicativo.webp` | Edição da captura fornecida `painel.webp`, com IP, usuário, perfil de conexão e notificação ocultos. |
| `public/images/hero-energy.webp` | Imagem gerada para o fundo do hero. Raios animados adicionais são desenhados via Canvas no navegador. |
| `public/images/ks-play-tv.webp` | Imagem gerada de televisor com arte abstrata, sem programação, marcas ou conteúdo de terceiros. |

Os três últimos arquivos foram produzidos com o ImageGen integrado. A captura original não é copiada para `dist/` e está no `.gitignore`.

## Prompts finais

### Captura do aplicativo

> Use case: precise-object-edit. Edit target: supplied screenshot of the KS NET ILIMITADA Android app, for safe display on the official website. Preserve the screenshot dimensions, the official lion logo, background, interface shapes and overall visual appearance. Permanently redact every private or connection-specific value: replace IP address in WIFI field with 'IP oculto'; replace account/username text with 'Usuário oculto'; replace the server/profile name with 'Servidor'; replace any password dots with a neutral blank or '••••••'; remove notification/clipboard contents. No real IP, account name, credentials, service server or private data may remain. Make the replacements look native to the app UI. Do not add features or change the brand logo.

### KS Play TV

> Use case: product-mockup. Asset type: website section image for KS PLAY TV. Create a premium wide editorial product render: one large modern thin-bezel television in a dark studio, displaying an abstract luminous electric-blue waveform and geometric light trails only, no films, shows, channels, actors, logos, brands, interface text or copyright content. Deep black #05070D background, restrained electric blue #0066FF and cyan #00BFFF edge light, very small gold #FFC107 glint, cinematic but clean, realistic screen and materials, generous dark negative space on left for separately coded website heading. Output must be visual asset only, no text, no website buttons or UI.

### Fundo do hero

> Use case: stylized-concept. Asset type: standalone atmospheric hero BACKGROUND image for KS NET ILIMITADA website, to sit BEHIND separately coded headline, buttons and a separately coded smartphone mockup. No text, no logo, no phone, no buttons, no UI. Scene: near-black #05070D cinematic technology field, a partially visible luminous electric-blue wireframe globe on far right edge (Americas), fine natural branching cyan lightning with white cores reaching gently from upper center toward the right and along lower horizon, subtle blue energy flow and sparse particles. Composition: left 58% almost black with clear negative space for large white text, brighter details mainly in right 40% and lower edge; restrained sophistication, not a busy neon wallpaper. Colors electric blue #0066FF, cyan #00BFFF, a tiny few gold sparks #FFC107. High-quality detailed background, 16:9 widescreen feel, no gradient-only look, no purple.
