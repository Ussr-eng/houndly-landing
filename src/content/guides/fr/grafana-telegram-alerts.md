---
title: 'Alertes Grafana dans Telegram, pas à pas'
description: 'Créez un bot Telegram, ajoutez-le comme point de contact dans Grafana Alerting et liez-le à une règle. Puis un appel pour les alertes urgentes.'
slug: grafana-telegram-alerts
locale: fr
regimes: []
topic: on-call
datePublished: 2026-12-11
dateModified: 2026-12-11
lastVerified: 2026-12-11
sources:
  - title: 'Documentation Grafana : Configure Telegram for Alerting'
    url: https://grafana.com/docs/grafana/latest/alerting/configure-notifications/manage-contact-points/integrations/configure-telegram/
    publisher: Other
  - title: 'Documentation Grafana : Configure the webhook notifier for Alerting'
    url: https://grafana.com/docs/grafana/latest/alerting/configure-notifications/manage-contact-points/integrations/webhook-notifier/
    publisher: Other
related: [cron-job-not-running, escalation-policy, on-call-rotation-small-team]
summary:
  - 'Grafana Alerting intègre Telegram : il vous faut un bot, un identifiant de chat et un point de contact.'
  - 'Un message Telegram contient 4096 caractères au plus : gardez des modèles d’alerte courts.'
  - 'Un groupe prévient tout le monde et ne réveille personne. Pour les alertes urgentes, ajoutez un second point de contact qui joint la personne d’astreinte.'
---

Grafana Alerting intègre Telegram. Il vous faut un bot, un identifiant de chat et un point de contact. Les libellés de Grafana sont donnés ici en anglais, comme dans sa documentation.

## Partie 1. De Grafana à Telegram

1. Dans Telegram, cherchez **BotFather** et envoyez `/newbot`. Choisissez un nom qui se termine par « bot ». Copiez le jeton d’API.
2. Ouvrez le groupe qui doit recevoir les alertes, ou créez-en un, et ajoutez-y votre bot.
3. Ouvrez ce groupe dans la version web de Telegram et copiez le nombre qui suit le `#` dans la barre d’adresse. C’est l’identifiant du chat. Pour un groupe, il commence par un signe moins.
4. Dans Grafana, allez dans **Alerts & IRM > Alerting > Notification configuration** et ouvrez l’onglet **Contact points**.
5. Cliquez sur **+ Add contact point**, donnez-lui un nom et choisissez **Telegram** dans la liste **Integration**.
6. Collez le jeton dans **BOT API Token** et le nombre dans **Chat ID**.
7. Cliquez sur **Test**, puis sur **Save contact point**.
8. Ouvrez **Alerting > Alert rules**, modifiez une règle, descendez jusqu’à **Configure labels and notifications**, cliquez sur **Select contact point** et choisissez celui que vous venez de créer. Cliquez sur **Save rule and exit**.

Une limite à connaître : un message Telegram contient 4096 caractères au plus. Un modèle d’alerte long est coupé, et avec un mode d’analyse défini, la coupure peut casser le message au point qu’il ne soit pas livré du tout. Gardez des modèles courts.

## Ce qu’un message de chat ne fait pas

Un groupe prévient tout le monde et ne réveille personne. Personne n’est désigné comme responsable, personne ne peut dire « je m’en occupe », et rien ne se passe si le message n’est pas lu. Qui est le suivant, et après combien de minutes : c’est le rôle d’une [politique d’escalade](/guides/escalation-policy/).

## Partie 2. Une personne d’astreinte et un appel

Within24 reçoit la même alerte par un second point de contact et l’envoie à la personne d’astreinte, dans Telegram, avec un bouton pour la prendre en charge. Si elle n’appuie pas à temps, Within24 l’appelle, puis appelle la personne suivante.

1. Dans Within24, ouvrez **Services**, ajoutez un service et copiez son URL d’alerte.
2. Dans Grafana, ajoutez un autre point de contact et choisissez **Webhook** dans la liste **Integration**. Collez l’adresse dans **URL** et enregistrez.
3. Liez ce point de contact aux règles qui demandent une personne, et gardez le groupe Telegram pour le reste.
4. Chaque personne lie Telegram une fois depuis son profil Within24.

Quand Grafana envoie l’alerte comme résolue, Within24 clôt l’incident.

L’[offre Free](/pricing/) couvre 3 personnes et 10 appels par mois. En savoir plus sur [l’astreinte dans Within24](/on-call/).
