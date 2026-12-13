# Diário de Voos

App pessoal para registar voos (Meir, Família e Mia). Funciona no browser e instala-se no telemóvel como app. Não precisa de servidor nem de base de dados: os voos e as fotos ficam guardados no próprio aparelho.

## Ficheiros

- `index.html` é a app toda.
- `manifest.webmanifest` e os dois ícones (`icon-192.png`, `icon-512.png`) permitem instalar a app.
- `sw.js` faz a app abrir sem internet.

## Publicar no GitHub Pages

1. No GitHub, cria um repositório novo (por exemplo `diario-voos`). O GitHub gratuito só publica páginas de repositórios públicos. A app não contém dados pessoais, porque os voos ficam no aparelho de cada pessoa.
2. Em "Add file" > "Upload files", arrasta os 5 ficheiros (`index.html`, `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`) e faz "Commit changes".
3. Em "Settings" > "Pages", escolhe "Deploy from a branch", ramo `main`, pasta `/ (root)`, e grava.
4. Ao fim de um ou dois minutos a app está em `https://O-TEU-UTILIZADOR.github.io/diario-voos/`.

## Instalar no telemóvel

- **Android (Chrome):** abre o endereço, toca nos três pontos e escolhe "Instalar app" ou "Adicionar ao ecrã principal".
- **iPhone (Safari):** toca em Partilhar e escolhe "Adicionar ao ecrã principal".

## Domínio próprio (opcional)

1. Em "Settings" > "Pages" > "Custom domain", escreve o subdomínio, por exemplo `voos.mpvending.pt`.
2. No painel do teu domínio, cria um registo CNAME de `voos` para `O-TEU-UTILIZADOR.github.io`.
3. Quando o GitHub validar, ativa "Enforce HTTPS".

## Passar os dados da versão do Claude

1. Na versão antiga, usa "Exportar CSV".
2. Na versão nova, usa "Importar Excel ou CSV".
As fotos não passam no CSV. Voltam-se a adicionar em cada voo.

## Cópias de segurança

Os dados vivem no aparelho. Se limpares os dados do browser ou trocares de telemóvel, perdem-se. Usa "Guardar cópia de segurança" de vez em quando (ficheiro JSON com voos e fotos) e "Restaurar cópia" para os recuperar noutro aparelho. É também assim que partilhas os voos com a família: guardas a cópia num telemóvel e restauras no outro.

## APK (opcional)

Com a app já publicada, o PWABuilder (pwabuilder.com) gera um APK a partir do endereço. Para instalar fora da Play Store, a Google passa a pedir registo do programador (conta de distribuição limitada, gratuita). Na maioria dos casos instalar como app pelo Chrome chega.
