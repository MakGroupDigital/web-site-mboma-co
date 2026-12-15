// Fiches de service. Les mises en situation sont illustratives.
export const capabilities = [
  {
    "slug": "gouvernance-des-donnees-rdc",
    "title": "Gouvernance des données en RDC",
    "description": "Attribuez les responsabilités, harmonisez les indicateurs et maîtrisez la qualité, les accès et le cycle de vie des données.",
    "intro": "Lorsque deux directions publient des chiffres différents, nous vérifions ce que chacune mesure, avec quelle source et sur quelle période. La gouvernance fixe ensuite les définitions communes, désigne qui les tient à jour et détermine qui tranche en cas d’écart. Elle s’adresse aux organisations qui doivent partager des données fiables entre plusieurs équipes, sites ou partenaires.",
    "sections": [
      {
        "title": "Comment nous travaillons",
        "paragraphs": [
          "Nous suivons les flux sur un périmètre concret, des achats au suivi des bénéficiaires. Pour les champs critiques, nous définissons des contrôles vérifiables : identifiant unique, date obligatoire ou rapprochement entre deux registres. Les règles couvrent les accès, les échanges et la conservation, selon la sensibilité des informations et les obligations applicables."
        ]
      },
      {
        "title": "Livrables et décisions à prendre",
        "paragraphs": [
          "La mission peut livrer une cartographie des sources, un dictionnaire de données, une matrice des accès et responsabilités ainsi qu’un tableau de qualité. Chaque anomalie a un responsable, un délai et une voie d’arbitrage. Un pilote permet de vérifier que les règles s’appliquent réellement avant de les étendre."
        ]
      },
      {
        "title": "Définir des règles adaptées au type de donnée",
        "paragraphs": [
          "Nous distinguons un référentiel d’identité, un indicateur analytique et une pièce justificative. Le référentiel exige de traiter les doublons et de documenter le rapprochement. L’indicateur doit garder les mêmes règles d’une période à l’autre. La pièce justificative exige surtout des accès limités et une durée adaptée. Une règle unique appliquée à tous ces objets peut créer des erreurs ou alourdir les opérations."
        ]
      },
      {
        "title": "Points à vérifier",
        "paragraphs": [],
        "bullets": [
          "Inventorier les jeux de données utilisés dans une décision récurrente et documenter la source qui fait foi.",
          "Désigner, pour chaque indicateur critique, le métier qui valide sa définition et l’équipe qui corrige sa source.",
          "Tester un signalement réel de bout en bout, de sa découverte à la confirmation de correction."
        ]
      },
      {
        "title": "Cas d’usage illustratif",
        "paragraphs": [
          "Une organisation à Kinshasa consolide des listes de plusieurs provinces. Avant d’acheter un nouveau logiciel, elle décide ce qu’est un dossier actif, identifie les doublons et confie les cas ambigus à une équipe nommée."
        ]
      }
    ],
    "faq": [
      {
        "q": "Faut-il changer nos outils ?",
        "a": "Non. Les règles et contrôles peuvent d’abord s’appliquer aux outils existants."
      },
      {
        "q": "Quelle différence avec un audit des données ?",
        "a": "L’audit constate et priorise les défauts ; la gouvernance fixe les règles et responsabilités pour les corriger et les prévenir."
      }
    ]
  },
  {
    "slug": "interoperabilite-rdc",
    "title": "Interopérabilité des systèmes d’information en RDC",
    "description": "Reliez applications, registres et plateformes sans ressaisie, avec des échanges documentés et testables.",
    "intro": "Une équipe valide un dossier dans un portail et une autre ressaisit les mêmes données. Pour éviter les écarts, les systèmes doivent non seulement se connecter, mais reconnaître un identifiant commun et partager les définitions des statuts. Il faut également savoir quel registre fait foi lorsque les deux outils se contredisent.",
    "sections": [
      {
        "title": "Comment nous travaillons",
        "paragraphs": [
          "Nous recensons les destinataires, la fréquence, les volumes et les restrictions de partage. API, événements ou fichiers structurés sont comparés selon la rapidité requise, la fiabilité de la connexion et les capacités des équipes. Un contrat d’interface fixe les formats, les droits, les codes d’erreur et la reprise après interruption."
        ]
      },
      {
        "title": "Livrables et décisions à prendre",
        "paragraphs": [
          "Vous pouvez recevoir une carte des flux, un modèle commun, des spécifications versionnées, des jeux d’essai fictifs et un guide de supervision. Les tests couvrent les doublons, les données invalides, l’interruption d’un partenaire et la remontée des écarts, pas seulement le cas nominal."
        ]
      },
      {
        "title": "Accueillir de nouveaux partenaires sans casser les flux",
        "paragraphs": [
          "Les interfaces évoluent. Pour éviter qu’une nouvelle version bloque les autres équipes, nous précisons les changements compatibles, la période de transition et le traitement des champs inconnus. Un partenaire doit pouvoir intégrer le flux à partir d’exemples publics ou synthétiques, sans recevoir un accès à la production. Le suivi vérifie aussi l’écart entre les messages envoyés, acceptés et effectivement traités."
        ]
      },
      {
        "title": "Points à vérifier",
        "paragraphs": [],
        "bullets": [
          "Établir un contrat de données avant de brancher une nouvelle source : identifiants, unités et valeurs admises.",
          "Documenter comment un message en double ou un changement de schéma sera traité par chaque partenaire.",
          "Vérifier que la supervision détecte les fichiers ou événements absents, sans confondre absence et valeur zéro."
        ]
      },
      {
        "title": "Cas d’usage illustratif",
        "paragraphs": [
          "Un portail transmet le numéro et le statut d’une demande, sans communiquer la pièce d’identité. Si la connexion est coupée, le renvoi du même message met à jour le dossier au lieu d’en créer un autre."
        ]
      }
    ],
    "faq": [
      {
        "q": "Peut-on démarrer sans API ?",
        "a": "Oui, avec des fichiers structurés ou une file d’échanges, si les délais et contrôles sont compatibles avec le besoin."
      },
      {
        "q": "Faut-il partager toute la base ?",
        "a": "Non. Seuls les champs nécessaires au service sont échangés avec les destinataires autorisés."
      }
    ]
  },
  {
    "slug": "digitalisation-processus-institutionnels-rdc",
    "title": "Digitalisation des processus étatiques et institutionnels en RDC",
    "description": "Simplifiez les démarches, numérisez les circuits administratifs et mesurez les délais de traitement.",
    "intro": "Un formulaire mis en ligne ne simplifie pas une démarche qui oblige encore à fournir les mêmes pièces à plusieurs administrations. Nous cartographions les étapes de la demande jusqu’à la décision, son envoi et son archivage. Les règles d’admissibilité et les contrôles indispensables sont distingués des habitudes qui génèrent des files ou des dossiers bloqués.",
    "sections": [
      {
        "title": "Comment nous travaillons",
        "paragraphs": [
          "Les agents et les usagers essaient un prototype sur des cas simples mais aussi incomplets, refusés ou hors délai. Nous testons la version mobile, la continuité en cas de coupure et le guichet assisté. Le périmètre de signature, les accès par rôle et les règles de reprise sont validés avant une ouverture progressive."
        ]
      },
      {
        "title": "Livrables et décisions à prendre",
        "paragraphs": [
          "Le dossier peut réunir la carte des parcours actuel et cible, les spécifications, une matrice des habilitations et un plan de reprise et de formation. Pour mesurer l’amélioration, on choisit le délai médian, la part de dossiers retournés ou le temps passé par les agents aux tâches répétitives."
        ]
      },
      {
        "title": "Organiser la valeur probante et le suivi des décisions",
        "paragraphs": [
          "Les accusés de réception, validations et notifications doivent avoir un statut clair. Le dossier de conception indique ce qu’une trace permet de prouver et sur quel journal l’agent peut s’appuyer. Les signatures et obligations d’archivage éventuelles sont confirmées avec les responsables compétents. Les utilisateurs ne devraient pas avoir à déduire la décision finale de plusieurs messages contradictoires."
        ]
      },
      {
        "title": "Points à vérifier",
        "paragraphs": [],
        "bullets": [
          "Identifier les décisions qui nécessitent encore une intervention d’agent et celles qui peuvent être automatisées.",
          "Tester avec les agents la remise d’un dossier au prochain service et avec les usagers la correction d’une pièce.",
          "Fixer une période de coexistence du papier et du numérique et décider à quelles conditions elle prend fin."
        ]
      },
      {
        "title": "Cas d’usage illustratif",
        "paragraphs": [
          "Un service instructeur remet un récépissé traçable. L’usager peut remplacer une pièce invalide sans recommencer. Les agents distinguent les dossiers qui attendent une pièce de ceux qui attendent une décision."
        ]
      }
    ],
    "faq": [
      {
        "q": "Peut-on commencer par une démarche ?",
        "a": "Oui. Choisir une procédure fréquente et bien délimitée aide à mesurer le résultat avant d’étendre le modèle."
      },
      {
        "q": "Les guichets doivent-ils fermer ?",
        "a": "Non. Ils peuvent servir de canal assisté avec le même suivi de dossier."
      }
    ]
  },
  {
    "slug": "pilotage-programmes-projets-rdc",
    "title": "Pilotage et gouvernance de programmes complexes en RDC",
    "description": "Préparez les arbitrages, suivez les dépendances et organisez l’exécution de vos programmes nationaux ou régionaux.",
    "intro": "Un programme qui mobilise plusieurs financeurs, équipes ou territoires ne se pilote pas comme un seul projet. Nous distinguons les décisions communes, celles qui doivent être prises par chaque équipe et les obligations propres à chaque territoire. L’objectif est de rendre les conséquences d’un retard ou d’un changement de priorité visibles.",
    "sections": [
      {
        "title": "Comment nous travaillons",
        "paragraphs": [
          "Nous définissons les seuils d’arbitrage, les jalons et le circuit d’escalade. Avant chaque revue, les équipes présentent les écarts avec des options et leur effet sur le budget ou les dépendances. La décision est ensuite enregistrée avec un responsable, une échéance et une preuve attendue."
        ]
      },
      {
        "title": "Livrables et décisions à prendre",
        "paragraphs": [
          "Vous pouvez recevoir une charte de gouvernance, une feuille de route consolidée, une carte des dépendances, un tableau de bord et un registre de décisions. À l’échelle régionale, on précise comment les partenaires synchronisent leurs jalons sans effacer leurs contraintes propres."
        ]
      },
      {
        "title": "Arbitrer les changements de périmètre",
        "paragraphs": [
          "Un changement est d’abord relié au résultat visé. Les responsables décrivent les travaux à ajouter ou retirer, les dépendances touchées, la marge disponible et le risque de ne rien changer. La revue peut accepter, reporter ou refuser la demande. Elle garde aussi la trace des hypothèses pour pouvoir revoir la décision si des informations de terrain les contredisent."
        ]
      },
      {
        "title": "Points à vérifier",
        "paragraphs": [],
        "bullets": [
          "Affecter à chaque jalon une preuve attendue et un responsable capable de la valider.",
          "Comparer le calendrier du programme à la capacité réelle de chaque équipe et aux engagements des partenaires.",
          "Inscrire dans un journal unique les décisions et les effets qu’elles produisent sur les autres projets."
        ]
      },
      {
        "title": "Cas d’usage illustratif",
        "paragraphs": [
          "Pour un déploiement dans plusieurs provinces, la formation ne démarre qu’après validation des accès et des référentiels. Si une province prend du retard, le comité examine quelles vagues peuvent avancer sans elle."
        ]
      }
    ],
    "faq": [
      {
        "q": "Peut-on reprendre un programme déjà lancé ?",
        "a": "Oui. On reconstitue d’abord les engagements, les dépendances et les ressources encore mobilisables."
      },
      {
        "q": "Le pilotage remplace-t-il les responsables de projet ?",
        "a": "Non. Il leur donne des règles communes et une instance pour les décisions qui dépassent leur périmètre."
      }
    ]
  },
  {
    "slug": "maitrise-oeuvre-projets-kinshasa",
    "title": "Maîtrise d’œuvre de projets numériques à Kinshasa et en RDC",
    "description": "Transformez un besoin métier en solution vérifiable avec conception, réalisation, recette et transfert à l’exploitation.",
    "intro": "La maîtrise d’œuvre convient lorsqu’il faut traduire un besoin en spécifications et coordonner celles et ceux qui réalisent la solution. Le mandat détermine qui conçoit, contrôle et livre chaque élément ; le commanditaire garde les décisions relatives au besoin, au budget et à la réception.",
    "sections": [
      {
        "title": "Comment nous travaillons",
        "paragraphs": [
          "Les exigences sont liées à des cas de test, y compris les droits d’accès, les erreurs et la reprise des données. Les revues intermédiaires signalent les écarts avant la recette. Pour toute modification, l’équipe documente l’effet sur les délais, le coût et les vérifications à refaire."
        ]
      },
      {
        "title": "Livrables et décisions à prendre",
        "paragraphs": [
          "La mission peut livrer le dossier de conception, une matrice exigences-tests, un registre d’anomalies et un dossier de recette. La mise en service s’appuie sur des critères d’acceptation et un scénario de retour arrière. Les accès, guides et procédures sont remis à l’équipe qui exploitera la solution."
        ]
      },
      {
        "title": "Séparer conception, recette et exploitation",
        "paragraphs": [
          "Une documentation de conception ne dispense pas de vérifier le service sur des cas réels préparés pour la recette. L’exploitation est une autre étape : il faut attribuer les sauvegardes, la surveillance, la formation et la résolution des demandes. Nous préparons cette transmission avant le lancement afin que l’équipe reprenne progressivement la main, y compris sur les démarches de secours et les décisions d’escalade."
        ]
      },
      {
        "title": "Points à vérifier",
        "paragraphs": [],
        "bullets": [
          "Établir le lien entre besoin, spécification, version livrée et vérification de recette.",
          "Séparer les défauts bloquants des anomalies acceptées avec une date de correction.",
          "Vérifier le transfert des accès et des procédures avant le passage à l’exploitation."
        ]
      },
      {
        "title": "Cas d’usage illustratif",
        "paragraphs": [
          "Pour un logiciel de gestion, la recette vérifie que les dossiers repris conservent leur historique, leurs pièces et leurs droits, au lieu de tester uniquement la création d’un dossier neuf."
        ]
      }
    ],
    "faq": [
      {
        "q": "Pouvez-vous travailler avec le prestataire existant ?",
        "a": "Oui, si les responsabilités, l’accès aux livrables et le traitement des écarts sont définis."
      },
      {
        "q": "Quelle différence avec le pilotage ?",
        "a": "Le pilotage arbitre entre plusieurs chantiers ; la maîtrise d’œuvre contrôle la conception et la réalisation d’un projet déterminé."
      }
    ]
  },
  {
    "slug": "coordination-concertation-rdc",
    "title": "Coordination et concertation des parties prenantes en RDC",
    "description": "Clarifiez les positions, organisez des ateliers utiles et suivez les engagements au-delà des réunions.",
    "intro": "Un projet peut être prêt techniquement et rester bloqué faute d’accord sur les usages, les responsabilités ou la manière d’accompagner les bénéficiaires. Nous identifions les décideurs, les opérateurs et les personnes concernées. Les modalités tiennent compte des langues de travail, de la disponibilité et de la connexion au terrain.",
    "sections": [
      {
        "title": "Comment nous travaillons",
        "paragraphs": [
          "Chaque séquence part d’une décision claire : ce qui est déjà arrêté, ce qui reste à discuter et l’instance chargée de trancher. Entretiens, ateliers techniques ou séances de restitution servent à documenter les positions. Nous distinguons les constats partagés, les objections et les sujets qui nécessitent un arbitrage."
        ]
      },
      {
        "title": "Livrables et décisions à prendre",
        "paragraphs": [
          "Vous pouvez recevoir une cartographie des acteurs, un plan de concertation, une synthèse des contributions et un registre des engagements. Chaque disposition retenue est associée à un responsable et à une échéance de revue. Les règles de confidentialité et de diffusion sont définies au départ."
        ]
      },
      {
        "title": "Adapter la participation au terrain",
        "paragraphs": [
          "Un atelier en ligne ne convient pas à tous les acteurs. Nous pouvons recueillir les contraintes dans de courts entretiens, puis organiser un temps de débat avec les responsables qui peuvent réellement arbitrer. Lorsque des groupes divergent, la synthèse explique les écarts de contexte plutôt que de ramener toutes les positions à une seule réponse moyenne."
        ]
      },
      {
        "title": "Points à vérifier",
        "paragraphs": [],
        "bullets": [
          "Prévoir un canal pour les personnes qui ne peuvent pas assister aux ateliers.",
          "Noter les objections séparément des décisions déjà validées pour éviter de faire passer un compte rendu pour un accord.",
          "Confirmer les engagements avec les personnes qui devront réellement les exécuter."
        ]
      },
      {
        "title": "Cas d’usage illustratif",
        "paragraphs": [
          "Pour un guichet numérique, les ateliers recueillent les besoins des agents, des usagers et du service juridique. Si un dépôt entièrement en ligne exclut certains publics, l’option d’un canal assisté est documentée puis arbitrée."
        ]
      }
    ],
    "faq": [
      {
        "q": "Faut-il obtenir un consensus ?",
        "a": "Non. Les désaccords sont utiles lorsqu’ils sont documentés et transmis à l’instance compétente."
      },
      {
        "q": "Peut-on associer des participants en province ?",
        "a": "Oui. Des relais locaux et des contributions accessibles sans connexion continue peuvent compléter les ateliers."
      }
    ]
  },
  {
    "slug": "suivi-evaluation-programmes-rdc",
    "title": "Suivi et évaluation de programmes en RDC",
    "description": "Mesurez les résultats avec des indicateurs vérifiables, des méthodes de terrain et des recommandations exploitables.",
    "intro": "Le nombre d’équipements distribués ou d’ateliers organisés ne montre pas à lui seul ce qui a changé. Le suivi repère les écarts pendant l’exécution ; l’évaluation examine les résultats, leur répartition et les éléments qui peuvent expliquer les changements. On part des décisions que les responsables devront prendre.",
    "sections": [
      {
        "title": "Comment nous travaillons",
        "paragraphs": [
          "Chaque indicateur reçoit une définition, une source, une fréquence et un responsable. On fixe une situation de départ lorsqu’elle peut être documentée. Les contrôles portent sur les doublons, les données manquantes et les différences entre territoires. Les constats de terrain éclairent les chiffres sans attribuer automatiquement toute amélioration au programme."
        ]
      },
      {
        "title": "Livrables et décisions à prendre",
        "paragraphs": [
          "Le dossier peut réunir un cadre de résultats, des fiches d’indicateurs, des formulaires, un tableau de bord et un rapport indiquant méthode, limites et recommandations. Les conclusions distinguent les éléments constatés, les hypothèses et les mesures à réviser au prochain cycle."
        ]
      },
      {
        "title": "Choisir les mesures qui résistent à la comparaison",
        "paragraphs": [
          "Un changement de dispositif ou d’équipe peut modifier la manière de comptabiliser les résultats. Nous gardons les définitions et règles de collecte versionnées. Lorsque les séries ne sont plus comparables, le rapport le signale et explique si une comparaison sur un sous-ensemble ou une lecture qualitative est plus honnête qu’un graphique couvrant toute la période."
        ]
      },
      {
        "title": "Points à vérifier",
        "paragraphs": [],
        "bullets": [
          "Définir pour chaque indicateur son numérateur, son dénominateur et ses exceptions.",
          "Échantillonner les données remontées par les sites et identifier les différences de méthode avant toute comparaison.",
          "Prévoir une restitution adaptée aux personnes qui collectent les données aussi bien qu’aux financeurs."
        ]
      },
      {
        "title": "Cas d’usage illustratif",
        "paragraphs": [
          "Un programme de formation suit la participation et l’utilisation des acquis après trois mois. Si les équipes ont assisté aux séances mais n’appliquent pas la méthode, le programme examine les obstacles sur le poste de travail avant de refaire les mêmes ateliers."
        ]
      }
    ],
    "faq": [
      {
        "q": "Peut-on évaluer sans mesure de départ ?",
        "a": "On peut utiliser des archives ou une méthode alternative, avec des limites clairement signalées."
      },
      {
        "q": "Faut-il acheter un logiciel de suivi ?",
        "a": "Pas nécessairement. Des définitions partagées et des contrôles réguliers comptent davantage au démarrage."
      }
    ]
  },
  {
    "slug": "hub-technologique-rdc",
    "title": "Création et pilotage de hubs technologiques en RDC",
    "description": "Concevez un hub à Kinshasa ou en province : faisabilité, services, gouvernance, budget et programme pilote.",
    "intro": "Avant de choisir des locaux, nous identifions ce qui manque aux porteurs de projets et aux entreprises : mentorat, accompagnement, atelier de fabrication, environnement de test ou accès aux premiers utilisateurs. Le diagnostic recense les services déjà présents et vérifie qui les utilise réellement.",
    "sections": [
      {
        "title": "Comment nous travaillons",
        "paragraphs": [
          "Nous comparons un hub physique, un réseau de lieux partenaires et un format hybride. L’étude tient compte de la maintenance, d’Internet, de l’électricité, des déplacements et de la capacité des partenaires à assurer leurs engagements. Un pilote limité teste une offre avant d’investir dans des charges fixes."
        ]
      },
      {
        "title": "Livrables et décisions à prendre",
        "paragraphs": [
          "Le dossier peut comprendre une étude de faisabilité, une offre de services, des règles de sélection, un budget d’exploitation et un tableau de bord. Le bilan mesure notamment les prototypes testés chez des utilisateurs, les abandons et le coût par équipe effectivement accompagnée."
        ]
      },
      {
        "title": "Préparer l’exploitation du lieu ou du réseau",
        "paragraphs": [
          "Un espace actif nécessite des horaires, un accueil, une procédure de réservation et une personne responsable des équipements. Le budget intègre la maintenance, le renouvellement et la préparation des ateliers. Dans un modèle distribué, une convention précise qui reçoit les participants et comment harmoniser leur accompagnement. Sans cela, un site bien équipé peut rester sous-utilisé malgré un lancement réussi."
        ]
      },
      {
        "title": "Points à vérifier",
        "paragraphs": [],
        "bullets": [
          "Vérifier le coût d’exploitation même après la fin du financement initial.",
          "Choisir un premier service dont la demande peut être observée par des inscriptions et essais réels.",
          "Identifier des partenaires capables de recevoir les prototypes dans leurs conditions de travail."
        ]
      },
      {
        "title": "Cas d’usage illustratif",
        "paragraphs": [
          "Un hub de Kinshasa lance un parcours pour des PME qui ont des problèmes de stock. Les projets retenus doivent tester leur solution chez des commerçants volontaires avant la fin du parcours."
        ]
      }
    ],
    "faq": [
      {
        "q": "Faut-il bâtir d’abord ?",
        "a": "Non. Des locaux partenaires peuvent accueillir un premier programme."
      },
      {
        "q": "Comment choisir entre incubation et formation ?",
        "a": "La décision part de l’obstacle rencontré par les publics et de la capacité à mesurer une amélioration."
      }
    ]
  },
  {
    "slug": "politiques-innovation-rdc",
    "title": "Conception et évaluation des politiques d’innovation en RDC",
    "description": "Comparez les instruments d’innovation et concevez des actions chiffrées, pilotables et évaluables.",
    "intro": "Une stratégie d’innovation commence par un problème explicite : par exemple un accès difficile aux moyens de prototypage ou peu de collaborations entre chercheurs et entreprises. Le diagnostic distingue les obstacles observés des explications que la politique doit encore vérifier.",
    "sections": [
      {
        "title": "Comment nous travaillons",
        "paragraphs": [
          "Nous comparons les instruments disponibles, tels qu’un atelier partagé, des aides à l’expérimentation ou des commandes pilotes. Chaque option est examinée selon son coût complet, l’accès des bénéficiaires, la capacité de gestion et les effets mesurables. Les consultations font ressortir les objections avant de figer le scénario."
        ]
      },
      {
        "title": "Livrables et décisions à prendre",
        "paragraphs": [
          "MboMa peut remettre un diagnostic, une matrice d’arbitrage, des fiches d’action chiffrées et un cadre de résultat. Chaque fiche nomme un responsable, les ressources, la date de revue et le seuil auquel on révise ou arrête une mesure."
        ]
      },
      {
        "title": "Évaluer aussi la possibilité de ne pas intervenir",
        "paragraphs": [
          "Le problème repéré justifie parfois un ajustement d’un service existant plutôt qu’une politique nouvelle. La comparaison inclut le maintien du dispositif et une version limitée qui réduit le coût d’essai. On confronte les hypothèses sur l’adoption aux contraintes des équipes et des PME : calendrier, langue de travail, déplacement ou montant à avancer avant remboursement. Ces éléments peuvent changer le choix d’un instrument sans modifier l’ambition initiale."
        ]
      },
      {
        "title": "Points à vérifier",
        "paragraphs": [],
        "bullets": [
          "Documenter les dispositifs existants et les critères d’éligibilité qui excluent certains publics.",
          "Comparer les ressources nécessaires à l’instrument à la capacité de ceux qui devront l’exécuter.",
          "Prévoir une date de révision pour arrêter, adapter ou étendre le dispositif selon les résultats."
        ]
      },
      {
        "title": "Cas d’usage illustratif",
        "paragraphs": [
          "Une institution hésite entre créer un laboratoire et financer l’accès à des infrastructures existantes. Un pilote compare le délai d’accès, le coût réel et les essais qui débouchent sur une décision."
        ]
      }
    ],
    "faq": [
      {
        "q": "Faut-il des statistiques exhaustives ?",
        "a": "Non. Les sources existantes et un pilote peuvent éclairer la décision si les lacunes sont explicites."
      },
      {
        "q": "Faut-il créer un organisme ?",
        "a": "Le diagnostic vérifie d’abord si une structure existante peut porter l’action."
      }
    ]
  },
  {
    "slug": "partenariats-public-prive-rdc",
    "title": "Cadrage des partenariats public-privé en RDC",
    "description": "Évaluez les scénarios de réalisation, les coûts d’exploitation, les responsabilités et le partage des risques.",
    "intro": "Un partenariat public-privé ne constitue pas la réponse automatique à un besoin d’investissement. Nous commençons par le service attendu, ses usagers, la qualité visée et les ressources de l’institution. On peut ainsi comparer le partenariat à une réalisation interne ou à une prestation plus délimitée.",
    "sections": [
      {
        "title": "Comment nous travaillons",
        "paragraphs": [
          "Le cadrage sépare investissement, exploitation, maintenance, renouvellement et réversibilité. Chaque risque est attribué à l’acteur qui peut le prévenir ou le gérer. Les exigences de service deviennent vérifiables : délais de résolution, durée de coupure ou restitution des dossiers en fin de contrat."
        ]
      },
      {
        "title": "Livrables et décisions à prendre",
        "paragraphs": [
          "Les livrables possibles incluent une note d’options, un modèle de coûts, un registre des risques et une grille d’exigences. Le cadrage opérationnel prépare les arbitrages sans se substituer aux autorités compétentes et à leurs conseils pour les validations juridiques et financières."
        ]
      },
      {
        "title": "Définir les exigences de réversibilité",
        "paragraphs": [
          "Le dossier précise comment les accès, les données, la documentation et les clés opérationnelles peuvent être restitués à l’institution ou à un repreneur. Sans scénario de sortie, un coût de lancement favorable peut cacher des charges importantes à la fermeture. Le scénario de continuité est comparé de la même façon : que se passe-t-il si le service s’interrompt, si les usages dépassent les prévisions ou si un financement évolue ?"
        ]
      },
      {
        "title": "Points à vérifier",
        "paragraphs": [],
        "bullets": [
          "Décrire le niveau de continuité du service que l’institution doit pouvoir contrôler.",
          "Tester l’effet de variations de fréquentation et de coûts sur l’exploitation.",
          "Prévoir qui conserve quoi et dans quel format en cas de fin de contrat."
        ]
      },
      {
        "title": "Cas d’usage illustratif",
        "paragraphs": [
          "Un service compare l’achat d’un logiciel à un service exploité par un partenaire. La comparaison examine les heures de support, les sauvegardes, les risques de transfert et les coûts si le contrat s’arrête."
        ]
      }
    ],
    "faq": [
      {
        "q": "Quand lancer le cadrage ?",
        "a": "Avant d’arrêter le mode de réalisation et le cahier des charges."
      },
      {
        "q": "Le dossier valide-t-il le PPP ?",
        "a": "Non. Il éclaire la décision ; les autorisations et engagements relèvent des parties compétentes."
      }
    ]
  },
  {
    "slug": "ecosystemes-clusters-industriels-rdc",
    "title": "Structuration d’écosystèmes et de clusters industriels en RDC",
    "description": "Organisez la coopération entre entreprises, fournisseurs et acteurs de formation autour de services communs.",
    "intro": "Un cluster se justifie quand des acteurs d’une même filière peuvent résoudre ensemble un problème qui coûte davantage à chacun seul. Il peut s’agir d’essais, de maintenance, d’accès à des techniciens ou de qualification de fournisseurs. La démarche s’applique à un territoire ou à une chaîne de valeur répartie sur plusieurs bassins.",
    "sections": [
      {
        "title": "Comment nous travaillons",
        "paragraphs": [
          "Nous identifions les entreprises, fournisseurs, organismes d’appui et établissements de formation. Le diagnostic distingue les investissements structurants des services réalisables avec les moyens existants. Le premier service partagé est défini avec un budget, des conditions d’accès et des règles de confidentialité."
        ]
      },
      {
        "title": "Livrables et décisions à prendre",
        "paragraphs": [
          "Le dossier peut inclure une cartographie de filière, la contribution attendue de chaque membre, un programme de services et des indicateurs. Le suivi mesure l’usage et les effets, par exemple les délais de maintenance, plutôt que la seule présence aux réunions."
        ]
      },
      {
        "title": "Organiser une coopération qui reste utile aux petites entreprises",
        "paragraphs": [
          "Les conditions d’accès et les contributions tiennent compte de la capacité des membres. Un service partagé doit expliquer son prix, ses priorités et les conditions d’accès au matériel. Pour une filière répandue sur plusieurs zones, on distingue les services mutualisables à distance de ceux qui imposent une présence locale. Un pilote aide à vérifier que les petites entreprises peuvent en profiter, et pas seulement les acteurs les mieux équipés."
        ]
      },
      {
        "title": "Points à vérifier",
        "paragraphs": [],
        "bullets": [
          "Distinguer les partenaires qui utilisent le service de ceux qui le financent ou le fournissent.",
          "Définir les conditions de participation et le périmètre des informations partagées.",
          "Évaluer les premiers résultats sur des délais ou des coûts observés, pas seulement le nombre de membres."
        ]
      },
      {
        "title": "Cas d’usage illustratif",
        "paragraphs": [
          "Des transformateurs agroalimentaires recensent leurs pannes puis testent une permanence partagée de maintenance. Le pilote mesure les délais d’intervention et le nombre d’arrêts réglés."
        ]
      }
    ],
    "faq": [
      {
        "q": "Quelle différence entre hub et cluster ?",
        "a": "Le hub propose des services à des équipes ; le cluster organise la coopération entre les maillons d’une filière."
      },
      {
        "q": "Les membres doivent-ils partager des locaux ?",
        "a": "Non. Les entreprises peuvent conserver leurs sites si le financement et la coordination des services sont définis."
      }
    ]
  },
  {
    "slug": "ingenierie-developpement-rdc",
    "title": "Ingénierie de développement et conception de programmes en RDC",
    "description": "Transformez une politique publique ou une initiative privée en intervention faisable et mesurable.",
    "intro": "Qu’il s’agisse d’emploi, d’accès à un service ou de compétitivité, une priorité devient un programme lorsqu’elle désigne ses publics, opérateurs, ressources et responsabilités. Nous documentons le problème et les interventions existantes avant de choisir le périmètre.",
    "sections": [
      {
        "title": "Comment nous travaillons",
        "paragraphs": [
          "Nous comparons des options selon les coûts de démarrage et d’exploitation, l’accès des bénéficiaires et la capacité des opérateurs. Le scénario retenu est traduit en activités, financement, risques et résultats mesurables. La situation de départ et la méthode de suivi sont prévues avant le lancement."
        ]
      },
      {
        "title": "Livrables et décisions à prendre",
        "paragraphs": [
          "La prestation peut produire une note de cadrage, une étude de faisabilité, un budget par phase, un cadre de résultats et un plan d’exécution. Le dossier précise qui prendra en charge le support, les équipements et les dépenses récurrentes après le pilote."
        ]
      },
      {
        "title": "Vérifier les moyens et les conditions de passage à l’échelle",
        "paragraphs": [
          "Une solution qui fonctionne avec une équipe motivée pendant le pilote n’est pas automatiquement transposable à plusieurs sites. Nous examinons ce qui dépend d’une personne, d’un financement temporaire ou d’un partenaire local. Le scénario de déploiement précise les conditions minimales à réunir avant l’extension et celles qui justifient de reporter ou de redimensionner un chantier."
        ]
      },
      {
        "title": "Points à vérifier",
        "paragraphs": [],
        "bullets": [
          "Distinguer le coût de lancement du coût récurrent supporté après le pilote.",
          "Documenter la situation de départ et les sources qui seront utilisées pour comparer les résultats.",
          "Attribuer chaque activité à un opérateur qui dispose des moyens et de l’autorité nécessaires."
        ]
      },
      {
        "title": "Cas d’usage illustratif",
        "paragraphs": [
          "Pour aider des PME à accéder aux commandes locales, on compare formation, qualification ciblée et dispositif combiné. Le pilote suit les candidatures effectivement déposées, pas seulement le nombre de participants."
        ]
      }
    ],
    "faq": [
      {
        "q": "Intervenez-vous sur un projet déjà conçu ?",
        "a": "Oui. On peut vérifier ses hypothèses, sa faisabilité et la solidité de ses indicateurs."
      },
      {
        "q": "Quelle différence avec le pilotage ?",
        "a": "L’ingénierie vérifie et conçoit l’intervention ; le pilotage arbitre et suit son exécution."
      }
    ]
  },
  {
    "slug": "securite-numerique-rdc",
    "title": "Sécurité numérique à Kinshasa et en RDC",
    "description": "Renforcez la protection des comptes, applications et sauvegardes et préparez la réponse aux incidents.",
    "intro": "La sécurité numérique au quotidien couvre les comptes, postes, applications et consoles d’administration. L’audit identifie les écarts ; cette prestation aide à mettre en œuvre les protections selon les conséquences d’une interruption ou d’une atteinte à la confidentialité.",
    "sections": [
      {
        "title": "Comment nous travaillons",
        "paragraphs": [
          "On traite d’abord les comptes sensibles, accès prestataires, départs d’employés et sauvegardes critiques. Le périmètre peut comprendre une authentification multifacteur, des revues d’accès, les mises à jour, les alertes utiles et des accès de secours documentés. Les responsabilités sont convenues avec les équipes avant les changements."
        ]
      },
      {
        "title": "Livrables et décisions à prendre",
        "paragraphs": [
          "Vous pouvez recevoir un plan de correction, une matrice des droits, une procédure d’incident et un compte rendu d’exercice de restauration. Les indicateurs peuvent couvrir les comptes sensibles protégés, les sauvegardes restaurées ou le délai de remontée d’un incident."
        ]
      },
      {
        "title": "Vérifier les protections dans le travail quotidien",
        "paragraphs": [
          "Les mesures ne doivent pas pousser les équipes à contourner les procédures. Nous vérifions comment le personnel se connecte en déplacement, récupère l’accès après la perte d’un appareil et transmet une alerte. On adapte le support et la formation au niveau de responsabilité des utilisateurs. Le service ne promet pas d’écarter tout risque : il fixe les contrôles à maintenir et les écarts qui demandent une décision."
        ]
      },
      {
        "title": "Points à vérifier",
        "paragraphs": [],
        "bullets": [
          "Recenser les comptes administrateurs et désigner les personnes habilitées aux opérations urgentes.",
          "Définir un canal de signalement accessible quand les outils ordinaires ne fonctionnent plus.",
          "Planifier des vérifications régulières des accès et un exercice de restauration des données critiques."
        ]
      },
      {
        "title": "Cas d’usage illustratif",
        "paragraphs": [
          "Un cabinet à Kinshasa fait vérifier ses accès délégués, forme son équipe à signaler une demande de paiement inhabituelle et organise un exercice de perte d’accès à la messagerie."
        ]
      }
    ],
    "faq": [
      {
        "q": "Faut-il changer de fournisseur ?",
        "a": "Pas par défaut. On examine d’abord les fonctions déjà disponibles."
      },
      {
        "q": "La surveillance permanente est-elle incluse ?",
        "a": "Uniquement si les horaires, alertes et responsabilités sont prévus dans la mission."
      }
    ]
  },
  {
    "slug": "infrastructure-cloud-rdc",
    "title": "Infrastructure cloud et migration à Kinshasa et en RDC",
    "description": "Concevez et exploitez une architecture cloud adaptée aux usages, aux sauvegardes et aux coûts réels.",
    "intro": "Un site vitrine, un ERP et une application nationale n’ont pas les mêmes besoins. Nous recensons charge, dépendances, criticité des données, tolérance aux coupures et connectivité des sites. Hébergement géré, serveur dédié ou architecture hybride sont comparés avant de recommander une option.",
    "sections": [
      {
        "title": "Comment nous travaillons",
        "paragraphs": [
          "La migration distingue fichiers, bases, paramètres réseau et identifiants techniques. On prépare les essais, on contrôle les données transférées et on définit les critères de bascule et de retour arrière. Les responsables testent les parcours essentiels avant et après le changement."
        ]
      },
      {
        "title": "Livrables et décisions à prendre",
        "paragraphs": [
          "Le dossier peut inclure un schéma d’architecture, des procédures de déploiement et de restauration, des seuils d’alerte et une estimation qui sépare calcul, stockage, transfert et exploitation. La supervision vérifie aussi les parcours utilisateurs et les travaux en arrière-plan."
        ]
      },
      {
        "title": "Mesurer le service plutôt que les serveurs seuls",
        "paragraphs": [
          "Une machine disponible ne signifie pas nécessairement que les agents peuvent déposer un document ou recevoir une notification. Le suivi considère les parcours métier, les délais de réponse, les tâches qui prennent du retard et les sauvegardes réellement restaurables. Nous convenons aussi d’un budget avec seuils d’alerte pour que les pics de trafic, de stockage ou de transfert ne passent pas inaperçus."
        ]
      },
      {
        "title": "Points à vérifier",
        "paragraphs": [],
        "bullets": [
          "Estimer le coût de stockage et de transfert pour plusieurs scénarios d’usage.",
          "Vérifier le temps de reprise et la quantité maximale de données qu’il est acceptable de perdre.",
          "Documenter l’export des données et l’accès aux sauvegardes si l’hébergeur change."
        ]
      },
      {
        "title": "Cas d’usage illustratif",
        "paragraphs": [
          "Une entreprise retire son outil de stock d’un poste unique. Le pilote valide que les agences peuvent enregistrer et retrouver leurs mouvements, y compris avec la connexion observée sur les sites concernés."
        ]
      }
    ],
    "faq": [
      {
        "q": "Faut-il tout migrer ?",
        "a": "Non. Certains systèmes peuvent rester sur place ou utiliser un modèle hybride."
      },
      {
        "q": "Comment vérifier les sauvegardes ?",
        "a": "On planifie une restauration sur un environnement de test et on mesure le résultat et le temps requis."
      }
    ]
  },
  {
    "slug": "blockchain-rdc-afrique-australe",
    "title": "Conseil et développement blockchain en RDC et en Afrique australe",
    "description": "Étudiez et testez des usages de traçabilité, de registres partagés et de vérification de documents.",
    "intro": "Une blockchain peut être utile lorsque plusieurs organisations doivent vérifier le même historique sans qu’une seule le contrôle. On compare ce scénario à une base journali­sée ou à une signature numérique simple avant de définir un prototype.",
    "sections": [
      {
        "title": "Comment nous travaillons",
        "paragraphs": [
          "Nous définissons qui peut écrire, lire, valider et révoquer une preuve. Les documents sensibles restent hors registre ; toute empreinte ou référence est examinée au regard des liens qu’elle permet. Le pilote vérifie la correction des erreurs et la continuité si un participant quitte le réseau."
        ]
      },
      {
        "title": "Livrables et décisions à prendre",
        "paragraphs": [
          "Le dossier inclut selon le mandat une étude d’opportunité, une architecture, des règles de gouvernance, un prototype et un plan de tests. Les échanges régionaux exigent aussi des formats communs, une responsabilité par organisation et une procédure d’intégration des nouveaux acteurs."
        ]
      },
      {
        "title": "Choisir quelles preuves conserver et pendant combien de temps",
        "paragraphs": [
          "Nous examinons la durée de vie du registre et ce qui arrive aux éléments qui doivent être rectifiés, retirés ou conservés ailleurs. Les participants définissent les règles d’émission et de validation avant les travaux techniques. Sur un projet régional, le pilote vérifie si les acteurs comprennent et restituent la même preuve dans leur propre outil et si les échanges restent possibles après un changement de version."
        ]
      },
      {
        "title": "Points à vérifier",
        "paragraphs": [],
        "bullets": [
          "Comparer l’utilité du registre à celle d’un journal d’audit classique avant toute construction.",
          "Établir une procédure de révocation et la manière dont une correction reste vérifiable.",
          "Évaluer les coûts de maintenance, notamment la gestion des clés et l’arrivée de nouveaux membres."
        ]
      },
      {
        "title": "Cas d’usage illustratif",
        "paragraphs": [
          "Des opérateurs de RDC et d’Afrique australe veulent vérifier des attestations. L’émetteur fournit une preuve d’intégrité indépendante du document et les tests couvrent les attestations révoquées et les émetteurs non autorisés."
        ]
      }
    ],
    "faq": [
      {
        "q": "Faut-il émettre une cryptomonnaie ?",
        "a": "Non. Un registre de preuves peut fonctionner sans jeton négociable."
      },
      {
        "q": "La blockchain garantit-elle la véracité de la saisie ?",
        "a": "Non. La fiabilité dépend aussi des contrôles et responsabilités à la source."
      }
    ]
  },
  {
    "slug": "creation-applications-logiciels-kinshasa-rdc",
    "title": "Création d’applications et de logiciels métiers à Kinshasa et en RDC",
    "description": "Développez des applications web et mobiles, des logiciels de gestion et des outils de communication sur mesure.",
    "intro": "MboMa conçoit des outils informatiques pour les entreprises et institutions : portails clients, applications de terrain, outils métiers, messagerie et notifications intégrées. Nous observons le travail réel avant de choisir entre développement sur mesure, adaptation d’un produit ou intégration de services.",
    "sections": [
      {
        "title": "Comment nous travaillons",
        "paragraphs": [
          "Les maquettes sont testées avec des utilisateurs et incluent les rôles, les exceptions et les conditions de connexion. Selon le besoin, une application de collecte peut sauvegarder des brouillons hors ligne ; un portail peut distinguer annonces, notifications de service et dossiers confidentiels."
        ]
      },
      {
        "title": "Livrables et décisions à prendre",
        "paragraphs": [
          "La première version livre un parcours complet avec recette sur téléphone et ordinateur. Le périmètre peut inclure le code versionné, un environnement de test, la documentation d’administration et la maintenance. L’hébergement et la soumission sur les boutiques d’applications sont définis à part."
        ]
      },
      {
        "title": "Décider du support avant la remise du projet",
        "paragraphs": [
          "Un logiciel métier doit continuer à fonctionner après sa livraison. Le cadrage fixe la gestion des mises à jour, le canal d’assistance et les délais de correction. Les accès d’administration et les dépendances externes sont documentés. Avant le lancement, les responsables vérifient qui peut corriger une règle, exporter les données ou rétablir le service si un prestataire doit être remplacé."
        ]
      },
      {
        "title": "Points à vérifier",
        "paragraphs": [],
        "bullets": [
          "Définir une première version autour d’un parcours qui apporte un résultat utilisable.",
          "Tester les interruptions réseau et les erreurs plutôt que de vérifier seulement la démonstration.",
          "Préparer les droits d’administration, la documentation et le budget de maintenance avant la livraison."
        ]
      },
      {
        "title": "Cas d’usage illustratif",
        "paragraphs": [
          "Une entreprise reçoit des demandes d’intervention par téléphone. L’application les attribue, stocke les rapports et informe le client du statut. Le pilote suit les demandes non prises en charge et les délais de première réponse."
        ]
      }
    ],
    "faq": [
      {
        "q": "Pouvez-vous reprendre un logiciel existant ?",
        "a": "Oui, après contrôle du code, des licences, des accès et de la documentation."
      },
      {
        "q": "Une application mobile est-elle obligatoire ?",
        "a": "Non. Un site adapté aux mobiles peut suffire selon les besoins hors ligne et les fonctions de l’appareil."
      }
    ]
  },
  {
    "slug": "traitement-donnees-massives-rdc",
    "title": "Collecte et traitement de données massives en RDC et en Afrique",
    "description": "Organisez la collecte, le nettoyage et l’analyse avancée de volumes importants de données multisites.",
    "intro": "Un volume important n’a de valeur que si l’origine et les transformations de chaque résultat peuvent être retrouvées. Nous cadrons les usages, les sources, le débit attendu, les données sensibles et les contraintes des équipes en RDC ou de partenaires régionaux. Une collecte hors ligne avec reprise peut être préférable lorsque les sites ne disposent pas d’une connexion stable.",
    "sections": [
      {
        "title": "Comment nous travaillons",
        "paragraphs": [
          "Les données entrantes sont conservées séparément des tables validées. On précise les formats, unités, fuseaux horaires et identifiants ; on traite doublons, valeurs manquantes et incohérences sans les faire disparaître du bilan. Les lots rejetés sont examinés avec les responsables avant réintégration. Les calculs et contrôles sont versionnés pour pouvoir reproduire une analyse."
        ]
      },
      {
        "title": "Livrables et décisions à prendre",
        "paragraphs": [
          "La mission peut livrer un catalogue de sources, un pipeline de collecte et nettoyage, des règles de qualité, un jeu documenté et un tableau de bord ou une analyse reproductible. Le traitement par lots ou en temps réel dépend du délai utile pour décider, pas seulement du volume."
        ]
      },
      {
        "title": "Choisir l’analyse adaptée à la décision",
        "paragraphs": [
          "Selon le besoin, l’analyse peut porter sur des séries temporelles, des comparaisons par zone, le rapprochement de sources ou une détection d’écarts. La méthode est sélectionnée après mesure de la couverture et des valeurs manquantes. Les résultats sont accompagnés des définitions, périodes, unités et limites ; une carte ou un tableau ne devrait pas donner une impression de précision que les sources ne permettent pas."
        ]
      },
      {
        "title": "Points à vérifier",
        "paragraphs": [],
        "bullets": [
          "Contrôler à la collecte les formats, doublons et valeurs hors limites.",
          "Mesurer les lots rejetés et publier les limites de couverture avec les résultats.",
          "Rendre les calculs reproductibles pour auditer un rapport plusieurs mois après sa publication."
        ]
      },
      {
        "title": "Cas d’usage illustratif",
        "paragraphs": [
          "Un réseau collecte des mouvements de stock dans plusieurs provinces et auprès d’un partenaire régional. Les formats et devises sont harmonisés, les retours distingués des ventes et les sources retardataires identifiées avant toute comparaison."
        ]
      }
    ],
    "faq": [
      {
        "q": "Pouvez-vous intégrer formulaires, fichiers et API ?",
        "a": "Oui, en documentant le format, la fréquence, la sécurité et la responsabilité de chaque source."
      },
      {
        "q": "Quelle différence avec la data science ?",
        "a": "Le traitement fiabilise la chaîne et le jeu de données ; la data science teste des hypothèses, des modèles et leurs limites."
      }
    ]
  },
  {
    "slug": "valorisation-donnees-rdc",
    "title": "Évaluation et valorisation des données en RDC",
    "description": "Évaluez la qualité, la couverture, le coût et l’utilité de vos jeux de données avant de les réutiliser.",
    "intro": "La valeur d’un jeu de données dépend de la décision qu’il améliore. Une source abondante peut être peu utile si elle arrive trop tard ou si sa couverture exclut certains territoires. Nous identifions le destinataire, la décision, le coût actuel des erreurs et ce qui changerait si l’information devenait plus fiable.",
    "sections": [
      {
        "title": "Comment nous travaillons",
        "paragraphs": [
          "L’évaluation documente la couverture, la fréquence, la provenance, les droits d’usage à vérifier et le coût de maintien à jour. On compare ensuite les modes de valorisation : indicateur interne, service d’analyse, publication agrégée ou partage contrôlé. Les hypothèses sont séparées des preuves ; aucune estimation de valeur marchande n’est garantie."
        ]
      },
      {
        "title": "Livrables et décisions à prendre",
        "paragraphs": [
          "Les livrables possibles incluent une fiche de qualification, une grille de valeur d’usage, un modèle de coûts, des limites de réutilisation et un plan de pilote. On mesure l’adoption de l’indicateur, sa fiabilité et son influence sur les décisions sans assimiler l’usage à un revenu."
        ]
      },
      {
        "title": "Conserver la trace des hypothèses de valeur",
        "paragraphs": [
          "On teste les usages sur un échantillon de décisions avant d’investir dans une mise à jour ou un nouveau canal de partage. Le dossier indique les frais à supporter, la fréquence d’utilisation prévue et les incertitudes. Il distingue la valeur d’usage pour une équipe de la possibilité de publier, licencier ou transférer les données, laquelle demande une vérification distincte des droits et responsabilités."
        ]
      },
      {
        "title": "Points à vérifier",
        "paragraphs": [],
        "bullets": [
          "Identifier la décision et la fréquence auxquelles la source est réellement utile.",
          "Estimer les coûts de collecte, de nettoyage, de mise à jour et de partage.",
          "Vérifier les droits d’usage ainsi que les restrictions avant de comparer des modes de valorisation."
        ]
      },
      {
        "title": "Cas d’usage illustratif",
        "paragraphs": [
          "Un distributeur estime que ses relevés de prix permettent de décider où réapprovisionner. Il vérifie la fréquence, la couverture de magasins et le coût du nettoyage avant de financer une mise à jour hebdomadaire."
        ]
      }
    ],
    "faq": [
      {
        "q": "Valoriser veut-il dire vendre les données ?",
        "a": "Non. Une meilleure décision interne ou une publication agrégée peut suffire."
      },
      {
        "q": "La tokenisation donne-t-elle une valeur financière ?",
        "a": "Non. Un jeton peut servir de référence ou de preuve ; il ne crée pas à lui seul un actif négociable."
      }
    ]
  },
  {
    "slug": "anonymisation-tokenisation-donnees-rdc",
    "title": "Anonymisation et tokenisation des données en RDC",
    "description": "Préparez des données agrégées pour le partage et définissez des jetons techniques sans exposer les enregistrements sources.",
    "intro": "Deux besoins doivent être distingués : établir un lien entre dossiers autorisés sans afficher leur identifiant, et publier des statistiques conçues pour ne permettre l’identification de personne. Un jeton opaque avec une table de correspondance reste une pseudonymisation, pas une preuve d’anonymat. Nous cadrons la sensibilité, les destinataires et les usages avant toute transformation.",
    "sections": [
      {
        "title": "Comment nous travaillons",
        "paragraphs": [
          "Pour partager des résultats, on limite les champs, on agrège ou généralise les valeurs et on examine les catégories rares et les croisements possibles. Pour des échanges restreints, un jeton technique peut remplacer une référence, avec gestion séparée des correspondances et droits d’accès limités. Une preuve d’intégrité d’un agrégat peut être envisagée après revue des risques ; les enregistrements personnels et les identifiants directs restent hors registre partagé."
        ]
      },
      {
        "title": "Livrables et décisions à prendre",
        "paragraphs": [
          "La mission peut livrer un inventaire des champs, un protocole d’agrégation, une analyse du risque de réidentification, un dossier de règles d’accès et un plan de réévaluation quand changent les sources ou destinataires. Le partage est revu si une combinaison permet de retrouver des personnes."
        ]
      },
      {
        "title": "Documenter les risques de rapprochement avant diffusion",
        "paragraphs": [
          "Un petit territoire, une profession rare ou une date précise peuvent suffire à rapprocher un enregistrement de données publiques. Le dossier documente les hypothèses de risque, les transformations et ce que les destinataires peuvent déjà connaître. Les règles sont réexaminées quand les sources ou destinataires évoluent. Une décision de publication ne doit pas reposer sur le seul retrait du nom ni sur le fait qu’un identifiant soit difficile à lire."
        ]
      },
      {
        "title": "Points à vérifier",
        "paragraphs": [],
        "bullets": [
          "Distinguer les jeux de travail à accès restreint des résultats diffusables.",
          "Tester la possibilité de relier des catégories rares à des informations externes.",
          "Réévaluer le risque si un nouveau destinataire reçoit le jeu ou si d’autres sources sont ajoutées."
        ]
      },
      {
        "title": "Cas d’usage illustratif",
        "paragraphs": [
          "Un observatoire publie des résultats régionaux : les effectifs trop faibles sont regroupés et seuls les agrégats validés sont diffusés. La table de correspondance utilisée pour le rapprochement reste dans un environnement distinct."
        ]
      }
    ],
    "faq": [
      {
        "q": "Retirer les noms suffit-il ?",
        "a": "Non. L’âge, le lieu, la date ou leur combinaison peuvent encore rendre une personne identifiable."
      },
      {
        "q": "Tokeniser impose-t-il une blockchain ?",
        "a": "Non. Un identifiant technique peut fonctionner sans registre distribué ni jeton financier."
      }
    ]
  },
  {
    "slug": "conformite-protection-donnees-rdc",
    "title": "Conformité RGPD et protection des données en RDC",
    "description": "Déployez des procédures de protection des données en RDC et préparez les contrôles du RGPD lorsqu’il s’applique à votre organisation.",
    "intro": "Cette prestation accompagne la mise en œuvre de contrôles au sein d’une organisation. Le point de départ est un inventaire des activités qui utilisent des données personnelles, de leurs destinataires, des outils concernés et des points où une validation juridique est nécessaire. Le cadre applicable dépend du mandat et peut différer selon le territoire, le secteur et les partenaires.",
    "sections": [
      {
        "title": "Comment nous travaillons",
        "paragraphs": [
          "Nous documentons les finalités, catégories de données et responsabilités, puis traduisons les exigences confirmées en tâches opérationnelles : accès limité par rôle, calendrier de conservation, procédure de suppression et traitement des demandes et incidents. Des tests sur dossiers fictifs permettent de vérifier que chaque équipe sait appliquer les règles.",
          "Le RGPD est le règlement de l’Union européenne. Son application ne se présume pas pour toute entreprise en RDC : le contexte et le champ territorial du traitement doivent être examinés. Le cadrage distingue les exigences européennes applicables, les obligations locales à vérifier et les engagements contractuels."
        ]
      },
      {
        "title": "Livrables et décisions à prendre",
        "paragraphs": [
          "Vous pouvez recevoir un registre opérationnel, une matrice de responsabilités, une grille pour examiner les prestataires, un calendrier de revue et des procédures de preuve. L’intervention ne constitue pas une certification ni un avis juridique ; l’interprétation des obligations et transferts doit être validée par les personnes compétentes."
        ]
      },
      {
        "title": "Préparer des preuves plutôt qu’un dossier de façade",
        "paragraphs": [
          "Une procédure a de la valeur si les équipes savent la retrouver et l’appliquer. Nous documentons le responsable, le délai interne, la décision et la preuve à conserver. Lorsqu’un prestataire participe au traitement, la revue vérifie quel interlocuteur intervient, quelles données circulent et où sont stockés les éléments utiles à une investigation ou à une demande d’exercice de droits."
        ]
      },
      {
        "title": "Points à vérifier",
        "paragraphs": [],
        "bullets": [
          "Qualifier le périmètre et les obligations avec les responsables et leurs conseils avant de choisir les contrôles.",
          "Tester une demande d’accès ou de suppression sur un dossier fictif sans extraire de données de production.",
          "Vérifier que les preuves restent utilisables lorsque les outils ou prestataires changent."
        ]
      },
      {
        "title": "Cas d’usage illustratif",
        "paragraphs": [
          "Une institution centralise ses inscriptions. Elle fixe quels champs sont nécessaires, qui reçoit les exports et comment traiter une demande d’accès. Une répétition sur un dossier fictif permet de vérifier que la demande est orientée vers le bon service sans envoi des données à un destinataire non habilité."
        ]
      }
    ],
    "faq": [
      {
        "q": "Quelle différence avec un audit de conformité ?",
        "a": "L’audit établit des constats ; l’accompagnement déploie ou améliore les procédures convenues."
      },
      {
        "q": "Pouvez-vous appliquer un référentiel sectoriel ?",
        "a": "Oui si l’intitulé, le texte de référence, le périmètre et les responsabilités sont confirmés au cadrage."
      }
    ]
  }
];

export const capabilityGroups = [
  {
    "title": "Modernisation et logiciels",
    "why": "Passer du diagnostic à des services numériques et outils utilisables.",
    "ids": [
      "interoperabilite-rdc",
      "digitalisation-processus-institutionnels-rdc",
      "creation-applications-logiciels-kinshasa-rdc"
    ]
  },
  {
    "title": "Gouvernance, données et blockchain",
    "why": "Organiser les responsabilités, exploiter les données et préparer leur partage.",
    "ids": [
      "gouvernance-des-donnees-rdc",
      "traitement-donnees-massives-rdc",
      "valorisation-donnees-rdc",
      "anonymisation-tokenisation-donnees-rdc",
      "conformite-protection-donnees-rdc",
      "blockchain-rdc-afrique-australe"
    ]
  },
  {
    "title": "Programmes et développement",
    "why": "Concevoir, coordonner et évaluer des interventions impliquant plusieurs acteurs.",
    "ids": [
      "pilotage-programmes-projets-rdc",
      "maitrise-oeuvre-projets-kinshasa",
      "coordination-concertation-rdc",
      "suivi-evaluation-programmes-rdc",
      "ingenierie-developpement-rdc"
    ]
  },
  {
    "title": "Innovation et filières",
    "why": "Créer des hubs, structurer des filières et choisir des instruments de coopération.",
    "ids": [
      "hub-technologique-rdc",
      "politiques-innovation-rdc",
      "partenariats-public-prive-rdc",
      "ecosystemes-clusters-industriels-rdc"
    ]
  },
  {
    "title": "Sécurité et cloud",
    "why": "Protéger les services au quotidien et construire une infrastructure exploitable.",
    "ids": [
      "securite-numerique-rdc",
      "infrastructure-cloud-rdc"
    ]
  }
];
