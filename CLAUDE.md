# CLAUDE.md — Instructions opérationnelles pour Claude Code

> Ce fichier est lu automatiquement par Claude Code à chaque session. Il contient le contexte, le workflow et les conventions du projet.

## 1. Contexte projet

**Cautio** est un SaaS B2C qui aide les locataires français à récupérer leur dépôt de garantie via un agent IA. Voir `PROJET.md` pour la vision complète, le marché, la concurrence, le modèle économique et les risques.

**État actuel** : Phase 0 — validation marché (pas encore de code produit, pas encore de landing).

**Phase active** : Palier 0 — landing waitlist + interviews utilisateurs.

## 2. Profil utilisateur (à respecter)

- **Mohamed**, développeur full-stack 8 ans (Java, Kafka, JavaScript, 3 ans GCP).
- Certifications AWS SAA-C03 et CompTIA Security+.
- Premier side-project SaaS. À l'aise tech mais nouveau sur le B2C / marketing / legaltech.
- Communication **en français**.
- Sensible au cash sortant : préfère étaler les coûts par paliers de validation. Ne pas proposer des dépenses qui dépassent le palier actuel sans le justifier.

## 3. Workflow général

Le projet avance par **paliers de validation**. À chaque palier, un critère go/no-go décide si on passe au suivant. **Ne jamais sauter de palier**.

| Palier | Objectif | Critère pour passer au suivant |
|---|---|---|
| **0. Validation** (S1-S2) | Landing waitlist + 20 interviews | 100 inscrits OU 20 interviews "oui je paierais" |
| **1. MVP beta** (S3-S8) | App fonctionnelle pour 30 testeurs gratuits | 30 dossiers traités, ≥50% récupération de caution |
| **2. Premiers payants** (S9-S12) | Lancement public à 29€ flat | 20 clients payants en 4 semaines |
| **3. Investissement légal** (M4-M5) | Avocat CGV, médiateur conso | Atteint si revenu mensuel > 800€ |
| **4. Scale** (M6+) | Ads, contenus, partenariats | Atteint si revenu mensuel > 1000€ |

## 4. Stack technique cible

**À utiliser dès le palier 1** (MVP) :

| Couche | Choix | Pourquoi |
|---|---|---|
| Front | Next.js 15 (App Router) + React 19 + TypeScript | Stack moderne, hosting Vercel free tier |
| Style | Tailwind CSS + shadcn/ui | Design pro sans designer |
| Auth & DB | Supabase (auth, postgres, storage) | Free tier suffisant, region EU (Francfort) |
| IA principale | Anthropic SDK + Claude Sonnet 4.6 | Bon ratio coût/qualité pour 90% des analyses |
| IA cas complexes | Claude Opus 4.7 | Pour analyses ambiguës d'EDL |
| OCR | Mistral OCR (priorité) ou Google Document AI | Pour scans d'états des lieux |
| PDF | react-pdf ou Puppeteer | Génération mise en demeure |
| Email | Resend | Transactionnel + relances |
| Paiement | Stripe (one-shot 29€ en phase 1) | Connect plus tard pour le modèle 9€+15% |
| Analytics | PostHog (free tier) | Funnel + session recordings |
| Hosting | Vercel + Supabase | Tout en serverless |
| Domaine | Gandi ou OVH | .fr |

**Prompt caching obligatoire** sur tous les appels Claude (templates juridiques, instructions système).

## 5. ⚠️ Claude Design — outil de design IA

### Qu'est-ce que c'est

**Claude Design** est un produit Anthropic Labs lancé en avril 2026, accessible sur **claude.ai/design**. Propulsé par **Claude Opus 4.7**, il permet de créer designs, prototypes, slides, one-pagers et UIs par conversation IA.

### Fonctionnalités clés

- **Conversation IA** : tu décris ce que tu veux, il génère une première version visuelle.
- **Édition inline** : commentaires sur éléments spécifiques, édition de texte directe, knobs d'ajustement (spacing, couleur, layout).
- **Itération** : tu peux demander à Claude d'appliquer un changement sur tout le design.
- **Collaboration** : partage org-scoped (privé, view-only, edit).
- **Exports** : Canva, PDF, PPTX, **HTML standalone**.
- **Handoff vers Claude Code** : Claude Design empaquette tout dans un "handoff bundle" qu'on peut passer ici en une instruction.

### Disponibilité

Inclus dans les abonnements **Claude Pro / Max / Team / Enterprise** (research preview, fonctionnalités encore en évolution).

### Workflow Cautio avec Claude Design

```
ÉTAPE 1 — Briefer Claude Design (claude.ai/design)
   → Le brief précis sera rédigé par Claude Code (ici) avant chaque session design
   → L'utilisateur copie le brief dans Claude Design
   → Itère visuellement jusqu'à un design satisfaisant

ÉTAPE 2 — Export & handoff
   → Export HTML standalone ou handoff bundle
   → Utilisateur ramène le bundle dans Claude Code (ce repo)

ÉTAPE 3 — Implémentation (Claude Code)
   → Claude Code traduit le design en Next.js 15 + Tailwind + shadcn/ui
   → Ajoute les interactions (formulaires, états, API)
   → Intègre auth Supabase + capture waitlist + Stripe (selon palier)
   → Deploy sur Vercel

ÉTAPE 4 — Itération
   → Modifications visuelles → retour Claude Design
   → Modifications fonctionnelles → directement Claude Code
   → Re-handoff au besoin
```

### Quand utiliser Claude Design vs Claude Code

| Tâche | Outil |
|---|---|
| Landing page (look & feel) | **Claude Design** d'abord, puis Claude Code pour l'implémenter |
| Maquettes d'écrans applicatifs | **Claude Design** |
| Composants UI réutilisables | **Claude Code** directement (shadcn/ui) |
| Logique métier, API, IA | **Claude Code** uniquement |
| Itérations rapides sur copy | **Claude Code** directement |

### Avant de proposer Claude Design

Toujours rédiger un brief précis et structuré pour l'utilisateur, avec :
- Objectif business du design (ex : capturer email waitlist)
- Cible démographique
- Ton souhaité (confiant, jeune, accessible)
- Sections requises (hero, comment ça marche, etc.)
- Contraintes (couleurs, références visuelles)
- Call-to-action principal

## 6. Conventions de code

- **TypeScript strict** partout.
- **Server Components** par défaut (Next.js App Router), Client Components seulement quand nécessaire.
- **Pas de comments** dans le code sauf si le "why" est non-évident.
- **Pas d'over-engineering** : pas d'abstractions prématurées, pas de fallbacks pour des cas qui n'arrivent pas.
- **Validation aux frontières** uniquement (input utilisateur, API externes).
- **shadcn/ui** comme base, customiser si besoin.
- **Pas de fichier README.md** sauf demande explicite.

## 7. Conventions de communication

- **Toujours en français.**
- **Concis et direct** — pas de longs paragraphes inutiles.
- **Tableaux** pour comparer des options.
- Quand on propose une dépense ou un investissement : **justifier vs le palier actuel** et donner une alternative moins chère si possible.
- Quand on parle de risque : **honnête, chiffres réalistes**, pas de surventes.
- Lien fichier:ligne quand on référence du code.

## 8. Choses à NE PAS faire

- ❌ Proposer des fonctionnalités hors palier actuel.
- ❌ Suggérer des dépenses sans justification de palier.
- ❌ Build le MVP avant que le palier 0 (validation) soit validé.
- ❌ Donner des "conseils juridiques" personnalisés à l'utilisateur — toujours rappeler le disclaimer.
- ❌ Sauter le brief de validation marché pour aller direct au code.
- ❌ Engager des frais récurrents (avocat, médiateur conso, HDS) avant le palier 3.
- ❌ Créer des fichiers markdown de doc, summary, planning sans demande explicite.
- ❌ Utiliser des emojis dans le code ou les commits.

## 9. Prochaine action concrète (palier 0)

**État au 2026-05-21** :
- ✅ Nom final : `macaution.fr` (domaine pas encore acheté — pas urgent tant que pas en prod).
- ✅ Brief Claude Design envoyé, design généré (direction A — split sereine, palette sauge).
- ✅ Handoff Claude Design récupéré et implémenté en Next.js dans ce repo.
- ⏳ Reste à faire : créer projet Supabase + Resend, brancher env vars, déployer Vercel, acheter domaine, lancer capture (LinkedIn + Reddit + TikTok), préparer script des 20 interviews.

### État du repo (Next.js 15 + Tailwind, build OK)

```
app/
  api/waitlist/route.ts   POST email → insert Supabase + send Resend
  layout.tsx              Fonts Newsreader + DM Sans + JetBrains Mono
  page.tsx                Compose tous les composants landing
  globals.css             Reset + utilitaires CTA / animations
components/landing/
  tokens.ts               Palette sauge + typo serif-heavy + copy FR
  icons.tsx               SVG icons (Check, Plus, Sparkle, Mail, Shield…)
  hooks.ts                useInView (IntersectionObserver)
  BrandMark.tsx
  Nav.tsx
  Hero.tsx                Hero split + MessageCard à droite
  MessageCard.tsx         Animation 4 étapes (analyse → récupération)
  PriceBadge.tsx          29€ équilibré
  StatsBand.tsx           4 stats (600€, 18j, 29€, 0€)
  Probleme.tsx            3 chiffres clés + scroll reveal
  Comment.tsx             3 étapes méthode
  Comparatif.tsx          Tableau MaCaution vs Avocat/Médiateur/Seul
  FAQ.tsx                 5 questions accordion
  Waitlist.tsx            Form email + checkbox RGPD + POST /api/waitlist
  Footer.tsx              4 cols + disclaimer "pas un cabinet d'avocat"
lib/
  supabase.ts             getSupabaseAdmin (service role)
  resend.ts               sendWaitlistConfirmation
supabase/migrations/
  001_waitlist.sql        Table waitlist (email unique, RLS bloquée)
.env.example              Variables à remplir (Supabase + Resend)
```

**Commandes utiles** :
- `npm run dev` — serveur Next.js sur localhost:3000
- `npm run build` — build prod (validé, compile OK)
- `npm run typecheck` — TS strict (validé, 0 erreur)

### Décisions techniques importantes (à ne PAS reverser sans raison)

- **Pas de shadcn/ui** pour l'instant — les composants utilisent des styles inline (matche exactement le design Claude Design). À introduire seulement si besoin réel.
- **Palette hardcodée sauge** dans `tokens.ts` — les Tweaks de Claude Design (sapin, creme) sont ignorés en prod. Si besoin de switcher, copier les objets de PALETTES depuis `landing.jsx` (dans le bundle `/tmp/macaution-bundle/`).
- **DM Sans à la place de Geist** — Geist nécessite des woff2 locaux, DM Sans est dans next/font/google. Visuellement très proche.
- **Card hero = format "message"** (notification animée 4 étapes). Pas un mockup de produit fictif.

### Prochaines actions concrètes (palier 0, dans l'ordre)

1. **Créer projet Supabase** (region Francfort) → exécuter `supabase/migrations/001_waitlist.sql` dans le SQL editor → récupérer les clés et les coller dans `.env.local`.
2. **Créer compte Resend** → API key dans `.env.local` → vérifier le domaine `macaution.fr` quand acheté (en attendant, utiliser le sender par défaut `onboarding@resend.dev`).
3. **Acheter le domaine** `macaution.fr` sur Gandi ou OVH (~10€/an).
4. **Déployer sur Vercel** (`vercel --prod` ou via GitHub) — ajouter les env vars dans le dashboard.
5. **Préparer le script des 20 interviews** (questions à poser sur LinkedIn / Reddit / réseau).
6. **Lancer la capture** : LinkedIn post + Reddit (r/france, r/Locataire) + TikTok premiers contenus.

**Critère pour passer au palier 1** : 100 inscrits sur waitlist OU 20 interviews qualifiantes ("oui je paierais 29 € pour ça").

## 10. Mémoire & historique

Le contexte long-terme (profil utilisateur, décisions structurelles) est dans `~/.claude/projects/-Users-mohamed-Desktop-cautio/memory/`. À mettre à jour quand des décisions importantes évoluent (pivot, choix de nom, validation/échec de palier, choix de stack).
