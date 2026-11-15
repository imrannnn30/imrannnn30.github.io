# Contenu du portfolio — section Projets

> Source de vérité du texte de la maquette Cowork (section Projets). Chaque chiffre vient d'un
> README de `vitrines/` ou du brain, jamais d'une estimation. Rédigé le 2026-11-14, à valider par Imran.
> Depuis le 2026-11-15, chaque chiffre des lignes « Preuves » et de la colonne « Chiffre réel » est
> suivi de sa référence `[brain:<projet>.<id>]` vers une preuve mesurée du brain (`preuves:` de la
> fiche). Le check `portfolio_brain` de `~/CLAUDE-SHARED/checks/run_checks.py` signale tout écart et
> tout chiffre non relié. Le site retire les références à l'affichage.

## Les trois spécialités

| Famille | FR | EN | Couleur | Projets |
|---|---|---|---|---|
| `ia` | IA générative | Generative AI | `#9DB4D3` | RAG, Alfred, brain-mcp |
| `data` | Data & ML | Data & ML | `#D2B07A` | CVRIE, NextBuy, TARDIS, Bookworm |
| `web` | Web & produit | Web & product | `#93C4A0` | Job Aggregator, vps-dashboard, Next Level |

Pourquoi trois et pas quatre : un recruteur retient trois cases. « Infra » n'aurait qu'un projet
(vps-dashboard), il rejoint « Web & produit ».

## Formule d'une fiche

1. **Accroche** : le problème ou la promesse, en une phrase qui se lit en deux secondes.
2. **Description** : ce que c'est (phrase 1), ce qui le rend solide (phrase 2).
3. **Preuves** : 2 ou 3 chiffres ou faits vérifiables.
4. **Stack**.

## Les 10 fiches

### 01 · Enterprise RAG Platform — IA générative
- **Accroche** : Demandez à vos documents. / *Ask your documents.*
- **FR** : Un assistant IA interne : les salariés posent une question, il répond à partir des manuels, contrats et devis de l'entreprise, et cite sa source. Conçu seul, mis en production avec cloisonnement par service, 2FA et clés API.
- **EN** : An internal AI assistant: employees ask a question, it answers from the company's manuals, contracts and quotes, and cites its source. Built solo and shipped to production with per-department isolation, 2FA and API keys.
- **Preuves** : En production · 3 services cloisonnés [brain:stage-gs-group.services] · Note max à la soutenance (source : `vitrines/rag-assistant`, brain `stage-gs-group`)

### 02 · Job Aggregator — Web & produit
- **Accroche** : La bonne offre, pas l'offre fantôme. / *The right offer, not a ghost job.*
- **FR** : Un agrégateur d'offres de stage et d'emploi pour étudiants : on décrit sa recherche en une phrase, une IA classe les offres par pertinence et signale celles qui traînent depuis plus de 60 jours. Front Next.js, API Node, microservice IA en Python, le tout sous Docker.
- **EN** : A job and internship board for students: describe what you want in one sentence, an AI ranks the offers by relevance and flags those older than 60 days. Next.js front end, Node API, Python AI microservice, all in Docker.
- **Preuves** : 25 tests [brain:job-aggregator.tests] · 6 ADR d'architecture [brain:job-aggregator.adr] (source : `vitrines/job-aggregator`)

### 03 · CVRIE — Data & ML
- **Accroche** : 1 011 témoignages, zéro étiquette, 17 thèmes. / *1,011 testimonials, zero labels, 17 themes.*
- **FR** : Une première IA médicale : elle regroupe seule des témoignages de patients par thème, puis classe des images de lésions de la peau en 7 diagnostics. Chaque résultat est contre-vérifié par un second algorithme, et les limites sont écrites noir sur blanc.
- **EN** : A first medical AI: it groups patient testimonials into themes on its own, then sorts skin-lesion images into 7 diagnoses. Every result is cross-checked by a second algorithm, and the limits are stated plainly.
- **Preuves** : Noté 36/37 [brain:cvrie.note] · 17 thèmes sans étiquette [brain:cvrie.themes] (source : `vitrines/cvrie`)

### 04 · Alfred — IA générative
- **Accroche** : Le maître d'hôtel qui ne dort jamais. / *The maître d'hôtel who never sleeps.*
- **FR** : Un concierge de restaurant sur Telegram et Discord : carte, allergènes, horaires et recommandations, à toute heure. Le modèle tourne entièrement en local : aucun coût d'API, aucune donnée client ne quitte la machine.
- **EN** : A restaurant concierge on Telegram and Discord: menu, allergens, opening hours and recommendations, around the clock. The model runs entirely on local hardware: no API cost, no customer data leaves the machine.
- **Preuves** : 0 € [brain:alfred.cout-api] de coût API · 33 plats, allergènes renseignés [brain:alfred.plats] (source : `vitrines/alfred`)

### 05 · brain-mcp — IA générative
- **Accroche** : Une mémoire que Claude peut consulter. / *A memory Claude can look up.*
- **FR** : Un serveur MCP open source qui donne à n'importe quelle session Claude un accès direct au registre de mes projets et compétences. Lecture seule, sans base vectorielle : simple, rapide, vérifiable.
- **EN** : An open-source MCP server giving any Claude session direct access to a record of my projects and skills. Read-only, no vector database: simple, fast, verifiable.
- **Preuves** : 7 outils [brain:brain-mcp.outils] en stdio · Aucun embedding nécessaire (source : brain `brain-mcp`)

### 06 · vps-dashboard — Web & produit
- **Accroche** : Toute une flotte, sur un seul écran. / *A whole fleet, on one screen.*
- **FR** : Le statut, la mémoire, le disque et le coût mensuel de chaque serveur Hetzner, en direct sur une seule page. Sur chaque machine, un agent Node.js sans dépendance, isolé et jamais root.
- **EN** : Status, memory, disk and monthly cost of every Hetzner server, live on a single page. On each machine, a zero-dependency Node.js agent, sandboxed and never root.
- **Preuves** : 43 tests [brain:vps-dashboard.tests] · Agent isolé, jamais root (source : brain `vps-dashboard`)

### 07 · NextBuy — Data & ML
- **Accroche** : Le prochain article du panier, deviné. / *The next item in the cart, predicted.*
- **FR** : L'analyse d'un e-commerce alimentaire en 5 tables, qui répond à 8 questions métier, puis un moteur qui suggère les produits complémentaires d'un panier. Et une fuite de cible repérée dans mon propre modèle, assumée plutôt que cachée.
- **EN** : Analysis of a 5-table grocery e-commerce dataset answering 8 business questions, then an engine suggesting complementary products for a cart. Plus a target leak caught in my own model, owned rather than hidden.
- **Preuves** : 8 questions métier [brain:nextbuy.questions] · Fuite de cible repérée et assumée (source : `vitrines/nextbuy`)

### 08 · TARDIS — Data & ML
- **Accroche** : Combien de retard sur votre TGV ? / *How late will your TGV be?*
- **FR** : Une estimation du retard moyen d'un trajet grandes lignes pour un mois donné, apprise sur 7 648 lignes de statistiques SNCF. Un tableau de bord où chacun choisit son trajet et voit l'estimation à côté de l'historique.
- **EN** : An estimate of the average delay on a long-distance route for a given month, learned from 7,648 rows of SNCF statistics. A dashboard where anyone picks a route and sees the estimate next to its history.
- **Preuves** : R² 0,48 [brain:tardis-2.r2] contre 0,00 [brain:tardis-2.r2-baseline] · RMSE 3,48 [brain:tardis-2.rmse] min (source : `vitrines/tardis`)

### 09 · Bookworm — Data & ML
- **Accroche** : Un roman entier, en une fiche. / *A whole novel, on one card.*
- **FR** : Donnez un numéro du Projet Gutenberg : le moteur télécharge le livre, le nettoie et en tire personnages, lieux, thèmes, résumé et livres proches. Du NLP classique, explicable chiffre par chiffre.
- **EN** : Give it a Project Gutenberg ID: the engine downloads the book, cleans it and extracts characters, places, topics, a summary and similar books. Classic NLP, explainable number by number.
- **Preuves** : 41 tests pytest [brain:bookworm.tests] · 21 livres comparés [brain:bookworm.livres] (source : `vitrines/bookworm`)

### 10 · Next Level — Web & produit
- **Accroche** : Trouver son duo, par jeu et par rang. / *Find your duo, by game and rank.*
- **FR** : Un réseau social mobile pour joueurs : clips, communauté et recherche de coéquipiers. Mené comme un vrai produit, de la recherche utilisateur et des personas jusqu'au MVP fonctionnel, périmètre tranché en MoSCoW.
- **EN** : A mobile-first social network for gamers: clips, community and teammate search. Run as a real product, from user research and personas to a working MVP, scope cut with MoSCoW.
- **Preuves** : Recherche → MVP · Périmètre tranché en MoSCoW (source : `vitrines/next-level`)

## Trailer du RAG — découpage (écran du livre ouvert, 278 × 404, ≈ 15 s)

Sans image réelle du projet : motion design typographique et schématique, pas de fausse capture.
Grammaire de cinéma : bandes noires, timecode, grain, vignettage, coupes franches avec un flash,
reflets anamorphiques, mouvements de caméra (travelling avant, plongée qui pivote), profondeur de champ.

| Plan | Temps | Ce qu'on voit | Fait réel derrière |
|---|---|---|---|
| 0 · Ouverture | 0–1,5 s | Bandes noires, « GS GROUP — STAGE · 2026 » qui se resserre, un reflet traverse | Stage GS Group 2026 |
| 1 · Le chaos | 1,5–4 s | « Manuels. Contrats. Devis. Factures. » sortent du flou, travelling avant, puis « Où est la réponse ? » | Les 4 types de documents du README |
| 2 · Les coffres | 4–6,7 s | Plongée en 3D : trois coffres Support / Juridique / Commercial, les documents y tombent, les cadenas se ferment | Une collection vectorielle par service |
| 3 · La question | 6,7–9,9 s | Gros plan sur la question qui se tape, recul, un rayon descend vers le seul service autorisé, les autres sont refusés, 5 extraits remontent | Cloisonnement par service, top 5 extraits |
| 4 · La réponse | 9,9–12,9 s | La réponse s'écrit mot à mot, le badge de source surgit avec un reflet | Réponse fondée sur les extraits, badge de source |
| 5 · Carton final | 12,9 s → | « Demandez à vos documents. » en dorure argent qui brille, puis En production · 2FA · Clés API | Mise en production, 2FA TOTP, clés API |

La question et la réponse décrivent une vraie fonction (lien d'invitation signé + 2FA), mais la
conversation est un exemple : l'écran porte « Exemple de démo » pendant les plans 3 et 4.

## Trailers des 9 autres livres — découpage commun (≈ 14 s)

Ossature identique, pour que la collection se tienne : 0–1,5 s carton d'ouverture · 1,5–4 s mots qui
sortent du flou · 4–8,6 s mécanisme du projet (sur mesure) · 8,6–11,4 s un chiffre réel qui défile ·
11,4 s → carton final en dorure (accroche, titre, 3 pastilles). Couleur d'accent = celle de la famille.
« Données de démo » s'affiche pendant le mécanisme dès qu'il montre des valeurs inventées.

| Livre | Mots | Mécanisme (4–8,6 s) | Chiffre réel |
|---|---|---|---|
| Job Aggregator | Offres. Partout. Périmées. Fantômes. | Des offres en vrac s'alignent sur un schéma, la recherche se tape, les scores se remplissent, les cartes se reclassent, l'offre fantôme est barrée | 60 jours [brain:job-aggregator.seuil-fantome] (seuil fantôme) |
| CVRIE | Patients. Douleurs. Récits. Aucun label. | Un nuage de points se regroupe en 17 amas colorés, cerclés, puis « contre-vérifié par DBSCAN » (schéma) | 17 thèmes [brain:cvrie.themes] · noté 36/37 [brain:cvrie.note] |
| Alfred | Carte. Horaires. Allergènes. À toute heure. | Téléphone : question sans gluten, réponse, plats avec allergènes, puis un cadre « 100 % local » se trace autour | 0 € [brain:alfred.cout-api] de coût d'API |
| brain-mcp | Projets. Compétences. Notes. Éparpillés. | Claude → MCP stdio → fichiers Markdown, des paquets circulent, les 7 vrais noms d'outils s'affichent, « lecture seule » | 7 outils [brain:brain-mcp.outils] |
| vps-dashboard | Serveurs. Mémoire. Disque. Factures. | Grille de serveurs en 3D, statuts qui s’allument, jauges, un serveur tombe hors ligne, agent jamais root | 0 dépendance [brain:vps-dashboard.agent-dependances] dans l’agent · 43 tests verts [brain:vps-dashboard.tests] |
| NextBuy | Paniers. Rayons. Commandes. Habitudes. | Carte de chaleur rayon × jour, puis un panier, une règle d'association A + B → C, lift et confiance, suggestion | 8 questions métier [brain:nextbuy.questions] |
| TARDIS | TGV. Intercités. Retards. Statistiques. | Un trajet, un train qui roule, puis 12 mois d'historique et la barre d'estimation | R² 0,48 [brain:tardis-2.r2] contre 0,00 [brain:tardis-2.r2-baseline] |
| Bookworm | Un roman. Des mots. Personnages. Lieux. | Une page dont les mots s'envolent, puis la fiche d'*Alice* : 26 706 tokens, 2 487 mots uniques, 1 067 hapax, TTR 0,093 (chiffres réels du README) | 41 tests [brain:bookworm.tests] |
| Next Level | Joueurs. Clips. Rangs. Coéquipiers. | Les 9 phases produit défilent, puis le téléphone : filtre jeu + rang, des joueurs arrivent, « match » | 9 phases [brain:yowl.phases] |
