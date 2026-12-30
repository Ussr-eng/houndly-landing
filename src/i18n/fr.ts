// French UI strings: a full translation of en.ts. Typed as UiStrings, so a key missing here
// fails the build. Legal facts are the same as in English (articles, dates, numbers); only the
// wording is translated. Links in hrefs stay English paths: non-English pages get them rewritten
// to /fr/… at build time (src/middleware.ts).
import type { PrivacySection, UiStrings } from './en';

export const fr: UiStrings = {
  skipToContent: 'Aller au contenu',
  language: {
    short: 'FR',
    name: 'Français',
    switcherLabel: 'Langue',
    hint: {
      text: 'Cette page existe aussi en français.',
      link: 'Lire en français',
      close: 'Fermer',
    },
  },
  nav: {
    label: 'Navigation principale',
    home: 'Accueil',
    oncall: 'Astreinte',
    reporting: 'Déclarations UE',
    opsgenie: 'Alternative à Opsgenie',
    calculator: 'Calculateur de délais',
    guides: 'Guides',
    kit: 'Incident Kit',
    pricing: 'Tarifs',
    logIn: 'Se connecter',
    startFree: 'S’inscrire',
    product: 'Produit',
    resources: 'Ressources',
    menu: 'Menu',
    signIn: 'Se connecter',
    signUp: 'S’inscrire',
    faq: 'FAQ',
    notes: {
      oncall: 'Astreintes, escalade, appels',
      reporting: 'Délais CRA, NIS2 et RGPD',
      opsgenie: 'Import avant le 5 avril 2027',
      guides: 'Guides CRA, NIS2 et astreinte',
      calculator: 'Tous les délais de déclaration UE, gratuit',
      kit: 'Modèles de rapports et check-lists',
      faq: 'Réponses courtes',
    },
  },
  consent: {
    title: 'Cookies publicitaires',
    text: 'Uniquement pour savoir quelles annonces amènent des visiteurs sur Within24.',
    note: 'Rien de Google ne se charge sans votre accord.',
    allow: 'Autoriser',
    deny: 'Refuser',
    privacy: 'En savoir plus',
  },
  footer: {
    cookieSettings: 'Paramètres des cookies',
    rulesVersion: 'Règles {version}',
    rulesUnverified: 'pas encore vérifiées par rapport aux textes officiels',
    rulesVerified: 'vérifiées le {date}',
    links: 'Mentions',
    privacy: 'Confidentialité',
    legal: 'Mentions légales',
    craHeading: 'Le CRA',
    craLinks: {
      asks: 'Ce que demande le CRA',
      dates: 'Dates clés',
      reports: 'Trois rapports',
      scope: 'Êtes-vous concerné',
    },
    oncallHeading: 'Astreinte',
    oncallLinks: {
      overview: 'Comment fonctionne l’astreinte',
      rotas: 'Plannings',
      support: 'Du support au développeur',
      opsgenie: 'Alternative à Opsgenie',
    },
    toolsHeading: 'Outils',
    faq: 'FAQ',
  },
  breadcrumbs: { label: 'Fil d’Ariane', home: 'Accueil', guides: 'Guides' },
  guides: {
    title: 'Guides : notification d’incidents dans l’UE et astreinte',
    description:
      'Des guides clairs sur les délais de notification du CRA, de NIS2 et du RGPD, et sur l’astreinte dans votre équipe. Chacun cite les textes officiels.',
    intro:
      'Ce que la loi exige quand un incident survient, et comment votre équipe reste prête à répondre à 3 h du matin. Chaque affirmation juridique renvoie à l’article dont elle provient.',
    topics: { law: 'Notifier selon le droit de l’UE', 'on-call': 'Organiser l’astreinte' },
    faqLink: 'Réponses courtes : questions fréquentes',
  },
  guide: {
    lastVerified: 'Dernière vérification',
    notVerified: 'Pas encore vérifié par rapport aux textes officiels',
    sources: 'Sources',
    related: 'Guides liés',
    calculatorCta: 'Calculer vos délais',
    published: 'Publié',
    updated: 'Mis à jour',
    readInThisLanguage: 'Lire ce guide en français',
    readTime: '{n} min de lecture',
    onPage: 'Sur cette page',
    inShort: 'En bref',
    keepReading: 'À lire ensuite',
    startFree: 'Commencer gratuitement',
    product: {
      'on-call': {
        heading: 'Mettre cela en place avec Within24',
        text: 'Des rotations sur un calendrier qui montre les trous, une escalade à tester avant la nuit qui compte, et des appels dans la langue de chacun. Un prix pour l’équipe, le premier mois est offert.',
        secondary: 'Comment fonctionne l’astreinte',
        side: 'L’astreinte pour toute l’équipe à un seul prix. Premier mois offert, sans carte.',
      },
      law: {
        heading: 'Les délais partent dès que vous savez',
        text: 'Marquez un incident comme à déclarer dans Within24 et les délais CRA, NIS2 et RGPD démarrent à partir du moment où vous en avez eu connaissance, avec un brouillon de chaque rapport à vérifier et à envoyer.',
        secondary: 'Calculer vos délais',
        side: 'Les délais de déclaration intégrés à l’astreinte. Premier mois offert, sans carte.',
      },
    },
  },
  deadlinesPage: {
    title: 'Calculateur des délais de notification d’incidents UE',
    description:
      'Calculez les délais de notification d’incidents du CRA, de NIS2 et du RGPD dans votre fuseau horaire. Gratuit, sans inscription.',
    appName: 'Calculateur de délais {site}',
    lead: 'Indiquez quand vous avez pris connaissance d’une vulnérabilité activement exploitée ou d’un incident. Obtenez chaque délai de notification du Cyber Resilience Act (CRA), de NIS2 et du RGPD, dans votre fuseau horaire et dans celui de l’autorité.',
  },
  notFound: {
    title: 'Page introuvable',
    body: 'Cette page n’existe pas ou a été déplacée.',
  },
  bridge: {
    heading: 'Délais calculés. Qui se réveille à 3 h du matin ?',
    intro: 'Within24 fait tourner ces horloges pour votre équipe.',
    steps: [
      'Enregistrez l’incident une seule fois. Chaque délai légal applicable démarre.',
      'Avant chaque échéance, la personne d’astreinte est alertée jusqu’à ce que quelqu’un accuse réception.',
      'L’IA rédige un brouillon de chaque rapport à partir de l’incident ; vous le relisez et le déposez.',
    ],
    link: 'Voir les offres',
  },
  form: {
    email: 'E-mail',
    required: '(obligatoire)',
    optional: '(facultatif)',
    company: 'Entreprise',
    productType: 'Type de produit',
    productTypeNone: 'Choisir…',
    productTypes: {
      mobile: 'Application mobile',
      desktop: 'Logiciel de bureau',
      self_hosted: 'Logiciel auto-hébergé ou sur site',
      iot: 'Appareil connecté ou IoT',
      sdk: 'SDK ou bibliothèque',
      saas: 'SaaS uniquement',
      other: 'Autre',
    },
    productTypeQuestion: 'Que livrez-vous ?',
    interest: 'De quoi avez-vous besoin en premier ?',
    interests: { oncall: 'Astreinte', cra: 'Notification CRA', both: 'Les deux' },
    companySize: 'Taille de l’entreprise',
    companySizes: {
      '1-9': '1–9',
      '10-49': '10–49',
      '50-249': '50–249',
      '250+': '250+',
    },
    oncallTool: 'Astreinte aujourd’hui',
    oncallTools: {
      pagerduty: 'PagerDuty',
      opsgenie: 'Opsgenie',
      grafana_oncall: 'Grafana OnCall',
      other_tool: 'Un autre outil',
      phone_chat: 'Téléphone ou messagerie',
      nobody: 'Personne n’est d’astreinte',
    },
    sellsEu: 'Vendez-vous dans l’UE ?',
    sellsEuOptions: { yes: 'Oui', no: 'Non', unsure: 'Je ne sais pas' },
    channels: 'De quels canaux avez-vous besoin ?',
    channelsHint: '(facultatif, plusieurs choix possibles)',
    channelLabels: {
      phone_call: 'Appel téléphonique',
      sms: 'SMS',
      telegram: 'Telegram',
      email: 'E-mail',
      app_push: 'Notification push',
    },
    note: 'Autre chose ?',
    noteHint:
      'Par exemple, ce qui pèse le plus dans votre astreinte aujourd’hui. 300 caractères au maximum.',
    laws: 'Textes applicables',
    lawLabels: { CRA: 'CRA', NIS2: 'NIS2', GDPR: 'RGPD', unsure: 'Je ne sais pas' },
    honeypot: 'Laissez ce champ vide',
    sending: 'Envoi…',
    errors: {
      summary: 'Vérifiez les champs signalés.',
      required: 'Saisissez votre adresse e-mail.',
      invalid: 'Saisissez une adresse e-mail valide, par exemple nom@entreprise.fr.',
      too_long: 'C’est trop long.',
      verification:
        'Nous n’avons pas pu vérifier que cette demande vient d’une personne. Veuillez réessayer.',
      unavailable:
        'L’inscription n’est pas disponible pour le moment. Veuillez réessayer plus tard.',
      network: 'Le formulaire n’a pas pu être envoyé. Vérifiez votre connexion et réessayez.',
    },
    privacyNote:
      'Nous utilisons vos données uniquement pour ce qu’indique ce formulaire. Voir la {link}.',
    privacyLink: 'politique de confidentialité',
  },
  kit: {
    title: 'Incident Kit pour la notification d’incidents CRA',
    description:
      'Modèles des trois rapports CRA, liste de contrôle pour la plateforme de l’ENISA et runbook de la première heure d’un incident. Gratuit, par e-mail.',
    intro:
      'Modèles et listes de contrôle pour les premières heures d’un incident à notifier. Gratuit, envoyé par e-mail.',
    insideHeading: 'Contenu du kit',
    items: [
      {
        name: 'Modèles de rapports',
        text: 'Alerte précoce, notification et rapport final.',
      },
      {
        name: 'Liste de préparation',
        text: 'Pour la plateforme unique de déclaration de l’ENISA (SRP) : ce qu’il faut avoir prêt avant de déclarer.',
      },
      {
        name: 'Runbook des 60 premières minutes',
        text: 'Qui fait quoi dans la première heure après la prise de connaissance.',
      },
    ],
    formHeading: 'Recevoir le kit',
    news: 'Envoyez-moi aussi les nouveautés du produit (environ une fois par mois). Désinscription possible à tout moment.',
    submit: 'M’envoyer le kit',
    nextHeading: 'La suite',
    next: [
      'Confirmez votre adresse e-mail avec le lien que nous vous envoyons.',
      'Le kit arrive par e-mail.',
      'Nous ne partageons pas votre adresse.',
    ],
    success:
      'Presque terminé. Consultez votre boîte de réception et confirmez votre adresse e-mail pour recevoir le kit.',
    checkEmail: {
      title: 'Consultez vos e-mails',
      description: 'Confirmez votre adresse e-mail pour recevoir l’Incident Kit.',
      body: 'Nous vous avons envoyé un lien de confirmation. Ouvrez-le pour recevoir l’Incident Kit par e-mail.',
      hint: 'Rien après quelques minutes ? Vérifiez vos courriers indésirables.',
      back: 'Retour au calculateur de délais',
    },
    confirmed: {
      title: 'Adresse confirmée',
      description: 'Votre adresse e-mail est confirmée. L’Incident Kit est en route.',
      body: 'Merci. L’Incident Kit est en route vers votre boîte de réception.',
      back: 'Retour au calculateur de délais',
    },
  },
  pricing: {
    title: 'Tarifs',
    // <title> and the link preview; the breadcrumb and menus keep the short title.
    metaTitle: 'Tarifs : l’astreinte pour toute l’équipe, un seul prix',
    // The page heading on /pricing/.
    heading: 'L’astreinte pour toute l’équipe, un seul prix',
    description:
      'Gratuit jusqu’à 3 personnes. 49 € par mois jusqu’à 5, 149 € jusqu’à 20. Appels, escalade et délais de notification UE inclus. Sans carte.',
    intro:
      'Chaque nouvel espace de travail dispose de tout ce que contient Team pendant le premier mois. Ensuite, il reste sur l’offre Free jusqu’à ce que vous choisissiez une offre. Rien n’est supprimé.',
    perMonth: '/ mois',
    noPayment:
      'Offre Free sans date de fin : jusqu’à 3 personnes et 10 appels par mois. Sans carte bancaire.',
    choose: 'Commencer gratuitement avec {plan}',
    useCalculator: 'Utiliser le calculateur',
    perTeam:
      'Les prix sont par équipe, pas par personne : Starter couvre jusqu’à {people} personnes d’astreinte pour {price} € par mois au total.',
    callsFairUse:
      'Les appels sont inclus dans le cadre d’un usage raisonnable. Si un mois dépasse, les appels continuent et nous vous écrivons pour convenir d’un volume plus élevé.',
    priceLock:
      'Les équipes qui commencent pendant l’accès anticipé gardent ce prix 12 mois après le début des offres payantes.',
    consultant:
      'Consultant avec plusieurs clients ? Dites-le-nous dans le chat d’aide de l’application.',
    pagerDuty:
      'Vous utilisez déjà PagerDuty ou Opsgenie ? Starter fonctionne avec : envoyez vos alertes par webhook.',
    oncallOnly:
      'Besoin uniquement d’astreinte ? Chaque offre fonctionne sans la partie CRA : les délais légaux ne démarrent que si vous marquez un incident comme à notifier.',
    soonLabel: 'Bientôt',
    recommended: 'Recommandé',
    perTeamMonth: '/ mois pour l’équipe',
    planSize: 'Jusqu’à {people} personnes d’astreinte · {calls} appels par mois',
    included: 'Inclus',
    everythingIn: 'Tout ce qu’offre {plan}, plus',
    perks: [
      'Offre Free sans date de fin',
      'Premier mois avec tout ce que contient Team',
      'Sans carte bancaire',
    ],
    freePeriod: 'sans carte, sans date de fin',
    freeSize: 'Jusqu’à {people} personnes · {calls} appels par mois',
    chooseFree: 'Commencer gratuitement',
    faq: [
      {
        q: 'Que se passe-t-il après le mois gratuit ?',
        a: 'Avec 3 personnes, 5 vérifications d’URL et 5 vérifications heartbeat au plus, l’espace de travail passe sur l’offre Free et continue de fonctionner. Au-delà, il est mis en pause jusqu’à ce que vous choisissiez une offre ou retiriez ce qui dépasse. Votre configuration est conservée dans les deux cas.',
      },
      {
        q: 'Que se passe-t-il quand les 10 appels gratuits sont épuisés ?',
        a: 'Les alertes continuent d’arriver par Telegram, e-mail et notification du navigateur. Les appels reprennent le premier jour du mois suivant, ou tout de suite avec une offre payante.',
      },
      {
        q: 'Peut-on rester sur l’offre Free pour toujours ?',
        a: 'Oui. Free n’a pas de date de fin. Nous vous demandons de payer quand l’équipe dépasse 3 personnes ou a besoin de plus d’appels.',
      },
    ],
    freeTools: 'Outils gratuits',
    freeToolsText: 'Calculateur de délais et guides. Sans inscription.',
    plans: {
      free: {
        name: 'Free',
        description:
          'Pour une équipe de 3 personnes au plus, aussi longtemps que vous le souhaitez.',
        features: [
          'Plannings d’astreinte et escalade par appel, Telegram et e-mail',
          'Webhooks d’alerte et import Opsgenie',
          '{checks} vérifications d’URL et {heartbeats} vérifications heartbeat pour les tâches cron',
          'Délais CRA, NIS2 et RGPD',
          'Tableau d’incident mis à jour en direct',
        ],
        soon: [],
      },
      starter: {
        name: 'Starter',
        description: 'Pour une équipe produit de 5 personnes au plus.',
        features: [
          '1 produit',
          'Webhooks d’alerte',
          'Escalade par appel, Telegram et e-mail',
          'Import depuis Opsgenie',
          'Délais CRA, NIS2 et RGPD',
          'Brouillons IA de chaque rapport',
          'IA sur le tableau d’incident : questions, analyse de journal, tâches de suivi',
        ],
        soon: [],
      },
      team: {
        name: 'Team',
        description: 'Pour les équipes avec un support et plusieurs produits.',
        features: [
          'Produits illimités',
          'Tri IA de chaque alerte',
          'Bouton « Appeler un développeur » pour le support',
        ],
        soon: ['Export d’audit'],
      },
    },
    formHeading: 'Obtenir l’accès anticipé',
    formIntro:
      'Nous vous écrirons quand votre offre sera prête. Quelques clics rapides, pour que nous construisions d’abord ce qu’il faut. Aucun paiement.',
    plan: 'Offre',
    planNone: 'Pas encore décidé',
    submit: 'Rejoindre l’accès anticipé',
    success:
      'Consultez votre boîte de réception pour confirmer. Nous vous contacterons avant le lancement ; vous déciderez alors d’acheter ou non.',
    thanks: {
      title: 'Confirmez votre e-mail pour rejoindre l’accès anticipé',
      description: 'Confirmez votre adresse e-mail pour rejoindre la liste d’accès anticipé.',
      body: 'Consultez votre boîte de réception pour confirmer. Nous vous contacterons avant le lancement ; vous déciderez alors d’acheter ou non.',
      back: 'Retour aux tarifs',
    },
    confirmed: {
      title: 'Vous êtes sur la liste d’accès anticipé',
      description: 'Votre adresse e-mail est confirmée pour l’accès anticipé à Within24.',
      body: 'Merci. Nous vous contacterons avant le lancement.',
      back: 'Retour au calculateur de délais',
    },
  },
  home: {
    title: 'Within24 : astreinte et incidents UE, un prix par équipe',
    description:
      'L’astreinte pour toute l’équipe à un seul prix : 49 € par mois jusqu’à 5 personnes. Appels, escalade, import Opsgenie et délais CRA, NIS2 et RGPD.',
    heading: 'L’astreinte pour toute l’équipe.',
    headingMuted: 'Un seul prix.',
    intro:
      '49 € par mois jusqu’à 5 personnes, pas par personne. Appels, escalade et délais de notification UE inclus.',
    primary: 'Commencer gratuitement',
    secondary: 'Calculer vos délais de notification',
    status: 'Premier mois gratuit, 10 appels inclus. Sans carte bancaire.',
    guide: {
      label: 'Décrivez votre problème. Voyez en quelques secondes si nous le résolvons.',
      hint: 'Entrée pour envoyer. Maj+Entrée pour aller à la ligne.',
      examples: [
        'Nous quittons Opsgenie avant avril et avons besoin d’appels la nuit',
        'Le support n’a aucun moyen de réveiller un développeur',
        'Nous vendons un appareil dans l’UE. Que devons-nous notifier au titre du CRA ?',
        'Une tempête d’alertes réveille trois personnes à la fois',
      ],
      button: 'Demander au guide IA',
      buttonBusy: 'L’IA répond',
      tryLabel: 'Essayez :',
      chips: [
        {
          label: 'Quitter Opsgenie',
          text: 'Nous sommes 8 ingénieurs et quittons Opsgenie avant avril. Il nous faut des plannings, de l’escalade et des appels téléphoniques.',
        },
        {
          label: 'Notification CRA',
          text: 'Nous vendons un appareil connecté dans l’UE et devons notifier des vulnérabilités au titre du CRA.',
        },
        {
          label: 'Le support doit joindre un développeur',
          text: 'Notre équipe support a besoin d’un moyen d’appeler le développeur d’astreinte la nuit.',
        },
      ],
      thinking: 'Nous comparons votre problème à chaque module',
      verdicts: {
        fits: 'Convient',
        partly: 'Convient en partie',
        not_yet: 'Pas encore',
        not_for_us: 'Hors de notre activité',
        off_topic: 'Hors sujet',
      },
      offTopic:
        'Je ne réponds qu’à une question : Within24 peut-il résoudre votre problème. Décrivez ce dont votre équipe a besoin, par exemple comment vous êtes réveillé la nuit ou quels rapports vous devez déposer.',
      statuses: {
        available: 'Disponible',
        building: 'En construction',
        next: 'Bientôt',
        not_planned: 'Pas prévu',
        unknown: 'Nous demanderons à l’équipe',
      },
      emailLabel: 'Recevoir l’analyse complète par e-mail',
      emailHint: 'Quelle offre convient, quoi configurer en premier et ce qui manque encore.',
      emailPlaceholder: 'vous@entreprise.fr',
      emailButton: 'M’envoyer l’analyse',
      emailSending: 'Envoi…',
      consent:
        'Nous envoyons l’analyse tout de suite. La première fois, un second e-mail vous demande de confirmer votre place en accès anticipé.',
      privacy: 'Politique de confidentialité',
      sent: {
        heading: 'Consultez votre boîte de réception.',
        text: 'L’analyse complète est en route.',
      },
      again: 'Poser une autre question',
      left: 'Vous pouvez poser jusqu’à {max} questions par jour. Il vous en reste {left} aujourd’hui.',
      lastOne:
        'Vous pouvez poser jusqu’à {max} questions par jour. C’était la dernière pour aujourd’hui.',
      errors: {
        short: 'Décrivez d’abord votre problème en quelques mots.',
        email: 'Saisissez une adresse e-mail valide.',
        network: 'Pas de connexion. Vérifiez votre accès à Internet et réessayez.',
        robot:
          'Nous n’avons pas pu confirmer que vous n’êtes pas un robot. Rechargez la page et réessayez.',
        tooMany: 'Vous pouvez poser jusqu’à 5 questions par jour. Revenez demain.',
        expired: 'Cette réponse a expiré. Posez à nouveau votre question.',
        already: 'Nous avons déjà envoyé cette analyse. Consultez votre boîte de réception.',
        unavailable:
          'Le guide IA n’est pas disponible pour le moment. Veuillez réessayer plus tard.',
      },
    },
    start: {
      label: 'E-mail professionnel',
      placeholder: 'Votre e-mail professionnel',
      button: 'Commencer gratuitement',
      perks: ['Premier mois gratuit', 'Sans carte', 'Hébergé dans l’UE'],
      opsgenie:
        'Vous quittez Opsgenie avant le 5 avril 2027 ? Importez les personnes, les plannings et les politiques d’escalade dans l’application.',
      opsgenieLink: 'Comment fonctionne l’import',
    },
    showcase: {
      label: 'Écrans de Within24',
      slide: 'Écran {n} sur {total}',
      prev: 'Écran précédent',
      next: 'Écran suivant',
      show: 'Afficher l’écran {n}',
      captions: {
        incidents: 'Un problème, un incident, une prochaine étape claire',
        oncall: 'Qui est d’astreinte, avec les trous repérés avant la nuit',
        escalation: 'Voir ce qui se passera avant que cela arrive',
        clocks: 'Les délais CRA, NIS2 et RGPD démarrent avec l’incident',
        import: 'Importé en une étape, avec annulation',
        board: 'Tout l’incident sur un tableau, l’IA lit le journal',
      },
    },
    screens: {
      escalation: {
        rows: [
          { when: 'tout de suite', who: 'Mia Novak', how: 'Telegram, e-mail' },
          { when: 'après 5 min', who: 'Mia Novak', how: 'appel' },
          { when: 'après 15 min', who: 'Équipe Backend', how: 'appel, Telegram, e-mail' },
          { when: 'après 30 min', who: 'Dernier appel', how: 'propriétaires de l’espace' },
        ],
      },
      import: {
        counts: ['personnes', 'équipes', 'plannings', 'politiques d’escalade'],
      },
    },
    worksWith: {
      label: 'Reçoit les alertes de votre stack, joint les gens là où ils sont',
      names: ['Grafana', 'Prometheus', 'Zabbix', 'Sentry', 'Slack', 'Microsoft Teams', 'Telegram'],
    },
    compare: {
      heading: 'Payez pour l’équipe.',
      headingMuted: 'Pas pour chaque personne du planning.',
      text: 'Ajoutez un ingénieur au planning et votre facture ne change pas. Les appels sont inclus.',
      euro: '{n} €',
      dollar: '{n} $',
      link: 'Voir les tarifs',
      size: 'Personnes d’astreinte',
      perPerson: 'Outil facturé par personne',
      ours: 'Within24 {plan}',
      perMonth: '/ mois',
      note: 'Une estimation à {price} par personne et par mois, facturé à l’année. Starter couvre jusqu’à {starter} personnes, Team jusqu’à {team}.',
    },
    features: {
      heading: 'Ce qui se passe à 3 h du matin',
      prev: 'Cartes précédentes',
      next: 'Cartes suivantes',
      link: 'Comment fonctionne l’astreinte',
      fit: 'Correspond à votre problème',
      calls: {
        title: 'Des appels jusqu’à ce que quelqu’un réponde',
        text: 'D’abord Telegram et e-mail, puis un appel. Tout s’arrête dès que quelqu’un prend l’incident.',
        rows: [
          { what: 'Telegram à Mia', state: 'envoyé' },
          { what: 'Appel à Mia', state: 'sonne' },
          { what: 'Mia : « Je m’en occupe »', state: 'escalade arrêtée' },
        ],
      },
      rota: {
        title: 'Des plannings qui trouvent leurs trous',
        text: 'Déplacez des gardes dans un calendrier, remplacez un jour de maladie, échangez une semaine. Les gardes arrivent dans votre propre calendrier.',
        days: ['L', 'M', 'M', 'J', 'V', 'S', 'D'],
        gap: 'Personne d’astreinte du ven. 19:00 au sam. 09:00',
      },
      escalation: {
        title: 'Une escalade que vous pouvez tester',
        text: 'Choisissez une heure et voyez exactement qui serait réveillé, comment et quand, avant que ce soit réel.',
      },
      opsgenie: {
        title: 'Quitter Opsgenie',
        text: 'Importez personnes, plannings et escalade en une étape. Annuler l’import supprime tout si vous changez d’avis.',
        preview: 'Within24',
      },
      clocks: {
        title: 'Délais de notification UE',
        text: 'Marquez un incident comme à déclarer et les délais CRA, NIS2 et RGPD démarrent, avec un brouillon de chaque rapport.',
        due: 'Alerte précoce due dans 14:47:12',
      },
      chat: {
        title: 'Répondre depuis Slack ou Teams',
        text: 'Prenez ou clôturez un incident sans ouvrir l’application. Les heartbeats vous réveillent quand une tâche cron se tait.',
        message: 'P1 · API Checkout : 5xx au-dessus de 5 % · Mia est d’astreinte',
      },
      board: {
        title: 'Un tableau d’incident qui se remplit tout seul',
        text: 'L’alerte, les personnes prévenues, le ticket et le bilan sur un même canevas. Collez un journal et l’IA propose les tâches de suivi.',
      },
    },
    ask: {
      heading: 'Pas sûr que cela convienne à votre équipe ?',
      text: 'Décrivez votre problème en une phrase. Notre guide IA vous dit en quelques secondes ce que Within24 couvre et ce qu’il ne couvre pas encore.',
    },

    example: {
      caption:
        'Exemple d’incident : Sam a pris la main 4 minutes après l’alerte, et les trois délais CRA courent depuis 9 heures.',
      badge: 'Exemple',
      id: 'INC-0412',
      name: 'Vulnérabilité activement exploitée',
      status: 'Délais en cours',
      oncall: {
        label: 'Astreinte',
        events: [
          {
            time: '03:12',
            text: 'Alerte Sentry : tentatives d’exploitation sur l’API de connexion',
          },
          { time: '03:13', text: 'Appel à Sam, d’astreinte cette semaine' },
          { time: '03:16', text: 'Sam : « Je m’en occupe »' },
        ],
      },
      clocksLabel: 'Délais CRA',
      axis: ['sam. 03:12', '+24 h', '+48 h', '+72 h'],
      now: 'Maintenant',
      lanes: {
        earlyWarning: 'Alerte précoce',
        earlyWarningValue: 'reste 14:47:12',
        notification: 'Notification',
        notificationValue: 'Échéance mar. 03:12',
        finalReport: 'Rapport final',
        finalReportValue: 'En attente de « correctif disponible le »',
      },
      draft: 'Brouillon d’alerte précoce prêt : 9 affirmations, 9 sources',
    },
    faq: {
      heading: 'Questions',
      items: [
        {
          q: 'Déposez-vous les rapports auprès de l’ENISA à notre place ?',
          a: 'Non. La plateforme unique de déclaration de l’ENISA n’a pas d’API, et la décision de notifier reste à une personne. Within24 réveille la bonne personne et prépare le texte.',
        },
        {
          q: 'Quelles données l’IA voit-elle ?',
          a: 'Seulement ce que vous lui envoyez : le contenu des alertes et la chronologie de l’incident. Les données personnelles sont masquées avant d’atteindre le modèle, et l’IA ne décide jamais seule.',
        },
        {
          q: 'Nous utilisons déjà PagerDuty. Faut-il changer ?',
          a: 'Non. Envoyez vos alertes à Within24 par webhook. PagerDuty continue de réveiller votre équipe ; Within24 ajoute les délais légaux et les brouillons de rapports.',
        },
        {
          q: 'Nous quittons Opsgenie. Peut-on utiliser Within24 sans la partie CRA ?',
          a: 'Oui. Les délais légaux ne démarrent que si vous marquez un incident comme à notifier.',
        },
        {
          q: 'Puis-je commencer aujourd’hui ?',
          a: 'Oui. Inscrivez-vous avec votre e-mail professionnel : le premier mois est gratuit, avec 10 appels et sans carte. Ensuite, l’espace de travail reste sur l’offre Free jusqu’à 3 personnes, ou vous choisissez une offre ; tout ce que vous avez configuré est conservé.',
        },
      ],
    },
  },
  faqPage: {
    title: 'Notification CRA et astreinte : questions fréquentes',
    description:
      'Réponses courtes : à qui s’applique le CRA, ses délais de 24 h, 72 h et du rapport final, son articulation avec NIS2 et le RGPD, et l’astreinte.',
    intro:
      'Des réponses courtes, chacune avec l’article dont elle provient et un guide qui va plus loin.',
    verified:
      'Dernière vérification : 27 octobre 2026, par rapport aux textes du règlement (UE) 2024/2847, de la directive (UE) 2022/2555 et du règlement (UE) 2016/679.',
    more: 'Lire le guide',
    productHeading: 'À propos de Within24',
    groups: [
      {
        id: 'scope',
        heading: 'Le CRA s’applique-t-il à moi ?',
        items: [
          {
            q: 'Le Cyber Resilience Act s’applique-t-il au SaaS ?',
            a: 'En général pas directement : le considérant 12 renvoie le SaaS, le PaaS et l’IaaS à NIS2. Un backend cloud est couvert lorsqu’il constitue la solution de traitement de données à distance d’un produit que vous livrez, comme le serveur dont votre application ou votre appareil a besoin pour fonctionner (art. 3, points 1 et 2).',
            link: '/guides/cra-saas-scope/',
          },
          {
            q: 'S’applique-t-il aux logiciels gratuits ou open source ?',
            a: 'Seulement aux logiciels fournis dans le cadre d’une activité commerciale (considérant 18). Faire payer le produit, facturer un support au-delà des coûts ou monétiser par son intermédiaire peut être considéré comme commercial (considérant 15). Les stewards de logiciels open source ont des obligations allégées et ne reçoivent pas d’amende au titre du CRA (art. 24, art. 64, paragraphe 10, point b).',
          },
          {
            q: 'Nous ne sommes pas établis dans l’UE. Est-ce que cela s’applique ?',
            a: 'Oui, si votre produit est mis à disposition sur le marché de l’UE (art. 2, paragraphe 1). Vous notifiez quand même via la plateforme unique de déclaration de l’ENISA, au CSIRT désigné selon l’ordre de l’art. 14, paragraphe 7 : le pays de votre mandataire, puis celui de votre importateur, puis celui de votre distributeur, puis celui où se trouvent la plupart de vos utilisateurs.',
          },
          {
            q: 'L’obligation de notifier vaut-elle pour les produits vendus avant décembre 2027 ?',
            a: 'Oui. L’obligation de notification de l’article 14 s’applique à tous les produits couverts, y compris ceux mis sur le marché avant le 11 décembre 2027 (art. 69, paragraphe 3).',
          },
          {
            q: 'Qui doit notifier : nous ou notre client ?',
            a: 'Le fabricant : celui qui développe le produit ou le fait développer, et le commercialise sous son propre nom ou sa propre marque (art. 3, point 13, art. 14, paragraphe 1).',
          },
        ],
      },
      {
        id: 'deadlines',
        heading: 'Délais et rapports',
        items: [
          {
            q: 'Quels sont les délais de notification du CRA ?',
            a: 'Une alerte précoce dans les 24 heures suivant la prise de connaissance, une notification dans les 72 heures, puis un rapport final : 14 jours après la mise à disposition d’un correctif pour une vulnérabilité, ou un mois après la notification pour un incident (art. 14, paragraphes 2 et 4).',
            link: '/guides/cra-reporting-deadlines/',
          },
          {
            q: 'Quand le délai de 24 heures commence-t-il ?',
            a: 'Lorsque vous prenez connaissance de la vulnérabilité activement exploitée ou de l’incident grave (art. 14, paragraphe 2, point a). Le règlement ne définit pas ce moment : retenez le plus tôt que vous pourriez défendre.',
            link: '/guides/cra-24-hour-clock/',
          },
          {
            q: 'Les week-ends ou jours fériés suspendent-ils le délai ?',
            a: 'Non. Les limites de 24 et 72 heures se comptent en heures, et l’article 14 ne prévoit aucune prolongation pour les nuits, les week-ends ou les jours fériés. Nous traitons de la même façon les limites de 14 jours et d’un mois et ne les prolongeons jamais.',
          },
          {
            q: 'Et si notre correctif prend plus de 14 jours ?',
            a: 'Les 14 jours du rapport final sur une vulnérabilité ne commencent qu’une fois qu’une mesure corrective ou d’atténuation est disponible (art. 14, paragraphe 2, point c). D’ici là, il n’y a pas de date de rapport final, mais l’alerte précoce et la notification restent dues.',
          },
          {
            q: 'Un chercheur nous a signalé une vulnérabilité. Devons-nous la notifier ?',
            a: 'Pas en tant que vulnérabilité activement exploitée, s’il n’existe aucune preuve qu’un acteur malveillant l’a utilisée (art. 3, point 42, considérant 68). Vous pouvez la notifier volontairement (art. 15).',
            link: '/guides/cra-what-to-report/',
          },
          {
            q: 'L’autorité peut-elle demander davantage après notre dépôt ?',
            a: 'Oui. Le CSIRT qui reçoit votre rapport peut demander un rapport intermédiaire sur l’évolution de la situation (art. 14, paragraphe 6).',
          },
          {
            q: 'Devons-nous aussi informer nos utilisateurs ?',
            a: 'Oui. Après la prise de connaissance, informez les utilisateurs touchés et, le cas échéant, tous les utilisateurs, et indiquez ce qu’ils peuvent faire pour réduire l’impact (art. 14, paragraphe 8).',
          },
          {
            q: 'Que se passe-t-il si nous notifions en retard ?',
            a: 'Le non-respect des obligations de l’article 14 peut entraîner une amende allant jusqu’à 15 millions d’EUR ou 2,5 % du chiffre d’affaires annuel mondial, le montant le plus élevé étant retenu (art. 64, paragraphe 2). Les microentreprises et petites entreprises ne reçoivent pas d’amende pour une alerte précoce de 24 heures manquée (art. 64, paragraphe 10, point a).',
          },
        ],
      },
      {
        id: 'laws',
        heading: 'CRA, NIS2 et RGPD ensemble',
        items: [
          {
            q: 'En quoi la notification CRA diffère-t-elle de NIS2 et du RGPD ?',
            a: 'Chaque texte a son propre déclencheur, son destinataire et son délai. Le CRA couvre votre produit, NIS2 le service de votre organisation, le RGPD les données personnelles. Un même incident peut relever des trois.',
            link: '/guides/cra-nis2-gdpr-reporting/',
          },
          {
            q: 'NIS2 s’applique-t-elle à nous ?',
            a: 'NIS2 couvre les entités des secteurs énumérés dans ses annexes I et II, dont les fournisseurs de services d’informatique en nuage, qui sont de taille moyenne ou plus grandes (NIS2, art. 2, paragraphe 1). Certains types sont couverts quelle que soit leur taille (art. 2, paragraphe 2). La loi nationale de votre pays fixe les détails.',
          },
          {
            q: 'Un seul rapport peut-il couvrir le CRA, NIS2 et le RGPD ?',
            a: 'Non. Chacun va à un destinataire différent : le rapport CRA au CSIRT et à l’ENISA via la plateforme unique de déclaration (CRA, art. 14, paragraphe 7), NIS2 au CSIRT national ou à l’autorité compétente (NIS2, art. 23, paragraphe 1), le RGPD à l’autorité de protection des données (RGPD, art. 33, paragraphe 1). Rédigez-les à partir d’une seule chronologie de l’incident pour que les faits concordent.',
          },
          {
            q: 'Quel est le délai RGPD pour une violation de données ?',
            a: 'Si possible, 72 heures après en avoir pris connaissance, sauf si la violation n’est pas susceptible d’engendrer un risque pour les personnes. Une notification plus tardive doit être accompagnée des motifs du retard (RGPD, art. 33, paragraphe 1).',
          },
        ],
      },
      {
        id: 'on-call',
        heading: 'Organiser l’astreinte',
        items: [
          {
            q: 'Combien de personnes faut-il pour l’astreinte ?',
            a: 'À trois, chacun est d’astreinte une semaine sur trois : cela fonctionne, mais c’est lourd ; à partir de cinq, c’est tenable. Une personne principale, une en renfort, des tours hebdomadaires, une passation pendant les heures de travail.',
            link: '/guides/on-call-rotation-small-team/',
          },
          {
            q: 'Qui réveiller si l’ingénieur d’astreinte ne répond pas ?',
            a: 'Écrivez une politique d’escalade avant d’en avoir besoin : par exemple la personne principale par téléphone après 5 minutes, le renfort après 15, le responsable technique après 30.',
            link: '/guides/escalation-policy/',
          },
          {
            q: 'Notre support peut-il réveiller un développeur ?',
            a: 'Il devrait disposer d’un bouton ou d’un numéro qui joint toujours la personne d’astreinte du moment, et de l’autorisation de s’en servir. Un client qui dit « je vois les données de quelqu’un d’autre » peut déclencher un délai légal.',
            link: '/guides/support-to-developer-escalation/',
          },
        ],
      },
    ],
  },
  oncall: {
    title: 'Plannings d’astreinte et escalade pour équipes de 3 à 20',
    description:
      'Plannings sur un calendrier, escalade testable, appels dans la langue de chacun, boutons Slack et Teams. Pour les équipes de 3 à 20. Premier mois gratuit.',
    breadcrumb: 'Astreinte',
    heading: 'L’astreinte qui réveille la bonne personne',
    highlight: 'la bonne personne',
    intro:
      'Pour les équipes de 3 à 20 ingénieurs. Votre monitoring envoie une alerte, Within24 trouve qui est d’astreinte et insiste (Telegram, e-mail, puis un appel, puis la personne suivante) jusqu’à ce que quelqu’un la prenne.',
    status: 'Premier mois gratuit, 10 appels inclus. Sans carte bancaire.',
    primary: 'Commencer gratuitement',
    secondary: 'Voir les tarifs',
    onPage: 'Sur cette page',
    sections: [
      {
        id: 'alert',
        nav: 'Quand une alerte arrive',
        heading: 'Ce qui se passe quand une alerte arrive',
        paragraphs: [
          'Un exemple : une alerte P1 la nuit et une politique d’escalade en trois étapes.',
        ],
        points: [
          {
            lead: '03:12',
            text: 'Grafana envoie une alerte à l’URL d’alerte de votre service Checkout. Within24 ouvre un incident P1 : « Checkout API: 5xx above 5% ».',
          },
          {
            lead: '03:12',
            text: 'Mia est d’astreinte cette semaine. Elle reçoit un message Telegram avec un bouton Acknowledge et un e-mail. L’incident apparaît aussi dans votre canal Slack ou Teams.',
          },
          {
            lead: '03:17',
            text: 'Personne n’a confirmé, alors Within24 appelle Mia. L’appel donne la priorité, le service et ce qui est cassé, dans la langue de Mia. Elle appuie sur 1 pour le prendre, ou sur 2 pour le transmettre.',
          },
          {
            lead: '03:19',
            text: 'Mia appuie sur 1. L’escalade s’arrête, personne d’autre n’est réveillé, et l’historique garde qui a été prévenu, comment, et qui a pris l’incident.',
          },
        ],
        after: [
          'Si Mia n’avait pas répondu, l’étape suivante aurait appelé toute l’équipe Backend. Si personne ne répond à la dernière étape, la politique peut recommencer depuis le début, et les propriétaires de l’espace de travail reçoivent un dernier appel. Une répétition de la même alerte s’ajoute à l’incident ouvert : elle ne réveille personne une deuxième fois.',
        ],
        links: [],
      },
      {
        id: 'rotas',
        nav: 'Plannings',
        heading: 'Des plannings qui trouvent leurs trous',
        paragraphs: [
          'Créez une rotation une fois. Les gardes changent chaque semaine, chaque jour ou toutes les quelques heures, et une garde peut durer 12 heures ou deux semaines. Vous choisissez l’heure de relève et son fuseau ; la relève garde la même heure locale au changement d’heure.',
          'Le calendrier montre les quatre semaines à venir et liste chaque période sans personne d’astreinte, avant qu’elle n’arrive.',
        ],
        points: [
          {
            lead: 'Modifier sur le calendrier.',
            text: 'Faites glisser une personne au moment où elle prend la relève, sélectionnez une période et choisissez qui la couvre, ou déposez une garde sur une autre pour échanger. Annuler revient d’une étape, et rien n’est enregistré avant Enregistrer.',
          },
          {
            lead: 'Chacun gère son propre temps.',
            text: 'Chaque personne peut céder une garde ou en reprendre une. Les propriétaires changent l’ordre de la rotation.',
          },
          {
            lead: 'Les gardes dans votre propre calendrier.',
            text: 'Chaque personne reçoit un lien privé vers ses gardes pour Google Agenda, Apple Calendrier ou Outlook. Les échanges y apparaissent d’eux-mêmes.',
          },
        ],
        after: [],
        links: [
          {
            label: 'Lire le guide : rotation d’astreinte pour 3 à 10 personnes',
            href: '/guides/on-call-rotation-small-team/',
          },
        ],
      },
      {
        id: 'escalation',
        nav: 'Escalade',
        heading: 'Une escalade que vous pouvez tester',
        paragraphs: [
          'Une politique est une liste d’étapes. Chaque étape joint la personne d’astreinte d’une rotation, une personne précise ou toute une équipe, par Telegram, e-mail ou appel, puis attend quelques minutes que quelqu’un prenne l’incident. Sinon, la politique peut repartir encore quelques fois avant que les propriétaires reçoivent un dernier appel.',
        ],
        points: [
          {
            lead: 'Vérifier ce qui se passe.',
            text: 'Choisissez une heure, par exemple samedi 03:00, et voyez qui serait appelé, quand et comment. La vérification ne réveille personne.',
          },
          {
            lead: 'Voir les points faibles.',
            text: 'La vérification montre une étape sans personne d’astreinte, ou une personne qui ne peut pas être appelée parce que son numéro manque.',
          },
          {
            lead: 'Tester le vrai parcours.',
            text: 'Quand tout est bon, envoyez une alerte de test depuis le service et regardez-la arriver chez la personne d’astreinte.',
          },
        ],
        after: [],
        links: [
          {
            label: 'Lire le guide : une première politique d’escalade',
            href: '/guides/escalation-policy/',
          },
        ],
      },
      {
        id: 'incidents',
        nav: 'Incidents',
        heading: 'Tous les incidents dans une seule liste',
        paragraphs: [
          'Chaque service que vous surveillez, comme Checkout ou la base de données, a sa propre URL d’alerte et sa propre politique d’escalade. Tout ce qu’ils envoient arrive dans une seule liste.',
        ],
        points: [
          {
            lead: 'Les répétitions sont comptées, pas renvoyées.',
            text: 'Quand la même alerte revient alors que l’incident est ouvert, elle est comptée sur cet incident au lieu de réveiller quelqu’un douze fois.',
          },
          {
            lead: 'Priorité P1 à P5.',
            text: 'Reprise de l’alerte, ou de sa gravité quand l’alerte n’en a pas.',
          },
          {
            lead: 'Vues et filtres.',
            text: 'Les miens, non confirmés, mis en pause et clôturés. Confirmez ou clôturez plusieurs incidents à la fois.',
          },
          {
            lead: 'Pause, notes, transmettre.',
            text: 'Mettez un incident en pause un moment : à la fin, l’escalade reprend depuis la première étape. Laissez une note pour la relève, ou transmettez à l’étape suivante.',
          },
          {
            lead: 'Un historique complet.',
            text: 'Chaque message envoyé, s’il est bien arrivé, et qui a fait quoi et quand.',
          },
          {
            lead: 'Tickets dans Jira et Linear.',
            text: 'Chaque nouvel incident peut avoir son ticket, avec un lien de retour. La prise en charge et la clôture de l’incident y ajoutent un commentaire.',
          },
        ],
        after: [],
        links: [],
      },
      {
        id: 'board',
        nav: 'Tableau d’incident',
        heading: 'Après l’alerte : l’incident sur un tableau',
        paragraphs: [
          'Chaque incident a son tableau : l’alerte, les personnes prévenues, le ticket Jira ou Linear, le message de la page de statut et le bilan, reliés par des flèches dans l’ordre des événements. Il se met à jour en direct pendant que l’équipe travaille, et chacun peut déplacer les cartes et ajouter des notes.',
        ],
        points: [
          {
            lead: 'Collez un journal.',
            text: 'Placez sur le tableau les lignes de journal du moment de l’incident. L’IA trouve la ligne où tout a commencé et nomme la cause probable. Les e-mails, adresses IP, clés et noms sont retirés avant que l’IA le lise.',
          },
          {
            lead: 'Les questions auxquelles la chronologie ne répond pas.',
            text: 'L’IA ne demande que ce dont un bilan a besoin et que personne n’a noté. Vos réponses entrent dans le brouillon du bilan.',
          },
          {
            lead: 'Tâches de suivi.',
            text: 'L’IA propose quoi faire pour que cela ne se reproduise pas. Acceptez une tâche et créez-la dans Jira ou Linear en un clic.',
          },
          {
            lead: 'Posez une question sur l’incident.',
            text: 'Qui a été prévenu en premier ? Combien de temps avant que quelqu’un le prenne ? La réponse vient de la chronologie.',
          },
        ],
        after: [
          'Le tableau fait partie de toutes les offres et demande un écran d’ordinateur. L’IA du tableau fait partie des offres payantes et du premier mois.',
        ],
        links: [],
      },
      {
        id: 'answer',
        nav: 'Répondre',
        heading: 'Répondez où que vous soyez',
        paragraphs: [],
        points: [
          {
            lead: 'Appel.',
            text: 'Dans la langue de chaque personne, avec la priorité, le service et la raison de l’appel. Appuyez sur 1 pour prendre l’incident, sur 2 pour le transmettre.',
          },
          {
            lead: 'Telegram et e-mail.',
            text: 'Un message Telegram avec un bouton Acknowledge, et un e-mail avec un lien.',
          },
          {
            lead: 'Slack et Microsoft Teams.',
            text: 'Chaque incident apparaît dans votre canal avec les boutons Acknowledge, Close et Open in Within24, et le message se met à jour quand quelqu’un le prend.',
          },
        ],
        after: [
          'Le canal est un endroit de plus pour suivre les incidents : la personne d’astreinte est toujours réveillée par appel, Telegram ou e-mail. Sans numéro de téléphone, on reçoit Telegram et e-mail au lieu d’un appel, et chacun peut s’envoyer une alerte de test depuis son profil.',
        ],
        links: [],
      },
      {
        id: 'heartbeats',
        nav: 'Heartbeats',
        heading: 'Des heartbeats pour les tâches qui s’arrêtent en silence',
        paragraphs: [
          'Une sauvegarde qui ne tourne plus n’envoie jamais d’alerte. Donnez à chaque tâche planifiée une URL secrète et appelez-la à la fin de chaque exécution ; une ligne curl suffit. Si l’appel n’arrive pas à temps, Within24 ouvre un incident et escalade comme d’habitude, et la prochaine exécution réussie le clôture.',
        ],
        points: [
          {
            lead: 'Signaler un échec.',
            text: 'Appeler l’URL avec /fail déclenche l’alerte tout de suite.',
          },
          {
            lead: 'Plages de silence.',
            text: 'Pas d’alerte la nuit ou le week-end. Un appel manqué pendant la plage alerte à sa fin.',
          },
          {
            lead: 'Contrôles d’URL.',
            text: 'Within24 peut aussi ouvrir votre adresse web jusqu’à une fois par minute, et réveille la personne d’astreinte quand elle ne répond pas deux fois de suite.',
          },
        ],
        after: [],
        links: [],
      },
      {
        id: 'response-times',
        nav: 'Temps de réponse',
        heading: 'Voyez à quelle vitesse votre équipe répond',
        paragraphs: [
          'Temps de confirmation (MTTA) et temps de résolution (MTTR), moyenne et médiane, sur les 7, 30 ou 90 derniers jours ou 12 mois.',
        ],
        points: [
          {
            lead: 'Hors heures.',
            text: 'La part des incidents arrivés avant 08:00, à partir de 20:00 ou le week-end.',
          },
          {
            lead: 'Qui porte la charge.',
            text: 'Des tableaux par service, par priorité et par personne qui a confirmé. Utile pour juger si le planning est équitable.',
          },
        ],
        after: [],
        links: [],
      },
      {
        id: 'monitoring',
        nav: 'Outils de monitoring',
        heading: 'Fonctionne avec votre monitoring',
        paragraphs: [
          'Chaque service reçoit une URL d’alerte. Collez-la dans l’outil qui le surveille.',
        ],
        points: [
          { lead: 'Grafana.', text: 'Ajoutez un point de contact webhook avec l’URL d’alerte.' },
          { lead: 'Prometheus Alertmanager.', text: 'Un receiver webhook avec l’URL d’alerte.' },
          {
            lead: 'Sentry.',
            text: 'L’intégration WebHooks et une action dans une règle d’alerte. Les répétitions d’une même issue Sentry sont comptées sur un seul incident.',
          },
          {
            lead: 'Zabbix, Datadog, Uptime Kuma et Amazon CloudWatch.',
            text: 'L’application montre quoi coller dans chacun d’eux. Quand le problème est terminé, l’incident se clôture tout seul.',
          },
          {
            lead: 'Tout le reste.',
            text: 'New Relic ou vos propres scripts : envoyez du JSON avec un titre et une gravité. Le même titre avec le statut « resolve » clôture l’incident.',
          },
          { lead: 'Vous utilisez PagerDuty ?', text: 'Within24 peut fonctionner à côté.' },
        ],
        after: [
          'Vous quittez Opsgenie ? Il ferme le 5 avril 2027. Importez personnes, équipes, rotations et politiques d’escalade en une étape avec une clé API Opsgenie, utilisée une fois et jamais conservée. Le résultat liste ce qui a été repris différemment, et Annuler l’import supprime tout ce qu’il a créé.',
        ],
        links: [
          { label: 'Within24 comme alternative à Opsgenie', href: '/opsgenie-alternative/' },
          {
            label: 'Lire le guide : fin du support d’Opsgenie et migration en une semaine',
            href: '/guides/opsgenie-migration/',
          },
        ],
      },
      {
        id: 'legal',
        nav: 'Déclarations UE',
        heading: 'Quand un incident est aussi juridique',
        paragraphs: [
          'Marquez un incident comme à déclarer et les délais CRA, NIS2 et RGPD démarrent au moment où vous en avez eu connaissance, avec un brouillon de chaque rapport. D’ici là, une alerte n’est qu’une alerte.',
        ],
        points: [],
        after: [],
        links: [
          { label: 'Ce que le CRA vous demande', href: '/cra/' },
          { label: 'Calculer vos délais de notification', href: '/deadlines/' },
        ],
      },
    ],
    visuals: {
      answer: {
        call: 'Appel',
        callText:
          '« Incident de priorité P1 sur Checkout : 5xx above 5%. Vous êtes d’astreinte pour Backend main. Appuyez sur 1 pour le prendre. Appuyez sur 2 pour le transmettre. »',
        telegram: 'Telegram',
        incident: 'P1 · Checkout API: 5xx above 5%',
        acknowledge: 'Acknowledge',
        slack: 'Slack · #incidents',
        onCall: 'Mia Novak est d’astreinte',
        close: 'Close',
        open: 'Open in Within24',
      },
    },
    notYet: {
      heading: 'Ce que Within24 ne fait pas',
      lead: 'Pour décider vite :',
      items: [
        'Il ne surveille pas vos serveurs : il reçoit les alertes des outils qui le font. Il peut seulement vérifier lui-même qu’une adresse web répond.',
        'Pas encore de SMS ni d’application mobile : les alertes arrivent par appel, Telegram, e-mail, Slack et Teams.',
        'Pas encore de calendrier commun avec les gardes de toute l’équipe ; chaque personne a le sien.',
      ],
    },
    setup: {
      heading: 'En place en 15 minutes environ',
      steps: [
        'Inscrivez-vous avec votre e-mail professionnel. Pas de mot de passe : vous recevez un lien de connexion.',
        'Ajoutez votre numéro de téléphone et faites un appel de test gratuit. La courte configuration crée vos URL d’alerte, un planning hebdomadaire avec vous et une politique d’escalade par défaut.',
        'Invitez vos collègues. Chacun relie Telegram et ajoute un numéro de téléphone dans son profil.',
        'Collez l’URL d’alerte dans Grafana, Alertmanager, Sentry ou tout autre outil.',
        'Envoyez une alerte de test et regardez-la arriver chez la personne d’astreinte.',
      ],
      foot: 'Hébergé dans l’UE. Premier mois gratuit avec 10 appels, sans carte.',
    },
    pricing: {
      heading: 'Tarifs',
      intro: 'Les appels sont inclus dans les deux formules.',
    },
    faq: {
      heading: 'Questions',
      items: [
        {
          q: 'Faut-il arrêter PagerDuty ?',
          a: 'Non. Within24 peut fonctionner à côté : envoyez-lui les alertes que vous voulez, ou utilisez-le seulement pour les délais de notification UE.',
        },
        {
          q: 'Que se passe-t-il si la personne d’astreinte dort ?',
          a: 'L’escalade ne l’attend pas indéfiniment. Après les minutes choisies, l’étape suivante joint la personne suivante ou toute l’équipe, et les propriétaires de l’espace reçoivent un dernier appel si personne ne répond.',
        },
        {
          q: 'Les appels sont-ils inclus ?',
          a: 'Oui. Starter inclut 100 appels par mois et Team 500, en usage raisonnable. Une fois ce nombre atteint, les propriétaires reçoivent un e-mail et les appels continuent. Le premier mois gratuit inclut 10 appels.',
        },
        {
          q: 'Les personnes d’astreinte peuvent-elles gérer leurs gardes ?',
          a: 'Oui. Chacun peut céder une garde, en reprendre une et voir ses gardes dans son propre calendrier. Les propriétaires créent les rotations et l’escalade.',
        },
        {
          q: 'Comment quitter Opsgenie ?',
          a: 'Importez personnes, équipes, rotations et politiques d’escalade en une étape, envoyez vos alertes aux deux outils pendant une semaine, puis coupez Opsgenie. Le guide de migration donne le plan complet.',
        },
        {
          q: 'Où sont conservées nos données ?',
          a: 'Within24 tourne sur des serveurs dans l’UE. La politique de confidentialité liste chaque service qui traite des données pour nous, comme les fournisseurs d’appels et d’e-mails.',
        },
      ],
    },
    next: {
      heading: 'Mettez en place l’astreinte de votre équipe aujourd’hui',
      text: 'Inscrivez-vous avec votre e-mail professionnel. Le premier mois est gratuit, avec 10 appels et sans carte.',
    },
  },
  opsgenieAlt: {
    title: 'Alternative à Opsgenie pour les équipes de 3 à 20',
    description:
      'Opsgenie ferme le 5 avril 2027. Within24, c’est l’astreinte pour les équipes de 3 à 20 : plannings, escalade, un prix par équipe, hébergé dans l’UE.',
    breadcrumb: 'Alternative à Opsgenie',
    heading: 'Une alternative à Opsgenie pour les équipes de 3 à 20 personnes',
    highlight: 'alternative à Opsgenie',
    intro:
      'Opsgenie s’arrête le 5 avril 2027. Within24, c’est l’astreinte pour les équipes de 3 à 20 personnes : reprenez vos rotations et politiques d’escalade en une étape, vérifiez qui serait réveillé, et payez un seul prix pour toute l’équipe.',
    primary: 'Commencer gratuitement',
    secondary: 'Voir les tarifs',
    status: 'Premier mois gratuit, 10 appels inclus. Sans carte bancaire.',
    onPage: 'Sur cette page',
    importMap: {
      title: 'Ce que l’import reprend',
      columns: ['Dans Opsgenie', 'Dans Within24'],
      rows: [
        ['Utilisateurs', 'Personnes'],
        ['Équipes', 'Équipes avec leurs membres'],
        ['Plannings', 'Plannings avec leurs rotations'],
        ['Remplacements', 'Remplacements'],
        ['Politiques d’escalade', 'Politiques d’escalade'],
        ['Intégrations', 'Sources d’alertes avec de nouvelles URL'],
        ['Heartbeats', 'À recréer sous Heartbeats'],
      ],
    },
    sections: [
      {
        id: 'import',
        nav: 'Import',
        heading: 'Reprenez votre configuration en une étape',
        paragraphs: [
          'Collez une clé API Opsgenie en lecture seule, et Within24 crée vos personnes, équipes, plannings, politiques d’escalade et sources d’alertes en une étape. Cela prend en général moins d’une minute.',
        ],
        points: [
          {
            lead: 'La clé sert une fois.',
            text: 'Elle lit votre compte, puis elle est oubliée. Nous ne la conservons pas, et vous pouvez ensuite la supprimer dans Opsgenie.',
          },
          {
            lead: 'Vous voyez ce qui a changé en route.',
            text: 'Opsgenie et Within24 ne correspondent pas un pour un : l’import se termine donc par une courte liste de tout ce qui a été repris autrement.',
          },
          {
            lead: 'Annuler l’import.',
            text: 'Un bouton supprime tout ce que l’import a créé. Ce qui existait avant dans votre espace reste.',
          },
        ],
        after: [],
        links: [{ label: 'Comment fonctionne l’import Opsgenie', href: '/opsgenie-import/' }],
      },
      {
        id: 'rotas',
        nav: 'Rotations',
        heading: 'Vos rotations, sur un calendrier',
        paragraphs: [
          'Chaque planning Opsgenie arrive avec ses rotations, ses personnes et ses horaires. Le calendrier montre les quatre prochaines semaines et chaque période où personne n’est d’astreinte, avant qu’elle n’arrive.',
        ],
        points: [
          {
            lead: 'Modifier sur le calendrier.',
            text: 'Faites glisser une passation, choisissez qui couvre une période, ou faites glisser un tour sur un autre pour les échanger. Rien n’est enregistré avant d’appuyer sur Enregistrer.',
          },
          {
            lead: 'Chacun gère son temps.',
            text: 'Chaque personne peut céder un tour ou en reprendre un, et voit ses tours dans Google Agenda, Apple Calendrier ou Outlook.',
          },
        ],
        after: [],
        links: [
          {
            label: 'Lire le guide : rotation d’astreinte pour 3 à 10 personnes',
            href: '/guides/on-call-rotation-small-team/',
          },
        ],
      },
      {
        id: 'escalation',
        nav: 'Escalade',
        heading: 'Une escalade que vous pouvez tester',
        paragraphs: [
          'Vos politiques arrivent avec leurs étapes et leurs attentes, jusqu’à 10 étapes et 5 répétitions. Chaque étape joint la personne d’astreinte d’une rotation, une personne nommée ou toute une équipe, par Telegram, e-mail ou appel.',
        ],
        points: [
          {
            lead: 'Vérifier ce qui se passe.',
            text: 'Choisissez une heure, par exemple samedi 03:00, et voyez qui serait appelé, quand et comment. La vérification ne réveille personne.',
          },
          {
            lead: 'Voir les points faibles.',
            text: 'Une étape sans personne d’astreinte, ou une personne sans numéro de téléphone, apparaît avant la nuit où cela compte.',
          },
          {
            lead: 'Deux règles changent.',
            text: 'Les étapes « si non fermé » s’arrêtent dès que quelqu’un prend en charge, et les « admins d’équipe » d’une politique deviennent tous les membres de l’équipe.',
          },
        ],
        after: [],
        links: [
          {
            label: 'Lire le guide : une première politique d’escalade',
            href: '/guides/escalation-policy/',
          },
        ],
      },
      {
        id: 'alerts',
        nav: 'Alertes',
        heading: 'Les alertes des mêmes outils, dans une seule liste',
        paragraphs: [
          'Chaque intégration Opsgenie devient une source d’alertes avec sa propre URL d’alerte et sa politique d’escalade. Collez la nouvelle URL dans Grafana, Prometheus Alertmanager, Sentry ou tout outil qui sait envoyer du JSON.',
        ],
        points: [
          {
            lead: 'Priorité P1 à P5.',
            text: 'Reprise de l’alerte, ou de sa gravité quand l’alerte n’en a pas.',
          },
          {
            lead: 'Les répétitions sont comptées, pas renvoyées.',
            text: 'Quand la même alerte se déclenche à nouveau pendant que l’incident est ouvert, elle est comptée sur cet incident.',
          },
          {
            lead: 'Reporter, notes, transmettre.',
            text: 'Reportez un incident pour un moment, laissez une note à qui prend la suite, ou transmettez-le à l’étape suivante. Prenez en charge ou fermez-en plusieurs d’un coup.',
          },
        ],
        after: [],
        links: [
          {
            label: 'La configuration pour chaque outil de supervision',
            href: '/on-call/#monitoring',
          },
        ],
      },
      {
        id: 'answer',
        nav: 'Répondre',
        heading: 'Réveillé par appel, Telegram, Slack ou Teams',
        paragraphs: [
          'Les appels sont inclus dans chaque offre payante, dans la langue de chaque personne. Touche 1 pour prendre l’incident, 2 pour le transmettre.',
        ],
        points: [
          {
            lead: 'Telegram et e-mail.',
            text: 'Un message Telegram avec un bouton Acknowledge, et un e-mail avec un lien.',
          },
          {
            lead: 'Slack et Microsoft Teams.',
            text: 'Chaque incident apparaît dans votre canal avec les boutons Acknowledge et Close.',
          },
          {
            lead: 'Pas encore d’appli mobile ni de SMS.',
            text: 'Si votre équipe en dépend, dites-le dans l’application : cela décide de ce que nous construisons ensuite.',
          },
        ],
        after: [],
        links: [],
      },
      {
        id: 'legal',
        nav: 'UE',
        heading: 'Hébergé dans l’UE, avec les délais légaux si vous en avez besoin',
        paragraphs: [
          'Within24 tourne sur des serveurs dans l’UE, et les alertes, les rotations et l’historique des incidents y restent.',
          'Si vous vendez du logiciel dans l’UE, marquez un incident comme à déclarer et les délais du CRA, de NIS2 et du RGPD démarrent à côté de l’alerte. D’ici là, une alerte n’est qu’une alerte.',
        ],
        points: [],
        after: [],
        links: [
          { label: 'Ce que le CRA vous demande', href: '/cra/' },
          { label: 'Calculer vos délais de notification', href: '/deadlines/' },
        ],
      },
    ],
    notYet: {
      heading: 'Ce qui n’est pas repris',
      lead: 'Pour planifier la migration :',
      items: [
        'Les heartbeats : recréez-les sous Heartbeats. Chacun reçoit une nouvelle URL.',
        'Les intégrations vers un autre compte Opsgenie (sous-comptes MSP).',
        'Pas encore de SMS ni d’appli mobile.',
        'Within24 ne surveille pas vos serveurs : il reçoit les alertes des outils qui le font. Il peut seulement vérifier lui-même qu’une adresse web répond.',
      ],
    },
    setup: {
      heading: 'Migrer en une semaine',
      steps: [
        'Inscrivez-vous avec votre e-mail professionnel et lancez l’import avec une clé Opsgenie en lecture seule.',
        'Lisez la liste de ce qui a été repris autrement et ajustez les rotations et les politiques.',
        'Ajoutez les nouvelles URL d’alerte dans votre supervision à côté d’Opsgenie, pour que les deux outils reçoivent chaque alerte.',
        'Pendant une semaine, vérifiez que les deux réveillent la même personne, et testez le chemin de 3 h du matin avec la vraie personne d’astreinte.',
        'Coupez Opsgenie et supprimez-y la clé API.',
      ],
      foot: 'Opsgenie sera coupé le 5 avril 2027, et les données non migrées seront supprimées.',
    },
    pricing: { heading: 'Tarifs', intro: 'Les appels sont inclus dans les deux offres.' },
    faq: {
      heading: 'Questions',
      items: [
        {
          q: 'Puis-je essayer Within24 pendant qu’Opsgenie tourne encore ?',
          a: 'Oui. Importez, envoyez vos alertes aux deux outils pendant une semaine, et coupez Opsgenie quand plus rien ne diffère.',
        },
        {
          q: 'Within24 conserve-t-il ma clé API Opsgenie ?',
          a: 'Non. Elle sert à lire votre compte pendant l’import, puis elle est oubliée. Vous pouvez ensuite la supprimer dans Opsgenie.',
        },
        {
          q: 'Dois-je passer à Jira Service Management ?',
          a: 'Non. C’est la voie proposée par Atlassian, pas une obligation. Vous pouvez passer à n’importe quel outil d’astreinte.',
        },
        {
          q: 'Que deviennent mes données si je ne fais rien ?',
          a: 'Atlassian supprime les données Opsgenie non migrées lorsqu’il coupe le produit le 5 avril 2027.',
        },
        {
          q: 'Les appels sont-ils inclus ?',
          a: 'Oui. Starter inclut 100 appels par mois et Team 500, en usage raisonnable. Une fois ce nombre atteint, les propriétaires reçoivent un e-mail et les appels continuent. Le premier mois gratuit inclut 10 appels.',
        },
        {
          q: 'Within24 convient-il à une équipe de plus de 20 personnes ?',
          a: 'Les offres couvrent jusqu’à 20 personnes d’astreinte. Écrivez-nous si vous êtes plus nombreux.',
        },
      ],
    },
    next: {
      heading: 'Reprenez votre configuration Opsgenie',
      text: 'Inscrivez-vous avec votre e-mail professionnel et lancez l’import. Le premier mois est gratuit, avec 10 appels et sans carte.',
    },
  },
  cra: {
    title: 'Cyber Resilience Act : quoi notifier et quand',
    description:
      'Ce que le Cyber Resilience Act exige quand un incident survient : qui notifie, à qui, les délais de 24 h, 72 h et du rapport final, et les dates clés.',
    breadcrumb: 'Le CRA',
    verified:
      'Dernière vérification : 25 octobre 2026, par rapport au texte publié au Journal officiel le 20 novembre 2024.',
    asks: {
      heading: 'Ce que le Cyber Resilience Act vous demande',
      intro:
        'Le Cyber Resilience Act (règlement (UE) 2024/2847) fixe des règles de sécurité pour le matériel et les logiciels vendus dans l’UE. L’essentiel porte sur la façon de concevoir et de maintenir un produit. Une partie concerne ce qui se passe quand un incident survient : vous le notifiez, dans un délai fixé.',
      facts: [
        {
          name: 'Qui',
          text: 'Les fabricants de produits comportant des éléments numériques mis à disposition sur le marché de l’UE.',
          ref: 'Article 2, paragraphe 1, article 3, points 1 et 13',
        },
        {
          name: 'Quoi notifier',
          text: 'Les vulnérabilités activement exploitées dans votre produit, et les incidents graves ayant un impact sur sa sécurité.',
          ref: 'Article 14, paragraphes 1 et 3',
        },
        {
          name: 'À qui',
          text: 'Au CSIRT désigné comme coordinateur et à l’ENISA, simultanément, via la plateforme unique de déclaration de l’ENISA.',
          ref: 'Article 14, paragraphes 1 et 7, et article 16',
        },
        {
          name: 'En combien de temps',
          text: 'Sans retard injustifié : une alerte précoce dans les 24 heures suivant la prise de connaissance, une notification dans les 72 heures, puis un rapport final.',
          ref: 'Article 14, paragraphes 2 et 4',
        },
      ],
      datesHeading: 'Dates clés',
      upcoming: 'Dans {months} mois',
      upcomingSoon: 'Dans moins d’un mois',
      dates: [
        {
          date: '2024-12-10',
          label: '10 décembre 2024',
          done: 'En vigueur',
          text: 'Le règlement est entré en vigueur.',
          ref: 'Article 71, paragraphe 1',
        },
        {
          date: '2026-06-11',
          label: '11 juin 2026',
          done: 'Applicable',
          text: 'Les règles de notification des organismes d’évaluation de la conformité commencent à s’appliquer (chapitre IV, articles 35 à 51).',
          ref: 'Article 71, paragraphe 2',
        },
        {
          date: '2026-09-11',
          label: '11 septembre 2026',
          done: 'Applicable aujourd’hui',
          text: 'La notification commence. L’article 14 s’applique à partir de cette date, y compris aux produits mis sur le marché avant 2027.',
          ref: 'Article 71, paragraphe 2, et article 69, paragraphe 3',
        },
        {
          date: '2027-12-11',
          label: '11 décembre 2027',
          done: 'Applicable',
          text: 'Tout le reste s’applique : exigences essentielles, évaluation de la conformité et marquage CE.',
          ref: 'Article 71, paragraphe 2',
        },
      ],
      link: 'Calculer vos délais de notification',
    },
    reports: {
      heading: 'Trois rapports, trois délais',
      intro:
        'L’article 14 prévoit trois étapes. Within24 fait tourner un délai pour chacune et l’IA rédige chaque brouillon à votre demande. Vous relisez chaque brouillon et le déposez vous-même sur la plateforme unique de déclaration de l’ENISA.',
      due: 'Échéance',
      covers: 'Contenu du rapport',
      within24: 'Ce que fait Within24',
      stages: [
        {
          name: 'Alerte précoce',
          due: 'Sans retard injustifié, au plus tard 24 heures après la prise de connaissance.',
          covers:
            'Le fait que cela s’est produit, et les États membres où votre produit est disponible. Pour les incidents, s’il semble causé par un acte illicite ou malveillant.',
          within24:
            'Démarre les délais quand votre équipe marque l’incident comme à déclarer. Appelle la personne d’astreinte jusqu’à ce que quelqu’un réponde. Rédige l’alerte à partir de l’alerte technique et des premières notes.',
        },
        {
          name: 'Notification',
          due: 'Sans retard injustifié, au plus tard 72 heures après la prise de connaissance.',
          covers:
            'Ce que l’on sait à ce stade, ce que vous avez fait, ce que les utilisateurs peuvent faire pour atténuer le problème, et le degré de sensibilité des informations.',
          within24:
            'Construit la chronologie de l’incident pendant que vous travaillez : alertes, notes, changements de statut. Rédige la notification avec une source pour chaque affirmation.',
        },
        {
          name: 'Rapport final',
          due: 'Vulnérabilité : 14 jours après la mise à disposition d’un correctif ou d’une mesure d’atténuation. Incident : un mois après le dépôt de la notification.',
          covers:
            'Une description avec la gravité et l’impact. Pour une vulnérabilité : l’acteur malveillant, s’il est connu, et la mise à jour de sécurité. Pour un incident : la cause profonde probable et les mesures d’atténuation.',
          within24:
            'Attend « correctif disponible le » et démarre alors le dernier délai. Rédige le rapport final à partir de l’incident clôturé.',
        },
      ],
      users:
        'Vous devez aussi informer les utilisateurs touchés du problème et de ce qu’ils peuvent faire (article 14, paragraphe 8). Within24 rédige aussi ce message.',
    },
    scope: {
      heading: 'Le CRA s’applique-t-il à vous ?',
      intro:
        'Cela dépend de ce que vous livrez, pas de votre taille. Servez-vous de ceci comme premier contrôle, puis confrontez votre cas au texte officiel.',
      shipHeading: 'Si vous livrez',
      usuallyHeading: 'En général',
      items: [
        {
          name: 'Applications mobiles, logiciels de bureau ou auto-hébergés',
          text: 'Couverts lorsqu’ils peuvent se connecter à un appareil ou à un réseau, ce qui est presque toujours le cas (article 2, paragraphe 1).',
        },
        {
          name: 'Appareils connectés et micrologiciels',
          text: 'Couverts. Certaines catégories de produits sont classées importantes ou critiques (annexes III et IV) et exigent une évaluation de la conformité plus stricte (articles 7 et 8).',
        },
        {
          name: 'SDK et bibliothèques',
          text: 'Couverts lorsque vous les fournissez dans le cadre d’une activité commerciale, payante ou gratuite (article 3, point 22).',
        },
        {
          name: 'SaaS uniquement',
          text: 'Non couvert à lui seul : les services cloud relèvent plutôt de NIS2. Un backend est couvert lorsqu’il constitue le traitement de données à distance dont un produit a besoin pour fonctionner, comme le serveur derrière votre application (article 3, point 2, considérant 12).',
        },
        {
          name: 'Open source sans activité commerciale',
          text: 'Non couvert (considérant 18). Les organisations qui soutiennent des logiciels open source destinés à un usage commercial ont des obligations allégées en tant que stewards de logiciels open source (article 24).',
        },
        {
          name: 'Depuis l’extérieur de l’UE',
          text: 'Couvert pour les produits mis à disposition sur le marché de l’UE, où que vous soyez établi. L’article 14, paragraphe 7, désigne le CSIRT auquel vous notifiez.',
        },
      ],
      link: 'Vérifier quels délais s’appliquent à votre produit',
    },
    faq: {
      heading: 'Questions',
      items: [
        {
          q: 'Le Cyber Resilience Act s’applique-t-il au SaaS ?',
          a: 'En général pas directement. Le CRA couvre les produits comportant des éléments numériques, et le considérant 12 renvoie les services cloud à NIS2. Un backend cloud est couvert lorsqu’il constitue le traitement de données à distance d’un produit que vous livrez, comme le serveur dont une application ou un appareil a besoin pour fonctionner (article 3, points 1 et 2).',
        },
        {
          q: 'Quand la notification CRA commence-t-elle ?',
          a: 'La notification des vulnérabilités activement exploitées et des incidents graves s’applique à partir du 11 septembre 2026. Les autres exigences s’appliquent à partir du 11 décembre 2027.',
        },
        {
          q: 'La notification CRA vaut-elle pour les produits vendus avant 2027 ?',
          a: 'Oui. Les obligations de notification s’appliquent à partir du 11 septembre 2026 à tous les produits comportant des éléments numériques sur le marché, y compris ceux mis sur le marché plus tôt (article 69, paragraphe 3).',
        },
        {
          q: 'En quoi est-ce différent de la notification NIS2 et RGPD ?',
          a: 'Chaque texte a son propre déclencheur, son autorité et son délai. NIS2 couvre les incidents des entités essentielles et importantes. Le RGPD couvre les violations de données personnelles. Un même incident peut relever des trois, et Within24 fait tourner leurs délais côte à côte.',
        },
      ],
    },
    sourcesHeading: 'Sources',
    sources: [
      {
        name: 'Règlement (UE) 2024/2847 (Cyber Resilience Act), EUR-Lex',
        url: 'https://eur-lex.europa.eu/eli/reg/2024/2847/oj',
      },
    ],
    next: {
      heading: 'Calculez vos propres délais',
      calculator: 'Calculer vos délais de notification',
      earlyAccess: 'Commencer gratuitement',
    },
  },
  formError: {
    invalid: {
      title: 'Vérifiez le formulaire',
      body: 'Certaines informations manquaient ou n’étaient pas valides. Revenez en arrière et vérifiez l’adresse e-mail et les autres champs.',
    },
    verification: {
      title: 'Nous n’avons pas pu vérifier la demande',
      body: 'Le contrôle anti-spam a échoué. Revenez en arrière et renvoyez le formulaire.',
    },
    unavailable: {
      title: 'L’inscription n’est pas disponible pour le moment',
      body: 'Veuillez réessayer plus tard. Rien n’a été enregistré.',
    },
    description: 'Le formulaire n’a pas pu être envoyé.',
    backKit: 'Retour à l’Incident Kit',
    backPricing: 'Retour aux tarifs',
  },
  askChat: {
    launcherStrong: 'Des questions ?',
    launcher: 'Demandez à notre IA',
    launcherOpen: 'Ouvrir le chat avec notre IA',
    hideLauncher: 'Masquer',
    title: 'Demander à Within24',
    subtitle: 'L’IA répond en quelques secondes, à toute heure',
    close: 'Fermer le chat',
    restart: 'Nouveau chat',
    greeting:
      'Bonjour ! Posez-moi vos questions sur Within24 : astreinte, escalade, migration depuis Opsgenie, délais de notification UE ou prix.',
    suggestions: [
      'Combien ça coûte ?',
      'Pouvons-nous quitter Opsgenie ?',
      'Comment fonctionne l’escalade ?',
    ],
    cra: 'Le CRA s’applique-t-il à mon produit ?',
    label: 'Votre question',
    placeholder: 'Posez votre question sur Within24…',
    send: 'Envoyer',
    note: 'Merci de ne partager ni mots de passe ni données personnelles.',
    you: 'Vous',
    ai: 'IA Within24',
    thinking: 'L’IA répond',
    offTopic:
      'Je ne peux aider que sur Within24 : astreinte, alertes, migration depuis Opsgenie, délais de notification UE et prix. Que voulez-vous savoir ?',
    left: 'Encore {n} questions sur {max} aujourd’hui',
    count: '{n} sur {max} caractères',
    errors: {
      empty: 'Écrivez d’abord votre question.',
      network: 'Pas de connexion. Vérifiez votre internet et réessayez.',
      robot:
        'Nous n’avons pas pu confirmer que vous n’êtes pas un robot. Rechargez la page et réessayez.',
      tooMany: 'C’est la limite pour aujourd’hui. Revenez demain.',
      full: 'Ce chat est assez long. Ouvrez un nouveau chat pour continuer.',
      unavailable: 'L’IA n’est pas disponible pour le moment. Réessayez plus tard.',
    },
  },
  craCheck: {
    launcher: 'Le CRA s’applique-t-il à vous ?',
    launcherOpen: 'Ouvrir la vérification CRA',
    hideLauncher: 'Masquer',
    title: 'Vérification CRA',
    subtitle: 'IA, réponses tirées du texte de loi',
    close: 'Fermer la vérification CRA',
    restart: 'Recommencer',
    stepOf: 'étape {n} sur 4',
    stepDone: 'terminé',
    stepsLabel: 'Étapes',
    steps: ['E-mail', 'Produit', 'Réponse', 'Votre problème'],
    you: 'Vous',
    greeting:
      'Bonjour. Je vérifie si le Cyber Resilience Act de l’UE s’applique à votre produit et je cite les articles qui fondent la réponse.',
    askEmail:
      'D’abord, votre e-mail professionnel. Nous l’utilisons pour donner suite à votre vérification et vous prévenir quand Within24 sera prêt.',
    askEmailSmall: 'Vous confirmez l’adresse par e-mail. Désinscription possible à tout moment.',
    emailLabel: 'E-mail professionnel',
    emailPlaceholder: 'vous@entreprise.fr',
    continue: 'Continuer',
    askProduct:
      'Merci. Décrivez maintenant votre produit : ce qu’il fait, qui l’utilise et comment il se connecte. Une ou deux phrases suffisent.',
    productLabel: 'Décrivez votre produit',
    productPlaceholder: 'Une caméra Wi-Fi avec une application mobile…',
    examples: [
      {
        label: 'Serrure connectée',
        text: 'Nous fabriquons une serrure connectée. Les gens l’ouvrent avec notre application mobile, et l’application communique avec la serrure via notre propre cloud.',
      },
      {
        label: 'SaaS de gestion de projet',
        text: 'Une application web de gestion de projet. Les clients l’utilisent dans le navigateur ; il n’y a rien à installer.',
      },
      {
        label: 'Nous faisons une app',
        text: 'Nous faisons une application mobile que les gens installent depuis l’App Store et Google Play.',
      },
    ],
    answerLabel: 'Votre réponse',
    answerPlaceholder: 'Votre réponse',
    questionsLeft: 'Je peux poser au plus {n} questions de plus.',
    send: 'Envoyer',
    thinking: 'Vérification',
    thinkingSteps: [
      'Lecture du champ d’application et des exclusions',
      'Comparaison avec les catégories des annexes III et IV',
      'Contrôle de chaque article par rapport au texte',
    ],
    verdicts: {
      in_scope: 'Oui, le CRA s’applique',
      out_of_scope: 'Non, le CRA ne s’applique pas',
      depends: 'Cela dépend',
      off_topic: 'Cette vérification ne porte que sur le CRA',
    },
    categories: {
      default: 'Catégorie par défaut',
      important_class_i: 'Produit important, classe I',
      important_class_ii: 'Produit important, classe II',
      critical: 'Produit critique',
    },
    clocks: {
      intro: 'Si une vulnérabilité de ce produit est activement exploitée, vous notifiez :',
      lanes: ['Alerte précoce', 'Notification', 'Rapport final'],
      caption: '24 h · 72 h · 14 jours après le correctif',
      link: 'Calculer vos dates',
    },
    copy: 'Copier la réponse',
    copied: 'Copié',
    askPain:
      'Une dernière question. Qu’est-ce qui est le plus difficile pour vous en ce moment dans la notification CRA ou la réponse aux incidents ?',
    askPainSmall:
      'Votre réponse va directement à l’équipe. Nous construisons ensuite ce que les gens nous disent ici.',
    pains: {
      which_reports: 'Nous ne savons pas quels rapports nous devons',
      reports_take_long: 'Rédiger les rapports prend trop de temps',
      nobody_watches_clock: 'Personne ne surveille les délais la nuit',
      wrong_person_woken: 'Les alertes de nuit réveillent la mauvaise personne',
      customers_ask_cra: 'Nos clients nous interrogent sur le CRA',
      other: 'Écrire ma réponse',
    },
    painLabel: 'Votre plus gros problème',
    painPlaceholder: 'Dites-le avec vos mots',
    thanks:
      'Merci. Nous lisons chaque réponse. Si beaucoup d’équipes citent le même problème, nous le traitons en premier.',
    checkInbox: 'Consultez votre boîte de réception et confirmez votre adresse.',
    earlyAccess: 'Commencer gratuitement',
    footnote: 'Nous conservons ce que vous écrivez ici pour améliorer Within24.',
    privacy: 'Politique de confidentialité',
    source: 'Les réponses citent le règlement (UE) 2024/2847.',
    errors: {
      email: 'Cela ne ressemble pas à une adresse e-mail.',
      robot:
        'Nous n’avons pas pu confirmer que vous n’êtes pas un robot. Rechargez la page et réessayez.',
      tooMany: 'Trop de vérifications depuis votre réseau. Veuillez réessayer dans une heure.',
      expired: 'Cette vérification a expiré. Recommencez pour en lancer une nouvelle.',
      unavailable:
        'La vérification n’est pas disponible pour le moment. Veuillez réessayer dans quelques minutes.',
      network: 'Pas de connexion. Vérifiez votre réseau et réessayez.',
    },
  },
  privacy: {
    title: 'Politique de confidentialité',
    description:
      'Quelles données personnelles Within24 collecte, pourquoi, quels prestataires les traitent, combien de temps nous les gardons et comment exercer vos droits.',
    lastUpdated: 'Dernière mise à jour',
    updatedOn: '25 décembre 2026',
    translationNote:
      'Ceci est une traduction. En cas de divergence avec la version anglaise, la version anglaise prévaut.',
    intro:
      'Cette politique explique quelles données personnelles Within24 collecte sur within24.app, pourquoi, et ce que vous pouvez faire à ce sujet. Lire le site et utiliser le calculateur ne nécessitent aucune donnée personnelle. Nous ne collectons votre e-mail que lorsque vous envoyez l’un de nos formulaires, utilisez la vérification CRA ou demandez l’analyse complète du guide IA. Cette politique couvre aussi le chat d’aide et le journal d’activité de notre application web (app.within24.app).',
    sections: [
      {
        heading: 'Qui est responsable',
        blocks: [
          {
            p: 'Within24 est exploité par une société privée immatriculée dans l’Union européenne. Cette société est le responsable du traitement des données personnelles décrites ici. Pour toute question sur cette politique ou sur vos données, écrivez à [hello@within24.app](mailto:hello@within24.app).',
          },
        ],
      },
      {
        heading: 'Ce que nous collectons et pourquoi',
        blocks: [
          {
            table: {
              head: ['Où', 'Ce que nous recevons', 'Pourquoi'],
              rows: [
                [
                  'Calculateur de délais',
                  'Rien. Il fonctionne dans votre navigateur. Les heures que vous saisissez restent dans l’adresse de la page pour que vous puissiez copier le lien ; nous ne les recevons jamais.',
                  'Pour afficher vos délais.',
                ],
                [
                  'Mesure d’audience (Umami)',
                  'Les pages vues et des événements anonymes, comme « calculateur utilisé » ou « offre choisie », le site d’origine, le type de navigateur et d’appareil, et le pays. Votre adresse IP est utilisée brièvement pour compter les visiteurs uniques et estimer le pays ; elle n’est pas conservée dans les données de mesure. Aucun cookie.',
                  'Pour voir quelles pages aident les gens et quelles offres les intéressent.',
                ],
                [
                  'Formulaire Incident Kit',
                  'E-mail (obligatoire). Facultatif : entreprise, type de produit, textes applicables.',
                  'Pour vous envoyer le kit après confirmation de votre e-mail.',
                ],
                [
                  'Formulaire d’accès anticipé',
                  'E-mail (obligatoire). Réponses facultatives : ce dont vous avez besoin en premier, ce que vous livrez, la taille de l’entreprise, votre outil d’astreinte actuel, si vous vendez dans l’UE, les canaux d’alerte dont vous avez besoin, l’offre choisie, une note libre.',
                  'Pour vous inviter quand le produit sera prêt, et savoir quoi construire en premier.',
                ],
                [
                  'Vérification CRA (le chat dans le coin de la page)',
                  'E-mail (obligatoire), la description du produit et les réponses que vous saisissez, la réponse donnée par l’IA, le problème que vous citez à la fin, la page où vous l’avez utilisée et l’heure.',
                  'Pour répondre à la question de savoir si le CRA s’applique à votre produit, pour vous recontacter par e-mail une fois votre adresse confirmée, et pour décider quoi construire ensuite.',
                ],
                [
                  'Guide IA (le champ en haut de la page d’accueil)',
                  'Le problème que vous décrivez, la réponse donnée par l’IA, la page où vous l’avez utilisé et l’heure. Uniquement si vous demandez l’analyse complète : votre e-mail et l’analyse que nous envoyons.',
                  'Pour répondre à la question de savoir si Within24 convient à votre problème, pour vous envoyer par e-mail l’analyse complète que vous demandez, et pour décider quoi construire ensuite.',
                ],
                [
                  'Chat « Demandez à notre IA » (le bouton dans le coin de la page)',
                  'Les questions que vous saisissez, les réponses de l’IA, la page où vous l’avez utilisé, la langue du chat et l’heure. Ni e-mail ni nom.',
                  'Pour répondre à vos questions sur Within24 et décider de ce que nous construisons ensuite.',
                ],
                [
                  'Chat d’aide de l’application web (app.within24.app)',
                  'L’e-mail de votre compte et votre espace de travail, les messages que vous écrivez, les images que vous joignez (réenregistrées sans localisation, données d’appareil photo ni autres détails du fichier), les réponses de l’IA, la page d’où vous écrivez, la langue de l’application et l’heure.',
                  'Pour répondre à votre question, permettre à l’équipe de corriger ce que vous signalez et de vous répondre par e-mail, et décider quoi construire ensuite.',
                ],
                [
                  'IA sur les incidents (application web)',
                  'Lorsque vous utilisez l’IA sur les incidents (résumés d’alertes, brouillons de bilan, questions et réponses sur le tableau de l’incident) : le texte de l’alerte, la chronologie de l’incident et les notes de votre équipe sont envoyés à un modèle d’IA (Anthropic) pour rédiger le texte. Pour répondre à une question sur le tableau, le modèle peut aussi consulter les autres incidents de votre équipe (leurs alertes, chronologies, notes et bilans) et voir qui est d’astreinte. Pour les brouillons de bilan et le tableau, les noms des personnes sont d’abord remplacés par des étiquettes. Les adresses e-mail et les numéros de téléphone ne sont jamais envoyés.',
                  'Pour rédiger le résumé, le brouillon de bilan ou la réponse que vous avez demandés.',
                ],
                [
                  'Journal d’activité de l’application web (app.within24.app)',
                  'Les pages que vous ouvrez, ce que vous modifiez (par exemple « équipe créée » ou « import Opsgenie lancé »), si chaque étape a réussi, sa durée et un court message d’erreur, avec votre compte, votre espace de travail et l’heure. Aussi les erreurs rencontrées par votre navigateur dans l’application, et si les alertes qui vous sont envoyées ont été remises. Jamais ce que vous saisissez, vos clés d’API ni le texte des messages.',
                  'Pour trouver et corriger vite les problèmes, vous aider quand quelque chose échoue et voir où les gens bloquent.',
                ],
                [
                  'D’où vient votre inscription, et les premières étapes de votre espace (application web)',
                  'Quand vous appuyez sur « Commencer gratuitement » : la page et le bouton utilisés, le site qui vous a envoyé chez nous et les paramètres de campagne dans l’adresse (utm, identifiant de clic Google Ads), conservés avec votre nouvel espace. Pour chaque espace : la première fois qu’il a franchi chaque étape (comme « inscrit », « première alerte », « premier accusé de réception »), les pages de l’application qu’il a ouvertes et les jours d’utilisation. Jamais ce que vous saisissez.',
                  'Pour savoir quelles pages et annonces amènent des personnes qui utilisent vraiment Within24, et où les nouvelles équipes bloquent.',
                ],
                [
                  'Comment votre espace utilise Within24, et les notes de notre équipe à ce sujet (application web)',
                  'Chaque jour, des comptages pour votre espace : pages ouvertes, modifications, alertes, incidents, appels et accusés de réception, délai d’accusé de réception, erreurs. Pour aider notre équipe, un modèle d’IA (Anthropic) lit ces comptages avec vos réponses de configuration, l’origine de votre inscription, vos conversations dans le chat d’aide et, si vous avez utilisé le même e-mail sur notre site, votre vérification CRA, le guide IA et vos réponses d’accès anticipé, et rédige une courte note pour notre équipe : ce que vous êtes venu chercher, où vous avez bloqué et ce que nous pouvons faire pour vous. Nous ne gardons pas la note dans notre base de données. Une fois par semaine, les notes sur les quelques espaces qui ont le plus besoin d’aide vont dans le chat Telegram privé de notre équipe, avec le numéro de l’espace, sans votre e-mail ni votre nom. Les notes ne sont jamais montrées hors de notre équipe et ne décident jamais rien seules à votre sujet.',
                  'Pour voir quelles équipes ont besoin d’aide, vous écrire quand vous bloquez et décider quoi construire ensuite.',
                ],
                [
                  'Les deux formulaires',
                  'L’heure de votre inscription, le formulaire utilisé et la page d’où vous venez, la version du texte de consentement, et si vous avez demandé des nouvelles occasionnelles.',
                  'Pour prouver votre consentement et respecter vos choix.',
                ],
                [
                  'Google Ads (seulement si vous autorisez les cookies publicitaires)',
                  'Seulement après avoir cliqué sur « Autoriser » dans la bannière : la balise Google dépose des cookies publicitaires et indique à Google les pages que vous voyez, le clic sur une annonce qui vous a amené ici (le cas échéant), et le fait que vous avez cliqué sur « Commencer gratuitement » ou envoyé l’un de nos formulaires ou la vérification CRA, avec votre adresse IP et les données de votre navigateur. Nous n’envoyons jamais à Google votre e-mail, votre nom ni ce que vous saisissez. Si vous refusez, rien de Google ne se charge.',
                  'Pour savoir quelles annonces amènent des personnes qui s’inscrivent ou demandent un accès anticipé, et cesser de payer pour celles qui n’en amènent pas.',
                ],
                [
                  'Contrôle anti-robot (Cloudflare Turnstile)',
                  'Votre adresse IP, votre empreinte TLS et l’agent utilisateur de votre navigateur, traités par Cloudflare.',
                  'Pour tenir le spam à l’écart des formulaires.',
                ],
                [
                  'Hébergement (Cloudflare Pages)',
                  'Les données techniques de chaque requête, comme l’adresse IP et le navigateur, traitées par Cloudflare.',
                  'Pour diffuser le site et le protéger des attaques.',
                ],
              ],
            },
          },
          {
            p: 'Nous ne vendons pas vos données. Nous ne les utilisons à des fins publicitaires que comme le décrit la ligne Google Ads, et seulement avec votre consentement.',
          },
          {
            p: 'Pour réagir vite, notre équipe reçoit dans un chat Telegram privé des alertes d’erreur et de courts résumés, rédigés par l’IA, des conversations avec nos chats IA (chat d’aide, « Demandez à notre IA », guide IA et vérification CRA). Ils ne contiennent ni noms, ni adresses e-mail, ni numéros de téléphone, ni noms d’entreprise.',
          },
        ],
      },
      {
        heading: 'Bases légales',
        blocks: [
          {
            ul: [
              'Formulaires et e-mails : votre consentement (RGPD, article 6, paragraphe 1, point a), donné lorsque vous envoyez le formulaire et confirmez votre e-mail. Vous pouvez le retirer à tout moment avec le lien de désinscription présent dans chaque e-mail ou en nous écrivant.',
              'Vérification CRA : nous traitons ce que vous saisissez pour vous donner la réponse que vous demandez (RGPD, article 6, paragraphe 1, point b). Les e-mails après la vérification reposent sur votre consentement, donné lorsque vous confirmez votre adresse.',
              'Guide IA : nous traitons ce que vous saisissez, et votre e-mail lorsque vous demandez l’analyse complète, pour vous donner la réponse que vous demandez (RGPD, article 6, paragraphe 1, point b). Les e-mails d’accès anticipé reposent sur votre consentement, donné lorsque vous confirmez votre adresse.',
              'Chat « Demandez à notre IA » : nous traitons ce que vous saisissez pour vous donner la réponse demandée (article 6, paragraphe 1, point b) du RGPD).',
              'Chat d’aide de l’application web : nous traitons vos messages et vos images pour vous répondre et vous assister dans le service que vous utilisez (RGPD, article 6, paragraphe 1, point b).',
              'Journal d’activité de l’application web : notre intérêt légitime (article 6(1)(f) du RGPD) à faire fonctionner un service fiable et à corriger vite les erreurs. Vous pouvez vous y opposer à tout moment en nous écrivant.',
              'Origine de l’inscription et premières étapes de l’espace : notre intérêt légitime (article 6, paragraphe 1, point f) du RGPD) à savoir quelles pages et annonces aident et où les nouvelles équipes bloquent. Vous pouvez vous y opposer à tout moment en nous écrivant.',
              'Utilisation de votre espace et notes de notre équipe : notre intérêt légitime (article 6, paragraphe 1, point f) du RGPD) à aider nos clients à réussir et à construire ce dont ils ont besoin. Vous pouvez vous y opposer à tout moment en nous écrivant.',
              'Mesure d’audience, contrôle anti-robot et hébergement : notre intérêt légitime (RGPD, article 6, paragraphe 1, point f) à exploiter un site sûr et à savoir quelles pages sont utiles. Nous avons choisi une mesure d’audience sans cookies pour limiter l’atteinte à votre vie privée.',
              'Google Ads : votre consentement (RGPD, article 6, paragraphe 1, point a), donné avec « Autoriser » dans la bannière. Vous pouvez le retirer à tout moment avec « Paramètres des cookies » en bas de chaque page.',
            ],
          },
        ],
      },
      {
        heading: 'Prestataires',
        blocks: [
          {
            p: 'Ces prestataires traitent des données pour notre compte. Google ne reçoit des données que si vous autorisez les cookies publicitaires, et les utilise en tant que responsable distinct selon les [conditions de protection des données Google Ads](https://business.safety.google/adscontrollerterms/). Personne d’autre ne les reçoit.',
          },
          {
            table: {
              head: ['Prestataire', 'Ce qu’il fait', 'Où', 'Ses conditions'],
              rows: [
                [
                  'Brevo SAS',
                  'Conserve les inscriptions aux formulaires et envoie les e-mails de confirmation, du kit et de l’analyse',
                  'Société en France ; peut transférer des données vers les États-Unis et l’Inde',
                  '[Politique de confidentialité de Brevo](https://www.brevo.com/legal/privacypolicy/)',
                ],
                [
                  'Cloudflare, Inc.',
                  'Héberge le site (Pages) et effectue le contrôle anti-robot (Turnstile)',
                  'Réseau mondial ; société aux États-Unis',
                  '[Politique de confidentialité de Cloudflare](https://www.cloudflare.com/privacypolicy/), [Turnstile Privacy Addendum](https://www.cloudflare.com/turnstile-privacy-policy/)',
                ],
                [
                  'Anthropic, PBC',
                  'Rédige les réponses de la vérification CRA, du guide IA, du chat « Demandez à notre IA » et du chat d’aide de l’application web à partir de ce que vous saisissez et des images que vous joignez, ainsi que de courtes notes pour notre équipe sur l’utilisation d’un espace, ainsi que les résumés d’alertes, les brouillons de bilan et les réponses du tableau de l’IA sur les incidents (modèle d’IA)',
                  'Société aux États-Unis',
                  '[Politique de confidentialité d’Anthropic](https://www.anthropic.com/legal/privacy)',
                ],
                [
                  'Hetzner Online GmbH',
                  'Héberge notre serveur d’API et la base de données de la vérification CRA, du guide IA, du chat « Demandez à notre IA » et du chat d’aide',
                  'Société en Allemagne ; notre serveur est dans l’UE (Allemagne ou Finlande)',
                  '[Politique de confidentialité de Hetzner](https://www.hetzner.com/legal/privacy-policy/)',
                ],
                [
                  'Umami Software, Inc.',
                  'Mesure d’audience sans cookies',
                  'UE et États-Unis',
                  '[Politique de confidentialité d’Umami](https://umami.is/privacy)',
                ],
                [
                  'Google Ireland Limited',
                  'Mesure quelles annonces amènent des inscriptions (Google Ads), seulement si vous autorisez les cookies publicitaires',
                  'Société en Irlande ; Google peut traiter des données aux États-Unis',
                  '[Règles de confidentialité de Google](https://policies.google.com/privacy), [Comment Google utilise les données des sites](https://policies.google.com/technologies/partner-sites)',
                ],
              ],
            },
          },
        ],
      },
      {
        heading: 'Transferts hors de l’UE',
        blocks: [
          {
            p: 'Certains prestataires traitent des données aux États-Unis ou ailleurs hors de l’UE. Cloudflare s’appuie sur le cadre de protection des données UE–États-Unis (Data Privacy Framework) et, à défaut, sur les clauses contractuelles types de la Commission européenne. Pour Brevo, Anthropic et Umami, les garanties sont décrites dans leurs politiques de confidentialité et leurs conditions de traitement des données. Pour Google, les garanties sont décrites dans ses règles de confidentialité et les conditions de protection des données Google Ads.',
          },
        ],
      },
      {
        heading: 'Durée de conservation',
        blocks: [
          {
            ul: [
              'Inscriptions confirmées : jusqu’à votre désinscription ou votre demande de suppression. À la fermeture de la liste d’accès anticipé, nous supprimons les réponses dont nous n’avons plus besoin.',
              'Vérification CRA : ce que vous saisissez, les réponses et votre e-mail sont supprimés 24 mois après votre dernière utilisation de la vérification, ou plus tôt sur demande.',
              'Guide IA : ce que vous saisissez et les réponses sont supprimés 24 mois après votre question, ou plus tôt sur demande.',
              'Chat d’aide : vos messages, les réponses et les images jointes sont supprimés 24 mois après le dernier message de la conversation, ou plus tôt sur demande. Les images jamais envoyées sont supprimées au bout d’un jour.',
              'Journal d’activité : supprimé après 7 jours, et aussitôt si vous supprimez votre compte.',
              'Origine de l’inscription et premières étapes de l’espace : conservées tant que l’espace existe, supprimées avec lui.',
              'Comptages d’utilisation quotidiens de votre espace : conservés tant que l’espace existe, supprimés avec lui. Les notes IA ne sont pas gardées dans notre base de données ; celles envoyées au chat Telegram de notre équipe y restent.',
              'Chat « Demandez à notre IA » : vos questions et les réponses sont supprimées 24 mois après votre question, ou plus tôt si vous nous le demandez.',
              'Mesure d’audience : conservée sous forme de statistiques agrégées.',
              'Google Ads : les cookies de ce site expirent au bout de 90 jours au plus ; Google conserve les données publicitaires pendant les durées prévues dans ses propres conditions. Votre réponse dans la bannière cookies reste 6 mois dans votre navigateur, puis nous vous redemandons.',
              'Données d’hébergement et du contrôle anti-robot : conservées par Cloudflare pendant les durées prévues dans ses propres conditions.',
            ],
          },
        ],
      },
      {
        heading: 'Vos droits',
        blocks: [
          {
            p: 'Vous pouvez nous demander d’accéder aux données que nous détenons sur vous, de les rectifier, de les supprimer ou de les exporter. Vous pouvez aussi vous opposer à un traitement fondé sur notre intérêt légitime, ou retirer votre consentement à tout moment. Le retrait du consentement n’affecte pas les traitements effectués auparavant.',
          },
          {
            p: 'Écrivez à [hello@within24.app](mailto:hello@within24.app) ; nous répondons dans un délai d’un mois. Vous pouvez aussi introduire une réclamation auprès d’une autorité de protection des données, notamment dans le pays de l’UE où vous vivez ou travaillez, ou là où vous pensez que le problème s’est produit (RGPD, article 77).',
          },
        ],
      },
      {
        heading: 'Cookies',
        id: 'cookies',
        blocks: [
          {
            p: 'Within24 ne dépose aucun cookie propre. Ce n’est que si vous cliquez sur « Autoriser » dans la bannière que la balise Google se charge et dépose des cookies publicitaires comme _gcl_au, qui expirent au bout de 90 jours au plus ; Google peut aussi déposer des cookies sur ses propres domaines, listés dans les [informations de Google sur les cookies](https://business.safety.google/adscookies/). Si vous refusez, rien de Google ne se charge. Vous pouvez changer votre réponse à tout moment avec « Paramètres des cookies » en bas de chaque page. Le stockage local de votre navigateur conserve votre langue, votre réponse dans la bannière et les messages que vous avez fermés ; cela ne nous parvient jamais. L’outil de mesure d’audience fonctionne sans cookies. Lorsqu’un formulaire se charge, le contrôle anti-robot de Cloudflare peut déposer des cookies de sécurité strictement nécessaires, décrits dans la [liste des cookies de Cloudflare](https://developers.cloudflare.com/fundamentals/reference/policies-compliances/cloudflare-cookies/).',
          },
        ],
      },
      {
        heading: 'Modifications de cette politique',
        blocks: [
          {
            p: 'Lorsque nous changeons notre façon de traiter les données, nous mettons à jour cette page et sa date. Si un changement touche ce que vous avez accepté, nous vous écrivons avant qu’il ne s’applique.',
          },
        ],
      },
    ] as PrivacySection[],
  },
  legal: {
    title: 'Mentions légales',
    description: 'Qui exploite ce site et comment le contacter.',
    operator: 'Éditeur',
    companyGeneral: 'Une société privée immatriculée dans l’Union européenne',
    countryGeneral: 'Union européenne',
    country: 'Pays',
    email: 'E-mail',
    emailPending: 'communiqué une fois le domaine configuré',
    translationNote:
      'Ceci est une traduction. En cas de divergence avec la version anglaise, la version anglaise prévaut.',
  },
  calculator: {
    deadlineName: '{stage} {regime}',
    formHeading: 'Votre incident',
    resultHeading: 'Délais de notification',
    events: {
      legend: 'Que s’est-il passé ? Cochez chaque événement qui s’applique',
      hint: 'Vérifiez vous-même ces cases avant de vous fier au résultat.',
      labels: {
        'cra.actively_exploited_vulnerability':
          'CRA : vulnérabilité activement exploitée dans votre produit',
        'cra.severe_incident':
          'CRA : incident grave ayant un impact sur la sécurité de votre produit',
        'nis2.significant_incident': 'NIS2 : incident important',
        'gdpr.personal_data_breach': 'RGPD : violation de données à caractère personnel',
      },
    },
    helper: {
      summary: 'Vous ne savez pas quelles cases cocher ? Répondez à trois questions',
      cra: {
        legend:
          'Êtes-vous le fabricant d’un produit comportant des éléments numériques vendu dans l’UE, et ce produit est-il touché ?',
        no: 'Non',
        vulnerability: 'Oui : une vulnérabilité de ce produit est activement exploitée',
        incident: 'Oui : un incident grave a un impact sur sa sécurité',
        both: 'Oui : les deux',
      },
      nis2: {
        legend:
          'Votre organisation est-elle une entité essentielle ou importante au sens de NIS2, et s’agit-il d’un incident important ?',
        yes: 'Oui',
        no: 'Non',
      },
      gdpr: {
        legend:
          'L’incident implique-t-il une violation de données personnelles dont vous êtes responsable ?',
        yes: 'Oui',
        no: 'Non',
      },
      apply: 'Cocher les cases correspondantes',
      applied: 'Cases cochées d’après vos réponses. Vérifiez-les avant de vous fier au résultat.',
      appliedNone: 'Vos réponses ne correspondent à aucune case. Vérifiez vous-même.',
    },
    aware: {
      label: 'Pris connaissance le',
      readAs: 'Lu comme {utc}.',
      gap: 'Cette heure locale n’existe pas (passage à l’heure d’été). La lecture la plus tôt est utilisée : {utc}.',
      ambiguous:
        'Cette heure locale existe deux fois (passage à l’heure d’hiver). La plus tôt est utilisée : {utc}.',
      required: 'Indiquez quand vous avez pris connaissance de l’événement.',
      useNow: 'Mettre l’heure actuelle',
    },
    invalidDate: 'Saisissez une date et une heure complètes.',
    country: {
      label: 'Pays de notification',
      hint: 'Les délais comptés en mois utilisent l’heure de ce pays ({zone}).',
    },
    countryNames: {
      AT: 'Autriche',
      BE: 'Belgique',
      BG: 'Bulgarie',
      HR: 'Croatie',
      CY: 'Chypre',
      CZ: 'Tchéquie',
      DK: 'Danemark',
      EE: 'Estonie',
      FI: 'Finlande',
      FR: 'France',
      DE: 'Allemagne',
      GR: 'Grèce',
      HU: 'Hongrie',
      IE: 'Irlande',
      IT: 'Italie',
      LV: 'Lettonie',
      LT: 'Lituanie',
      LU: 'Luxembourg',
      MT: 'Malte',
      NL: 'Pays-Bas',
      PL: 'Pologne',
      PT: 'Portugal',
      RO: 'Roumanie',
      SK: 'Slovaquie',
      SI: 'Slovénie',
      ES: 'Espagne',
      SE: 'Suède',
    } as Record<string, string>,
    displayZone: {
      label: 'Afficher les heures en',
      hint: 'Change seulement l’affichage des heures, pas les délais.',
    },
    anchors: {
      fix_available_at: {
        label: 'Premier correctif ou mesure d’atténuation disponible le (facultatif)',
        hint: 'Pour le rapport final CRA. Laissez vide s’il n’y en a pas encore.',
      },
      notification_submitted_at: {
        label: 'Notification déposée le (facultatif)',
        hint: 'Pour le rapport final. Laissez vide si vous ne l’avez pas encore déposée.',
      },
    },
    fixBeforeAware:
      'Le correctif est antérieur au moment de la prise de connaissance. Vérifiez les deux heures : ce cas n’est pas encore couvert par les règles.',
    result: {
      exampleCaption: 'Exemple : connaissance prise le {time}.',
      liveCaption: 'Connaissance prise le {time}.',
      summary: '{country} (heure de l’autorité) · heures affichées en {zone}',
      change: 'Modifier',
      unverified:
        'Règles pas encore vérifiées par rapport au texte officiel. Vérifiez chaque délai par rapport à sa source avant de vous y fier.',
      noEvents: 'Cochez au moins un événement pour voir les délais.',
      noAware: 'Indiquez quand vous avez pris connaissance pour voir les délais.',
      columns: {
        deadline: 'Délai',
        due: 'Échéance',
        left: 'Temps restant',
        calendar: 'Calendrier',
      },
      dueAuthority: 'Heure de l’autorité ({country}) : {time}',
      dueUtc: 'UTC : {time}',
      source: 'Source',
      overdueBy: 'En retard de {time}',
      dueIn: 'Échéance dans {time}',
      pending: '—',
      waiting: {
        aware_at: 'En attente du moment de la prise de connaissance.',
        fix_available_at:
          'En attente d’un correctif ou d’une mesure d’atténuation. Indiquez quand le premier était disponible pour calculer ce délai.',
        notification_submitted_at:
          'En attente de la notification. Indiquez quand vous l’avez déposée pour calculer ce délai.',
      },
      downloadOne: 'Télécharger .ics',
      downloadOneLabel: 'Télécharger le délai « {deadline} » comme fichier de calendrier (.ics)',
      downloadAll: 'Télécharger tous les délais (.ics)',
      copyLink: 'Copier le lien vers ce calcul',
      copied: 'Lien copié.',
      copyFallback: 'Copiez ce lien',
      nowOverdue: 'Le délai « {deadline} » est maintenant dépassé.',
      noscript: 'Le calculateur a besoin de JavaScript. Le tableau montre un exemple.',
      linkInvalid: 'Certaines valeurs du lien n’ont pas pu être lues et ont été ignorées.',
      linkOtherRules:
        'Ce lien a été créé avec les règles {old}. Il est calculé avec les règles actuelles {current}.',
      errors: {
        unsupported_event:
          'L’un des événements choisis n’a pas de règles dans ce texte. Décochez-le pour voir les délais.',
        unknown_reporting_timezone:
          'Le fuseau horaire du pays de notification n’est pas connu de ce navigateur.',
        notification_submitted_before_aware_at:
          'La notification est antérieure au moment de la prise de connaissance. Vérifiez les deux heures.',
      },
    },
    timeline: {
      aware: 'Connaissance',
      now: 'Maintenant',
      later: 'plus tard',
      tick: '+{hours} h',
      lanes: {
        'cra.actively_exploited_vulnerability': 'CRA · vulnérabilité',
        'cra.severe_incident': 'CRA · incident grave',
        'nis2.significant_incident': 'NIS2',
        'gdpr.personal_data_breach': 'RGPD',
      },
      stages: {
        early_warning: 'Alerte précoce',
        notification: 'Notification',
        final_report: 'Rapport final',
      },
      waiting: {
        aware_at: 'en attente',
        fix_available_at: 'en attente : correctif',
        notification_submitted_at: 'en attente : notification',
      },
    },
    stages: {
      early_warning: 'alerte précoce',
      notification: 'notification',
      final_report: 'rapport final',
    },
    eventTypes: {
      actively_exploited_vulnerability: 'Vulnérabilité activement exploitée',
      severe_incident: 'Incident grave',
      significant_incident: 'Incident important',
      personal_data_breach: 'Violation de données personnelles',
    },
    ics: {
      summary: 'Délai : {deadline}',
      due: 'Échéance {reporting} (heure de l’autorité), {utc}.',
      source: 'Source : {url}',
      rules: 'Règles {version}.',
      disclaimer: 'Règles pas encore vérifiées par rapport au texte officiel.',
    },
  },
};
