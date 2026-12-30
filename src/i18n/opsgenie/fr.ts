import type { OpsgenieStrings } from './types';

export const fr: OpsgenieStrings = {
  common: {
    breadcrumbHub: 'Fin du support d’Opsgenie',
    toc: 'Sur cette page',
    faqHeading: 'Questions',
    relatedHeading: 'Pour quitter Opsgenie',
    links: {
      end: 'Fin du support d’Opsgenie : dates et options',
      import: 'Comment fonctionne l’import Opsgenie',
      vs: 'Within24 vs Opsgenie',
      plan: 'Un plan de migration en une semaine',
      pricing: 'Tarifs',
    },
    cta: {
      heading: 'Essayez l’import sur votre propre compte',
      text: 'Inscrivez-vous avec votre e-mail professionnel, puis ouvrez « Import depuis Opsgenie » dans l’application. Vous pouvez annuler l’import.',
      price: '49 € par mois jusqu’à 5 personnes, pas par personne. Appels inclus.',
      short:
        'Within24 : l’astreinte pour les équipes de 3 à 20. Importez votre configuration Opsgenie, premier mois gratuit.',
      button: 'Commencer gratuitement',
    },
    sources: 'Sources',
  },
  end: {
    title: 'Fin du support d’Opsgenie : que faire avant le 5 avril 2027',
    description:
      'Opsgenie s’arrête le 5 avril 2027 et les données non migrées sont supprimées. Les dates, ce qui change, vos options et comment migrer à temps.',
    breadcrumb: 'Fin du support d’Opsgenie',
    heading: 'Fin du support d’Opsgenie : ce qui change le 5 avril 2027',
    ogHighlight: '5 avril 2027',
    ogAccent: 'amber',
    lead: 'Atlassian arrête Opsgenie. La vente a pris fin le 4 juin 2025, et le 5 avril 2027 le produit est coupé et toutes les données non migrées sont supprimées. Voici ce que cela veut dire pour une équipe d’astreinte, et comment migrer à temps.',
    checked:
      'Vérifié le 4 décembre 2026 dans l’annonce, la page de migration et la page de licences d’Atlassian.',
    cta: {
      heading: 'Passez votre astreinte sur Within24',
      text: 'L’astreinte pour les équipes de 3 à 20 personnes, hébergée dans l’UE. Vos personnes, plannings et politiques d’escalade arrivent d’Opsgenie en une étape, et vous pouvez l’annuler.',
    },
    stats: {
      sale: { value: '4 juin 2025', label: 'Fin de commercialisation' },
      support: { value: '5 avril 2027', label: 'Fin du support' },
      left: { label: 'jours restants', over: 'Opsgenie est arrêté' },
    },
    sections: [
      {
        id: 'announcement',
        heading: 'Ce qu’Atlassian a annoncé',
        blocks: [
          {
            kind: 'p',
            text: 'En mars 2025, Atlassian a annoncé qu’Opsgenie ne serait plus vendu puis serait arrêté. Les clients d’Opsgenie sont invités à déplacer leurs alertes et leur astreinte vers Jira Service Management, le centre de services d’Atlassian.',
          },
          {
            kind: 'p',
            text: 'Atlassian appelle le dernier jour « end of support ». Vous le verrez aussi appelé fin de vie d’Opsgenie, ou EOL. C’est le même jour : le 5 avril 2027.',
          },
        ],
      },
      {
        id: 'end-of-sale',
        heading: 'Ce qui a déjà changé le 4 juin 2025',
        blocks: [
          {
            kind: 'list',
            items: [
              'Les nouveaux clients ne peuvent plus acheter Opsgenie.',
              'Les clients existants ne peuvent plus changer d’édition.',
              'Les renouvellements restent possibles tant que la période se termine avant le 5 avril 2027.',
            ],
          },
        ],
      },
      {
        id: 'end-of-support',
        heading: 'Ce qui se passe le 5 avril 2027',
        blocks: [
          {
            kind: 'list',
            items: [
              'L’accès à Opsgenie est coupé. Plus personne ne peut se connecter, le produit n’est plus disponible.',
              'Toutes les données Opsgenie non migrées sont supprimées : utilisateurs, équipes, plannings, politiques d’escalade et historique des alertes.',
              'Chaque outil de supervision qui envoie encore des alertes à une intégration Opsgenie doit avoir une nouvelle destination avant cette date, sinon ces alertes n’atteindront personne.',
            ],
          },
          {
            kind: 'note',
            text: 'Attendre mars 2027 laisse peu de temps pour une période en parallèle et un test de nuit. La migration elle-même tient en une semaine : inutile d’attendre la dernière minute.',
          },
        ],
      },
      {
        id: 'options',
        heading: 'Vos trois options',
        blocks: [
          {
            kind: 'cards',
            ours: 2,
            cards: [
              {
                title: 'Jira Service Management',
                text: 'La voie d’Atlassian. Un outil de migration reprend l’essentiel de votre configuration, et Opsgenie reste utilisable 120 jours en parallèle. Convient si votre entreprise travaille déjà dans Jira.',
              },
              {
                title: 'Un autre outil d’astreinte',
                text: 'La plupart facturent chaque personne d’astreinte : la facture grandit avec l’équipe. Avant de signer, vérifiez comment vos plannings et politiques d’escalade y arriveront.',
              },
              {
                title: 'Within24',
                text: 'L’astreinte pour les équipes de 3 à 20 personnes, un prix pour l’équipe, hébergé dans l’UE. Votre configuration Opsgenie arrive en une étape, et vous pouvez l’annuler.',
              },
            ],
          },
        ],
      },
      {
        id: 'jsm',
        heading: 'Migrer vers Jira Service Management',
        blocks: [
          { kind: 'p', text: 'Voici ce qu’Atlassian dit de sa propre voie de migration :' },
          {
            kind: 'list',
            items: [
              'Un outil de migration automatique, intégré au produit, reprend vos plannings, politiques d’escalade et processus d’incident.',
              'Atlassian synchronise l’essentiel de vos données et réglages Opsgenie à la date que vous choisissez.',
              'Selon votre configuration, certaines étapes restent à faire à la main.',
              'Opsgenie reste utilisable 120 jours en parallèle pendant la mise en place.',
              'Vous pouvez tester le processus de migration en démo pendant 14 jours avant de migrer vos propres données.',
            ],
          },
          {
            kind: 'p',
            text: 'Jira Service Management est un centre de services avec l’astreinte intégrée. Il convient aux équipes qui travaillent déjà dans Jira et veulent les incidents à côté de leurs tickets. Si vous utilisiez Opsgenie seulement pour réveiller la bonne personne, comparez-le d’abord à un outil d’astreinte plus simple.',
          },
        ],
      },
      {
        id: 'other-tool',
        heading: 'Migrer vers un autre outil : quoi vérifier',
        blocks: [
          {
            kind: 'list',
            items: [
              'Plannings : gère-t-il vos rotations, heures de relève, fuseaux horaires et remplacements ? Une astreinte limitée à certaines heures ?',
              'Escalade : combien d’étapes, qui peut être une cible (une personne, une rotation, une équipe) et ce qui arrête l’escalade.',
              'Canaux : appels, SMS, application mobile, chat. Vérifiez ce qui est inclus dans le prix et ce qui coûte en plus.',
              'Intégrations : chaque outil qui envoie des alertes aujourd’hui a besoin d’une nouvelle URL ou d’un connecteur.',
              'Migration des données : existe-t-il un import depuis Opsgenie, ou faut-il refaire les plannings à la main ?',
              'Prix : par personne d’astreinte ou par équipe, et ce que devient la facture quand l’équipe grandit.',
              'Hébergement : où sont stockés les alertes, les numéros de téléphone et l’historique des incidents.',
            ],
          },
        ],
      },
      {
        id: 'within24',
        heading: 'Migrer vers Within24',
        blocks: [
          {
            kind: 'p',
            text: 'Within24 lit votre compte Opsgenie avec une clé API en lecture seule et crée les personnes, équipes, plannings, politiques d’escalade et sources d’alertes en une étape. Ensuite, vous voyez une courte liste de ce qui a été repris autrement, et vous pouvez annuler tout l’import.',
          },
          {
            kind: 'list',
            ordered: true,
            items: [
              'Créez une clé API en lecture seule dans Opsgenie et collez-la dans Within24.',
              'Vérifiez les plannings et politiques importés, et envoyez une alerte de test.',
              'Dirigez vos alertes vers les nouvelles URL, faites tourner les deux outils une semaine, puis coupez Opsgenie.',
            ],
          },
          {
            kind: 'links',
            links: [
              { label: 'Comment fonctionne l’import Opsgenie', href: '/opsgenie-import/' },
              { label: 'Within24 vs Opsgenie', href: '/opsgenie-vs-within24/' },
            ],
          },
        ],
      },
      {
        id: 'timeline',
        heading: 'Un calendrier pour la migration',
        blocks: [
          {
            kind: 'table',
            columns: ['Quand', 'Quoi faire'],
            rows: [
              [
                'Jour 1',
                'Lister ce que fait Opsgenie pour vous : plannings, politiques d’escalade, intégrations, canaux de chaque personne, heartbeats.',
              ],
              ['Jour 1', 'Choisir le nouvel outil et y reprendre la configuration.'],
              [
                'Jours 2 à 7',
                'Envoyer chaque alerte aux deux outils. Comparer ce qui arrive, en combien de temps, et qui est réveillé.',
              ],
              [
                'Une nuit',
                'Déclencher une alerte de test avec la vraie personne d’astreinte et la laisser escalader vers la deuxième.',
              ],
              [
                'Après une semaine calme',
                'Retirer les intégrations Opsgenie et annuler le renouvellement.',
              ],
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Puis-je continuer à utiliser Opsgenie jusqu’en avril 2027 ?',
        a: 'Oui. Les renouvellements sont possibles tant que la période se termine avant le 5 avril 2027. Après cette date, le produit n’existe plus.',
      },
      {
        q: 'Que deviennent mes données si je ne fais rien ?',
        a: 'Atlassian supprime les données Opsgenie non migrées lorsqu’il coupe le produit le 5 avril 2027.',
      },
      {
        q: 'Dois-je passer à Jira Service Management ?',
        a: 'Non. C’est la voie proposée par Atlassian, pas une obligation. Vous pouvez passer à n’importe quel outil d’astreinte.',
      },
      {
        q: 'Within24 conserve-t-il ma clé API Opsgenie ?',
        a: 'Non. Elle sert à lire votre compte pendant l’import, puis elle est oubliée. Vous pouvez ensuite la supprimer dans Opsgenie.',
      },
    ],
  },
  import: {
    title: 'Importer votre configuration Opsgenie dans Within24',
    description:
      'Étape par étape : une clé API Opsgenie en lecture seule, ce qui est importé, ce qui change, les nouvelles URL d’alerte et comment annuler l’import.',
    breadcrumb: 'Import Opsgenie',
    heading: 'Comment importer votre configuration Opsgenie dans Within24',
    ogHighlight: 'dans Within24',
    lead: 'L’import lit votre compte Opsgenie une fois et crée les personnes, équipes, plannings, politiques d’escalade et sources d’alertes en une étape. Cela prend en général moins d’une minute, et vous pouvez l’annuler.',
    checked: 'Vérifié le 27 décembre 2026 dans la version actuelle de l’application.',
    sections: [
      {
        id: 'before',
        heading: 'Ce qu’il vous faut',
        blocks: [
          {
            kind: 'cards',
            cards: [
              {
                title: 'Un espace Within24',
                text: 'Seul un propriétaire de l’espace peut lancer l’import.',
              },
              {
                title: 'Une clé API Opsgenie',
                text: 'Avec les accès Read et Configuration. Elle n’a pas besoin de Create, Update ni Delete.',
              },
              {
                title: 'Votre région Opsgenie',
                text: 'UE (app.eu.opsgenie.com) ou US (app.opsgenie.com).',
              },
            ],
          },
        ],
      },
      {
        id: 'key',
        heading: 'Étape 1. Créer une clé en lecture dans Opsgenie',
        blocks: [
          {
            kind: 'list',
            ordered: true,
            items: [
              'Dans Opsgenie, ouvrez Settings → API key management.',
              'Ajoutez une nouvelle clé API avec les accès Read et Configuration.',
              'Copiez la clé. Dans Within24, ouvrez « Import depuis Opsgenie », collez-la et choisissez votre région.',
            ],
          },
          {
            kind: 'note',
            text: 'La clé sert une fois à lire votre compte, puis elle est oubliée. Nous ne la conservons pas. Vous pouvez la supprimer dans Opsgenie ensuite.',
          },
        ],
      },
      {
        id: 'run',
        heading: 'Étape 2. Lancer l’import',
        blocks: [
          {
            kind: 'p',
            text: 'Appuyez sur « Importer depuis Opsgenie ». Personnes, équipes, plannings, politiques d’escalade et sources d’alertes arrivent l’une après l’autre, et vous voyez chaque étape se terminer. Un gros compte peut prendre quelques minutes ; gardez la page ouverte.',
          },
          {
            kind: 'p',
            text: 'Si une étape échoue, rien n’est modifié dans Within24. Notre équipe est prévenue aussitôt, et nous gardons pendant 14 jours une copie de ce qu’Opsgenie a envoyé, jamais la clé, pour trouver le problème.',
          },
        ],
      },
      {
        id: 'what',
        heading: 'Ce qui est importé',
        blocks: [
          {
            kind: 'table',
            columns: ['Dans Opsgenie', 'Dans Within24', 'Remarques'],
            rows: [
              [
                'Utilisateurs',
                'Personnes',
                'Les utilisateurs bloqués ou sans adresse e-mail sont laissés de côté. Un fuseau horaire inconnu devient UTC.',
              ],
              ['Équipes', 'Équipes', 'Avec leurs membres.'],
              [
                'Plannings',
                'Plannings',
                'Avec leurs rotations et leurs horaires, jusqu’à 6 rotations par planning. Les plannings désactivés et les rotations terminées sont laissés de côté.',
              ],
              [
                'Remplacements',
                'Remplacements',
                'Seulement pour une personne, sur tout le planning et de moins d’un an.',
              ],
              [
                'Politiques d’escalade',
                'Politiques d’escalade',
                'Jusqu’à 10 étapes et 5 répétitions. Une attente de plus d’un jour devient 24 heures.',
              ],
              [
                'Intégrations',
                'Sources d’alertes (services)',
                'Chacune reçoit une nouvelle URL d’alerte, affichée une fois.',
              ],
              ['Heartbeats', 'Non importés', 'Recréez-les sous Heartbeats.'],
            ],
          },
        ],
      },
      {
        id: 'differences',
        heading: 'Ce qui est repris autrement',
        blocks: [
          {
            kind: 'p',
            text: 'Opsgenie et Within24 ne correspondent pas un à un. Après l’import, vous voyez la liste de tout ce qui a changé en route. Les cas les plus courants :',
          },
          {
            kind: 'table',
            columns: ['Dans Opsgenie', 'Dans Within24'],
            rows: [
              [
                'Un planning avec plusieurs rotations',
                'Un planning avec les mêmes rotations. Si deux se chevauchent, une seule personne est d’astreinte',
              ],
              [
                'Astreinte seulement à certaines heures',
                'Conservée. Des horaires illisibles deviennent 24 h sur 24',
              ],
              ['« Next » ou « previous » d’astreinte', 'La personne d’astreinte à ce moment-là'],
              ['« Team admins » dans une politique', 'Tous les membres de l’équipe'],
              [
                'Étapes « if not closed »',
                'S’arrêtent à la prise en charge, comme « if not acknowledged »',
              ],
              ['Plusieurs règles de routage pour une équipe', 'La règle par défaut'],
              ['Une intégration vers un autre compte Opsgenie (MSP)', 'Non importée'],
            ],
          },
        ],
      },
      {
        id: 'alerts',
        heading: 'Étape 3. Diriger vos alertes vers Within24',
        blocks: [
          {
            kind: 'p',
            text: 'Chaque source d’alertes reçoit une nouvelle URL. Copiez-la tout de suite, car elle n’est affichée qu’une fois, et collez-la dans Grafana, Sentry, CloudWatch ou ce qui envoyait les alertes à Opsgenie. Une URL perdue ? Services → Nouvelle URL d’alerte en crée une autre.',
          },
          {
            kind: 'p',
            text: 'Les personnes importées reçoivent les alertes par e-mail jusqu’à ce qu’elles relient Telegram dans leur profil. Les appels utilisent le numéro d’Opsgenie quand il y en avait un.',
          },
        ],
      },
      {
        id: 'parallel',
        heading: 'Étape 4. Faire tourner les deux une semaine',
        blocks: [
          {
            kind: 'p',
            text: 'Gardez Opsgenie et envoyez chaque alerte aux deux outils. Comparez ce qui arrive et qui est réveillé. Déclenchez une alerte de test la nuit avec la vraie personne d’astreinte et laissez-la escalader vers la deuxième. Coupez Opsgenie après une semaine calme.',
          },
        ],
      },
      {
        id: 'undo',
        heading: 'Annuler et réimporter',
        blocks: [
          {
            kind: 'p',
            text: '« Annuler l’import » supprime les personnes, équipes, plannings, politiques et services créés par cet import. Ce qui était déjà dans votre espace reste. Si un élément importé est déjà utilisé, par exemple un service avec des incidents, rien n’est supprimé et vous voyez ce qu’il faut changer d’abord.',
          },
          {
            kind: 'p',
            text: 'Vous avez modifié Opsgenie depuis ? Appuyez sur « Relire Opsgenie » : seul ce qui est nouveau est créé.',
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Ma clé API est-elle conservée ?',
        a: 'Non. Elle sert à lire votre compte pendant l’import, puis elle est oubliée.',
      },
      {
        q: 'Puis-je importer dans un espace qui contient déjà des personnes ?',
        a: 'Oui. Les personnes et équipes existantes restent. L’annulation retire seulement ce que cet import a créé.',
      },
      {
        q: 'Et si Opsgenie ne laisse pas tout lire ?',
        a: 'Vous voyez quelle partie manquait. Vérifiez les droits de la clé et relisez Opsgenie.',
      },
    ],
  },
  vs: {
    title: 'Within24 vs Opsgenie : l’astreinte, un prix par équipe',
    description:
      'Une comparaison honnête pour 3 à 20 personnes : plannings, escalade, appels, intégrations, prix par équipe, hébergement UE, et ce qui nous manque.',
    breadcrumb: 'Within24 vs Opsgenie',
    heading: 'Within24 vs Opsgenie : une comparaison honnête',
    lead: 'Opsgenie fait beaucoup et s’arrête le 5 avril 2027. Within24 fait ce dont une équipe de 3 à 20 personnes se sert chaque nuit, à un prix pour l’équipe. Où ils se rejoignent, où non, et ce qui nous manque encore.',
    checked:
      'Vérifié le 4 décembre 2026. Les informations sur Opsgenie viennent des pages d’Atlassian ; celles sur Within24 décrivent l’application aujourd’hui.',
    sections: [
      {
        id: 'short',
        heading: 'La réponse courte',
        blocks: [
          {
            kind: 'cards',
            ours: 1,
            cards: [
              {
                title: 'La voie d’Atlassian convient si',
                text: 'Votre entreprise travaille déjà dans Jira et veut l’astreinte dedans, ou il vous faut aujourd’hui les SMS, une application mobile ou des dizaines d’intégrations prêtes.',
              },
              {
                title: 'Within24 convient si',
                text: 'Vous êtes 3 à 20 personnes d’astreinte, voulez une seule facture pour l’équipe, migrer en une minute et garder vos données dans l’UE.',
              },
            ],
          },
        ],
      },
      {
        id: 'table',
        heading: 'Côte à côte',
        blocks: [
          {
            kind: 'table',
            columns: ['', 'Opsgenie', 'Within24'],
            win: [2],
            rows: [
              ['Disponible après le 5 avril 2027', 'Non', 'Oui'],
              [
                'Plannings et rotations',
                'Oui, avec restrictions horaires',
                'Rotations avec horaires définis, échanges et remplacements, modifiés sur un calendrier',
              ],
              [
                'Politiques d’escalade',
                'Oui',
                'Étapes vers une personne, une rotation ou une équipe, avec un aperçu de ce qui va se passer',
              ],
              ['Appels', 'Oui', 'Oui, dans la langue de la personne, sur chaque offre payante'],
              ['SMS', 'Oui', 'Pas encore'],
              ['Application mobile', 'Oui', 'Pas encore ; Telegram, Slack et e-mail à la place'],
              ['Heartbeats', 'Oui', 'Oui'],
              [
                'Intégrations',
                'Beaucoup de prêtes à l’emploi',
                'Des instructions pour les outils de supervision courants, un webhook pour le reste, des tickets dans Jira et Linear',
              ],
              [
                'Délais de notification UE (CRA, NIS2, RGPD)',
                'Non',
                'Oui, quand un incident doit être notifié',
              ],
              ['Facturation', 'Par utilisateur intervenant', 'Un prix pour l’équipe'],
              [
                'Migration',
                'L’outil d’Atlassian vous fait passer à Jira Service Management',
                'Import depuis Opsgenie en une étape, annulable',
              ],
            ],
          },
        ],
      },
      {
        id: 'schedules',
        heading: 'Plannings et escalade',
        blocks: [
          {
            kind: 'p',
            text: 'Les deux outils couvrent l’essentiel : une rotation hebdomadaire, des remplacements quand quelqu’un est absent, et l’escalade vers une deuxième personne si personne ne répond.',
          },
          {
            kind: 'p',
            text: 'Les deux peuvent limiter une rotation à certaines heures et combiner plusieurs rotations dans un planning, jusqu’à six dans Within24. Within24 montre aussi les trous avant la nuit. Vous déplacez les relèves en les faisant glisser sur un calendrier, et avant d’enregistrer une politique vous vérifiez qui serait réveillé à n’importe quel moment.',
          },
        ],
      },
      {
        id: 'channels',
        heading: 'Comment les personnes sont réveillées',
        blocks: [
          {
            kind: 'p',
            text: 'Opsgenie propose les appels, les SMS, l’e-mail et une application mobile. Within24 appelle la personne dans sa langue et écrit par Telegram, Slack et e-mail. L’escalade s’arrête dès que quelqu’un appuie sur « Je m’en occupe ».',
          },
          {
            kind: 'p',
            text: 'Nous n’avons pas encore les SMS ni d’application mobile. Si votre équipe en dépend, dites-le dans l’application : c’est ce qui décide de la suite.',
          },
        ],
      },
      {
        id: 'integrations',
        heading: 'Intégrations',
        blocks: [
          {
            kind: 'p',
            text: 'Opsgenie a beaucoup d’intégrations prêtes. Within24 en a moins : il comprend les alertes de Grafana, Prometheus Alertmanager, Zabbix, Sentry, Datadog, Amazon CloudWatch et Uptime Kuma, et tout autre outil peut envoyer du JSON à l’URL d’alerte. Les alertes répétées sont regroupées en un seul incident. Les incidents peuvent apparaître dans Slack et Microsoft Teams et créer des tickets dans Jira ou Linear.',
          },
        ],
      },
      {
        id: 'price',
        heading: 'Prix',
        blocks: [
          {
            kind: 'p',
            text: 'Opsgenie facture par utilisateur intervenant : la facture grandit avec chaque personne de la rotation. Within24 facture par équipe : Starter couvre jusqu’à 5 personnes d’astreinte pour 49 € par mois au total, Team jusqu’à 20 pour 149 €. Les appels sont inclus.',
          },
          { kind: 'links', links: [{ label: 'Comparer les offres', href: '/pricing/' }] },
        ],
      },
      {
        id: 'reporting',
        heading: 'Délais de notification UE',
        blocks: [
          {
            kind: 'p',
            text: 'Si vous vendez du logiciel ou des appareils dans l’UE, certains incidents doivent être notifiés aux autorités en quelques heures, au titre du Cyber Resilience Act, de NIS2 ou du RGPD. Dans Within24, vous marquez un incident comme à notifier et les délais démarrent à côté des alertes. Opsgenie n’a rien de tel.',
          },
          {
            kind: 'links',
            links: [{ label: 'Calculer vos délais de notification', href: '/deadlines/' }],
          },
        ],
      },
      {
        id: 'moving',
        heading: 'Quitter Opsgenie',
        blocks: [
          {
            kind: 'p',
            text: 'Within24 importe vos personnes, équipes, plannings, politiques d’escalade et sources d’alertes en une étape avec une clé en lecture seule. Ensuite, vous voyez ce qui a été repris autrement, et vous pouvez annuler.',
          },
          {
            kind: 'links',
            links: [{ label: 'Comment fonctionne l’import Opsgenie', href: '/opsgenie-import/' }],
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Puis-je essayer Within24 pendant qu’Opsgenie tourne encore ?',
        a: 'Oui. Importez, envoyez vos alertes aux deux outils pendant une semaine, et coupez Opsgenie quand plus rien ne diffère.',
      },
      {
        q: 'Où sont mes données ?',
        a: 'Sur des serveurs dans l’UE.',
      },
      {
        q: 'Within24 convient-il à une équipe de plus de 20 personnes ?',
        a: 'Les offres couvrent jusqu’à 20 personnes d’astreinte. Écrivez-nous si vous êtes plus nombreux.',
      },
    ],
  },
};
