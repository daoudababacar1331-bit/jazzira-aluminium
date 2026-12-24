# JAZZIRA ALUMINIUM, site vitrine

Next.js 16 (App Router), TypeScript, CSS natif. Aucune base de données.
Client : JAZZIRA ALUMINIUM. Conception et développement : FAMADA DIGITAL LAB.

## 1. Installation locale

Node.js 22 ou plus récent.

```bash
npm ci
cp .env.example .env.local
```

Sans vraies valeurs dans `.env.local`, laissez les lignes vides : le site fonctionne et la page Devis annonce que l'envoi n'est pas activé.

## 2. Commandes

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Développement sur http://localhost:3000 |
| `npm run build` puis `npm start` | Version de production en local |
| `npm run typecheck` | Contrôle des types |
| `npm test` | Tests de la validation, du jeton, du débit et des fichiers |
| `npm run audit` | Vulnérabilités connues des dépendances |

## 3. Variables d'environnement

| Variable | Obligatoire | Rôle |
| --- | --- | --- |
| `RESEND_API_KEY` | pour le formulaire | Clé d'envoi d'e-mails, droit « Sending access » seulement |
| `DEVIS_DESTINATAIRE` | pour le formulaire | Boîte qui reçoit les demandes |
| `DEVIS_EXPEDITEUR` | avec un domaine | Expéditeur, sur un domaine vérifié dans Resend. Par défaut `onboarding@resend.dev`, qui ne livre qu'à l'adresse du compte Resend |
| `FORM_SECRET` | facultatif | 32 caractères minimum : `openssl rand -base64 32`. Par défaut, dérivé de la clé Resend |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | recommandé | Limitation de débit partagée entre toutes les instances |
| `SITE_URL` | avec un domaine | Adresse canonique, sans barre finale |

Aucune n'est exposée au navigateur. Ne jamais utiliser le préfixe `NEXT_PUBLIC_` pour une clé.
Les coordonnées et mentions juridiques, publiques, se renseignent dans `src/contenu/entreprise.ts`.

## 4. Configuration Vercel

1. Importer le dépôt Git. Le préréglage Next.js est détecté, `vercel.json` fixe la région Paris (`cdg1`), proche du Sénégal en latence.
2. **Settings > Environment Variables** : saisir les variables séparément pour Development, Preview et Production, avec une clé Resend différente par environnement. En Preview, viser une boîte de test.
3. **Settings > Domains** : ajouter le domaine, choisir la version principale (avec ou sans www) et rediriger l'autre. Vercel fournit le certificat et redirige HTTP vers HTTPS.
4. **Firewall** : ajouter si possible une règle de débit sur `/api/devis`.
5. Vérifier que l'offre Vercel choisie autorise un usage commercial (l'offre Hobby est réservée à un usage non commercial).

## 5. Déploiement

Chaque envoi sur une branche crée une prévisualisation, non référencée par les moteurs. La branche principale publie en production.

Contrôles après la première mise en production :

- [ ] `curl -I http://domaine` renvoie une redirection vers HTTPS
- [ ] `curl -I https://domaine` montre CSP, HSTS, nosniff, X-Frame-Options, Referrer-Policy, Permissions-Policy
- [ ] une vraie demande de devis avec photo arrive dans la boîte
- [ ] neuf envois rapprochés : le neuvième est refusé (429)
- [ ] les pages, vidéos et l'aperçu de partage s'affichent sur un téléphone
- [ ] plus aucune mention « À compléter » dans les pages légales

## 6. Mise à jour

- Réalisations : ajouter les photos dans `public/media`, puis une entrée dans `src/contenu/realisations.ts`.
- Prestations : `src/contenu/savoir-faire.ts`.
- Vidéos : H.264, sans son, moins de 1,5 Mo. Exemple : `ffmpeg -i source.mp4 -an -map_metadata -1 -c:v libx264 -crf 28 -pix_fmt yuv420p -movflags +faststart sortie.mp4`. La vignette se nomme `poster-<nom>.jpg`.
- Dépendances : chaque mois, `npm outdated`, `npm run audit`, mise à jour, puis `npm run typecheck`, `npm test`, `npm run build`. Appliquer sans attendre les correctifs de sécurité Next.js.
- Texte légal modifié : changer `majLegale` dans `src/contenu/entreprise.ts`.

## 7. Services tiers

| Service | Usage | Données |
| --- | --- | --- |
| Vercel | Hébergement, fonctions | Journaux techniques, passage des demandes |
| Resend | Envoi des demandes | Contenu du formulaire et photos |
| Upstash (option) | Compteurs de débit | Empreinte d'IP, 1 heure |

Google Fonts n'est contacté qu'à la compilation : Bricolage Grotesque est servie depuis le site. Ni mesure d'audience, ni cookie, ni script externe.

## 8. Points de sécurité

En place : CSP à nonce, sans `unsafe-inline` pour les scripts ; contrôle d'origine contre le CSRF ; jeton signé avec délai minimal ; pot de miel ; 8 demandes par heure et par IP, 100 au total ; validation serveur ; photos vérifiées par signature binaire, renommées, jamais écrites sur disque ; e-mails en texte brut ; erreurs publiques sans détail technique.

Limites à connaître :

- **Sans Upstash**, le compteur vit dans la mémoire de chaque instance : la limite devient approximative.
- **Rendu dynamique** : le nonce impose de générer chaque page à la requête. C'est le prix d'une CSP stricte.
- `style-src-attr 'unsafe-inline'` est toléré, car `next/image` écrit un attribut de style. Balises `<style>` et scripts restent bloqués.
- **HSTS** : un an, sans `includeSubDomains` ni `preload`. Les ajouter après contrôle de tous les sous-domaines.
- Les photos ne passent pas d'antivirus : les ouvrir depuis une messagerie qui en a un.
- Resend conserve les e-mails selon ses propres règles et la boîte du client selon les siennes : fixer une procédure de suppression.
- Activer la double authentification sur Vercel, Resend, Git et la messagerie. Changer les clés au départ d'un collaborateur.
- Formalités auprès de la CDP (Sénégal) à vérifier avant la mise en production.
