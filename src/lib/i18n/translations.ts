import type { Platform, ReviewData } from "@/types/review";
import type { EditorUiLabels } from "@/components/ReviewGeneratorPage";
import type { EuropeanLocale } from "@/lib/seo/i18n-routes";

export interface LocalizedToolTranslation {
  seoTitle: string;
  seoDescription: string;
  breadcrumbLabel: string;
  badge: string;
  h1: string;
  heroDescription: string;
  initialPlatform: Platform;
  lockPlatform: boolean;
  initialSample: Partial<ReviewData>;
  stepsTitle: string;
  steps: { title: string; detail: string }[];
  tipLabel: string;
  tipText: string;
  otherToolsTitle: string;
}

export interface LocalizedDirectoryTranslation {
  seoTitle: string;
  seoDescription: string;
  breadcrumbHome: string;
  breadcrumbCurrent: string;
  eyebrow: string;
  h1: string;
  intro: string;
  toolCountLabel: string;
  openTemplateLabel: string;
  featuredTitle: string;
}

export interface LocalizedHomeTranslation {
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  disclaimerPill: string;
  h1: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  jumpLabel: string;
  footerNote: string;
  toolsHeading: string;
  toolsSubheading: string;
  workflowHeading: string;
  workflowSteps: { title: string; detail: string }[];
}

export interface LocaleBundle {
  locale: EuropeanLocale;
  intlLocale: string;
  noticeTitle: string;
  noticeBody: string;
  breadcrumbHome: string;
  editorLabels: EditorUiLabels;
  home: LocalizedHomeTranslation;
  directory: LocalizedDirectoryTranslation;
  tools: {
    "review-card-generator": LocalizedToolTranslation;
    "google-review-mockup": LocalizedToolTranslation;
    "testimonial-card-generator": LocalizedToolTranslation;
  };
}

export const EUROPEAN_TRANSLATIONS: Record<EuropeanLocale, LocaleBundle> = {
  de: {
    locale: "de",
    intlLocale: "de-DE",
    noticeTitle: "Nur für Design-Prototypen:",
    noticeBody:
      "Alle erstellten Bewertungskarten sind fiktive Platzhalter für UI/UX-Entwürfe, Präsentationen und Layout-Tests – niemals für echte Bewertungsportale.",
    breadcrumbHome: "Startseite",
    editorLabels: {
      fillSample: "Fiktives Beispiel einfügen",
      randomize: "Zufallsbeispiel",
      authorName: "Name der Person",
      usernameRole: "Benutzername / Rolle",
      rating: "Bewertung",
      headlineTitle: "Überschrift / Titel",
      bodyLabel: "Bewertungstext",
      likes: "Gefällt mir",
      replies: "Antworten",
      shares: "Geteilt",
      loadExample: "Beispiel laden:",
      largeTextQa: "Große Schrift QA",
      sharePreset: "Vorlage teilen",
      templateBadge: "UI-Entwurf",
    },
    home: {
      seoTitle: "Bewertungskarte erstellen – UI Mockup Generator | ReviewCraft",
      seoDescription:
        "Erstelle fiktive Bewertungskarten und Kundenstimmen-Layouts direkt im Browser für UI-Design, Präsentationen und Mobile-Tests.",
      eyebrow: "DEIN DESIGN-WORKSPACE",
      disclaimerPill: "Simulierte Prototypen nur für Design & QA-Tests",
      h1: "Eine Bewertungskarte für dein Design erstellen",
      description:
        "Entwirf fiktive Bewertungskarten und Testimonial-Layouts direkt im Browser. Wähle eine Vorlage, teste lange deutsche Begriffe bei 390 px Breite und exportiere saubere Grafiken.",
      primaryCta: "Bewertungskarte erstellen",
      secondaryCta: "Vorlagen entdecken",
      jumpLabel: "Direkt im Editor testen ↓",
      footerNote: "Direkt im Browser · Kostenlos · Keine Anmeldung nötig",
      toolsHeading: "Wähle das passende Werkzeug",
      toolsSubheading:
        "Jede Vorlage startet mit einem eindeutigen fiktiven Testbeispiel für Design-Reviews und Frontend-QA.",
      workflowHeading: "In drei Schritten vom Entwurf zum Export",
      workflowSteps: [
        {
          title: "Vorlage und Thema wählen",
          detail: "Starte mit einer neutralen Bewertungskarte, einem Google-Karten-Stil oder einem SaaS-Zitat.",
        },
        {
          title: "Text und Kontrast prüfen",
          detail: "Teste lange zusammengesetzte deutsche Wörter im Hell- und Dunkelmodus bei 320 px und 390 px.",
        },
        {
          title: "Als PNG, JPEG oder WebP exportieren",
          detail: "Speichere deinen UI-Entwurf direkt aus dem Browser für Figma, Folien oder Dokumentationen.",
        },
      ],
    },
    directory: {
      seoTitle: "Bewertungsvorlagen für UI-Design entdecken | ReviewCraft",
      seoDescription:
        "Durchsuche alle UI-Vorlagen für Bewertungskarten, Marktplätze und lokale Profile mit lokalisierten Beispielen.",
      breadcrumbHome: "Startseite",
      breadcrumbCurrent: "Bewertungsvorlagen",
      eyebrow: "VORLAGEN-VERZEICHNIS",
      h1: "UI-Vorlagen für Bewertungskarten vergleichen",
      intro:
        "Vergleiche Layout-Strukturen, Sterne-Kontraste und Textumbrüche über führende Bewertungsplattformen hinweg – vollständig im Browser anpassbar.",
      toolCountLabel: "Verfügbare UI-Vorlagen",
      openTemplateLabel: "Vorlage öffnen",
      featuredTitle: "Spezialisierte Generatoren auf Deutsch",
    },
    tools: {
      "review-card-generator": {
        seoTitle: "Bewertungskarte erstellen für Web & Mobile | ReviewCraft",
        seoDescription:
          "Gestalte neutrale Bewertungskarten für Web, Mobile und Figma. Prüfe lange Namen, Sterne-Skalen und Zeilenumbrüche direkt im Browser.",
        breadcrumbLabel: "Bewertungskarte",
        badge: "UI-Komponenten-Prototyping",
        h1: "Bewertungskarte für Web und Mobile gestalten",
        heroDescription:
          "Passe Namen, Sterne-Bewertung, Titel und langen Beispieltext an, um Umbrüche und Abstände bei 390 px Breite zuverlässig zu testen.",
        initialPlatform: "ecommerce",
        lockPlatform: false,
        initialSample: {
          id: "sample-de-review-card",
          name: "Maximilian Weber (Beispiel)",
          username: "maximilian.qa",
          title: "Beispiel: Saubere Zeilenumbrüche bei langen Produktbewertungen",
          content:
            "Fiktiver Testtext für die Qualitätsprüfung von Benutzeroberflächen: Auch zusammengesetzte deutsche Fachbegriffe bleiben in schmalen Mobilansichten sauber lesbar, ohne dass Bewertungssterne oder Datumsangaben abgeschnitten werden.",
          rating: 4.5,
          likes: 14,
          replies: 2,
          shares: 1,
        },
        stepsTitle: "So testest du deine Bewertungskarte",
        steps: [
          {
            title: "Inhalte im Tab Content anpassen",
            detail: "Bearbeite Name, Überschrift und Beschreibung mit realistischer Textlänge.",
          },
          {
            title: "Mobilgerät unter Device wählen",
            detail: "Wechsle zwischen Smartphone (390 px) und Desktop, um Umbrüche zu prüfen.",
          },
          {
            title: "Grafik exportieren",
            detail: "Klicke auf Export für eine PNG-, JPEG- oder WebP-Datei.",
          },
        ],
        tipLabel: "Design- & QA-Hinweis:",
        tipText:
          "Verwende für deutschsprachige Layouts rund 20 % längere Testtexte als im Englischen, damit Buttons und Zeilenabstände unter realen Bedingungen stabil bleiben.",
        otherToolsTitle: "Weitere lokalisierte Werkzeuge",
      },
      "google-review-mockup": {
        seoTitle: "Google-Bewertungskarte als UI-Mockup erstellen | ReviewCraft",
        seoDescription:
          "Erstelle fiktive Bewertungskarten im Maps-Stil für lokale Website-Wireframes, Agentur-Präsentationen und Mobil-Checks.",
        breadcrumbLabel: "Google-Stil Karte",
        badge: "Lokale Kartenansicht",
        h1: "Bewertungskarte im Google-Stil testen",
        heroDescription:
          "Simuliere eine deutlich als Beispiel markierte Kartenbewertung mit Local-Guide-Hinweis, Sterne-Leiste und kurzem Besuchsbericht.",
        initialPlatform: "google",
        lockPlatform: true,
        initialSample: {
          id: "sample-de-google",
          name: "Hannah Becker (Beispiel)",
          username: "Local Guide · Fiktives Beispiel",
          title: "",
          content:
            "Fiktives Café-Beispiel: Ruhige Fensterplätze direkt am Eckplatz, schneller Filterkaffee am Morgen und freundlicher Service an der Theke.",
          rating: 5,
          likes: 5,
          replies: 1,
          shares: 0,
        },
        stepsTitle: "Drei Schritte für das Karten-Mockup",
        steps: [
          {
            title: "Profilzeile und Kurztext bearbeiten",
            detail: "Nutze realistische Orts- und Besuchsangaben ohne separate Überschrift.",
          },
          {
            title: "Hell- und Dunkelmodus testen",
            detail: "Prüfe die Kontraste von gelben Sternen und grauen Metadaten im Tab Design.",
          },
          {
            title: "Vorschau speichern",
            detail: "Exportiere die Grafik für interne Wireframes oder Schulungen.",
          },
        ],
        tipLabel: "Design- & QA-Hinweis:",
        tipText:
          "Da Kartenbewertungen keine eigene Überschrift besitzen, startet der Fließtext direkt unter den fünf Sternen – achte auf mindestens 8 px vertikalen Abstand.",
        otherToolsTitle: "Weitere lokalisierte Werkzeuge",
      },
      "testimonial-card-generator": {
        seoTitle: "Testimonial-Karte für SaaS-Landingpages gestalten | ReviewCraft",
        seoDescription:
          "Erstelle neutrale Kundenstimmen-Karten mit Zitat und Rollenangabe für SaaS-Pricing-Seiten und Agentur-Wireframes.",
        breadcrumbLabel: "Testimonial-Karte",
        badge: "SaaS & Agentur Wireframing",
        h1: "Testimonial-Karte für eine Landingpage entwerfen",
        heroDescription:
          "Gestalte markenneutrale Zitatkarten mit Rollen- und Teamangabe, um dreispaltige Desktop-Raster und mobile Abstände zu testen.",
        initialPlatform: "testimonial",
        lockPlatform: true,
        initialSample: {
          id: "sample-de-testimonial",
          name: "Katharina Sommer (Beispiel)",
          username: "Leitung Produktdesign, Nordwerk GmbH",
          title: "Beispiel: Klarere Abstimmung vor dem Launch",
          content:
            "„Realistische zweizeilige Beispielzitate in unseren Figma-Entwürfen haben zwei Umbruchfehler auf der neuen Preisseite sofort sichtbar gemacht.“",
          rating: 5,
          likes: 0,
          replies: 0,
          shares: 0,
        },
        stepsTitle: "So entsteht die Testimonial-Karte",
        steps: [
          {
            title: "Zitat und Position eintragen",
            detail: "Kombiniere zwei prägnante Sätze mit Name und Unternehmensrolle.",
          },
          {
            title: "Kontrast der Untertitel prüfen",
            detail: "Kontrolliere die Lesbarkeit der Rollenzeile auf hellem und dunklem Hintergrund.",
          },
          {
            title: "Design exportieren",
            detail: "Nutze die Grafik als klaren Platzhalter bis echte freigegebene Zitate vorliegen.",
          },
        ],
        tipLabel: "Design- & QA-Hinweis:",
        tipText:
          "Halte Zitate in dreispaltigen SaaS-Rastern möglichst bei 20 bis 35 Wörtern, damit alle Karten eine gleichmäßige Höhe behalten.",
        otherToolsTitle: "Weitere lokalisierte Werkzeuge",
      },
    },
  },
  fr: {
    locale: "fr",
    intlLocale: "fr-FR",
    noticeTitle: "Prototypage UI uniquement :",
    noticeBody:
      "Tous les visuels générés sont des exemples fictifs destinés aux maquettes, tests d’interface et présentations – jamais pour publication sur de vrais sites.",
    breadcrumbHome: "Accueil",
    editorLabels: {
      fillSample: "Charger un exemple fictif",
      randomize: "Aléatoire",
      authorName: "Nom de l’auteur",
      usernameRole: "Identifiant / Rôle",
      rating: "Note",
      headlineTitle: "Titre de la carte",
      bodyLabel: "Contenu du texte",
      likes: "J’aime",
      replies: "Réponses",
      shares: "Partages",
      loadExample: "Charger :",
      largeTextQa: "Texte agrandi QA",
      sharePreset: "Partager le modèle",
      templateBadge: "Maquette UI",
    },
    home: {
      seoTitle: "Créer une maquette d’avis client | ReviewCraft",
      seoDescription:
        "Concevez des maquettes d’avis clients et cartes témoignages fictives pour vos prototypes Figma, tests UI et présentations en ligne.",
      eyebrow: "ESPACE DE PROTOTYPAGE",
      disclaimerPill: "Maquettes simulées pour design & tests UI uniquement",
      h1: "Créez une maquette d’avis client pour votre interface",
      description:
        "Générez des cartes d’avis et blocs de témoignages fictifs directement dans votre navigateur. Testez les retours à la ligne à 390 px et exportez en PNG ou WebP.",
      primaryCta: "Créer une carte d’avis",
      secondaryCta: "Parcourir les modèles",
      jumpLabel: "Essayer l’éditeur ci-dessous ↓",
      footerNote: "100 % navigateur · Gratuit · Sans inscription",
      toolsHeading: "Outils dédiés au prototypage d’avis",
      toolsSubheading:
        "Chaque éditeur propose un jeu de données fictif distinct pour valider vos composants sans Lorem ipsum.",
      workflowHeading: "Trois étapes de la maquette à l’export",
      workflowSteps: [
        {
          title: "Choisir un gabarit",
          detail: "Démarrez avec une carte neutre, un format carte locale ou un témoignage SaaS.",
        },
        {
          title: "Adapter le texte accentué",
          detail: "Vérifiez la lisibilité des guillemets français et libellés longs sur mobile et bureau.",
        },
        {
          title: "Exporter votre visuel",
          detail: "Téléchargez une image nette en PNG, JPEG ou WebP pour vos présentations.",
        },
      ],
    },
    directory: {
      seoTitle: "Modèles de cartes d’avis UI | ReviewCraft",
      seoDescription:
        "Explorez nos modèles d’interfaces d’avis pour comparer l’ergonomie, les étoiles et l’affichage mobile.",
      breadcrumbHome: "Accueil",
      breadcrumbCurrent: "Modèles d’avis",
      eyebrow: "RÉPERTOIRE DE MODÈLES",
      h1: "Comparer les interfaces de cartes d’avis",
      intro:
        "Inspectez la hiérarchie visuelle, le contraste des étoiles et la mise en page des avis sur les principaux réseaux de design.",
      toolCountLabel: "Modèles UI enregistrés",
      openTemplateLabel: "Ouvrir le modèle",
      featuredTitle: "Éditeurs traduits en français",
    },
    tools: {
      "review-card-generator": {
        seoTitle: "Générateur de carte d’avis client web & mobile | ReviewCraft",
        seoDescription:
          "Créez des cartes d’avis neutres pour tester les noms longs, les étoiles et les retours à la ligne sur mobile.",
        breadcrumbLabel: "Carte d’avis",
        badge: "Prototypage de composant",
        h1: "Concevoir une carte d’avis pour web ou mobile",
        heroDescription:
          "Personnalisez un exemple détaillé d’avis produit pour vérifier le cadrage des avatars, des étoiles et des paragraphes sur écran étroit.",
        initialPlatform: "ecommerce",
        lockPlatform: false,
        initialSample: {
          id: "sample-fr-review-card",
          name: "Camille Delacroix (Exemple)",
          username: "camille.qa",
          title: "Exemple : Test d’affichage multi-lignes sur smartphone",
          content:
            "Contenu fictif pour vérifier la mise en page : les caractères accentués, les titres sur deux lignes et les compteurs d’aide restent alignés proprement sans débordement horizontal sur 390 px.",
          rating: 4.5,
          likes: 16,
          replies: 2,
          shares: 1,
        },
        stepsTitle: "Tester votre carte en trois étapes",
        steps: [
          {
            title: "Saisir l’exemple dans Content",
            detail: "Testez des noms composés et un paragraphe réaliste de 3 à 4 lignes.",
          },
          {
            title: "Basculer vers l’aperçu mobile",
            detail: "Ouvrez Device pour inspecter le rendu à 390 px et le thème sombre.",
          },
          {
            title: "Exporter l’image",
            detail: "Enregistrez la maquette en PNG ou WebP pour vos revues de design.",
          },
        ],
        tipLabel: "Conseil Design & QA :",
        tipText:
          "Vérifiez toujours le comportement avec un prénom composé long afin d’éviter que le badge ou la date ne se superposent sur petit écran.",
        otherToolsTitle: "Autres outils en français",
      },
      "google-review-mockup": {
        seoTitle: "Générateur de maquette d’avis style Google | ReviewCraft",
        seoDescription:
          "Prévisualisez une fiche d’avis fictive de style Google Maps pour maquettes locales et présentations d’agence.",
        breadcrumbLabel: "Carte style Google",
        badge: "Interface carte locale",
        h1: "Prévisualiser une carte d’avis style Google",
        heroDescription:
          "Configurez un avis fictif d’établissement local avec badge Local Guide, cinq étoiles et texte court pour vos démonstrations UX.",
        initialPlatform: "google",
        lockPlatform: true,
        initialSample: {
          id: "sample-fr-google",
          name: "Lucas Moreau (Exemple)",
          username: "Local Guide · Exemple fictif",
          title: "",
          content:
            "Exemple fictif de café : Passage rapide avant la réunion du matin, accueil chaleureux au comptoir et terrasse lumineuse bien agencée.",
          rating: 5,
          likes: 4,
          replies: 1,
          shares: 0,
        },
        stepsTitle: "Configurer votre aperçu local",
        steps: [
          {
            title: "Éditer le nom et le récit court",
            detail: "Saisissez un court commentaire réaliste sans titre séparé.",
          },
          {
            title: "Tester les modes clair et sombre",
            detail: "Vérifiez la lisibilité des étoiles et des métadonnées sous l’avatar.",
          },
          {
            title: "Exporter la maquette",
            detail: "Téléchargez le visuel clairement identifié comme exemple fictif.",
          },
        ],
        tipLabel: "Conseil Design & QA :",
        tipText:
          "Sur les cartes de type Maps, la note en étoiles sépare l’en-tête du texte principal : conservez un espacement régulier sur mobile.",
        otherToolsTitle: "Autres outils en français",
      },
      "testimonial-card-generator": {
        seoTitle: "Générateur de carte témoignage SaaS | ReviewCraft",
        seoDescription:
          "Créez des cartes témoignages sobres avec citation, poste et entreprise pour vos pages de destination SaaS.",
        breadcrumbLabel: "Carte témoignage",
        badge: "Maquettes SaaS & Agence",
        h1: "Concevoir une carte témoignage pour landing page",
        heroDescription:
          "Assemblez une citation courte avec nom, fonction et entreprise afin d’équilibrer vos grilles de preuve sociale avant l’intégration finale.",
        initialPlatform: "testimonial",
        lockPlatform: true,
        initialSample: {
          id: "sample-fr-testimonial",
          name: "Claire Fontaine (Exemple)",
          username: "Directrice Produit, Atelier Nord",
          title: "Exemple : Meilleure lisibilité sur la page tarifs",
          content:
            "« Tester nos grilles de témoignages avec de vraies citations sur deux lignes nous a permis d’harmoniser nos cartes avant la mise en ligne. »",
          rating: 5,
          likes: 0,
          replies: 0,
          shares: 0,
        },
        stepsTitle: "Créer la carte en trois étapes",
        steps: [
          {
            title: "Rédiger la citation et le poste",
            detail: "Ajoutez deux lignes concises accompagnées du rôle et de l’équipe.",
          },
          {
            title: "Contrôler les contrastes",
            detail: "Validez que le sous-titre de fonction atteint un contraste minimal de 4,5:1.",
          },
          {
            title: "Exporter le composant",
            detail: "Intégrez l’aperçu dans votre dossier Figma en attendant les avis validés.",
          },
        ],
        tipLabel: "Conseil Design & QA :",
        tipText:
          "Limitez chaque citation de grille SaaS à 25–35 mots pour conserver des hauteurs alignées sur bureau.",
        otherToolsTitle: "Autres outils en français",
      },
    },
  },
  es: {
    locale: "es",
    intlLocale: "es-ES",
    noticeTitle: "Solo prototipos UI:",
    noticeBody:
      "Todas las tarjetas generadas son ejemplos ficticios para diseño UX, maquetas y pruebas visuales; nunca deben publicarse como reseñas reales.",
    breadcrumbHome: "Inicio",
    editorLabels: {
      fillSample: "Cargar ejemplo ficticio",
      randomize: "Aleatorio",
      authorName: "Nombre visible",
      usernameRole: "Usuario / Cargo",
      rating: "Valoración",
      headlineTitle: "Titular / Resumen",
      bodyLabel: "Texto de la reseña",
      likes: "Me gusta",
      replies: "Respuestas",
      shares: "Compartidos",
      loadExample: "Ejemplo:",
      largeTextQa: "Texto grande QA",
      sharePreset: "Copiar enlace",
      templateBadge: "Maqueta UI",
    },
    home: {
      seoTitle: "Crear una tarjeta de reseña para UI | ReviewCraft",
      seoDescription:
        "Diseña tarjetas de reseñas y testimonios ficticios en tu navegador para prototipos, presentaciones y pruebas responsive.",
      eyebrow: "ESPACIO DE DISEÑO UI",
      disclaimerPill: "Prototipos simulados solo para diseño y pruebas",
      h1: "Diseña una tarjeta de reseña para tu prototipo",
      description:
        "Crea tarjetas de reseñas y testimonios ficticios directamente en el navegador. Elige una plantilla, prueba el ajuste de texto móvil y exporta en PNG o WebP.",
      primaryCta: "Crear tarjeta de reseña",
      secondaryCta: "Explorar plantillas",
      jumpLabel: "Abrir editor abajo ↓",
      footerNote: "En tu navegador · Gratis · Sin registro",
      toolsHeading: "Herramientas principales en español",
      toolsSubheading:
        "Cada herramienta inicia con un ejemplo ficticio distinto para acelerar tus revisiones de diseño.",
      workflowHeading: "De la idea al prototipo en tres pasos",
      workflowSteps: [
        {
          title: "Selecciona la estructura",
          detail: "Escoge entre tarjeta general, formato mapa local o testimonio para SaaS.",
        },
        {
          title: "Valida textos y responsive",
          detail: "Comprueba acentos y líneas largas en anchos de 390 px y escritorio.",
        },
        {
          title: "Exporta la vista previa",
          detail: "Descarga PNG, JPEG o WebP listos para Figma, documentación o clases.",
        },
      ],
    },
    directory: {
      seoTitle: "Plantillas de tarjetas de reseñas UI | ReviewCraft",
      seoDescription:
        "Explora plantillas de reseñas para comparar estrellas, tipografía y diseño responsive en español.",
      breadcrumbHome: "Inicio",
      breadcrumbCurrent: "Plantillas de reseñas",
      eyebrow: "DIRECTORIO DE PLANTILLAS",
      h1: "Plantillas UI para tarjetas de reseñas",
      intro:
        "Compara patrones visuales de reseñas, contraste de estrellas y diseño adaptable en nuestra colección de plantillas interactivas.",
      toolCountLabel: "Plantillas disponibles",
      openTemplateLabel: "Abrir plantilla",
      featuredTitle: "Generadores en español",
    },
    tools: {
      "review-card-generator": {
        seoTitle: "Generador de tarjeta de reseña web y móvil | ReviewCraft",
        seoDescription:
          "Diseña tarjetas de reseña neutras para probar nombres, calificaciones por estrellas y saltos de línea en móvil.",
        breadcrumbLabel: "Tarjeta de reseña",
        badge: "Prototipado de componentes",
        h1: "Diseña una tarjeta de reseña para web o móvil",
        heroDescription:
          "Edita autor, puntuación y comentario extenso de muestra para validar la estabilidad visual de tus tarjetas en escritorio y móvil.",
        initialPlatform: "ecommerce",
        lockPlatform: false,
        initialSample: {
          id: "sample-es-review-card",
          name: "Sofía Navarro (Muestra)",
          username: "sofia.qa",
          title: "Muestra: Prueba de texto largo en tarjetas móviles",
          content:
            "Ejemplo ficticio para control de calidad UI: comprobamos cómo se ajustan cuatro líneas de texto en español con tildes dentro de un contenedor estrecho de 390 px sin recortar iconos ni fechas.",
          rating: 4,
          likes: 11,
          replies: 1,
          shares: 0,
        },
        stepsTitle: "Cómo probar tu tarjeta",
        steps: [
          {
            title: "Edita los campos en Content",
            detail: "Introduce un nombre extenso y una descripción realista de varias líneas.",
          },
          {
            title: "Cambia el tamaño en Device",
            detail: "Alterna entre vista móvil y escritorio para detectar desbordamientos.",
          },
          {
            title: "Exporta tu maqueta",
            detail: "Guarda el resultado en PNG, JPEG o WebP desde el botón Export.",
          },
        ],
        tipLabel: "Consejo de diseño y QA:",
        tipText:
          "Añade siempre un valor numérico junto a las estrellas (por ejemplo, 4.0 / 5) para mejorar la accesibilidad y lectura rápida.",
        otherToolsTitle: "Más herramientas en español",
      },
      "google-review-mockup": {
        seoTitle: "Maqueta de reseña estilo Google | ReviewCraft",
        seoDescription:
          "Previsualiza una tarjeta ficticia estilo Google Maps para wireframes de negocios locales y demos de diseño.",
        breadcrumbLabel: "Tarjeta estilo Google",
        badge: "Estilo mapa local",
        h1: "Previsualiza una tarjeta de reseña estilo Google",
        heroDescription:
          "Personaliza una reseña local ficticia con etiqueta Local Guide, estrellas doradas y comentario breve sobre una cafetería de muestra.",
        initialPlatform: "google",
        lockPlatform: true,
        initialSample: {
          id: "sample-es-google",
          name: "Mateo Herrera (Muestra)",
          username: "Local Guide · Ejemplo ficticio",
          title: "",
          content:
            "Muestra de cafetería: Pasamos temprano por un café con leche de avena; barra luminosa, atención ágil y mesas cómodas junto a la ventana.",
          rating: 5,
          likes: 4,
          replies: 1,
          shares: 0,
        },
        stepsTitle: "Pasos rápidos en el editor",
        steps: [
          {
            title: "Actualiza autor y breve reseña",
            detail: "Mantén un texto breve y natural como en una ficha de mapa.",
          },
          {
            title: "Revisa modo claro y oscuro",
            detail: "Verifica el contraste del bloque completo desde la pestaña Design.",
          },
          {
            title: "Descarga el archivo",
            detail: "Exporta el prototipo para presentaciones o documentación.",
          },
        ],
        tipLabel: "Consejo de diseño y QA:",
        tipText:
          "Las tarjetas de mapa no utilizan titular propio; revisa que la fila de estrellas respire visualmente antes de la primera frase.",
        otherToolsTitle: "Más herramientas en español",
      },
      "testimonial-card-generator": {
        seoTitle: "Generador de tarjeta de testimonio SaaS | ReviewCraft",
        seoDescription:
          "Crea tarjetas de testimonios limpias con cita, cargo y empresa para páginas SaaS y wireframes.",
        breadcrumbLabel: "Tarjeta de testimonio",
        badge: "SaaS y Agencias",
        h1: "Diseña una tarjeta de testimonio para landing page",
        heroDescription:
          "Construye citas breves con nombre y puesto profesional para evaluar la simetría visual en secciones de precios SaaS.",
        initialPlatform: "testimonial",
        lockPlatform: true,
        initialSample: {
          id: "sample-es-testimonial",
          name: "Lucía Serrano (Muestra)",
          username: "Líder de Diseño, Brújula Digital",
          title: "Muestra: Mejor equilibrio visual en tarifas",
          content:
            "« Probar nuestros bloques de prueba social con citas reales de dos líneas evitó saltos incómodos antes de publicar la página. »",
          rating: 5,
          likes: 0,
          replies: 0,
          shares: 0,
        },
        stepsTitle: "Cómo crear tu testimonio",
        steps: [
          {
            title: "Escribe la cita y el cargo",
            detail: "Combina una frase de dos líneas con el rol profesional.",
          },
          {
            title: "Comprueba el contraste",
            detail: "Asegura buena legibilidad del subtítulo de cargo en modo claro y oscuro.",
          },
          {
            title: "Exporta para Figma",
            detail: "Sustituye los ejemplos ficticios por testimonios aprobados antes del lanzamiento.",
          },
        ],
        tipLabel: "Consejo de diseño y QA:",
        tipText:
          "Mantén las citas entre 20 y 35 palabras cuando utilices cuadrículas de tres columnas en escritorio.",
        otherToolsTitle: "Más herramientas en español",
      },
    },
  },
  it: {
    locale: "it",
    intlLocale: "it-IT",
    noticeTitle: "Solo prototipi UI:",
    noticeBody:
      "Tutte le schede generate sono esempi fittizi per prototipazione UX, test grafici e presentazioni – mai per recensioni pubbliche reali.",
    breadcrumbHome: "Home",
    editorLabels: {
      fillSample: "Carica esempio fittizio",
      randomize: "Casuale",
      authorName: "Nome autore",
      usernameRole: "Username / Ruolo",
      rating: "Valutazione",
      headlineTitle: "Titolo scheda",
      bodyLabel: "Testo della recensione",
      likes: "Mi piace",
      replies: "Risposte",
      shares: "Condivisioni",
      loadExample: "Esempio:",
      largeTextQa: "Testo grande QA",
      sharePreset: "Copia link",
      templateBadge: "Mockup UI",
    },
    home: {
      seoTitle: "Creare una scheda recensione UI | ReviewCraft",
      seoDescription:
        "Progetta schede recensione e testimonianze fittizie nel browser per wireframe, test responsive e presentazioni.",
      eyebrow: "SPAZIO DI PROTOTIPAZIONE",
      disclaimerPill: "Prototipi simulati solo per design e test UI",
      h1: "Crea una scheda recensione per il tuo prototipo",
      description:
        "Genera schede recensione e blocchi testimonianza fittizi direttamente nel browser. Scegli un modello, verifica i testi su mobile e esporta in PNG o WebP.",
      primaryCta: "Crea scheda recensione",
      secondaryCta: "Sfoglia modelli",
      jumpLabel: "Prova l’editor qui sotto ↓",
      footerNote: "Nel browser · Gratuito · Nessuna registrazione",
      toolsHeading: "Strumenti principali in italiano",
      toolsSubheading:
        "Ogni configuratore parte con un esempio fittizio distinto per validare layout e tipografia.",
      workflowHeading: "Dal modello all’esportazione in tre passaggi",
      workflowSteps: [
        {
          title: "Scegli il formato adatto",
          detail: "Avvia una scheda neutra, stile mappa locale oppure testimonianza SaaS.",
        },
        {
          title: "Verifica su schermo mobile",
          detail: "Controlla gli a capo e il contrasto delle stelle a 390 px e su desktop.",
        },
        {
          title: "Esporta il prototipo",
          detail: "Salva il file PNG, JPEG o WebP per Figma, slide o documentazione.",
        },
      ],
    },
    directory: {
      seoTitle: "Modelli di schede recensione UI | ReviewCraft",
      seoDescription:
        "Esplora i modelli grafici di schede recensione per confrontare gerarchia visiva, stelle e adattabilità mobile.",
      breadcrumbHome: "Home",
      breadcrumbCurrent: "Modelli recensioni",
      eyebrow: "CATALOGO MODELLI",
      h1: "Modelli UI per schede recensione",
      intro:
        "Confronta impaginazioni, stelle di valutazione e spaziature mobile attraverso i principali stili di interfaccia.",
      toolCountLabel: "Modelli disponibili",
      openTemplateLabel: "Apri modello",
      featuredTitle: "Editor localizzati in italiano",
    },
    tools: {
      "review-card-generator": {
        seoTitle: "Generatore di scheda recensione web e mobile | ReviewCraft",
        seoDescription:
          "Crea schede recensione neutre per verificare nomi lunghi, punteggi a stelle e ritorno a capo su smartphone.",
        breadcrumbLabel: "Scheda recensione",
        badge: "Prototipazione componenti",
        h1: "Progetta una scheda recensione per web o mobile",
        heroDescription:
          "Modifica nome, valutazione e testo esteso di prova per valutare l’impaginazione dei commenti su desktop e 390 px.",
        initialPlatform: "ecommerce",
        lockPlatform: false,
        initialSample: {
          id: "sample-it-review-card",
          name: "Giulia Ferretti (Esempio)",
          username: "giulia.qa",
          title: "Esempio: Verifica testo multi-riga su smartphone",
          content:
            "Contenuto fittizio per test di interfaccia: controlliamo come quattro righe di recensione in italiano si adattano in un contenitore da 390 px mantenendo leggibili stelle, data e pulsanti.",
          rating: 4.5,
          likes: 12,
          replies: 2,
          shares: 1,
        },
        stepsTitle: "Come testare la tua scheda",
        steps: [
          {
            title: "Personalizza i campi in Content",
            detail: "Inserisci un nome esteso e un testo di lunghezza realistica.",
          },
          {
            title: "Controlla il layout in Device",
            detail: "Passa da smartphone a desktop per individuare eventuali troncamenti.",
          },
          {
            title: "Esporta la grafica",
            detail: "Usa Export per scaricare il file PNG, JPEG o WebP.",
          },
        ],
        tipLabel: "Consiglio Design & QA:",
        tipText:
          "Affianca sempre il punteggio numerico (es. 4.5 / 5) alle icone stella per rendere immediata la lettura anche a basso contrasto.",
        otherToolsTitle: "Altri strumenti in italiano",
      },
      "google-review-mockup": {
        seoTitle: "Generatore di mockup recensione stile Google | ReviewCraft",
        seoDescription:
          "Visualizza una scheda recensione fittizia in stile Google Maps per wireframe locali e presentazioni UI.",
        breadcrumbLabel: "Scheda stile Google",
        badge: "Interfaccia mappa locale",
        h1: "Visualizza una scheda recensione stile Google",
        heroDescription:
          "Configura una scheda fittizia per attività locali con etichetta Local Guide, stelle e breve descrizione di una visita in caffetteria.",
        initialPlatform: "google",
        lockPlatform: true,
        initialSample: {
          id: "sample-it-google",
          name: "Matteo Conti (Esempio)",
          username: "Local Guide · Esempio fittizio",
          title: "",
          content:
            "Esempio caffetteria: Sosta veloce prima del treno delle otto, banco luminoso e servizio rapido anche negli orari di punta.",
          rating: 5,
          likes: 5,
          replies: 1,
          shares: 0,
        },
        stepsTitle: "Tre passaggi rapidi",
        steps: [
          {
            title: "Aggiorna autore e commento",
            detail: "Scrivi un testo breve e diretto senza titolo separato.",
          },
          {
            title: "Verifica tema chiaro e scuro",
            detail: "Controlla il contrasto nella scheda Design dell’editor.",
          },
          {
            title: "Salva l’anteprima",
            detail: "Scarica l’immagine per il tuo prototipo Figma.",
          },
        ],
        tipLabel: "Consiglio Design & QA:",
        tipText:
          "Nelle schede mappa manca il titolo dedicato: verifica che le stelle separino bene intestazione e testo.",
        otherToolsTitle: "Altri strumenti in italiano",
      },
      "testimonial-card-generator": {
        seoTitle: "Generatore di scheda testimonianza SaaS | ReviewCraft",
        seoDescription:
          "Progetta schede testimonianza essenziali con citazione e ruolo aziendale per landing page SaaS.",
        breadcrumbLabel: "Scheda testimonianza",
        badge: "SaaS e Agenzie",
        h1: "Progetta una scheda testimonianza per landing page",
        heroDescription:
          "Combina una citazione breve con nome e ruolo lavorativo per bilanciare le griglie di prova sociale sulle pagine SaaS.",
        initialPlatform: "testimonial",
        lockPlatform: true,
        initialSample: {
          id: "sample-it-testimonial",
          name: "Elena Rinaldi (Esempio)",
          username: "Product Design Lead, Studio Brera",
          title: "Esempio: Griglie prezzi più ordinate",
          content:
            "« Provare le nostre schede con citazioni realistiche su due righe ha evitato sfasamenti di altezza prima del rilascio. »",
          rating: 5,
          likes: 0,
          replies: 0,
          shares: 0,
        },
        stepsTitle: "Come creare la testimonianza",
        steps: [
          {
            title: "Inserisci citazione e ruolo",
            detail: "Mantieni due righe chiare insieme a ruolo e nome azienda.",
          },
          {
            title: "Controlla il contrasto",
            detail: "Verifica che il sottotitolo del ruolo sia leggibile su ogni sfondo.",
          },
          {
            title: "Esporta il bozzetto",
            detail: "Ricorda di sostituire i testi fittizi prima della pubblicazione finale.",
          },
        ],
        tipLabel: "Consiglio Design & QA:",
        tipText:
          "Mantieni le citazioni attorno alle 20–35 parole per allineare le tre colonne su desktop.",
        otherToolsTitle: "Altri strumenti in italiano",
      },
    },
  },
};
