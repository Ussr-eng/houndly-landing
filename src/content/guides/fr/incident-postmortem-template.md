---
title: 'Modèle de post-mortem d’incident à copier'
description: 'Un modèle de post-mortem court et sans reproche, avec les sections qui comptent, quatre règles pour qu’il reste utile et la partie souvent oubliée.'
slug: incident-postmortem-template
locale: fr
regimes: []
topic: on-call
datePublished: 2026-12-11
dateModified: 2026-12-11
lastVerified: 2026-12-11
sources:
  - title: 'Site Reliability Engineering: Postmortem Culture: Learning from Failure'
    url: https://sre.google/sre-book/postmortem-culture/
    publisher: Other
  - title: 'Site Reliability Engineering: Example Postmortem'
    url: https://sre.google/sre-book/example-postmortem/
    publisher: Other
related: [escalation-policy, cron-job-not-running, on-call-rotation-small-team]
summary:
  - 'Un post-mortem consigne ce qu’un incident a fait aux utilisateurs, ce que vous avez fait, pourquoi il s’est produit et ce qui va changer.'
  - 'Rédigez-le en quelques jours et tenez-vous à deux pages.'
  - 'Décrivez des systèmes et des décisions, pas des personnes, et donnez à chaque action un responsable et une date.'
---

Un post-mortem est le compte rendu écrit d’un incident : ce qu’il a fait aux utilisateurs, ce que vous avez fait, pourquoi il s’est produit et ce qui va changer. Rédigez-en un après toute panne remarquée par les utilisateurs, toute perte de données, tout incident trop long à corriger et tout incident que votre supervision n’a pas vu.

Rédigez-le en quelques jours, tant que chacun s’en souvient. Tenez-vous à deux pages.

## Le modèle

```
# <Nom court de l’incident>, <date>

Auteurs :
Statut : brouillon | relu | actions terminées

## Résumé
Deux ou trois phrases. Ce qui est tombé, combien de temps, pour qui.

## Impact
Qui a été touché et comment. Des chiffres quand vous en avez :
requêtes en échec, clients, minutes, argent.

## Chronologie (un seul fuseau horaire, précisé)
02:14  Première alerte
02:16  Prise en charge par la personne d’astreinte
02:40  Cause trouvée
03:05  Correctif déployé
03:20  Retour à la normale confirmé

## Détection
Comment l’avons-nous su ? Une alerte, un client, par hasard ?
Combien de temps après le début ?

## Cause
Ce qui l’a rendu possible, et ce qui l’a déclenché.
Décrire des systèmes et des décisions, pas des personnes.

## Résolution
Ce qui a arrêté les dégâts, et ce qui a réglé le problème pour de bon.

## Ce qui a bien marché

## Ce qui a mal marché

## Là où nous avons eu de la chance

## Actions
| Action | Responsable | Échéance | Fait |
```

## Quatre règles pour qu’il reste utile

1. **Sans reproche.** Partez du principe que chacun a agi raisonnablement avec ce qu’il savait. « Le script de déploiement autorisait une mise en production sans vérification de migration » mène à un correctif. « Alex a oublié la migration » mène à des erreurs cachées.
2. **Des heures tirées des traces, pas de la mémoire.** Prenez la chronologie dans l’historique des alertes, le chat et les journaux de déploiement.
3. **Chaque action a un responsable et une date.** Une action sans responsable est un vœu.
4. **La détection a sa propre section.** Si un client vous a prévenu avant votre supervision, c’est la première chose à corriger.

## La partie que l’on saute : là où nous avons eu de la chance

C’est la source la moins chère de la cause du prochain incident. Si la seule personne qui connaissait le système était éveillée par hasard, écrivez-le et faites-en une action : une deuxième personne apprend le système, et le [planning d’astreinte](/guides/on-call-rotation-small-team/) couvre les nuits.

## D’où vient la chronologie

Le plus long, dans un post-mortem, c’est de reconstituer qui savait quoi et quand. Un outil d’astreinte qui l’enregistre épargne ce travail : Within24 conserve l’heure d’arrivée de l’alerte, qui a été prévenu et par quel canal, qui a pris en charge et quand l’incident a été clos. En savoir plus sur [l’astreinte dans Within24](/on-call/) et sur la [politique d’escalade](/guides/escalation-policy/) derrière ces heures.
