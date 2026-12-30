# Cynthia Cosmétique

Site de l’institut de beauté de Makepe, à Douala. La visite mène de la découverte du soin à une demande de rendez-vous, sur téléphone comme sur ordinateur.

[Accueil](https://www.cynthiacosmetique.com/) · [Lentilles de couleur](https://www.cynthiacosmetique.com/produits/lentilles) · [Aperçu de partage](public/cynthia-douala.jpg)

## Lancer le projet

Next.js 16 avec App Router, React 19, TypeScript strict, Tailwind CSS 4 et Framer Motion. Les polices Playfair Display et Inter sont fournies par Fontsource et servies localement. Utiliser Node.js 24 et npm. Le suivi des commandes utilise le module intégré `node:sqlite`.

```sh
npm ci
npm run dev
```

Ouvrir [localhost:3000](http://localhost:3000). Aucune clé de service externe n’est nécessaire pour afficher les pages.

## Vérifier la version de production

```sh
npm run lint
npm run build
npm test
```

Playwright utilise `CHROMIUM_PATH` si défini, puis `/usr/bin/chromium` si disponible. À défaut, installer Chromium avec `npx playwright install chromium`. Les tests lancent quatre serveurs isolés sur les ports 3214 à 3217. Les redirections de commande sont interceptées dans Chromium. Les essais de stockage utilisent des bases temporaires, avec les envois externes désactivés. Reconstruire le site avant les tests après un changement de code. Pour consulter la version compilée hors tests, utiliser `npm run start`.

## Parcours

| Page | Contenu |
| --- | --- |
| `/` | Philosophie du soin, sélection, suivi, témoignages, questions et contact |
| `/prestation` | Six rubriques, liens directs vers les prestations et programmes de formation |
| `/produits/lentilles` | Sélection, photos, calcul des lots et redirection WhatsApp par défaut |
| `/produits/[slug]` | Adresse stable des autres produits inscrits au catalogue |
| `/gestion/commandes` | Suivi de l’équipe avec clé privée, à configurer |
| `/a-propos` | Cynthia, histoire de l’institut, expertise et galerie |
| `/contact` | Téléphone, préparation du message, adresse, horaires et itinéraire |

La boutique ouvre automatiquement un message WhatsApp prérempli après validation du récapitulatif. La cliente effectue l’envoi. Le mode par défaut `whatsapp` fonctionne sans stockage serveur. Les modes `demo` et `fermee` sont exclus de l’indexation. Le mode `ouverte` nécessite un serveur avec stockage SQLite persistant et une clé de gestion privée.

## Publication

Depuis le 30 décembre 2026, la configuration du site emploie le domaine principal avec `www`. Vercel publie la branche `main`. Vérifier l’état du déploiement puis contrôler sur le domaine public la page d’accueil, les liens de campagne, les prix et la destination WhatsApp sans envoyer de commande.

Le formulaire de rendez-vous prépare un brouillon dans le navigateur. La personne peut le modifier puis ouvrir WhatsApp ou sa messagerie, où elle confirme elle-même l’envoi. L’institut confirme ensuite le créneau. La carte Google Maps se charge uniquement sur demande.

## Actualiser le contenu

- [Produits de la boutique](lib/boutique/products.ts) regroupe les fiches. Conserver les identifiants et les adresses déjà diffusés. [Lentilles](lib/boutique/lenses.ts) contient les tarifs, teintes, visuels et modalités de remise.

- [Coordonnées et horaires](lib/site.ts) alimente la navigation, les contacts, les liens WhatsApp et la fiche structurée de l’institut. Le domaine sert aussi aux URL canoniques, à `robots.txt` et au plan du site.
- [Catalogue](lib/treatments.ts) regroupe les descriptions, les ancres, les visuels et les prix de départ en FCFA. Laisser `from` vide pour un tarif sur demande. Conserver les ancres des liens déjà partagés.
- [Questions fréquentes](lib/questions.ts) fournit les réponses visibles et leurs équivalents en JSON-LD. La réponse sur les prix reprend les valeurs du catalogue.
- [Métadonnées](lib/seo.ts) et [données structurées](components/PageSchema.tsx) décrivent l’institut, chaque page et son fil d’Ariane. La page des soins construit le catalogue d’offres à partir des prestations affichées.
- [Styles globaux](app/globals.css) regroupe les couleurs, les règles typographiques et les animations. Conserver les fonds ivoire ou crème, le bleu royal, les accents dorés et la prise en charge de la réduction des mouvements.

Cynthia Cosmétique · Tous droits réservés.
