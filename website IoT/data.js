window.IOT_COURSE = {
  meta: {
    title: "Allume une LED depuis ton téléphone",
    subtitle: "Un atelier IoT pour piloter une vraie LED avec un ESP32, Arduino Cloud et l'application mobile Arduino IoT Cloud Remote.",
    finalResult: "À la fin, un interrupteur ON/OFF sur ton téléphone commande une LED branchée sur la broche GPIO 4 de l'ESP32.",
    difficulty: "Débutant",
    duration: "1 h 30 à 2 h",
    level: "Lycée - première découverte robotique et IoT",
    flow: "Téléphone → Internet → Arduino Cloud → Wi-Fi → ESP32 → LED",
    skills: [
      "Comprendre le principe d'un objet connecté et d'une variable Cloud.",
      "Réaliser et vérifier un circuit LED simple.",
      "Ajouter un ESP32 dans Arduino Cloud.",
      "Créer un Thing, une variable booléenne et un Dashboard.",
      "Téléverser un programme et diagnostiquer les erreurs fréquentes."
    ],
    materials: [
      { name: "Carte ESP32", quantity: "1", image: "assets/guide-images/capture-01.jpg", alt: "Carte ESP32" },
      { name: "LED", quantity: "1", image: "assets/guide-images/capture-02.jpg", alt: "LED de différentes couleurs" },
      { name: "Plaque d'essai", quantity: "1", image: "assets/guide-images/capture-03.jpg", alt: "Plaque d'essai pour montage électronique" },
      { name: "Fils mâle-mâle", quantity: "2", image: "assets/guide-images/capture-04.jpg", alt: "Fils de connexion mâle-mâle" },
      { name: "Câble USB de données", quantity: "1", image: "assets/guide-images/capture-05.jpg", alt: "Câble USB de données" },
      { name: "Ordinateur", quantity: "1" },
      { name: "Téléphone Android ou iOS", quantity: "1" },
      { name: "Réseau Wi-Fi", quantity: "1" }
    ],
    software: [
      "Un compte Arduino gratuit sur https://cloud.arduino.cc.",
      "Arduino Cloud Agent installé sur l'ordinateur.",
      "L'application Arduino IoT Cloud Remote installée depuis le Play Store ou l'App Store."
    ],
    sourceLinks: [
      { label: "Ajouter un appareil à Arduino Cloud", href: "https://support.arduino.cc/hc/en-us/articles/360016495559-Add-a-device-to-Arduino-Cloud" },
      { label: "Guide Arduino Cloud pour ESP32/ESP8266", href: "https://docs.arduino.cc/arduino-cloud/guides/esp32" },
      { label: "Dashboards et widgets", href: "https://docs.arduino.cc/arduino-cloud/cloud-interface/dashboard-widgets" },
      { label: "Application IoT Remote", href: "https://docs.arduino.cc/arduino-cloud/iot-remote-app/getting-started" }
    ]
  },

  arduinoCode: `#include "thingProperties.h"
const int LED_PIN = 4;

void setup() {
  // Initialize serial and wait for port to open:
  Serial.begin(9600);
  // This delay gives the chance to wait for a Serial Monitor without blocking if none is found
  delay(1500);
  pinMode(LED_PIN, OUTPUT);
  digitalWrite(LED_PIN, LOW);

  // Defined in thingProperties.h
  initProperties();

  // Connect to Arduino IoT Cloud
  ArduinoCloud.begin(ArduinoIoTPreferredConnection);

  /*
     The following function allows you to obtain more information
     related to the state of network and IoT Cloud connection and errors
     the higher number the more granular information you'll get.
     The default is 0 (only errors).
     Maximum is 4
  */
  setDebugMessageLevel(2);
  ArduinoCloud.printDebugInfo();
}

void loop() {
  ArduinoCloud.update();
  // Your code here
}

/*
  Since Led is READ_WRITE variable, onLedChange() is
  executed every time a new value is received from IoT Cloud.
*/
void onLedChange() {
  // Add your code here to act upon Led change
  if (led == true) {
    digitalWrite(LED_PIN, HIGH);
  }
  else {
    digitalWrite(LED_PIN, LOW);
  }
}`,

  codeExplanation: [
    { instruction: "const int LED_PIN = 4", role: "Donne un nom clair à la broche GPIO 4 utilisée pour commander la LED." },
    { instruction: "Serial.begin(9600)", role: "Ouvre le moniteur série à 9600 bauds pour lire les messages de connexion." },
    { instruction: "pinMode(LED_PIN, OUTPUT)", role: "Configure GPIO 4 comme une sortie électrique." },
    { instruction: "digitalWrite(LED_PIN, LOW)", role: "Éteint la LED au démarrage." },
    { instruction: "initProperties()", role: "Initialise les propriétés et la variable Cloud générées par Arduino Cloud." },
    { instruction: "ArduinoCloud.begin(...)", role: "Démarre la connexion entre l'ESP32 et Arduino Cloud." },
    { instruction: "ArduinoCloud.update()", role: "Maintient la synchronisation avec le Cloud et doit être exécuté très souvent dans loop()." },
    { instruction: "onLedChange()", role: "Fonction appelée automatiquement lorsque la variable led change." },
    { instruction: "if (led == true)", role: "Si led vaut true, la broche passe à HIGH et la LED s'allume; sinon elle repasse à LOW." }
  ],

  steps: [
    {
      id: "decouvrir-iot",
      title: "Découvrir l'IoT, l'ESP32 et Arduino Cloud",
      objective: "Comprendre ce qu'est un objet connecté et ce que chaque élément du projet apporte.",
      duration: "8 min",
      badge: "Explorateur IoT",
      intro: "L'Internet des objets, ou IoT, désigne des objets physiques équipés d'électronique et d'une connexion Internet. Ils peuvent transmettre des données ou être contrôlés à distance.",
      keyPoints: [
        "Exemples : lampe pilotée par téléphone, montre connectée, arrosage automatique, caméra connectée, poubelle intelligente ou maison intelligente.",
        "L'ESP32 est une carte programmable avec Wi-Fi et Bluetooth intégrés.",
        "Arduino Cloud synchronise une variable entre le téléphone, le tableau de bord et la carte."
      ],
      tables: [
        {
          title: "Rôle de chaque élément",
          headers: ["Élément", "Rôle"],
          rows: [
            ["Téléphone", "Affiche un interrupteur ON/OFF dans l'application Arduino IoT Cloud Remote."],
            ["Arduino Cloud", "Synchronise la variable led entre le Dashboard et la carte."],
            ["ESP32", "Se connecte au Wi-Fi, reçoit la valeur et commande GPIO 4."],
            ["LED", "Transforme la commande électrique en lumière visible."]
          ]
        }
      ],
      instructions: [
        "Lis le flux du projet : Téléphone → Internet → Arduino Cloud → Wi-Fi → ESP32 → LED.",
        "Repère que le téléphone ne commande pas directement la broche : il modifie une variable Cloud.",
        "Garde en tête le nom technique important : la variable s'appellera led."
      ],
      attention: {
        title: "Une variable Cloud n'est pas un fil électrique",
        text: "Le Switch du téléphone change une valeur sur Arduino Cloud. C'est ensuite le programme de l'ESP32 qui transforme cette valeur en action sur GPIO 4."
      },
      troubleshooting: [
        "Si le vocabulaire paraît abstrait, reviens au flux d'information : chaque flèche correspond à une communication.",
        "Ne saute pas cette étape : elle aide à comprendre pourquoi une erreur Wi-Fi ou Cloud bloque la LED."
      ],
      quiz: {
        question: "Quel élément synchronise l'état entre le téléphone et l'ESP32 ?",
        choices: [
          { text: "La LED", correct: false, feedback: "La LED affiche seulement le résultat lumineux; elle ne synchronise aucune donnée." },
          { text: "Arduino Cloud", correct: true, feedback: "Exact. Arduino Cloud synchronise la variable led entre le Dashboard et la carte." },
          { text: "Le câble USB", correct: false, feedback: "Le câble sert au téléversement et à la connexion locale, pas à la synchronisation mobile." }
        ]
      },
      checklist: [
        "Je sais expliquer le trajet Téléphone → Cloud → ESP32 → LED.",
        "Je sais que la variable Cloud du projet s'appelle led.",
        "Je peux citer le rôle de l'ESP32 dans ce montage."
      ]
    },
    {
      id: "preparer-materiel",
      title: "Préparer le matériel et les logiciels",
      objective: "Rassembler tout ce qui est nécessaire avant de brancher ou de configurer quoi que ce soit.",
      duration: "7 min",
      badge: "Atelier prêt",
      intro: "Un bon atelier IoT commence par un poste clair : la carte, les composants, le câble de données, le compte Arduino et l'application mobile.",
      imageTitle: "Matériels nécessaires",
      images: [
        { src: "assets/guide-images/capture-01.jpg", alt: "Carte ESP32", caption: "Carte ESP32" },
        { src: "assets/guide-images/capture-02.jpg", alt: "LED", caption: "LED" },
        { src: "assets/guide-images/capture-03.jpg", alt: "Plaque d'essai", caption: "Plaque d'essai" },
        { src: "assets/guide-images/capture-04.jpg", alt: "Fils mâle-mâle", caption: "Fils mâle-mâle" },
        { src: "assets/guide-images/capture-05.jpg", alt: "Câble USB de données", caption: "Câble USB de données" }
      ],
      tables: [
        {
          title: "Liste des matériels",
          headers: ["Matériel", "Quantité"],
          rows: [
            ["Carte ESP32", "1"],
            ["LED", "1"],
            ["Plaque d'essai", "1"],
            ["Fils mâle-mâle", "2"],
            ["Câble USB de données", "1"],
            ["Ordinateur", "1"],
            ["Téléphone Android/iOS", "1"],
            ["Réseau Wi-Fi", "1"]
          ]
        }
      ],
      instructions: [
        "Prépare un compte Arduino gratuit sur cloud.arduino.cc.",
        "Installe Arduino Cloud Agent sur l'ordinateur si ce n'est pas déjà fait.",
        "Installe Arduino IoT Cloud Remote sur le téléphone.",
        "Vérifie que ton câble USB est bien un câble de données, pas seulement un câble de charge."
      ],
      checklist: [
        "Le compte Arduino est prêt.",
        "L'ESP32, la LED, la plaque et les fils sont sur la table.",
        "Le câble USB est un câble de données.",
        "L'application Arduino IoT Cloud Remote est installée."
      ]
    },
    {
      id: "circuit-led",
      title: "Comprendre et réaliser le circuit de la LED",
      objective: "Identifier l'anode et la cathode, puis câbler la LED sur GPIO 4 et GND.",
      duration: "12 min",
      badge: "Câbleur GPIO",
      intro: "La LED a un sens. Sa patte positive, l'anode, va vers la commande; sa patte négative, la cathode, va vers GND.",
      imageTitle: "montage en circuit",
      images: [
        { src: "assets/guide-images/capture-06.jpg", alt: "Schéma de câblage LED vers ESP32", caption: "Schéma du circuit LED avec ESP32" },
        { src: "assets/guide-images/capture-07.png", alt: "Montage réel de la LED sur plaque d'essai", caption: "Montage réel sur plaque d'essai" }
      ],
      tables: [
        {
          title: "Reconnaître les pattes de la LED",
          headers: ["Patte", "Nom", "Comment la reconnaître", "Connexion"],
          rows: [
            ["Positive", "Anode (+)", "Généralement la patte la plus longue", "Vers GPIO 4"],
            ["Négative", "Cathode (-)", "Patte courte", "Vers GND"]
          ]
        },
        {
          title: "cablage",
          headers: ["Depuis", "Vers"],
          rows: [
            ["ESP32 GPIO 4", "Anode (+) de la LED"],
            ["Cathode (-) de la LED", "ESP32 GND"]
          ]
        }
      ],
      instructions: [
        "Débranche la carte avant toute manipulation.",
        "Place la LED sur la plaque d'essai.",
        "Relie GPIO 4 à l'anode de la LED.",
        "Relie la cathode de la LED à GND.",
        "Si ton kit inclut la résistance de protection montrée dans le schéma, garde-la en série dans le trajet de la LED."
      ],
      attention: {
        title: "Toujours câbler hors tension",
        text: "Débranche l'ESP32 avant de changer les fils. Si la LED est inversée, elle ne s'allumera pas correctement."
      },
      troubleshooting: [
        "LED éteinte en permanence : vérifie le sens anode/cathode et la connexion à GPIO 4.",
        "LED allumée au mauvais moment : vérifie le montage et attends l'étape du programme avant de conclure."
      ],
      quiz: {
        question: "Quelle broche du guide commande la LED ?",
        choices: [
          { text: "GND", correct: false, feedback: "GND est la référence électrique, pas la broche de commande." },
          { text: "3V3", correct: false, feedback: "Le guide commande la LED par GPIO 4, pas directement par 3V3." },
          { text: "GPIO 4", correct: true, feedback: "Oui. Le code et le tableau de câblage utilisent GPIO 4." }
        ]
      },
      checklist: [
        "La carte est débranchée pendant le câblage.",
        "L'anode de la LED va vers GPIO 4.",
        "La cathode va vers GND.",
        "La résistance en série est vérifiée si elle est présente dans le kit."
      ]
    },
    {
      id: "ouvrir-cloud-agent",
      title: "Créer un compte sur Arduino Cloud",
      objective: "Créer un compte Arduino et accéder à l'espace Arduino Cloud.",
      duration: "7 min",
      badge: "Compte Cloud créé",
      intro: "Le même compte Arduino permettra d'utiliser Arduino Cloud sur l'ordinateur et de retrouver le Dashboard dans l'application mobile.",
      images: [
        { src: "assets/guide-images/capture-08.png", alt: "Page de connexion Arduino Cloud", caption: "Créer un compte Arduino ou se connecter" }
      ],
      instructionImageMap: {
        2: [1]
      },
      keyPoints: [
        "Utilise une adresse e-mail accessible pour confirmer le compte.",
        "Conserve les identifiants du compte Arduino.",
        "Utilise ensuite ce même compte sur l'ordinateur et le téléphone."
      ],
      instructions: [
        "Sur l'ordinateur, ouvre https://cloud.arduino.cc.",
        "Clique sur Create your account.",
        "Renseigne les informations demandées et crée le compte.",
        "Ouvre l'e-mail de confirmation envoyé par Arduino et valide l'adresse.",
        "Retourne sur Arduino Cloud, connecte-toi puis clique sur Get Started si l'écran le demande."
      ],
      attention: {
        title: "Utilise le même compte partout",
        text: "Le compte créé ici devra aussi être utilisé dans l'application Arduino IoT Cloud Remote afin de retrouver le même Dashboard."
      },
      troubleshooting: [
        "E-mail de confirmation introuvable : vérifie le dossier des courriers indésirables.",
        "Connexion refusée : vérifie l'adresse e-mail et réinitialise le mot de passe si nécessaire."
      ],
      checklist: [
        "Le compte Arduino est créé.",
        "L'adresse e-mail est confirmée.",
        "Je peux accéder à Arduino Cloud avec ce compte."
      ]
    },
    {
      id: "ajouter-esp32",
      title: "Ajouter l'ESP32 dans Arduino Cloud",
      objective: "Enregistrer la carte ESP32 comme Device et sauvegarder les identifiants.",
      duration: "12 min",
      badge: "Device enregistré",
      intro: "Avant de créer le programme, Arduino Cloud doit connaître la carte qui sera connectée au projet.",
      images: [
        { src: "assets/guide-images/capture-09.png", alt: "Section Devices dans Arduino Cloud", caption: "Ouvrir la section Devices" },
        { src: "assets/guide-images/capture-10.png", alt: "Bouton + Device dans Arduino Cloud", caption: "Cliquer sur + Device" },
        { src: "assets/guide-images/capture-11.png", alt: "Choisir compatible device", caption: "Choisir Compatible device" },
        { src: "assets/guide-images/capture-12.png", alt: "Sélection du modèle ESP32", caption: "Sélectionner ESP32 et le modèle de la carte" },
        { src: "assets/guide-images/capture-13.png", alt: "Secret Key Arduino Cloud", caption: "Sauvegarder Device ID et Secret Key" }
      ],
      instructionImageMap: {
        1: [1],
        2: [2],
        3: [3],
        4: [4],
        6: [5]
      },
      instructions: [
        "Ouvre la section Devices.",
        "Clique sur + Device.",
        "Choisis Compatible device.",
        "Choisis ESP32 et sélectionne le modèle correspondant à ta carte.",
        "Donne un nom clair à l'appareil, par exemple ESP32_LED_Classe.",
        "Sauvegarde immédiatement le Device ID et la Secret Key."
      ],
      attention: {
        title: "La Secret Key ne se récupère pas",
        text: "Si la clé secrète est perdue, Arduino Cloud ne permet pas de la retrouver. Télécharge le fichier ou copie la clé dans un endroit sûr."
      },
      troubleshooting: [
        "ESP32 non reconnue : vérifie le câble USB, le port et les pilotes CP210x ou CH340 selon ta carte.",
        "Mauvais modèle sélectionné : recommence la sélection avec la référence exacte écrite sur ta carte."
      ],
      checklist: [
        "L'ESP32 apparaît dans Devices.",
        "Le nom de la carte est clair.",
        "Device ID et Secret Key sont sauvegardés."
      ]
    },
    {
      id: "creer-thing",
      title: "Créer le Thing LED_Telephone",
      objective: "Créer le conteneur Arduino Cloud qui regroupe la carte, le réseau, les variables et le programme.",
      duration: "7 min",
      badge: "Thing créé",
      intro: "Dans Arduino Cloud, un Thing regroupe tous les éléments d'un projet IoT : appareil, variables, réseau et sketch.",
      images: [
        { src: "assets/guide-images/capture-14.png", alt: "Création d'un Thing dans Arduino Cloud", caption: "Créer un Thing et le nommer LED_Telephone" }
      ],
      instructionImageMap: {
        3: [1]
      },
      instructions: [
        "Ouvre Things dans Arduino Cloud.",
        "Clique sur + Thing.",
        "Nomme le Thing LED_Telephone."
      ],
      attention: {
        title: "Un Thing n'est pas encore le Dashboard",
        text: "Le Thing contient la logique du projet. Le Dashboard viendra plus tard pour afficher l'interrupteur."
      },
      checklist: [
        "Le Thing LED_Telephone existe.",
        "Je sais qu'il regroupe appareil, variable, réseau et sketch."
      ]
    },
    {
      id: "variable-led",
      title: "Créer la variable Cloud led",
      objective: "Créer une variable booléenne modifiable par le téléphone et l'ESP32.",
      duration: "10 min",
      badge: "Variable Cloud",
      intro: "La variable led représente l'état de l'interrupteur : false pour OFF, true pour ON.",
      images: [
        { src: "assets/guide-images/capture-15.png", alt: "Ajout de la variable led", caption: "Créer la variable Cloud led" }
      ],
      instructionImageMap: {
        5: [1]
      },
      tables: [
        {
          title: "Paramètres exacts de la variable",
          headers: ["Paramètre", "Valeur"],
          rows: [
            ["Nom", "led"],
            ["Type", "Boolean"],
            ["Permission", "Read & Write"],
            ["Update policy", "On change"]
          ]
        }
      ],
      instructions: [
        "Dans le Thing, clique sur Add Variable.",
        "Saisis exactement le nom led.",
        "Choisis le type Boolean.",
        "Sélectionne la permission Read & Write.",
        "Choisis l'update policy On change."
      ],
      quiz: {
        question: "Pourquoi la variable led doit-elle être en Read & Write ?",
        choices: [
          { text: "Pour que le téléphone puisse lire et modifier l'état", correct: true, feedback: "Oui. Le téléphone doit afficher l'état et pouvoir changer ON/OFF." },
          { text: "Pour rendre la LED plus lumineuse", correct: false, feedback: "La luminosité dépend du circuit, pas de la permission Cloud." },
          { text: "Pour supprimer le Wi-Fi", correct: false, feedback: "La variable Cloud a besoin de la connexion réseau pour être synchronisée." }
        ]
      },
      checklist: [
        "La variable s'appelle exactement led.",
        "Le type est Boolean.",
        "La permission est Read & Write."
      ]
    },
    {
      id: "associer-wifi",
      title: "Associer l'appareil et configurer le Wi-Fi",
      objective: "Relier le Thing à l'ESP32 puis renseigner le réseau utilisé par la carte.",
      duration: "10 min",
      badge: "Wi-Fi prêt",
      intro: "L'ESP32 doit être associé au Thing et connaître les identifiants Wi-Fi pour se connecter à Arduino Cloud.",
      images: [
        { src: "assets/guide-images/capture-16.png", alt: "Choix de l'appareil associé", caption: "Associer le Device créé au Thing" },
        { src: "assets/guide-images/capture-17.png", alt: "Configuration du réseau Wi-Fi", caption: "Renseigner le réseau Wi-Fi" },
        { src: "assets/guide-images/capture-18.png", alt: "Passage vers le Sketch Arduino Cloud", caption: "Cliquer sur Go to Sketch après configuration" }
      ],
      instructionImageMap: {
        1: [1],
        3: [2],
        6: [3]
      },
      instructions: [
        "Dans Associated Device, clique sur Choose from your list.",
        "Choisis l'appareil ESP32 créé précédemment puis confirme.",
        "Dans Network, clique sur Change Network.",
        "Saisis le SSID et le mot de passe du réseau Wi-Fi.",
        "Si Arduino Cloud demande la Secret Key, colle celle sauvegardée lors de l'ajout du Device.",
        "Clique sur Go to Sketch pour passer au programme."
      ],
      attention: {
        title: "Le Wi-Fi de l'ESP32 doit être compatible",
        text: "Si l'appareil reste OFFLINE plus tard, vérifie d'abord le SSID, le mot de passe et l'utilisation d'un réseau 2,4 GHz."
      },
      troubleshooting: [
        "Erreur Secret Key : recopie la clé sauvegardée ou réenregistre l'appareil si elle est perdue.",
        "Connexion Wi-Fi impossible : rapproche la carte du routeur et vérifie le mot de passe."
      ],
      checklist: [
        "Le Thing est associé au bon ESP32.",
        "Le SSID et le mot de passe Wi-Fi sont saisis.",
        "La Secret Key est disponible si Arduino Cloud la demande.",
        "Je peux accéder à l'onglet Sketch."
      ]
    },
    {
      id: "installer-cloud-agent",
      title: "Installer Arduino Cloud Agent",
      objective: "Installer l'Agent afin que le navigateur puisse détecter l'ESP32 connecté en USB.",
      duration: "8 min",
      badge: "Agent prêt",
      intro: "Arduino Cloud Agent est un petit logiciel installé sur l'ordinateur qui permet au navigateur de communiquer avec une carte Arduino ou ESP32 connectée par USB.",
      images: [
        { src: "assets/guide-images/capture-19.png", alt: "Installation ou vérification Arduino Cloud Agent", caption: "Installer Arduino Cloud Agent depuis l'éditeur Cloud" }
      ],
      instructionImageMap: {
        3: [1]
      },
      keyPoints: [
        "L'Agent détecte la carte et son port USB.",
        "Il aide Arduino Cloud Editor à identifier le type de carte.",
        "Il permet le téléversement depuis le navigateur et l'accès au moniteur série."
      ],
      instructions: [
        "Dans l'éditeur Arduino Cloud, vérifie si un message indique que l'Agent doit être installé.",
        "Si l'Agent est déjà installé et actif, passe directement à la programmation.",
        "Sinon, clique sur Learn more.",
        "Télécharge Arduino Cloud Agent pour le système de l'ordinateur.",
        "Ouvre le fichier téléchargé et suis les étapes de l'installation.",
        "Lance Arduino Cloud Agent et autorise son exécution si l'ordinateur le demande.",
        "Retourne dans Arduino Cloud, recharge la page et laisse l'Agent actif pendant la programmation."
      ],
      attention: {
        title: "Sans Agent, le navigateur ne voit pas l'ESP32",
        text: "Si Arduino Cloud Agent n'est pas installé ou lancé, Arduino Cloud peut ne pas détecter la carte et son port USB."
      },
      troubleshooting: [
        "Agent non détecté : relance l'Agent puis recharge la page Arduino Cloud.",
        "Installation bloquée : vérifie les autorisations de l'ordinateur puis relance l'installateur."
      ],
      checklist: [
        "Arduino Cloud Agent est installé.",
        "L'Agent est lancé sur l'ordinateur.",
        "Arduino Cloud ne demande plus d'installer l'Agent."
      ]
    },
    {
      id: "programmer-esp32",
      title: "Écrire et comprendre le programme",
      objective: "Copier le sketch du guide et comprendre les lignes qui commandent la LED.",
      duration: "18 min",
      badge: "Sketch compris",
      intro: "Arduino Cloud génère automatiquement plusieurs fichiers, notamment thingProperties.h. Le programme principal utilise la variable led pour allumer ou éteindre GPIO 4.",
      instructions: [
        "Ouvre l'onglet Sketch du Thing.",
        "Ne supprime pas thingProperties.h, initProperties() ou ArduinoCloud.update().",
        "Copie le programme du guide dans l'éditeur Cloud."
      ],
      code: {
        language: "arduino",
        title: "Programme Arduino Cloud",
        contentKey: "arduinoCode"
      },
      codeExplanation: true,
      attention: {
        title: "onLedChange() dépend du nom de la variable",
        text: "Pour une variable nommée led, Arduino Cloud génère normalement onLedChange(). Si ton éditeur affiche un autre prototype, adapte le nom de la fonction au prototype généré."
      },
      troubleshooting: [
        "Erreur de compilation : vérifie que thingProperties.h existe et que initProperties() n'a pas été supprimé.",
        "LED qui ne change pas : vérifie que ArduinoCloud.update() est bien dans loop().",
        "Réponse lente : évite les longs delay() dans loop()."
      ],
      quiz: {
        question: "Que fait ArduinoCloud.update() ?",
        choices: [
          { text: "Il choisit automatiquement la broche de la LED", correct: false, feedback: "La broche est choisie par const int LED_PIN = 4." },
          { text: "Il maintient la communication et synchronise les variables", correct: true, feedback: "Exact. Cette ligne doit tourner souvent dans loop()." },
          { text: "Il installe Arduino Cloud Agent", correct: false, feedback: "L'Agent est un logiciel installé sur l'ordinateur, pas une ligne du sketch." }
        ]
      },
      checklist: [
        "Le programme est copié dans l'éditeur Cloud.",
        "LED_PIN vaut 4.",
        "pinMode configure la broche en sortie.",
        "ArduinoCloud.update() est bien dans loop().",
        "onLedChange() écrit HIGH ou LOW selon led."
      ]
    },
    {
      id: "televerser",
      title: "Téléverser et vérifier la connexion",
      objective: "Envoyer le programme vers l'ESP32 et confirmer que la carte devient ONLINE.",
      duration: "12 min",
      badge: "Carte en ligne",
      intro: "Une fois le sketch prêt, l'ESP32 doit recevoir le programme et réussir sa connexion à Arduino Cloud.",
      instructions: [
        "Relie l'ESP32 à l'ordinateur avec un câble USB de données.",
        "Sélectionne la carte et le port si Arduino Cloud le demande.",
        "Clique sur Verify and Upload.",
        "Attends la compilation puis le téléversement.",
        "Si l'ESP32 reste bloqué sur Connecting..., maintiens BOOT pendant le début du téléversement puis relâche quand l'écriture commence.",
        "Ouvre le Serial Monitor à 9600 bauds.",
        "Après quelques secondes, vérifie que la carte apparaît ONLINE dans Arduino Cloud."
      ],
      attention: {
        title: "Ne construis pas le Dashboard si l'appareil est OFFLINE",
        text: "Un appareil OFFLINE ne peut pas recevoir les ordres du téléphone. Corrige cette étape avant de continuer."
      },
      troubleshooting: [
        "Téléversement bloqué : utilise le bouton BOOT au début de l'envoi.",
        "Mauvais port USB : essaie un autre port et vérifie l'Agent.",
        "Carte non reconnue : installe le pilote CP210x ou CH340 approprié."
      ],
      checklist: [
        "Le câble USB de données est branché.",
        "Verify and Upload est terminé.",
        "Le Serial Monitor est réglé à 9600 bauds.",
        "L'appareil apparaît ONLINE."
      ]
    },
    {
      id: "dashboard-switch",
      title: "Créer le Dashboard et ajouter un Switch",
      objective: "Construire l'interface de contrôle et lier le Switch à la variable led.",
      duration: "12 min",
      badge: "Dashboard actif",
      intro: "Le Dashboard est l'écran de contrôle. Le widget Switch ne commande pas directement la broche : il change la variable led, puis onLedChange() applique cette valeur à GPIO 4.",
      images: [
        { src: "assets/guide-images/capture-20.png", alt: "Création du Dashboard Commande LED", caption: "Créer le Dashboard Commande LED" },
        { src: "assets/guide-images/capture-21.png", alt: "Liste des widgets Arduino Cloud", caption: "Ajouter un widget Switch" },
        { src: "assets/guide-images/capture-22.png", alt: "Switch sur le Dashboard", caption: "Placer le Switch sur le Dashboard" },
        { src: "assets/guide-images/capture-23.png", alt: "Liaison du widget à la variable led", caption: "Lier le Switch à la variable led" }
      ],
      instructionImageMap: {
        3: [1],
        4: [2],
        5: [3, 4]
      },
      instructions: [
        "Ouvre Dashboards.",
        "Clique sur Build Dashboard.",
        "Nomme le Dashboard Commande LED.",
        "Clique sur Add puis choisis Switch.",
        "Lie le widget à la variable led.",
        "Sur l'ordinateur, passe le Switch sur ON : la LED doit s'allumer en moins de quelques secondes.",
        "Passe le Switch sur OFF : la LED doit s'éteindre."
      ],
      attention: {
        title: "Le bon lien est indispensable",
        text: "Si le Switch est lié à une autre variable, l'interface peut bouger sans jamais changer la LED."
      },
      troubleshooting: [
        "Le Switch bouge mais pas la LED : vérifie la liaison à led et la fonction onLedChange().",
        "La carte est OFFLINE : retourne à l'étape de téléversement et de Wi-Fi."
      ],
      quiz: {
        question: "Le Switch du Dashboard agit sur quoi en premier ?",
        choices: [
          { text: "La cathode de la LED", correct: false, feedback: "Le Dashboard ne touche pas directement au câblage." },
          { text: "Le bouton BOOT de l'ESP32", correct: false, feedback: "BOOT sert seulement dans certains cas de téléversement." },
          { text: "La variable Cloud led", correct: true, feedback: "Oui. Le programme de l'ESP32 lit ensuite cette valeur via onLedChange()." }
        ]
      },
      checklist: [
        "Le Dashboard s'appelle Commande LED.",
        "Un widget Switch est ajouté.",
        "Le Switch est lié à la variable led.",
        "La LED réagit sur ON et OFF depuis l'ordinateur."
      ]
    },
    {
      id: "telephone",
      title: "Contrôler la LED depuis le téléphone",
      objective: "Retrouver le Dashboard dans l'application mobile et commander la LED à distance.",
      duration: "8 min",
      badge: "Commande mobile",
      intro: "L'application Arduino IoT Cloud Remote affiche le même Dashboard que le navigateur si tu utilises le même compte Arduino.",
      images: [
        { src: "assets/guide-images/capture-24.png", alt: "Application Arduino IoT Cloud Remote", caption: "Ouvrir le Dashboard dans l'application mobile" }
      ],
      instructionImageMap: {
        3: [1]
      },
      instructions: [
        "Installe Arduino IoT Cloud Remote sur Android ou iOS.",
        "Connecte-toi avec le même compte Arduino que sur l'ordinateur.",
        "Ouvre le Dashboard Commande LED.",
        "Appuie sur ON/OFF et observe la LED.",
        "Le téléphone peut utiliser le Wi-Fi ou les données mobiles; l'ESP32 doit rester connecté à Internet."
      ],
      attention: {
        title: "Même compte, même Dashboard",
        text: "Si le Dashboard n'apparaît pas, vérifie que l'application mobile utilise le même compte Arduino que l'ordinateur."
      },
      troubleshooting: [
        "Dashboard introuvable : vérifie le compte et la connexion de l'application.",
        "LED sans réaction : vérifie que l'ESP32 est ONLINE et que le Switch est lié à led.",
        "État non synchronisé : attends quelques secondes puis vérifie la connexion Internet."
      ],
      checklist: [
        "L'application mobile est installée.",
        "Je suis connecté au bon compte Arduino.",
        "Le Dashboard Commande LED apparaît.",
        "La LED répond depuis le téléphone."
      ]
    },
    {
      id: "depanner",
      title: "Tester le projet et résoudre les erreurs fréquentes",
      objective: "Utiliser une démarche problème → cause → solution pour corriger les blocages courants.",
      duration: "12 min",
      badge: "Débogueur IoT",
      intro: "Un projet IoT dépend du matériel, du code, du Wi-Fi et du Cloud. Le bon réflexe est d'isoler le niveau qui bloque.",
      instructions: [
        "Observe le symptôme exact : LED, téléversement, Wi-Fi, Dashboard ou téléphone.",
        "Compare le symptôme avec le tableau de dépannage.",
        "Corrige une seule cause à la fois, puis reteste.",
        "Ne continue pas si l'ESP32 est OFFLINE."
      ],
      tables: [
        {
          title: "Dépannage du guide",
          headers: ["Problème", "Cause probable", "Solution"],
          rows: [
            ["La LED ne s'allume jamais", "LED inversée ou mauvais câblage", "Débranche; inverse la LED; vérifie GPIO 4, résistance et GND."],
            ["La LED reste allumée", "Broche flottante ou code absent", "Vérifie pinMode et digitalWrite LOW dans setup()."],
            ["ESP32 OFFLINE", "SSID/mot de passe erroné, Wi-Fi 5 GHz, clé incorrecte", "Utilise un réseau 2,4 GHz; ressaisis les identifiants; rapproche la carte du routeur."],
            ["Carte non détectée", "Câble de charge ou pilote USB absent", "Essaie un câble de données, un autre port USB ou installe le pilote CP210x/CH340 approprié."],
            ["Téléversement bloqué", "Mode boot non activé", "Maintiens BOOT au début du téléversement, puis relâche."],
            ["Le Switch bouge mais pas la LED", "Variable mal liée ou callback incorrect", "Lie le widget à led et vérifie onLedChange()."],
            ["Erreur Secret Key", "Clé perdue ou fausse", "Supprime ou réenregistre l'appareil si nécessaire et conserve la nouvelle clé."],
            ["Réponse lente", "Internet instable ou loop bloquée", "Évite les longs delay(); garde ArduinoCloud.update() exécuté fréquemment."],
            ["La LED agit à l'envers", "Montage particulier ou module actif à LOW", "Inverse HIGH et LOW uniquement si le matériel l'exige."]
          ]
        }
      ],
      attention: {
        title: "Un test réussi se voit à deux endroits",
        text: "La LED répond depuis le téléphone, et l'état du Switch reste synchronisé sur le téléphone et dans le navigateur."
      },
      troubleshooting: [
        "Commence toujours par l'alimentation et le câble USB.",
        "Ensuite vérifie le Cloud : Device ONLINE, variable led, Dashboard lié.",
        "Enfin vérifie le code : LED_PIN, pinMode, ArduinoCloud.update() et onLedChange()."
      ],
      quiz: {
        question: "Si l'appareil est OFFLINE, que faut-il corriger en priorité ?",
        choices: [
          { text: "La connexion Wi-Fi ou les identifiants Cloud", correct: true, feedback: "Oui. Un appareil OFFLINE ne reçoit pas les ordres du téléphone." },
          { text: "La couleur du Dashboard", correct: false, feedback: "L'apparence du Dashboard ne résout pas la connexion de la carte." },
          { text: "Le nom du câble USB", correct: false, feedback: "Le câble peut compter pour la détection, mais OFFLINE indique surtout la connexion réseau ou Cloud." }
        ]
      },
      checklist: [
        "Je sais chercher une cause probable avant de changer le montage.",
        "Je sais quoi vérifier si l'ESP32 est OFFLINE.",
        "Je sais quoi vérifier si le Switch bouge mais pas la LED.",
        "Le projet répond depuis ordinateur et téléphone."
      ]
    },
    {
      id: "terminer",
      title: "Terminer le projet et aller plus loin",
      objective: "Valider le projet complet, résumer les acquis et choisir un défi supplémentaire.",
      duration: "10 min",
      badge: "Objet connecté validé",
      intro: "Le parcours est terminé quand la LED répond depuis le téléphone et que tu peux expliquer le rôle de chaque partie du système.",
      instructions: [
        "Refais un test ON puis OFF depuis le téléphone.",
        "Vérifie que le Switch reste synchronisé sur le téléphone et le navigateur.",
        "Relis les compétences acquises.",
        "Choisis un défi pour améliorer le projet (vous trouvez une liste des défis ci-dessous)."
      ],
      tables: [
        {
          title: "Questions rapides",
          headers: ["Question", "Réponse attendue"],
          rows: [
            ["Pourquoi utiliser une résistance ?", "Pour limiter le courant et protéger la LED et la broche."],
            ["Pourquoi led est-elle booléenne ?", "Parce qu'elle représente deux états : ON et OFF."],
            ["Que fait ArduinoCloud.update() ?", "Il maintient la communication et synchronise les variables."],
            ["Que se passe-t-il sans Internet ?", "Le contrôle distant par Arduino Cloud ne fonctionne plus."],
            ["Pourquoi Read & Write ?", "Le téléphone doit lire l'état et pouvoir le modifier."]
          ]
        },
        {
          title: "Glossaire express",
          headers: ["Terme", "Définition simple"],
          rows: [
            ["IoT / Internet des objets", "Objets physiques capables d'échanger des données par un réseau."],
            ["Cloud", "Serveurs accessibles par Internet qui stockent, traitent ou transmettent des données."],
            ["ESP32", "Microcontrôleur programmable avec Wi-Fi et Bluetooth intégrés."],
            ["GPIO", "Broche programmable pouvant lire ou produire un signal électrique."],
            ["SSID", "Nom du réseau Wi-Fi."],
            ["Variable Cloud", "Valeur synchronisée entre la carte et Arduino Cloud."],
            ["Thing", "Conteneur Arduino Cloud regroupant appareil, variables, réseau et sketch."],
            ["Dashboard", "Écran de contrôle composé de widgets."],
            ["Widget", "Élément d'interface : interrupteur, bouton, jauge ou graphique."],
            ["Booléen", "Type de donnée à deux valeurs : vrai/faux."]
          ]
        }
      ],
      challengeList: [
        "Ajouter une deuxième LED avec une deuxième variable Cloud.",
        "Remplacer le Switch par un bouton momentané et créer un effet clignotant.",
        "Ajouter un capteur de lumière et afficher sa valeur dans une jauge.",
        "Créer une règle : allumer automatiquement la LED si la luminosité devient faible.",
        "Construire une mini-lampe connectée sans utiliser le secteur 230 V.",
        "Défi recommandé : ajouter un bouton physique local qui commande la même LED tout en gardant l'état du Dashboard synchronisé."
      ],
      quiz: {
        question: "Que se passe-t-il sans Internet dans ce projet ?",
        choices: [
          { text: "La LED devient automatiquement plus forte", correct: false, feedback: "La connexion Internet ne modifie pas la luminosité de la LED." },
          { text: "Le contrôle distant par Arduino Cloud ne fonctionne plus", correct: true, feedback: "Exact. Le téléphone et l'ESP32 ont besoin du Cloud pour rester synchronisés." },
          { text: "Le GPIO 4 devient GND", correct: false, feedback: "Les broches physiques ne changent pas de rôle à cause d'Internet." }
        ]
      },
      checklist: [
        "La résistance est en série avec la LED si elle est prévue dans le montage.",
        "L'anode va vers GPIO 4 et la cathode vers GND.",
        "L'appareil ESP32 est enregistré et associé au Thing.",
        "La variable led est Boolean, Read & Write, On change.",
        "Le sketch compile et se téléverse.",
        "L'appareil apparaît ONLINE.",
        "Le widget Switch est lié à led.",
        "La LED répond depuis le téléphone."
      ]
    }
  ],

  troubleshooting: [
    {
      category: "Matériel",
      problem: "La LED ne s'allume jamais",
      causes: ["LED inversée", "Mauvais câblage", "GPIO 4 ou GND mal raccordé"],
      solutions: ["Débranche l'ESP32.", "Inverse la LED si nécessaire.", "Vérifie GPIO 4, la résistance en série si elle est utilisée, puis GND."]
    },
    {
      category: "Matériel",
      problem: "La LED reste allumée",
      causes: ["Broche flottante", "Code absent ou incomplet"],
      solutions: ["Vérifie pinMode(LED_PIN, OUTPUT).", "Vérifie digitalWrite(LED_PIN, LOW) dans setup()."]
    },
    {
      category: "Réseau",
      problem: "ESP32 OFFLINE",
      causes: ["SSID ou mot de passe erroné", "Réseau 5 GHz", "Secret Key incorrecte", "Signal Wi-Fi trop faible"],
      solutions: ["Utilise un réseau 2,4 GHz.", "Ressaisis les identifiants.", "Rapproche la carte du routeur.", "Vérifie la Secret Key."]
    },
    {
      category: "USB",
      problem: "Carte non détectée",
      causes: ["Câble USB uniquement destiné à la charge", "Pilote USB absent", "Mauvais port USB"],
      solutions: ["Essaie un câble USB de données.", "Change de port USB.", "Installe le pilote CP210x ou CH340 adapté à la carte."]
    },
    {
      category: "Téléversement",
      problem: "Téléversement bloqué",
      causes: ["Mode boot non activé", "Port incorrect", "Agent non disponible"],
      solutions: ["Maintiens BOOT au début du téléversement.", "Relâche lorsque l'écriture commence.", "Vérifie Arduino Cloud Agent et le port sélectionné."]
    },
    {
      category: "Dashboard",
      problem: "Le Switch bouge mais pas la LED",
      causes: ["Widget lié à la mauvaise variable", "Callback incorrect", "Appareil OFFLINE"],
      solutions: ["Lie le widget à led.", "Vérifie onLedChange().", "Vérifie que l'ESP32 est ONLINE."]
    },
    {
      category: "Cloud",
      problem: "Erreur Secret Key",
      causes: ["Clé perdue", "Clé recopiée avec une erreur", "Appareil réenregistré"],
      solutions: ["Recopie la clé sauvegardée.", "Si elle est perdue, supprime ou réenregistre l'appareil.", "Conserve la nouvelle clé immédiatement."]
    },
    {
      category: "Code",
      problem: "Réponse lente",
      causes: ["Internet instable", "loop() bloquée", "delay() trop long"],
      solutions: ["Garde ArduinoCloud.update() exécuté fréquemment.", "Évite les longs delay().", "Teste la stabilité de la connexion Internet."]
    },
    {
      category: "Matériel",
      problem: "La LED agit à l'envers",
      causes: ["Montage particulier", "Module actif à LOW"],
      solutions: ["Vérifie d'abord le câblage.", "Inverse HIGH et LOW uniquement si le matériel l'exige."]
    }
  ]
};
