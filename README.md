# Fenêtres de Caractère

Site magazine (Astro, statique). Contenu dans `src/content/articles/` (Markdown, `brouillon: true` tant que non validé).
Réglages : `src/config.ts` (éditeur, destinataires par code postal, fourchettes de prix).

## Commandes
- `npm install` puis `npm run dev` : site local avec brouillons.
- `npx astro build` : site de production (brouillons exclus) dans `dist/`.
- Aperçu artefact : `PUBLIC_APERCU=1 npx astro build && python3 -I scripts/apercu.py dist` puis renommer `dist/_astro` en `dist/assets`.

## Hébergement prévu : Netlify
- Formulaire `projet` géré par Netlify Forms (attribut `data-netlify`).
- Notification e-mail : Netlify > Forms > projet > Form notifications > Email notification,
  vers l'adresse de réception des demandes (une seule pour l'instant, décidée le 17/12/2026).
- L'objet de chaque e-mail indique le destinataire consenti (La Fenêtre Bordelaise ou DL Menuiserie) :
  la demande doit être traitée par cette société seulement.
- Exporter régulièrement les soumissions : elles constituent la preuve des consentements (à garder 3 ans).
