# Site noredai.digital — État du projet

> Brief pour toute session Claude Code sur ce repo. À jour : 2026-06-09 (post-audit pré-prod v3).

## TL;DR

Refonte **v3 light** : one-pager vendu en nom propre (Honoré Debavelaere, micro-entrepreneur), branche `refonte-v3-light`. Audit complet pré-prod réalisé le 09/06/2026 (copy, SEO/technique, API/sécurité), tous les findings corrigés. Site prêt pour la prod.

## Structure actuelle (v3)

Pages : `/` (one-pager, `app/page.tsx` ~830 lignes), `/mentions-legales`, `/confidentialite`. C'est tout.
Pages supprimées avec redirects 301 dans `next.config.mjs` : /courtiers, /a-propos, /about, /solutions, /services, /methode, /process, /contact, /blog/*. Toutes redirigent vers `/`.
Routes API supprimées le 09/06 (code mort sans formulaire, surface de spam) : `app/api/contact`, `app/api/lead-magnet`. À réintroduire uniquement avec validation stricte + rate limiting + mise à jour de la politique de confidentialité.

## Stack

Next.js 14 App Router, React 18, TypeScript, Tailwind, Framer Motion. Booking via lien externe Cal.com (`cal.com/honore-vm9vb7/15min` — l'event dure réellement **30 min**, le slug est historique). Déploiement Vercel.

## Identité légale (mentions légales)

SIREN 941 633 919, SIRET siège 941 633 919 00019, APE 62.01Z, EI, siège 58 rue de Monceau 75008 Paris, TVA non applicable art. 293 B du CGI. Source : API recherche-entreprises (SIRENE).

## Naming

Tout le site est en nom propre "Honoré Debavelaere". "NORED AI" n'apparaît visuellement nulle part (règle : pas de façade d'agence), mais est présent en `alternateName` dans les JSON-LD ProfessionalService et WebSite + dans les keywords, pour la continuité avec l'outbound LinkedIn/email.

## Case studies — framing autorisé (mis à jour 09/06/2026)

| Client | Statut | Framing |
|---|---|---|
| Benoit A. (Insta funnel → booking) | Client réel | Nom OK, "1h30 gagnée par jour" (citation) |
| Patrick B. (devis électricité B2B) | Client réel | Nom OK, 25 min → 3 min par devis |
| Sabine C. (comparatif, courtière assurance) | **Client réel, confirmé par Honoré 09/06/2026** | Prénom + photo + 40→5 min OK |
| Pascal D. (courtier assurance vie) | **Client réel, confirmé par Honoré 09/06/2026** | Prénom + photo + 45 min/jour OK |
| Bancassurance | Approbation orale connaissance interne | **Ne JAMAIS écrire "Crédit Agricole"** |

Badge hero "3 clients accompagnés" : couvert par les clients réels ci-dessus.

## Règles de rédaction invariables

Vouvoiement systématique. Zéro tiret de ponctuation dans le texte rendu (ni - ni —), traits d'union orthographiques OK. Zéro jargon technique visible (pas de n8n, workflow, API, agent IA). Chaque chiffre sourçable (90 min/jour = 30+25+20+15 des pain points ; 7h30/semaine → écrit "plus de 7 heures").

## Reste à faire (post-prod)

1. Renommer l'event Cal.com côté Cal : le titre dit "Rendez-vous de 15 min" alors qu'il dure 30 min (Honoré doit le faire dans Cal.com).
2. Installer un analytics (Plausible ou GA4) — aucun tracking actuellement.
3. Search Console : demander la réindexation des anciennes URLs pour consolider les 301.
4. Vérifier dans Vercel que l'apex noredai.digital est rattaché au projet (redirect apex→www).

## Comment démarrer une session

1. Lire ce fichier + `/Users/honore/.claude/CLAUDE.md`.
2. `git status` + `git log --oneline -5`.
3. Avant tout edit, relire le fichier cible dans son état actuel.
