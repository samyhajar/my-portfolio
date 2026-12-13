import { readFile, writeFile } from "node:fs/promises";
import { approvedProjects } from "../src/data/approved-projects.ts";

const localized = {
  de: {
    widgeter: {
      description: "Eine Flutter-Messaging-App für Notizen, Zeichnungen und Fotos auf iOS-Homescreen-Widgets.",
      longDescription: "Widgeter verbindet eine Flutter-Messaging-App mit einer nativen WidgetKit-Erweiterung. Konten, Freundschaftsanfragen, Unterhaltungen und ein Editor für Text, Zeichnungen und Fotos sind umgesetzt. Supabase verwaltet Konten und Nachrichten; eine gemeinsame App-Gruppe übergibt empfangene Inhalte an das SwiftUI-Widget. Die App ist in Entwicklung.",
      role: "Mobile-Entwickler",
      challenges: ["Nachrichten zwischen Flutter und dem nativen iOS-Widget teilen", "Text, Zeichnungen und Fotos in einem Editor unterstützen"],
      outcomes: ["Oberflächen für Kontakte, Unterhaltungen und Nachrichten umgesetzt", "SwiftUI-Widget und gemeinsame Nachrichtendaten integriert"],
    },
    "django-invoice-generator": {
      description: "Eine Rechnungsanwendung mit Kunden- und Projektverwaltung, PDF-Export und Dokumentenarchiv.",
      longDescription: "Eine Django-Anwendung für Kunden, Projekte, Rechnungspositionen und Firmenprofile. WeasyPrint erzeugt Rechnungs-PDFs; Dokumente werden nach Kunde und Projekt geordnet. Die Umsetzung umfasst mandantenbezogene Datenmodelle, eine angepasste Administration sowie eigene Rechnungs- und Kundenseiten.",
      role: "Backend- und Anwendungsentwickler",
      challenges: ["Rechnungspositionen, Kunden, Projekte und Firmendaten verbinden", "PDF-Ausgabe und Dokumentenablage konsistent halten"],
      outcomes: ["Rechnungs-, Kunden- und Projektverwaltung umgesetzt", "PDF-Erstellung und hierarchische Dokumentenablage ergänzt"],
    },
    "hoppe-architekten": {
      description: "Ein Architekturportfolio mit Payload CMS für Projekte, Bildgalerien, Pläne, Team und Publikationen.",
      longDescription: "Eine Architekturwebsite in Entwicklung mit getrennten Next.js- und Payload-Anwendungen. Projektinhalte umfassen Bildgalerien, Pläne, Kategorien, Beteiligte und Projektdetails. Das Frontend liest die Inhalte aus Payload; eigene Collections verwalten Teammitglieder und Publikationen.",
      role: "Full-Stack-Entwickler",
      challenges: ["Galerien, Pläne und architektonische Projektdaten strukturieren", "Ein eigenständiges CMS mit dem öffentlichen Projektkatalog verbinden"],
      outcomes: ["Collections für Architekturprojekte, Team und Publikationen umgesetzt", "Projektübersicht und Detailseiten an Payload angebunden"],
    },
    budgette: {
      description: "Eine Budget-App für Einnahmen, Ausgaben, Kategorien, Fixkosten und Sparbeträge.",
      longDescription: "Budgette ist eine Next.js- und Supabase-Anwendung in Entwicklung. Das Dashboard verbindet Einnahmen, Ausgaben, Fixkosten, Kategorienbudgets und Projekteinnahmen. Server Actions unterstützen die Budgetverteilung und Anpassungen; eigene Seiten zeigen Einnahmen, Ausgaben und Kontoeinstellungen.",
      role: "Full-Stack-Entwickler",
      challenges: ["Fixkosten und flexible Kategorienbudgets zusammenführen", "Einnahmen, Ausgaben und Budgetansichten auf gemeinsame Kontodaten abstimmen"],
      outcomes: ["Oberflächen für Einnahmen, Ausgaben, Budgets und Einstellungen erstellt", "Kategorienverteilung und Übersichten für Projekteinnahmen umgesetzt"],
    },
    "wp-customgpt": {
      description: "Ein gemeinsam entwickeltes WordPress-Plugin für KI-Chat, Administration und Inhaltsabgleich.",
      longDescription: "Ein gemeinsam entwickeltes WordPress-Plugin, das Website-Inhalte mit einem eingebetteten Chat verbindet. Es bietet Verwaltungs- und Lizenzeinstellungen, Chat-Einbettung und Anpassungen der Darstellung. WordPress-Hooks informieren den angebundenen Dienst über veröffentlichte und gelöschte Inhalte.",
      role: "Mitentwickler",
      challenges: ["WordPress-Inhaltsänderungen mit einem externen Chatdienst verbinden", "Plugin-Verwaltung, Einbettung und Darstellung integrieren"],
      outcomes: ["WordPress-Plugin und Administrationsanbindung gemeinsam entwickelt", "Chat-Einbettung sowie Veröffentlichungs- und Löschmeldungen umgesetzt"],
    },
    "franka-mavricek": {
      description: "Ein früheres Website-Projekt für eine Musikerin mit fotografischer Startseite und Headless-WordPress-Inhalten.",
      longDescription: "Ein früheres Website-Projekt für die Musikerin Franka Mavriček, umgesetzt mit Next.js und Headless WordPress. Der Quellcode umfasst eine fotografische Startseite, Medien- und Kategorieseiten, einzelne Beiträge und Kontaktrouten. GraphQL-Abfragen laden redaktionelle Inhalte und Bilder aus WordPress. Als frühere Arbeit dokumentiert.",
      role: "Webentwickler",
      challenges: ["Die visuelle Identität einer Musikerin mit editierbaren Inhalten verbinden", "WordPress-Beiträge, Bilder und Kategorien an Next.js-Routen anbinden"],
      outcomes: ["Startseite und Medienseiten für die Musikerin erstellt", "WordPress-Inhalte über GraphQL integriert"],
    },
  },
  fr: {
    widgeter: {
      description: "Une application Flutter pour partager des notes, dessins et photos sur des widgets iOS.",
      longDescription: "Widgeter relie une messagerie Flutter à une extension WidgetKit native. Le projet comprend les comptes, les demandes d’amis, les conversations et un éditeur de textes, dessins et photos. Supabase gère les comptes et les messages ; un groupe partagé transmet les contenus reçus au widget SwiftUI. L’application est en développement.",
      role: "Développeur mobile",
      challenges: ["Partager les messages entre Flutter et le widget iOS natif", "Réunir textes, dessins et photos dans un même éditeur"],
      outcomes: ["Interfaces de contacts, conversations et composition réalisées", "Extension SwiftUI et partage des données de messages intégrés"],
    },
    "django-invoice-generator": {
      description: "Une application de facturation avec gestion des clients et projets, export PDF et archivage.",
      longDescription: "Une application Django pour organiser clients, projets, lignes de facture et profils d’entreprise. WeasyPrint produit les PDF, classés par client et projet. Le projet comprend des modèles liés aux espaces clients, une administration personnalisée et des écrans dédiés aux factures et clients.",
      role: "Développeur backend et application",
      challenges: ["Relier les lignes de facture aux clients, projets et données d’entreprise", "Maintenir la cohérence des PDF et de leur classement"],
      outcomes: ["Gestion des factures, clients et projets réalisée", "Génération PDF et archivage hiérarchique ajoutés"],
    },
    "hoppe-architekten": {
      description: "Un portfolio d’architecture et un CMS Payload pour projets, galeries, plans, équipe et publications.",
      longDescription: "Un site d’architecture en développement avec des applications Next.js et Payload séparées. Les projets structurés comprennent galeries, plans, catégories, collaborateurs et informations techniques. Le frontend lit les contenus depuis Payload ; des collections dédiées gèrent l’équipe et les publications.",
      role: "Développeur full stack",
      challenges: ["Structurer les galeries, plans et informations des projets d’architecture", "Relier un CMS indépendant au catalogue public"],
      outcomes: ["Collections de projets, équipe et publications réalisées", "Pages de liste et de détail connectées à Payload"],
    },
    budgette: {
      description: "Une application de budget pour revenus, dépenses, catégories, charges fixes et épargne.",
      longDescription: "Budgette est une application Next.js et Supabase en développement. Son tableau de bord réunit revenus, dépenses, charges fixes, budgets par catégorie et revenus de projets. Les actions serveur prennent en charge la répartition et les ajustements du budget, avec des pages dédiées aux revenus, dépenses et paramètres.",
      role: "Développeur full stack",
      challenges: ["Associer charges fixes et répartition flexible par catégorie", "Relier les vues de revenus, dépenses et budgets aux mêmes données"],
      outcomes: ["Interfaces de revenus, dépenses, budgets et paramètres créées", "Répartition par catégorie et synthèses des revenus de projets réalisées"],
    },
    "wp-customgpt": {
      description: "Un plugin WordPress développé en collaboration pour le chat IA et la synchronisation des contenus.",
      longDescription: "Un plugin WordPress développé en collaboration pour relier les contenus d’un site à un chat intégré. Il propose une administration, des paramètres de licence, l’intégration du chat et des réglages visuels. Des hooks WordPress notifient le service connecté lors de la publication ou de la suppression de contenus.",
      role: "Codéveloppeur",
      challenges: ["Relier les modifications WordPress à un service de chat externe", "Intégrer administration, insertion du chat et réglages visuels"],
      outcomes: ["Plugin WordPress et intégration d’administration codéveloppés", "Chat intégré et notifications de publication et suppression réalisés"],
    },
    "franka-mavricek": {
      description: "Un ancien projet de site de musicienne avec une page d’accueil photographique et WordPress headless.",
      longDescription: "Un ancien projet de site pour la musicienne Franka Mavriček, réalisé avec Next.js et WordPress headless. Le code comprend une page d’accueil photographique, des pages médias et catégories, des articles et des routes de contact. GraphQL récupère les contenus et images WordPress. Présenté comme un travail passé.",
      role: "Développeur web",
      challenges: ["Associer l’identité visuelle d’une musicienne à des contenus éditables", "Relier articles, images et catégories WordPress aux routes Next.js"],
      outcomes: ["Page d’accueil et structure des pages médias réalisées", "Contenus WordPress intégrés avec GraphQL"],
    },
  },
  es: {
    widgeter: {
      description: "Una app Flutter para compartir notas, dibujos y fotos mediante widgets de inicio de iOS.",
      longDescription: "Widgeter conecta una app de mensajería Flutter con una extensión nativa de WidgetKit. Incluye cuentas, solicitudes de amistad, conversaciones y un editor de texto, dibujos y fotos. Supabase gestiona las cuentas y mensajes; un grupo compartido transmite los contenidos recibidos al widget SwiftUI. La aplicación está en desarrollo.",
      role: "Desarrollador móvil",
      challenges: ["Compartir mensajes entre Flutter y el widget nativo de iOS", "Combinar texto, dibujos y fotos en un mismo editor"],
      outcomes: ["Interfaces de contactos, conversaciones y composición implementadas", "Extensión SwiftUI e integración de datos compartidos desarrolladas"],
    },
    "django-invoice-generator": {
      description: "Una aplicación de facturación con gestión de clientes y proyectos, exportación PDF y archivo documental.",
      longDescription: "Una aplicación Django para organizar clientes, proyectos, conceptos de factura y perfiles de empresa. WeasyPrint genera los PDF, organizados por cliente y proyecto. Incluye modelos por espacio de trabajo, administración personalizada y pantallas dedicadas a facturas y clientes.",
      role: "Desarrollador backend y de aplicaciones",
      challenges: ["Conectar los conceptos de factura con clientes, proyectos y datos de empresa", "Mantener coherentes los PDF y su estructura de archivo"],
      outcomes: ["Administración de facturas, clientes y proyectos implementada", "Generación PDF y archivo jerárquico de documentos añadidos"],
    },
    "hoppe-architekten": {
      description: "Un portfolio de arquitectura y CMS Payload para proyectos, galerías, planos, equipo y publicaciones.",
      longDescription: "Una web de arquitectura en desarrollo con aplicaciones Next.js y Payload separadas. Los proyectos estructurados incluyen galerías, planos, categorías, colaboradores y detalles técnicos. El frontend consulta los contenidos de Payload; colecciones específicas gestionan el equipo y las publicaciones.",
      role: "Desarrollador full stack",
      challenges: ["Estructurar galerías, planos e información de proyectos arquitectónicos", "Conectar un CMS independiente con el catálogo público"],
      outcomes: ["Colecciones de proyectos, equipo y publicaciones implementadas", "Listados y páginas de detalle conectados a Payload"],
    },
    budgette: {
      description: "Una app de presupuesto para ingresos, gastos, categorías, costes fijos y ahorro.",
      longDescription: "Budgette es una aplicación Next.js y Supabase en desarrollo. Su panel reúne ingresos, gastos, costes fijos, presupuestos por categoría y resúmenes de ingresos por proyecto. Las acciones del servidor permiten distribuir y ajustar el presupuesto, con pantallas específicas para ingresos, gastos y configuración.",
      role: "Desarrollador full stack",
      challenges: ["Combinar costes fijos y asignaciones flexibles por categoría", "Conectar ingresos, gastos y presupuestos con los mismos datos de cuenta"],
      outcomes: ["Interfaces de ingresos, gastos, presupuestos y configuración creadas", "Distribución por categorías y resúmenes de ingresos implementados"],
    },
    "wp-customgpt": {
      description: "Un plugin WordPress desarrollado en colaboración para chat IA y sincronización de contenidos.",
      longDescription: "Un plugin WordPress desarrollado en colaboración que conecta los contenidos de una web con un chat integrado. Ofrece administración, configuración de licencia, inserción del chat y ajustes visuales. Los hooks de WordPress notifican al servicio conectado cuando se publican o eliminan contenidos.",
      role: "Codesarrollador",
      challenges: ["Conectar los cambios de WordPress con un servicio de chat externo", "Integrar administración, inserción del chat y ajustes visuales"],
      outcomes: ["Plugin WordPress e integración de administración codesarrollados", "Chat integrado y notificaciones de publicación y eliminación implementados"],
    },
    "franka-mavricek": {
      description: "Un proyecto anterior de web para una música, con portada fotográfica y WordPress headless.",
      longDescription: "Un proyecto anterior para la música Franka Mavriček, desarrollado con Next.js y WordPress headless. El código incluye portada fotográfica, páginas de medios y categorías, artículos y rutas de contacto. GraphQL consulta los contenidos e imágenes de WordPress. Se presenta como trabajo pasado.",
      role: "Desarrollador web",
      challenges: ["Combinar la identidad visual de una música con contenido editable", "Conectar artículos, imágenes y categorías WordPress con rutas Next.js"],
      outcomes: ["Portada y estructura de páginas de medios desarrolladas", "Contenido WordPress integrado mediante GraphQL"],
    },
  },
};

const labels = {
  en: { released: "Released", pastWork: "Past work" },
  de: { released: "Veröffentlicht", pastWork: "Frühere Arbeit" },
  fr: { released: "Publié", pastWork: "Travail passé" },
  es: { released: "Publicado", pastWork: "Trabajo anterior" },
};

for (const locale of ["en", "de", "fr", "es"]) {
  const path = `messages/${locale}.json`;
  const messages = JSON.parse(await readFile(path, "utf8"));
  Object.assign(messages.Projects, labels[locale]);
  for (const project of approvedProjects) {
    messages.Projects[project.slug] = locale === "en"
      ? Object.fromEntries(["description", "longDescription", "role", "challenges", "outcomes"].map(key => [key, project[key]]))
      : localized[locale][project.slug];
  }
  await writeFile(path, JSON.stringify(messages, null, 4) + "\n");
}
