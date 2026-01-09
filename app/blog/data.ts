export interface BlogArtikel {
  id: string;
  titel: string;
  autor: string;
  datum: string;
  kategorie: string;
  beschreibung: string;
  bildUrl?: string;
  inhalt: string;
  lesezeit: number; // in Minuten
  tags: string[];
}

export const blogArtikel: BlogArtikel[] = [
  {
    id: "nextjs-server-components",
    titel: "Next.js Server Components: Die Zukunft des Web Development",
    autor: "Max Mustermann",
    datum: "2024-01-15",
    kategorie: "Next.js",
    beschreibung:
      "Erfahren Sie, wie Server Components die Performance Ihrer Next.js-Anwendungen revolutionieren und warum sie ein Game-Changer sind.",
    lesezeit: 8,
    tags: ["Next.js", "React", "Server Components", "Performance"],
    inhalt: `
# Next.js Server Components: Die Zukunft des Web Development

Server Components sind eine der aufregendsten Neuerungen in Next.js 13+. Sie ermöglichen es, React-Komponenten direkt auf dem Server zu rendern, was zu erheblichen Performance-Verbesserungen führt.

## Was sind Server Components?

Server Components sind React-Komponenten, die standardmäßig auf dem Server gerendert werden. Im Gegensatz zu traditionellen Client Components werden sie nicht als JavaScript an den Browser gesendet, was die Bundle-Größe erheblich reduziert.

### Hauptvorteile

1. **Kleinere Bundle-Größe**: Da Server Components nicht an den Client gesendet werden, wird weniger JavaScript übertragen
2. **Direkter Datenbankzugriff**: Sie können direkt auf Datenbanken und Backend-APIs zugreifen
3. **Bessere SEO**: Inhalte werden serverseitig gerendert, was Suchmaschinen zugutekommt
4. **Schnellere Initial Load**: Weniger Code bedeutet schnellere Ladezeiten

## Wann sollten Sie Server Components verwenden?

Server Components sind ideal für:
- Datenabfragen aus Datenbanken
- Zugriff auf Backend-APIs
- Statische Inhalte
- Komponenten ohne Interaktivität

## Beispiel

\`\`\`tsx
// app/blog/page.tsx
export default async function BlogPage() {
  // Dies läuft auf dem Server!
  const artikel = await fetch('https://api.example.com/blog');
  const data = await artikel.json();
  
  return <div>{data.title}</div>;
}
\`\`\`

## Fazit

Server Components sind ein wichtiger Schritt in die richtige Richtung für moderne Web-Entwicklung. Sie kombinieren die Vorteile von Server-Side Rendering mit der Flexibilität von React.
    `,
  },
  {
    id: "react-hooks-best-practices",
    titel: "React Hooks: Best Practices und häufige Fehler",
    autor: "Anna Schmidt",
    datum: "2024-01-10",
    kategorie: "React",
    beschreibung:
      "Lernen Sie die besten Praktiken für die Verwendung von React Hooks kennen und vermeiden Sie häufige Fallstricke.",
    lesezeit: 12,
    tags: ["React", "Hooks", "Best Practices", "JavaScript"],
    inhalt: `
# React Hooks: Best Practices und häufige Fehler

React Hooks haben die Art und Weise revolutioniert, wie wir React-Komponenten schreiben. Sie ermöglichen es, State und Side Effects in funktionalen Komponenten zu verwenden.

## Die wichtigsten Hooks

### useState

\`useState\` ist der grundlegendste Hook für die Verwaltung von lokalem State.

\`\`\`tsx
const [count, setCount] = useState(0);
\`\`\`

### useEffect

\`useEffect\` wird für Side Effects verwendet, wie z.B. API-Aufrufe oder DOM-Manipulationen.

\`\`\`tsx
useEffect(() => {
  // Side Effect Code
  return () => {
    // Cleanup Code
  };
}, [dependencies]);
\`\`\`

## Häufige Fehler

### 1. Fehlende Dependencies

Vergessen Sie nicht, alle Abhängigkeiten im Dependency-Array anzugeben:

\`\`\`tsx
// ❌ Falsch
useEffect(() => {
  fetchData(userId);
}, []);

// ✅ Richtig
useEffect(() => {
  fetchData(userId);
}, [userId]);
\`\`\`

### 2. Unendliche Loops

Achten Sie darauf, keine Objekte oder Arrays direkt im Dependency-Array zu verwenden:

\`\`\`tsx
// ❌ Falsch - erstellt bei jedem Render ein neues Objekt
useEffect(() => {
  // ...
}, [{ id: userId }]);

// ✅ Richtig
useEffect(() => {
  // ...
}, [userId]);
\`\`\`

## Best Practices

1. **Hooks nur auf oberster Ebene verwenden**: Nicht in Schleifen, Bedingungen oder verschachtelten Funktionen
2. **Custom Hooks erstellen**: Wiederverwendbare Logik in Custom Hooks extrahieren
3. **Cleanup-Funktionen verwenden**: Immer aufräumen, wenn Komponenten unmounten

## Fazit

Mit den richtigen Best Practices können Hooks Ihre React-Anwendungen sauberer und wartbarer machen.
    `,
  },
  {
    id: "typescript-tipps-tricks",
    titel: "TypeScript: Tipps und Tricks für besseren Code",
    autor: "Tom Weber",
    datum: "2024-01-05",
    kategorie: "TypeScript",
    beschreibung:
      "Entdecken Sie fortgeschrittene TypeScript-Techniken, die Ihren Code sicherer und wartbarer machen.",
    lesezeit: 10,
    tags: ["TypeScript", "Programming", "Best Practices"],
    inhalt: `
# TypeScript: Tipps und Tricks für besseren Code

TypeScript bietet viele fortgeschrittene Features, die Ihren Code sicherer und ausdrucksvoller machen können.

## Utility Types

TypeScript bietet viele nützliche Utility Types:

### Partial<T>

Macht alle Eigenschaften optional:

\`\`\`tsx
interface User {
  name: string;
  email: string;
}

type PartialUser = Partial<User>;
// { name?: string; email?: string; }
\`\`\`

### Pick<T, K>

Wählt bestimmte Eigenschaften aus:

\`\`\`tsx
type UserEmail = Pick<User, 'email'>;
// { email: string; }
\`\`\`

### Omit<T, K>

Entfernt bestimmte Eigenschaften:

\`\`\`tsx
type UserWithoutEmail = Omit<User, 'email'>;
// { name: string; }
\`\`\`

## Type Guards

Type Guards helfen TypeScript, Typen zur Laufzeit zu erkennen:

\`\`\`tsx
function isString(value: unknown): value is string {
  return typeof value === 'string';
}

if (isString(value)) {
  // TypeScript weiß hier, dass value ein string ist
  console.log(value.toUpperCase());
}
\`\`\`

## Generics

Generics machen Ihren Code wiederverwendbar:

\`\`\`tsx
function identity<T>(arg: T): T {
  return arg;
}

const number = identity<number>(42);
const text = identity<string>("Hello");
\`\`\`

## Fazit

TypeScript bietet viele mächtige Features, die Ihre Entwicklungserfahrung verbessern können. Nutzen Sie sie!
    `,
  },
  {
    id: "tailwind-css-design-system",
    titel: "Tailwind CSS: Ein Design System aufbauen",
    autor: "Lisa Müller",
    datum: "2024-01-01",
    kategorie: "CSS",
    beschreibung:
      "Lernen Sie, wie Sie mit Tailwind CSS ein konsistentes Design System für Ihre Anwendungen erstellen.",
    lesezeit: 7,
    tags: ["Tailwind CSS", "Design", "CSS", "Styling"],
    inhalt: `
# Tailwind CSS: Ein Design System aufbauen

Tailwind CSS ist ein Utility-First CSS-Framework, das es ermöglicht, schnell moderne Benutzeroberflächen zu erstellen.

## Warum Tailwind CSS?

- **Schnelle Entwicklung**: Kein Wechsel zwischen HTML und CSS-Dateien
- **Konsistenz**: Vordefinierte Design-Tokens
- **Anpassbarkeit**: Einfache Konfiguration über \`tailwind.config.js\`
- **Performance**: Nur verwendete Styles werden in die finale CSS-Datei aufgenommen

## Design Tokens definieren

In \`tailwind.config.js\` können Sie Ihre eigenen Design-Tokens definieren:

\`\`\`js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          500: '#0ea5e9',
          900: '#0c4a6e',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
};
\`\`\`

## Komponenten erstellen

Mit \`@apply\` können Sie wiederverwendbare Komponenten erstellen:

\`\`\`css
.btn-primary {
  @apply px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600;
}
\`\`\`

## Best Practices

1. **Konsistente Spacing**: Verwenden Sie die Tailwind-Spacing-Skala
2. **Responsive Design**: Nutzen Sie Breakpoints konsequent
3. **Dark Mode**: Implementieren Sie Dark Mode mit \`dark:\` Varianten

## Fazit

Tailwind CSS macht es einfach, konsistente und moderne UIs zu erstellen, ohne dabei die Flexibilität zu verlieren.
    `,
  },
  {
    id: "web-performance-optimierung",
    titel: "Web Performance: Optimierungstechniken für moderne Apps",
    autor: "Max Mustermann",
    datum: "2023-12-28",
    kategorie: "Performance",
    beschreibung:
      "Entdecken Sie bewährte Techniken zur Optimierung der Performance Ihrer Web-Anwendungen.",
    lesezeit: 15,
    tags: ["Performance", "Optimization", "Web Development"],
    inhalt: `
# Web Performance: Optimierungstechniken für moderne Apps

Die Performance einer Web-Anwendung ist entscheidend für die Benutzererfahrung und SEO-Rankings.

## Metriken verstehen

### Core Web Vitals

- **LCP (Largest Contentful Paint)**: Sollte unter 2,5 Sekunden sein
- **FID (First Input Delay)**: Sollte unter 100 Millisekunden sein
- **CLS (Cumulative Layout Shift)**: Sollte unter 0,1 sein

## Optimierungstechniken

### 1. Code Splitting

Teilen Sie Ihren Code in kleinere Chunks auf:

\`\`\`tsx
const LazyComponent = dynamic(() => import('./LazyComponent'), {
  loading: () => <p>Loading...</p>,
});
\`\`\`

### 2. Bildoptimierung

Verwenden Sie Next.js Image-Komponente:

\`\`\`tsx
import Image from 'next/image';

<Image
  src="/image.jpg"
  width={500}
  height={300}
  alt="Description"
  loading="lazy"
/>
\`\`\`

### 3. Caching

Implementieren Sie effektive Caching-Strategien:

- Browser-Caching für statische Assets
- CDN-Caching für globale Verteilung
- API-Response-Caching

### 4. Bundle-Größe reduzieren

- Entfernen Sie ungenutzten Code
- Verwenden Sie Tree Shaking
- Analysieren Sie Bundle-Größen mit Webpack Bundle Analyzer

## Monitoring

Überwachen Sie die Performance kontinuierlich:

- Google PageSpeed Insights
- Lighthouse
- Real User Monitoring (RUM)

## Fazit

Performance-Optimierung ist ein kontinuierlicher Prozess. Messen Sie, optimieren Sie und wiederholen Sie.
    `,
  },
];

export function getArtikelById(id: string): BlogArtikel | undefined {
  return blogArtikel.find((artikel) => artikel.id === id);
}

export function getArtikelByKategorie(kategorie: string): BlogArtikel[] {
  return blogArtikel.filter((artikel) => artikel.kategorie === kategorie);
}
