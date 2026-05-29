# Cautio — Récupère ta caution sans avocat

> Document de vision du projet. À tenir à jour quand des décisions structurelles évoluent.

## 1. Vision en une phrase

**Cautio aide les locataires français à récupérer leur dépôt de garantie (caution) retenu abusivement par leur bailleur, grâce à un agent IA qui analyse les états des lieux, génère les courriers juridiques, et accompagne tout le processus.**

## 2. Le problème

- **1,7M locataires/an** se retrouvent en litige avec leur bailleur lors de l'état des lieux de sortie (28% en location vide, 40% en meublé — source ANIL).
- Ticket moyen perdu : **500-2000€** (1 mois de loyer typiquement).
- La majorité **abandonnent** par manque de temps, de connaissances juridiques, ou peur du conflit.
- Les solutions actuelles sont :
  - Soit gratuites et longues (commission départementale de conciliation, médiateurs)
  - Soit chères et brûlées (Litige.fr, Justice.cool, DemanderJustice — packs 500-999€, condamnés ou mal notés)
  - Soit un avocat à 200€+/h

## 3. La solution

Une app B2C où le locataire :

1. **Upload** son bail, état des lieux d'entrée, état des lieux de sortie, courrier propriétaire (optionnel).
2. **L'agent IA** (Claude Sonnet 4.6 / Opus 4.7) :
   - Compare les deux états des lieux et détecte les retenues abusives (vétusté normale, surfacturation, dégâts non imputables).
   - Calcule la pénalité légale (10% du loyer mensuel par mois de retard après le délai légal).
   - Identifie le bon fondement juridique (loi 89-462, ALUR).
3. **Génère la mise en demeure** en PDF, juridiquement solide, signée par l'utilisateur.
4. **Suivi automatique** des délais légaux, relances email, étapes suivantes (saisine CDC gratuite, puis tribunal de proximité si < 5000€).

## 4. Cible utilisateur

- **Démographie** : 22-35 ans, jeunes actifs et étudiants, qui déménagent souvent.
- **Tech** : à l'aise avec les apps mobiles et le paiement en ligne.
- **Psychologie** : se sentent floués, veulent justice mais pas se compliquer la vie, peur du contentieux long.
- **Canaux d'acquisition probables** : TikTok, Reddit (r/france, r/Locataire), Instagram, recherche Google, bouche-à-oreille étudiant.

## 5. Modèle économique

### Phase 1 — Validation (modèle simplifié)
**29€ flat one-shot** — l'utilisateur paie une fois, reçoit son dossier complet (lettre, guide, suivi). Il imprime et envoie lui-même la LRAR à La Poste.
- Avantage : pas de mandat juridique, risque légal minimal, pas d'avocat obligatoire pour les CGV.
- Conversion attendue plus haute (pas de barrière "% à reverser").

### Phase 2 — Modèle évolué (après 200 dossiers gagnés)
**9€ à l'inscription + 15% du montant récupéré**, soit ~114€/dossier réussi en moyenne.

**Pourquoi un avocat devient indispensable à ce stade** — le passage au "% sur succès" déclenche 3 contraintes que la Phase 1 (29€ flat) permettait d'éviter :

| Contrainte | Raison | Sans avocat |
|---|---|---|
| **CGV blindées** | Prendre un % sur un montant récupéré frôle la qualification de **recouvrement de créances** (Code monétaire art. L519-1). Sans CGV nickel, requalification possible. | Exercice illégal de recouvrement → carte pro obligatoire ou arrêt forcé de l'activité. |
| **Cadrage du mandat juridique** | Générer un courrier au nom d'un client + toucher un % sur le résultat = frôle le **monopole des avocats** (loi Macron 6 août 2015 art. 54). L'avocat rédige les conditions qui te séparent clairement de leur monopole. | Plainte d'un bâtonnier régional possible, amende + interdiction d'exercer. |
| **Adhésion médiateur conso** | Loi Hamon : au-delà d'un seuil de CA et de clients (atteint dès la Phase 2), tu dois adhérer à un médiateur (ex CM2C, ~500€/an). L'avocat n'est pas obligatoire pour adhérer, mais le coût récurrent s'ajoute à l'addition. | DGCCRF peut sanctionner (amende administrative jusqu'à 15k€). |

Autres exigences techniques de Phase 2 : Stripe Connect (split paiement automatique), AR24 (LRE intégrée).

**À l'inverse, la Phase 1 (29€ flat) évite les 3** : pas de % → pas de recouvrement ; l'utilisateur signe et envoie lui-même → pas de mandat ; beta payante sous le seuil → médiateur pas encore obligatoire. C'est tout l'intérêt stratégique du modèle flat pour la validation.

Voir aussi §8 (contraintes légales critiques) pour le détail des textes.

## 6. Analyse concurrentielle

| Concurrent | Type | État |
|---|---|---|
| **Litige.fr** | Généraliste payant | Condamné par TJ Paris pour tromperie commerciale, packs 990€, avis Trustpilot mitigés |
| **DemanderJustice** | Généraliste payant | Critiqué pour tarifs élevés et résultats incertains |
| **Justice.cool** | Généraliste payant | Trustpilot très mauvais, dossiers abandonnés depuis 2023 |
| **Allaw** | Legaltech IA | ⚠️ Nouveau (fév 2026), soutien France Legaltech DGE — concurrent crédible à surveiller |
| **SignalConso** (DGCCRF) | État, gratuit | Signalement seulement, pas de procédure |
| **UFC-Que Choisir** | Asso, 30€/an | Conseil mais pas de gestion procédure |
| **ChatGPT/Claude grand public** | Outil IA gratuit | Concurrent silencieux : les gens demandent l'aide à rédiger eux-mêmes |

**Aucun concurrent spécialisé caution locative.** Tous les acteurs payants sont brûlés ou généralistes.

## 7. Positionnement & marque

- **Promesse** : "Récupère ta caution en 30 jours sans avocat. Tu ne paies que si on gagne." (Phase 2)
  - Phase 1 : "Récupère ta caution. 29€, tout compris."
- **Anti-positionnement** vs Litige.fr : transparence radicale du prix, pas de pack à 999€.
- **Ton** : confiant, accessible, jeune, anti-arnaque.
- **Couleurs envisagées** : vert confiance + blanc.
- **Nom** : Cautio (marque) — domaine à arbitrer entre `cautio.fr`, `macaution.fr`, `cautio.app`.

## 8. Contraintes légales critiques

1. **Loi Macron 6 août 2015 (art. 54)** : seuls les avocats peuvent donner des consultations juridiques personnalisées.
   → Cautio se positionne comme **outil d'assistance à la rédaction**, pas conseil.
   → L'utilisateur signe et envoie lui-même les documents.
   → Disclaimer "ne se substitue pas à un avocat" omniprésent.

2. **Loi Macron — démarchage** : pas de représentation client.

3. **Code monétaire art. L519-1** : éviter la qualification "recouvrement de créances" qui exigerait une carte pro. Modèle phase 2 (% sur succès) doit être bien encadré.

4. **RGPD** : DPA signés avec Anthropic + Supabase (region EU/Francfort). Pas de transfert hors UE pour les données contractuelles.

5. **Médiation conso (loi Hamon)** : adhérer à un médiateur (ex : CM2C, ~500€/an) obligatoire au-delà d'un seuil de CA et nb de clients. Pas obligatoire en beta gratuite.

## 9. Objectifs

| Horizon | Objectif | Critère |
|---|---|---|
| 2 semaines | Validation marché | 100 inscrits waitlist + 20 interviews qualifiantes |
| 8 semaines | MVP beta gratuit | 30 testeurs, ≥50% récupération de caution constatée |
| 12 semaines | Lancement payant | 20 clients payants à 29€ flat |
| 6 mois | Stabilisation | 100 clients/mois récurrents |
| 12 mois | Objectif revenu | 2-10 k€/mois |

## 10. Risques majeurs

1. **Marketing B2C** (risque #1) : le fondateur (dev) n'a pas d'expérience B2C marketing. La distribution sera plus dure que le produit.
2. **Allaw** : si ce concurrent IA soutenu par l'État cible la caution locative, écrasement possible.
3. **Confiance** : marché brûlé par Litige.fr, méfiance acquise.
4. **Conversion** : 9€/29€ semble peu, mais sortir la CB sur un sujet émotionnel reste un frein.
5. **Légal** : faible si CGV bien faites, mais une plainte client peut coûter du temps.

## 11. Stop-loss

Si à **6 mois** (novembre 2026) :
- Aucun client payant, OU
- Moins de 200€/mois de revenu récurrent

→ Arrêt propre du projet. L'apprentissage (IA, B2C, legaltech, marketing) reste un acquis personnel.

## 12. Coûts cumulés par palier

| Phase | Cash cumulé | Quand |
|---|---|---|
| Validation (Carrd/Claude Design landing + interviews) | ~50€ | S1-S2 |
| MVP beta gratuit | ~300€ | S3-S8 |
| Lancement payant restreint (29€ flat) | ~800€ | S9-S12 |
| Investissement légal (avocat CGV) | ~2300€ | M4-M5, seulement si traction |
| Scale (ads, outils, médiateur conso) | ~3500€+ | M6+, seulement si > 1k€/mois |

## 13. Note sur le dossier de travail

Le dossier s'appelle `newsletter/` mais le projet est **Cautio** (caution locative). À renommer ou déplacer si nécessaire dans la prochaine phase.
