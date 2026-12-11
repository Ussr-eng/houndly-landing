---
title: 'Tâche cron qui ne s’exécute pas : 8 causes à vérifier'
description: 'Une liste de contrôle pour une tâche cron qui ne démarre pas ou échoue en silence, avec la commande pour chaque cause et un moyen d’être prévenu.'
slug: cron-job-not-running
locale: fr
regimes: []
topic: on-call
datePublished: 2026-12-11
dateModified: 2026-12-11
lastVerified: 2026-12-11
sources:
  - title: 'crontab(5): tables for driving cron'
    url: https://manpages.debian.org/bookworm/cron/crontab.5.en.html
    publisher: Other
related: [grafana-telegram-alerts, incident-postmortem-template, escalation-policy]
summary:
  - 'Une tâche cron échoue de deux façons : cron ne la lance jamais, ou cron la lance et elle s’arrête sans prévenir personne.'
  - 'La plupart des échecs silencieux viennent de l’environnement : cron exécute les commandes avec /bin/sh, sans votre profil de shell.'
  - 'Une vérification heartbeat prévient quelqu’un qu’une tâche ne s’est pas signalée, dans l’heure plutôt que la semaine suivante.'
---

Une tâche cron échoue de deux façons : cron ne la lance jamais, ou cron la lance et elle s’arrête sans prévenir personne. Parcourez la liste dans l’ordre. Chaque étape prend une minute.

## cron ne lance jamais la tâche

1. **cron lui-même ne tourne pas.** Vérifiez avec `systemctl status cron` (sur les systèmes de la famille Red Hat, le service s’appelle `crond`).
2. **La tâche est dans la crontab d’un autre utilisateur.** `crontab -l` ne montre que la vôtre. Vérifiez avec `sudo crontab -l -u <user>` et regardez dans `/etc/crontab` et `/etc/cron.d/`.
3. **La ligne d’une crontab système n’a pas de champ utilisateur.** Les lignes de `/etc/crontab` et `/etc/cron.d/` demandent un nom d’utilisateur entre les cinq champs de temps et la commande. Les lignes d’une crontab personnelle ne doivent pas en avoir.
4. **La planification veut dire autre chose.** Si le jour du mois et le jour de la semaine sont tous deux définis, la tâche s’exécute quand l’un des deux correspond, pas les deux. `30 4 1,15 * 5` s’exécute le 1er, le 15 et chaque vendredi. Vérifiez aussi le fuseau horaire du serveur avec `date`.

Pour savoir si cron a seulement essayé, lisez son journal : `grep CRON /var/log/syslog` ou `journalctl -u cron`.

## cron lance la tâche et elle échoue

5. **L’environnement n’est pas celui de votre shell.** cron exécute la commande avec `/bin/sh` et un environnement réduit. Votre `.bashrc`, vos ajouts à `PATH` et vos variables exportées n’y sont pas. Utilisez des chemins complets vers les programmes, ou définissez `PATH` en haut de la crontab.
6. **Un signe pourcent dans la commande.** cron transforme un `%` non échappé en saut de ligne et envoie tout ce qui suit à la commande comme entrée. `date +%F` dans une crontab doit s’écrire `date +\%F`.
7. **Des chemins relatifs.** La tâche démarre dans le répertoire personnel de l’utilisateur, pas là où se trouve le script. Commencez le script par un `cd` vers le bon endroit.
8. **Les droits.** Le script n’est pas exécutable, ou l’utilisateur sous lequel cron le lance ne peut pas lire un fichier nécessaire.

Pour voir l’erreur, envoyez la sortie là où vous pourrez la lire :

```
*/5 * * * * /opt/app/backup.sh >> /var/log/backup.log 2>&1
```

cron envoie aussi la sortie par e-mail au propriétaire de la crontab, ou à l’adresse indiquée dans `MAILTO`, quand la machine peut envoyer du courrier. Sur beaucoup de serveurs cloud, elle ne le peut pas.

## Être prévenu du prochain échec dans l’heure

Un fichier journal ne vous dit pourquoi une tâche a échoué que lorsque vous pensez à regarder. Le plus souvent, on l’apprend d’un client qui demande où est le rapport de la nuit.

Une vérification heartbeat renverse la situation. La tâche appelle une adresse chaque fois qu’elle se termine. Si l’appel n’arrive pas à temps, quelqu’un est prévenu.

```
0 3 * * * /opt/app/backup.sh && curl -fsS <votre URL heartbeat>
```

Dans Within24, ouvrez **Heartbeats**, cliquez sur **Nouveau heartbeat** et indiquez à quelle fréquence la tâche s’exécute et combien de temps attendre avant de donner l’alerte. Vous obtenez l’URL à appeler. Si la sauvegarde ne se signale pas, la personne d’astreinte reçoit un message Telegram avec un bouton pour la prendre en charge, puis un appel si elle ne répond pas. Qui est cette personne, et qui vient ensuite, cela se décide dans votre [politique d’escalade](/guides/escalation-policy/).

L’[offre Free](/pricing/) inclut 5 vérifications heartbeat. En savoir plus sur [l’astreinte dans Within24](/on-call/).
