import type { OpsgenieStrings } from './types';

export const fr: OpsgenieStrings = {
  common: {
    breadcrumbHub: 'Fin du support d’Opsgenie',
    faqHeading: 'Questions',
    relatedHeading: 'Quitter Opsgenie',
    links: {
      end: 'Fin du support d’Opsgenie : dates et options',
      import: 'Comment fonctionne l’import Opsgenie',
      vs: 'Within24 vs Opsgenie',
      plan: 'Un plan de migration en une semaine',
      pricing: 'Tarifs',
    },
    source: 'Source : Atlassian',
    checked: 'Dates vérifiées dans l’annonce d’Atlassian le {date}.',
    checkedDate: '4 décembre 2026',
  },
  end: {
    title: 'Fin du support d’Opsgenie : que faire avant le 5 avril 2027',
    description:
      'Opsgenie s’arrête le 5 avril 2027 et les données non migrées sont supprimées. Les dates, vos options et comment migrer votre astreinte en une étape.',
    breadcrumb: 'Fin du support d’Opsgenie',
    heading: 'Opsgenie s’arrête le 5 avril 2027.',
    headingMuted: 'Migrez votre astreinte avant.',
    intro:
      'Ce jour-là, Atlassian coupe Opsgenie et supprime toutes les données que vous n’avez pas migrées. Within24 importe vos personnes, équipes, plannings et politiques d’escalade en une étape, et vous pouvez l’annuler.',
    perks: ['Import en une étape', 'Un prix pour l’équipe', 'Hébergé dans l’UE'],
    note: 'Ensuite, appuyez sur « Importer depuis Opsgenie » dans l’application. Il vous faut une clé API Opsgenie.',
    countdown: {
      label: 'Jours avant l’arrêt d’Opsgenie',
      date: 'le 5 avril 2027',
      over: 'Opsgenie est arrêté.',
    },
    dates: {
      heading: 'Les dates',
      rows: [
        {
          date: '4 juin 2025',
          what: 'Fin de commercialisation. Plus de nouveaux abonnements ni de changement d’édition. Les renouvellements restent possibles si la période se termine avant le 5 avril 2027.',
        },
        {
          date: '5 avril 2027',
          what: 'Fin du support. Opsgenie est coupé, et les données non migrées sont supprimées.',
        },
      ],
      alias:
        'Atlassian appelle la seconde date « end of support ». Vous la verrez aussi appelée fin de vie d’Opsgenie, ou EOL. C’est le même jour.',
    },
    ways: {
      heading: 'Trois façons d’en sortir',
      intro: 'Chaque équipe Opsgenie doit en choisir une avant le 5 avril 2027.',
      cards: [
        {
          title: 'Jira Service Management',
          text: 'La voie d’Atlassian. Son outil de migration reprend l’essentiel de votre configuration, et vous pouvez garder Opsgenie 120 jours en parallèle. Certaines configurations demandent des étapes manuelles. Convient si votre entreprise travaille déjà dans Jira.',
        },
        {
          title: 'Un autre outil d’astreinte',
          text: 'La plupart facturent chaque personne d’astreinte : la facture grandit avec l’équipe. Avant de signer, vérifiez comment vos plannings et politiques d’escalade y arriveraient.',
        },
        {
          title: 'Within24',
          text: 'L’astreinte pour les équipes de 3 à 20 personnes, un prix pour l’équipe, hébergé dans l’UE. Importez votre configuration Opsgenie en une étape et annulez si quelque chose ne va pas.',
        },
      ],
      ours: 2,
    },
    steps: {
      heading: 'Migrer en une étape',
      intro: 'L’import lit votre compte Opsgenie une fois et crée tout en même temps.',
      items: [
        {
          title: 'Collez votre clé API Opsgenie',
          text: 'Une clé en lecture suffit. Elle sert à l’import et n’est pas enregistrée.',
        },
        {
          title: 'Regardez chaque partie arriver',
          text: 'Personnes, équipes, plannings, politiques d’escalade et sources d’alertes. Si quelque chose échoue, rien n’est modifié.',
        },
        {
          title: 'Vérifiez et testez',
          text: 'Parcourez les plannings, envoyez une alerte de test, puis dirigez vos alertes vers Within24. Vous changez d’avis ? Annulez l’import.',
        },
      ],
      more: 'Comment fonctionne l’import Opsgenie',
    },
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
        q: 'Que reprend l’import Within24 ?',
        a: 'Les personnes, les équipes, les plannings (un par rotation Opsgenie), les politiques d’escalade et les sources d’alertes. Chaque source reçoit une nouvelle URL d’alerte. Les heartbeats et les restrictions horaires ne sont pas importés.',
      },
      {
        q: 'Ma clé API Opsgenie est-elle conservée ?',
        a: 'Non. Elle sert à lire votre compte pendant l’import, puis elle est oubliée. Vous pouvez ensuite la supprimer dans Opsgenie.',
      },
      {
        q: 'Combien de temps prend une migration ?',
        a: 'L’import lui-même prend en général moins d’une minute. Prévoyez une semaine : faites tourner les deux outils en parallèle, puis testez une alerte de nuit avec la vraie personne d’astreinte.',
      },
    ],
  },
  import: {
    title: 'Importer votre configuration Opsgenie en une étape',
    description:
      'Collez une clé API Opsgenie et reprenez personnes, équipes, plannings, politiques d’escalade et sources d’alertes. Ce qui change et comment annuler.',
    breadcrumb: 'Import Opsgenie',
    heading: 'Reprenez votre configuration Opsgenie',
    headingMuted: 'en une étape.',
    intro:
      'Collez une clé API, appuyez sur « Importer depuis Opsgenie », et vos personnes, équipes, plannings, politiques d’escalade et sources d’alertes sont créés d’un coup. Si quelque chose ne va pas, annulez l’import.',
    perks: ['Clé en lecture seule', 'En général moins d’une minute', 'Annulable à tout moment'],
    note: 'L’import se trouve dans l’application sous « Import depuis Opsgenie ». Seul un propriétaire de l’espace peut le lancer.',
    steps: {
      heading: 'Comment ça marche',
      key: {
        title: 'Créez une clé en lecture dans Opsgenie',
        items: [
          'Dans Opsgenie, ouvrez Settings → API key management.',
          'Ajoutez une nouvelle clé API avec les accès Read et Configuration. Elle n’a pas besoin de Create, Update ni Delete.',
          'Collez-la dans Within24 et choisissez où se trouve votre compte : UE (app.eu.opsgenie.com) ou US (app.opsgenie.com).',
        ],
        after:
          'La clé sert une fois à lire votre compte, puis elle est oubliée. Vous pouvez la supprimer dans Opsgenie ensuite.',
      },
      watch: {
        title: 'Regardez chaque partie arriver',
        text: 'Personnes, équipes, plannings, politiques d’escalade et sources d’alertes arrivent l’une après l’autre. Cela prend en général moins d’une minute, quelques minutes pour un gros compte. Si une partie échoue, rien n’est modifié et notre équipe est prévenue aussitôt.',
      },
      check: {
        title: 'Vérifiez ce qui a été repris autrement',
        text: 'Opsgenie et Within24 ne correspondent pas un à un. Après l’import, vous voyez une courte liste de ce qui a changé en route, par exemple :',
        columns: ['Dans Opsgenie', 'Dans Within24'],
        rows: [
          ['Un planning avec plusieurs rotations', 'Un planning par rotation'],
          [
            'Astreinte seulement à certaines heures',
            'Astreinte 24 h sur 24 ; vous pouvez la modifier',
          ],
          ['« Next » ou « previous » d’astreinte', 'La personne d’astreinte à ce moment-là'],
          ['« Team admins » dans une politique', 'Tous les membres de l’équipe'],
          ['Plusieurs règles de routage pour une équipe', 'La règle par défaut'],
          ['Une intégration vers un autre compte Opsgenie (MSP)', 'Non importée'],
          ['Heartbeats', 'Non importés ; recréez-les sous Heartbeats'],
        ],
      },
      point: {
        title: 'Dirigez vos alertes vers Within24',
        text: 'Chaque source d’alertes reçoit une nouvelle URL. Copiez-la tout de suite, car elle n’est affichée qu’une fois, et collez-la dans Grafana, Sentry, CloudWatch ou ce qui envoyait les alertes à Opsgenie. Gardez Opsgenie une semaine, puis coupez-le.',
      },
    },
    undo: {
      title: 'Annuler, si besoin',
      text: '« Annuler l’import » supprime les personnes, équipes, plannings, politiques et services créés par cet import. Ce qui était déjà dans votre espace reste. Vous avez modifié Opsgenie depuis ? Relisez-le : seul ce qui est nouveau est créé.',
    },
    faq: [
      {
        q: 'Ma clé API est-elle conservée ?',
        a: 'Non. Elle sert à lire votre compte pendant l’import, puis elle est oubliée.',
      },
      {
        q: 'Et si Opsgenie ne laisse pas tout lire ?',
        a: 'Vous voyez quelle partie manquait. Nous gardons une copie de ce qu’Opsgenie a envoyé, jamais la clé, pendant 14 jours pour trouver le problème.',
      },
      {
        q: 'Les personnes reçoivent-elles les alertes tout de suite ?',
        a: 'Oui, par e-mail jusqu’à ce qu’elles relient Telegram. Les appels utilisent le numéro d’Opsgenie quand il y en avait un.',
      },
      {
        q: 'Y a-t-il des limites ?',
        a: 'Une politique garde jusqu’à 10 étapes et 5 répétitions, une rotation jusqu’à 100 personnes. Tout ce qui est coupé est listé après l’import.',
      },
    ],
  },
  vs: {
    title: 'Within24 vs Opsgenie : l’astreinte pour petites équipes',
    description:
      'Within24 face à Opsgenie pour une équipe de 3 à 20 : plannings, escalade, appels, prix par équipe, hébergement dans l’UE, et ce qui nous manque encore.',
    breadcrumb: 'Within24 vs Opsgenie',
    heading: 'Within24 vs Opsgenie.',
    headingMuted: 'Ce dont une petite équipe se sert chaque nuit.',
    intro:
      'Opsgenie fait beaucoup et s’arrête le 5 avril 2027. Within24 fait ce dont une petite équipe a besoin la nuit, à un prix pour l’équipe. Voici où ils se rejoignent et où non.',
    perks: ['Import depuis Opsgenie en une étape', 'Appels inclus', 'Hébergé dans l’UE'],
    note: 'Vous préférez lire d’abord ?',
    table: {
      heading: 'Côte à côte',
      intro:
        'Ce qu’offre Opsgenie vient des pages d’Atlassian ; ce qu’offre Within24 est dans l’application aujourd’hui.',
      columns: ['', 'Opsgenie', 'Within24'],
      rows: [
        { what: 'Disponible après le 5 avril 2027', them: 'Non', us: 'Oui', usWins: true },
        {
          what: 'Plannings et rotations',
          them: 'Oui, avec restrictions horaires',
          us: 'Rotations hebdomadaires, échanges et remplacements, modifiés sur un calendrier',
        },
        {
          what: 'Politiques d’escalade',
          them: 'Oui',
          us: 'Étapes vers une personne, une rotation ou une équipe, avec un aperçu de ce qui va se passer',
        },
        {
          what: 'Appels',
          them: 'Oui',
          us: 'Oui, dans la langue de la personne, sur chaque offre payante',
        },
        { what: 'SMS', them: 'Oui', us: 'Pas encore' },
        {
          what: 'Application mobile',
          them: 'Oui',
          us: 'Pas encore ; Telegram, Slack et e-mail à la place',
        },
        { what: 'Heartbeats', them: 'Oui', us: 'Oui' },
        {
          what: 'Intégrations',
          them: 'Beaucoup de prêtes à l’emploi',
          us: 'Un webhook d’alerte pour tout ce qui envoie du HTTP',
        },
        {
          what: 'Délais de notification UE (CRA, NIS2, RGPD)',
          them: 'Non',
          us: 'Oui, quand un incident doit être notifié',
          usWins: true,
        },
        { what: 'Facturation', them: 'Par utilisateur', us: 'Un prix pour l’équipe', usWins: true },
        {
          what: 'Migration',
          them: 'L’outil d’Atlassian vous fait passer à Jira Service Management',
          us: 'Import depuis Opsgenie en une étape, annulable',
          usWins: true,
        },
      ],
    },
    pick: {
      them: {
        title: 'La voie d’Atlassian convient si',
        items: [
          'Votre entreprise travaille déjà dans Jira et veut l’astreinte dedans.',
          'Il vous faut aujourd’hui les SMS, une application mobile ou des dizaines d’intégrations prêtes.',
        ],
      },
      us: {
        title: 'Within24 convient si',
        items: [
          'Vous êtes 3 à 20 personnes d’astreinte et voulez une seule facture pour l’équipe.',
          'Vous voulez migrer votre configuration en une minute, pas en un projet.',
          'Vous vendez du logiciel dans l’UE et voulez les délais CRA, NIS2 et RGPD à côté des alertes.',
          'Vous voulez vos données dans l’UE.',
        ],
      },
    },
    faq: [
      {
        q: 'Puis-je essayer Within24 pendant qu’Opsgenie tourne encore ?',
        a: 'Oui. Importez, envoyez vos alertes aux deux outils pendant une semaine, et coupez Opsgenie quand plus rien ne diffère.',
      },
      {
        q: 'Allez-vous ajouter les SMS et une application mobile ?',
        a: 'Ils sont sur notre liste. Dites-nous dans l’application si vous en avez besoin, et nous vous écrirons quand ils seront prêts.',
      },
      {
        q: 'Où sont mes données ?',
        a: 'Sur des serveurs dans l’UE.',
      },
      {
        q: 'Combien ça coûte ?',
        a: 'Starter couvre jusqu’à 5 personnes d’astreinte pour 49 € par mois au total, Team jusqu’à 20 pour 149 €. Vous ne payez pas par personne.',
      },
    ],
  },
};
