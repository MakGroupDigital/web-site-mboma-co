// Fiches publiques : exemples illustratifs, sans résultats clients non documentés.
import { capabilities } from './capabilities.mjs';
const auditsAndDataScience = [
  {
    "slug": "audit-securite-informatique-kinshasa",
    "title": "Audit de sécurité informatique à Kinshasa",
    "description": "MboMa & Co. examine les accès, les protections et la préparation aux incidents à Kinshasa. Découvrez le périmètre, la méthode et les livrables.",
    "intro": "Un audit de sécurité informatique aide à savoir quelles informations protéger en priorité, où les contrôles sont insuffisants et quelles mesures traiter d’abord. MboMa & Co. accompagne à Kinshasa les entreprises et institutions qui souhaitent évaluer leur exposition, préparer une évolution technique ou faire le point après un changement d’organisation.",
    "sections": [
      {
        "title": "Périmètre : les contrôles qui protègent vos systèmes",
        "paragraphs": [
          "Selon le périmètre convenu, l’examen peut couvrir les identités et habilitations, notamment les comptes d’administration et les accès prestataires ; les postes, serveurs et services cloud ; le suivi des mises à jour et des configurations ; la journalisation, les alertes et les procédures d’incident.",
          "La disponibilité des sauvegardes est examinée ici sous l’angle de leur protection contre l’effacement, le vol ou l’accès non autorisé. L’organisation peut choisir un périmètre limité, par exemple la messagerie et les comptes sensibles, plutôt qu’un examen global."
        ]
      },
      {
        "title": "Méthode : examiner les preuves avant de recommander",
        "paragraphs": [
          "Les modalités de collecte, la conservation des pièces et la remise du rapport sont fixées avant la mission."
        ],
        "bullets": [
          "Définir le périmètre, les responsables, les accès nécessaires et les changements exclus.",
          "Examiner les documents, interroger les équipes et vérifier un échantillon de contrôles, en privilégiant les accès en lecture.",
          "Croiser les constats avec la criticité des activités et les informations disponibles. Distinguer un écart constaté d’un point non vérifié faute de preuve.",
          "Restituer les priorités aux responsables techniques et à la direction."
        ]
      },
      {
        "title": "Livrables : ce que vous pouvez utiliser après l’audit",
        "paragraphs": [
          "Un résumé pour la direction ; un rapport des constats afin de retrouver les preuves, le périmètre examiné, les limites et les conséquences possibles ; un plan de remédiation distinguant les mesures immédiates des chantiers de fond ; et des critères de vérification à reprendre après correction.",
          "Pour chaque action, le plan peut préciser un responsable à désigner et les dépendances à lever. Les correctifs ne sont pas inclus par défaut : leur mise en œuvre fait l’objet d’un accord distinct."
        ]
      },
      {
        "title": "Exemple fictif : les accès d’un prestataire",
        "paragraphs": [
          "Une entreprise confie l’entretien de plusieurs outils à un prestataire. L’équipe souhaite savoir qui peut encore intervenir et sous quelles conditions. L’audit examine les comptes concernés et la procédure de départ.",
          "Si les documents et configurations confirment qu’un accès n’est pas rattaché à un responsable, le rapport peut recommander de nommer un référent, de limiter les droits nécessaires et de fixer une date de revue. Avant toute modification, l’entreprise valide les besoins d’exploitation."
        ]
      }
    ],
    "faq": [
      {
        "q": "Faut-il arrêter les systèmes ?",
        "a": "La revue documentaire et les contrôles en lecture ne nécessitent généralement pas d’arrêt. Toute intervention susceptible d’affecter un service est hors périmètre tant qu’elle n’a pas été convenue."
      },
      {
        "q": "Est-ce une certification ?",
        "a": "Non. L’audit documente des constats sur un périmètre et à une date donnés ; il ne délivre ni label ni garantie d’absence de risque."
      },
      {
        "q": "Quelle différence avec un audit des systèmes informatiques ?",
        "a": "La sécurité examine la protection et la réponse aux incidents ; l’audit des systèmes examine en priorité leur fonctionnement, leur exploitation et la continuité d’activité."
      }
    ]
  },
  {
    "slug": "audit-systemes-informatiques-kinshasa",
    "title": "Audit des systèmes informatiques à Kinshasa",
    "description": "Cartographiez vos applications, vos infrastructures et vos dépendances avec MboMa & Co. à Kinshasa, puis priorisez les actions de continuité.",
    "intro": "Un système peut répondre aux besoins de l’entreprise aujourd’hui tout en restant difficile à maintenir demain : documentation incomplète, logiciels dont personne n’est clairement responsable, dépendance à un prestataire ou reprise mal préparée. L’audit des systèmes informatiques aide la direction et les équipes à établir un état des lieux et à décider dans quel ordre stabiliser ou moderniser l’existant.",
    "sections": [
      {
        "title": "Périmètre : fonctionnement, exploitation et continuité",
        "paragraphs": [
          "Nous commençons par les processus à préserver, comme la facturation, les opérations, le support ou l’accès aux dossiers. Selon le mandat, la revue couvre les applications et leurs interfaces, les équipements et l’hébergement, la documentation, la répartition des responsabilités, ou les contrats et modalités de support.",
          "Le volet continuité compare les besoins de reprise aux procédures et preuves disponibles : fréquence des sauvegardes, traces de restauration, priorités de redémarrage et personnes à mobiliser. Les dépenses récurrentes, les licences et la capacité peuvent aussi être examinées lorsque les pièces sont disponibles."
        ]
      },
      {
        "title": "Méthode : partir d’un processus métier",
        "paragraphs": [
          "Un exercice de reprise éventuel nécessite un accord sur le périmètre et les conditions du test."
        ],
        "bullets": [
          "Choisir avec l’organisation les activités critiques et les questions auxquelles l’audit doit répondre.",
          "Mener les entretiens et examiner les inventaires, schémas, contrats, incidents et procédures disponibles.",
          "Suivre un processus de bout en bout pour identifier les interfaces et les dépendances sensibles, puis valider les constats avec les responsables.",
          "Proposer plusieurs scénarios : stabiliser l’existant, simplifier un ensemble d’outils ou remplacer progressivement une application. Comparer ces options selon les coûts à estimer, les ressources, les contraintes et les conséquences d’une interruption."
        ]
      },
      {
        "title": "Livrables : une base de décision pour la direction et l’équipe IT",
        "paragraphs": [
          "Une cartographie des applications et dépendances ; une synthèse des points de fragilité et des éléments restés non vérifiables ; une feuille de route qui distingue les mesures immédiates des décisions d’investissement ; et, lorsque la continuité fait partie du mandat, un relevé des scénarios d’interruption et des procédures à documenter ou retester.",
          "Chaque recommandation est reliée à un problème métier, à ses prérequis et à une façon de vérifier le résultat."
        ]
      },
      {
        "title": "Exemple fictif : une facturation dépendante d’un poste",
        "paragraphs": [
          "Une entreprise utilise un logiciel de facturation dont l’export est enregistré sur un poste partagé. Le logiciel fonctionne, mais la direction veut savoir comment facturer si le poste est indisponible.",
          "L’audit relève le flux, les personnes habilitées, les étapes de sauvegarde et les solutions de secours. Si aucune restauration n’est documentée, la priorité proposée peut être de définir un mode opératoire et de faire valider un exercice dans un environnement de test avant d’envisager un remplacement du logiciel."
        ]
      }
    ],
    "faq": [
      {
        "q": "Un inventaire incomplet bloque-t-il l’audit ?",
        "a": "Non. Le périmètre peut commencer par un processus et les éléments disponibles ; les zones non couvertes sont signalées."
      },
      {
        "q": "Faut-il migrer vers le cloud ?",
        "a": "Pas nécessairement. Le choix dépend du fonctionnement actuel, des contraintes de continuité et des coûts, à comparer avant décision."
      },
      {
        "q": "Est-ce un audit de cybersécurité ?",
        "a": "Non. L’objet premier est la fiabilité du fonctionnement. Une analyse des accès et protections relève d’un périmètre de sécurité distinct, qui peut compléter cette mission."
      }
    ]
  },
  {
    "slug": "audit-interne-kinshasa",
    "title": "Audit interne et contrôle interne à Kinshasa",
    "description": "Évaluez vos contrôles, vos responsabilités et la traçabilité des décisions. MboMa & Co. vous remet un plan d’amélioration priorisé.",
    "intro": "Une dépense a été validée, mais personne ne retrouve la pièce justificative. Une même personne crée un fournisseur et approuve son paiement. Ces difficultés ne sont pas toujours visibles dans les procédures écrites. MboMa & Co. accompagne les entreprises et les organisations à Kinshasa qui veulent comprendre où leurs contrôles fonctionnent, où ils sont contournés et lesquels méritent d’être renforcés.",
    "sections": [
      {
        "title": "Périmètre : les contrôles qui protègent les décisions",
        "paragraphs": [
          "Nous définissons avec votre direction les activités à examiner : achats, dépenses, gestion des accès, délégations ou suivi des engagements. Le périmètre précise les entités, la période, les responsables à rencontrer et les documents nécessaires. L’audit porte sur le fonctionnement des contrôles ; il ne remplace ni un commissariat aux comptes ni une certification."
        ],
        "bullets": [
          "Séparation entre demande, validation, exécution et vérification.",
          "Seuils d’autorisation, délégations et traitement des exceptions.",
          "Pièces justificatives, traçabilité des décisions et suivi des actions correctives."
        ]
      },
      {
        "title": "Méthode : suivre un dossier réel de bout en bout",
        "paragraphs": [
          "Nous commençons par lire les procédures et interroger les personnes qui les appliquent. Ensemble, nous identifions les points de décision et les preuves qu’un contrôle a bien eu lieu. Nous examinons ensuite un échantillon convenu de dossiers récents pour comparer les règles écrites à la pratique.",
          "Les constats distinguent ce qui est documenté, ce qui manque et ce qui ne peut pas être vérifié. Avant de finaliser le rapport, nous partageons les observations avec les responsables concernés pour valider les faits, préciser les exceptions et identifier les contraintes de mise en œuvre."
        ]
      },
      {
        "title": "Livrables : savoir quoi changer et dans quel ordre",
        "paragraphs": [
          "La direction reçoit une synthèse des risques et un dossier de travail exploitable par les équipes. Chaque recommandation indique le problème, l’action proposée, la fonction responsable et une preuve attendue pour vérifier la mise en œuvre."
        ],
        "bullets": [
          "Cartographie des contrôles examinés et des pièces attendues.",
          "Constats classés par impact, avec limites de l’échantillon.",
          "Plan d’action distinguant les corrections rapides et les changements à préparer."
        ]
      },
      {
        "title": "Exemple fictif : valider les achats urgents",
        "paragraphs": [
          "Dans une organisation, les achats urgents sont approuvés par téléphone et les pièces arrivent après le paiement. Un contrôle simple pourrait définir un seuil, nommer le valideur et imposer un registre des exceptions. L’équipe pourrait ensuite examiner quelques dossiers du mois suivant pour vérifier que les justificatifs et la validation sont retrouvables."
        ]
      }
    ],
    "faq": [
      {
        "q": "L’audit peut-il porter sur un seul processus ?",
        "a": "Oui. On peut commencer par les achats ou la gestion des accès, puis étendre le périmètre si les premiers constats le justifient."
      },
      {
        "q": "L’audit certifie-t-il les comptes ou la conformité ?",
        "a": "Non. Il documente les contrôles examinés, leurs limites et les améliorations proposées. Il ne délivre pas d’opinion sur les comptes ni de certificat de conformité."
      },
      {
        "q": "Que faut-il préparer ?",
        "a": "Les procédures disponibles, les rôles et délégations, et quelques dossiers représentatifs. Nous validons le jeu de pièces utile avant de demander des accès ou des documents supplémentaires."
      }
    ]
  },
  {
    "slug": "audit-processus-travail-kinshasa",
    "title": "Audit des processus de travail à Kinshasa",
    "description": "Repérez les attentes, doubles saisies et transferts mal définis. Cartographiez le travail réel et simplifiez vos processus avec MboMa & Co.",
    "intro": "Un dossier passe de service en service et personne ne sait qui doit répondre. Un client transmet deux fois les mêmes informations parce que chaque équipe utilise son propre fichier. Notre audit des processus aide les organisations à Kinshasa à comprendre le parcours réel du travail et à le rendre plus simple, sans surveiller les salariés.",
    "sections": [
      {
        "title": "Périmètre : de la demande au résultat",
        "paragraphs": [
          "Nous choisissons un parcours concret : traitement d’une demande client, validation d’un achat, préparation d’un dossier ou gestion d’un incident. Le début, la fin, les équipes concernées et les cas particuliers sont définis au départ. L’analyse se concentre sur les étapes, les outils et les responsabilités, pas sur une notation individuelle."
        ],
        "bullets": [
          "Entrées nécessaires et critères pour déclarer un dossier complet.",
          "Rôles de décision, de traitement, d’appui et de coordination.",
          "Points de passage : informations transmises, délais et règles de relance."
        ]
      },
      {
        "title": "Méthode : reconstruire le travail tel qu’il se fait",
        "paragraphs": [
          "Nous rencontrons les personnes qui reçoivent, préparent, valident et transmettent les demandes. Sur quelques dossiers représentatifs convenus avec vous, nous observons ce qui se passe réellement : attentes, retours pour correction, doubles saisies et passages entre outils. Quand les traces sont suffisantes, nous distinguons temps de traitement et temps d’attente ; sinon, nous indiquons clairement les limites de la mesure.",
          "L’équipe valide ensuite la carte du processus et les causes à traiter. Certaines améliorations relèvent d’une règle écrite ou d’un formulaire commun ; d’autres justifient un outil. On privilégie le changement le plus simple qui résout le problème observé."
        ]
      },
      {
        "title": "Livrables : une façon de travailler testable",
        "paragraphs": [
          "Vous recevez la carte du parcours actuel, la version cible et un plan d’essai. Celui-ci précise ce qu’on change d’abord, pour quelle équipe et comment constater que le problème a diminué."
        ],
        "bullets": [
          "Carte des étapes et des transferts entre équipes, avec les points de blocage.",
          "Règles de prise en charge, d’escalade et de traitement des exceptions.",
          "Quelques indicateurs utiles, par exemple le délai du dossier complet ou le taux de dossiers retournés pour information manquante."
        ]
      },
      {
        "title": "Exemple fictif : traiter les demandes entrantes",
        "paragraphs": [
          "Un cabinet reçoit des demandes par e-mail et WhatsApp, puis les ressaisit dans deux fichiers. Le parcours cible prévoit un registre commun, un responsable de tri par jour et un statut indiquant clairement si la demande attend une pièce ou une décision. Un essai limité à une équipe permet de comparer les dossiers retournés avant et après le changement."
        ]
      }
    ],
    "faq": [
      {
        "q": "Faut-il acheter un logiciel avant l’audit ?",
        "a": "Non. Les premiers changements peuvent reposer sur les outils existants. Un achat est envisagé seulement si le besoin et les limites des outils actuels sont établis."
      },
      {
        "q": "L’audit mesure-t-il la performance individuelle ?",
        "a": "Non. Il examine le flux, les responsabilités et les contraintes de travail, sans surveillance continue ni classement des salariés."
      },
      {
        "q": "Peut-on commencer par un atelier ?",
        "a": "Oui, si le parcours est suffisamment ciblé. L’atelier sert à définir le périmètre et les dossiers utiles ; la durée du diagnostic dépend ensuite des équipes et de la disponibilité des traces."
      }
    ]
  },
  {
    "slug": "audit-infrastructure-cloud-kinshasa",
    "title": "Audit de l’infrastructure cloud à Kinshasa",
    "description": "Cartographiez votre infrastructure cloud, expliquez les coûts et vérifiez les sauvegardes avec un plan d’action adapté à vos services critiques.",
    "intro": "Votre facture cloud augmente sans qu’une équipe sache pourquoi. Une sauvegarde est affichée comme réussie, mais personne n’a vérifié qu’elle permet de restaurer le service. MboMa & Co. accompagne les organisations à Kinshasa pour clarifier leur architecture, leurs dépenses et leur capacité à reprendre le travail après un incident.",
    "sections": [
      {
        "title": "Périmètre : les services critiques et leurs dépendances",
        "paragraphs": [
          "L’audit peut couvrir un compte, un projet ou un service précis. Nous recensons avec vos équipes les applications, les bases de données, le stockage, les dépendances externes et les responsabilités d’exploitation. Pour chaque service critique, nous distinguons l’interruption admissible et la quantité de données que l’organisation peut accepter de perdre, puis comparons ces besoins à ce qui est configuré."
        ],
        "bullets": [
          "Architecture actuelle : environnements, dépendances, accès d’administration et supervision.",
          "Coûts : principales lignes de facturation, variations, transfert de données et ressources sans responsable identifié.",
          "Sauvegardes : fréquence, conservation, emplacement, périmètre et preuve d’une restauration récente."
        ]
      },
      {
        "title": "Méthode : observer sans modifier l’environnement",
        "paragraphs": [
          "Nous commençons avec un schéma existant, les dernières factures et des exports de configuration. Si un accès à la console est nécessaire, il est limité à la lecture et réduit au périmètre convenu. Nous rapprochons ensuite la facturation de l’usage et vérifions si les pratiques documentées correspondent à la configuration observée.",
          "Nous séparons les constats vérifiés de ce qui nécessite un essai. Aucun arrêt, changement de droits, redimensionnement ou effacement de sauvegarde n’est effectué pendant le diagnostic. Un essai de restauration, s’il est utile, se prépare avec votre accord dans un environnement isolé, sans écraser les données actives."
        ]
      },
      {
        "title": "Livrables : des décisions chiffrées quand les données le permettent",
        "paragraphs": [
          "Le dossier final explique les dépendances, les risques et les pistes d’optimisation. Les économies éventuelles sont présentées comme des estimations avec hypothèses, et non comme des montants garantis."
        ],
        "bullets": [
          "Schéma de l’architecture et inventaire des services liés au périmètre.",
          "Ventilation des coûts vérifiables et recommandations classées par effort et effet attendu.",
          "Plan de sauvegarde et de restauration, avec points non vérifiés et scénario de validation."
        ]
      },
      {
        "title": "Exemple fictif : stocker et restaurer les dossiers clients",
        "paragraphs": [
          "Une application métier conserve ses pièces jointes dans un stockage cloud. La facture augmente et l’équipe ignore si les documents sont compris dans les sauvegardes de la base. On vérifie séparément la conservation des fichiers et les données qui les référencent. Un test isolé peut ensuite rétablir un dossier fictif et mesurer le temps requis, avant de décider s’il faut adapter la conservation ou la procédure de reprise."
        ]
      }
    ],
    "faq": [
      {
        "q": "Faut-il migrer vers un autre fournisseur ?",
        "a": "Non. L’audit peut mener à des corrections dans l’environnement actuel. Une migration ne se justifie que si ses coûts et risques sont comparés au bénéfice attendu."
      },
      {
        "q": "Une sauvegarde réussie suffit-elle ?",
        "a": "Elle montre qu’une tâche s’est exécutée. Pour savoir si le service peut repartir, il faut aussi vérifier le périmètre couvert et la restauration dans les conditions convenues."
      },
      {
        "q": "Quels éléments prévoir pour commencer ?",
        "a": "Des factures récentes, un schéma si vous en avez un, la liste des applications critiques et les règles de sauvegarde. Aucun mot de passe ne doit être envoyé par e-mail ou messagerie."
      }
    ]
  },
  {
    "slug": "audit-donnees-kinshasa",
    "title": "Audit des données à Kinshasa",
    "description": "Vérifiez la qualité de vos données, comprenez l’origine des écarts et fixez les corrections prioritaires avec MboMa & Co.",
    "intro": "Deux services utilisent le même indicateur, mais leurs tableaux de bord donnent des chiffres différents. Avant d’acheter un outil ou de refaire vos rapports, il faut comprendre d’où viennent les données et comment elles sont transformées. MboMa & Co. examine ce parcours avec vos équipes, des fichiers sources jusqu’aux chiffres utilisés pour décider.",
    "sections": [
      {
        "title": "Ce que nous examinons",
        "paragraphs": [
          "Nous partons d’un processus délimité, par exemple la facturation, les stocks ou le suivi commercial. Nous retenons avec vous les fichiers, exports, bases et rapports nécessaires. Le périmètre précise les périodes, les champs utiles, les responsables et les conditions d’accès. Les données non indispensables restent hors de l’audit.",
          "Les contrôles portent sur les doublons, valeurs manquantes, formats, mises à jour et rapprochements entre systèmes. Nous vérifions aussi les définitions : une vente peut désigner une commande validée, une facture émise ou un paiement encaissé. Un écart n’est pas forcément une erreur ; il peut provenir de règles métier différentes ou de périodes qui ne se recouvrent pas."
        ]
      },
      {
        "title": "Notre méthode",
        "paragraphs": [
          "Nous commençons par des entretiens avec les équipes qui produisent et utilisent les chiffres. Ensuite, nous traçons les sources et les transformations, puis réalisons des contrôles reproductibles sur un échantillon ou sur l’ensemble défini. Par défaut, nous privilégions un accès en lecture ou une copie de travail convenue ; l’audit n’altère pas la production.",
          "Chaque constat est discuté avec les responsables concernés. Nous distinguons les écarts confirmés, les hypothèses à vérifier et les limites du contrôle. Les recommandations sont classées selon leurs effets sur le travail quotidien et l’effort nécessaire pour les mettre en œuvre."
        ]
      },
      {
        "title": "Ce que vous recevez",
        "paragraphs": [
          "La restitution présente les écarts qui comptent pour vos décisions et les points qui restent à vérifier. Les équipes techniques disposent de règles de contrôle et d’exemples suffisants pour reproduire les constats, sans exposer inutilement les données examinées."
        ],
        "bullets": [
          "Une carte des sources et des étapes qui produisent les indicateurs.",
          "Un registre des anomalies et les règles de contrôle associées.",
          "Un plan de correction indiquant les priorités, les responsables proposés et la manière de vérifier les améliorations."
        ]
      },
      {
        "title": "Exemple fictif : stocks et ventes",
        "paragraphs": [
          "Un distributeur de Kinshasa voit des écarts entre son rapport commercial et son stock. Nous vérifions comment les retours et les transferts entre dépôts sont enregistrés, puis rapprochons un ensemble de mouvements et de factures. Si les retours sont déduits des ventes mais pas réintégrés au stock, la recommandation précise où corriger la règle et comment tester le prochain rapprochement."
        ]
      }
    ],
    "faq": [
      {
        "q": "Faut-il avoir un ERP ?",
        "a": "Non. Des classeurs et des exports peuvent suffire pour commencer, s’ils couvrent le processus examiné et si leurs limites sont documentées."
      },
      {
        "q": "La correction est-elle comprise ?",
        "a": "L’audit identifie et documente les corrections. Leur exécution, l’automatisation des contrôles et le suivi récurrent peuvent faire l’objet d’un périmètre séparé."
      }
    ]
  },
  {
    "slug": "data-science-rdc",
    "title": "Data science pour les entreprises en RDC",
    "description": "Transformez une question métier en analyse ou modèle testé, avec des critères de validation clairs et un plan de mise en service.",
    "intro": "Quels articles commander pour le mois prochain ? Quels dossiers traiter en priorité ? MboMa & Co. accompagne les équipes qui veulent utiliser leurs données pour répondre à une question concrète. Le travail peut aboutir à une règle de décision, une analyse statistique ou un modèle de prévision. Le choix dépend de l’usage et des preuves disponibles, pas du nom de la technologie.",
    "sections": [
      {
        "title": "Partir de la décision à prendre",
        "paragraphs": [
          "Nous définissons avec les équipes la décision à améliorer, la personne qui l’utilisera et le moment où la réponse est attendue. Nous fixons un indicateur pertinent et un seuil d’acceptation avant d’entraîner un modèle. Par exemple, une hausse des faux positifs peut être acceptable pour une première revue manuelle, mais pas si le résultat déclenche automatiquement une action coûteuse.",
          "Nous vérifions ensuite que les données nécessaires existent au moment de décider et que les équipes ont le droit de les utiliser pour ce projet. Le contrôle de qualité est ciblé sur le modèle ou l’analyse : il ne remplace pas un audit transverse du patrimoine de données."
        ]
      },
      {
        "title": "Construire et vérifier",
        "paragraphs": [
          "Nous préparons les données et établissons une référence simple, comme la moyenne des périodes précédentes. Nous comparons les approches sur des données gardées de côté, si possible dans l’ordre chronologique lorsque le cas s’y prête. Ce dispositif aide à repérer un modèle qui semble performant parce qu’il a, en pratique, profité d’informations indisponibles au moment de la décision.",
          "Nous regardons les erreurs par période ou par segment, pas seulement la moyenne. Si les résultats sont trop fragiles, nous expliquons pourquoi et proposons une étape utile : améliorer la collecte, restreindre le cas d’usage ou conserver la règle simple. Un pilote n’implique pas automatiquement une mise en production."
        ]
      },
      {
        "title": "Préparer la mise en service",
        "paragraphs": [
          "Si le pilote est validé, nous définissons comment les résultats entrent dans le travail quotidien : fichier, tableau de bord ou intégration à un outil existant. Le plan précise qui supervise les sorties, comment signaler une erreur, quand recalculer les résultats et comment revenir à la méthode précédente en cas de problème."
        ],
        "bullets": [
          "Une fiche de cadrage : décision, sources, critères et limites.",
          "Un prototype ou une analyse reproductible, selon le périmètre.",
          "Un rapport de validation et un plan de mise en service et de suivi."
        ]
      },
      {
        "title": "Exemple fictif : prévision des réapprovisionnements",
        "paragraphs": [
          "Un grossiste souhaite anticiper les commandes par dépôt. Nous comparons une moyenne mobile à une prévision tenant compte de la saisonnalité. Nous séparons les périodes d’entraînement et de test et regardons les erreurs sur les articles dont la rupture gêne le plus les équipes. Le responsable conserve la validation finale et peut corriger les quantités proposées avant de commander."
        ]
      }
    ],
    "faq": [
      {
        "q": "Est-ce forcément de l’intelligence artificielle ?",
        "a": "Non. Si une règle simple répond au besoin et se contrôle plus facilement, nous la privilégions."
      },
      {
        "q": "Le modèle peut-il décider à la place de l’équipe ?",
        "a": "Par défaut, il aide l’équipe à décider. Toute automatisation d’une décision doit être cadrée, validée et suivie séparément."
      }
    ]
  },
  {
    "slug": "audit-conformite-donnees-kinshasa",
    "title": "Audit de conformité des données à Kinshasa",
    "description": "Cartographiez les traitements de données personnelles, évaluez les pratiques de protection et préparez les corrections à prioriser.",
    "intro": "Une organisation peut collecter des données personnelles dans un formulaire, les transférer vers un outil de gestion puis les partager avec un prestataire sans disposer d’une vue d’ensemble. MboMa & Co. aide les équipes à documenter ce parcours et à vérifier les mesures opérationnelles de protection retenues dans le mandat. La mission produit des constats et un plan de correction ; elle ne constitue ni un avis juridique ni une certification.",
    "sections": [
      {
        "title": "Un périmètre convenu avant l’intervention",
        "paragraphs": [
          "Le contrat précise les entités, traitements, sites, outils, prestataires et périodes inclus. Il fixe aussi les interlocuteurs, les documents attendus, la méthode d’échantillonnage et les règles de manipulation, de restitution et de conservation des éléments examinés. Nous ne consultons que ce qui est nécessaire à la mission. Les accès en lecture, les informations masquées et les jeux de test sont privilégiés lorsque le contrôle le permet.",
          "Nous fixons le référentiel de travail avec vous. Votre conseil juridique garde la responsabilité de qualifier les obligations applicables, d’interpréter les textes et de trancher les points de droit. Nous examinons le fonctionnement observable à partir des critères convenus, sans élargir la mission à d’autres systèmes ou services sans accord."
        ]
      },
      {
        "title": "Comment nous menons la revue",
        "paragraphs": [
          "Nous recensons les traitements et cartographions les flux : source, finalité déclarée, destinataires, hébergement, accès internes et étapes de conservation ou de suppression. Nous comparons ensuite les procédures écrites aux pratiques, à partir d’entretiens et d’éléments vérifiables. Les accès, les exports, les journaux, les règles de conservation et le processus de gestion des incidents peuvent faire partie du périmètre.",
          "Chaque entrée distingue un constat vérifié, une preuve manquante ou une question à soumettre à votre conseil. Les contrôles intrusifs, tests d’intrusion et modifications des systèmes ne font pas partie de cette revue sans mandat distinct. La conclusion est limitée aux éléments effectivement examinés."
        ]
      },
      {
        "title": "Ce que vous recevez",
        "paragraphs": [
          "Nous restituons une carte des traitements examinés, un registre des écarts et des éléments de preuve, ainsi qu’un plan d’action hiérarchisé. Chaque action indique une priorité proposée, une équipe responsable et un moyen de vérifier que le changement a bien été mis en œuvre."
        ],
        "bullets": [
          "Cartographie des flux et inventaire des prestataires concernés.",
          "Constats, limites de vérification et points à faire valider juridiquement.",
          "Actions opérationnelles pour mieux maîtriser les accès, les transferts et la conservation."
        ]
      },
      {
        "title": "Exemple fictif : dossiers de candidature",
        "paragraphs": [
          "Une entreprise de Kinshasa reçoit les candidatures par formulaire, puis les transmet par courriel à plusieurs équipes. Nous relevons les copies de travail, vérifions qui peut y accéder et comparons leur suppression réelle à la procédure interne. Les actions peuvent inclure un espace partagé à accès restreint et une règle de purge contrôlable. La durée appropriée reste à valider par l’entreprise et son conseil."
        ]
      }
    ],
    "faq": [
      {
        "q": "L’audit garantit-il la conformité ?",
        "a": "Non. Il documente les pratiques et les écarts observés sur un périmètre donné, sans certification ni conclusion juridique."
      },
      {
        "q": "Faut-il transmettre toute la base ?",
        "a": "Non. Un échantillon masqué ou des preuves techniques peuvent suffire pour de nombreux contrôles. Les exceptions sont convenues au cadrage."
      }
    ]
  }
];
export const servicePages = [...auditsAndDataScience, ...capabilities];
