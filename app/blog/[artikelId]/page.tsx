import {
  Card,
  CardHeader,
  CardBody,
  Chip,
  Divider,
  Button,
} from "@nextui-org/react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArtikelById, blogArtikel } from "../data";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";

interface BlogArtikelPageProps {
  params: {
    artikelId: string;
  };
}

export async function generateStaticParams() {
  return blogArtikel.map((artikel) => ({
    artikelId: artikel.id,
  }));
}

export default function BlogArtikelPage({ params }: BlogArtikelPageProps) {
  const artikel = getArtikelById(params.artikelId);

  if (!artikel) {
    notFound();
  }

  // Finde verwandte Artikel (aus derselben Kategorie)
  const verwandteArtikel = blogArtikel
    .filter((a) => a.kategorie === artikel.kategorie && a.id !== artikel.id)
    .slice(0, 3);

  // Formatiere den Inhalt (einfaches Markdown-Rendering)
  const formatInhalt = (inhalt: string) => {
    const lines = inhalt.split("\n");
    const elements: JSX.Element[] = [];
    let currentParagraph: string[] = [];
    let inCodeBlock = false;
    let codeBlockContent: string[] = [];
    let codeLanguage = "";

    lines.forEach((line, index) => {
      // Code Block Handling
      if (line.startsWith("```")) {
        if (inCodeBlock) {
          // Ende des Code Blocks
          elements.push(
            <pre
              key={`code-${index}`}
              className="bg-gray-900 dark:bg-gray-800 text-green-400 p-4 rounded-lg overflow-x-auto my-4"
            >
              <code>{codeBlockContent.join("\n")}</code>
            </pre>
          );
          codeBlockContent = [];
          inCodeBlock = false;
        } else {
          // Start des Code Blocks
          if (currentParagraph.length > 0) {
            elements.push(
              <p
                key={`p-${index}`}
                className="mb-4 text-gray-700 dark:text-gray-300"
              >
                {currentParagraph.join(" ")}
              </p>
            );
            currentParagraph = [];
          }
          codeLanguage = line.replace("```", "").trim();
          inCodeBlock = true;
        }
        return;
      }

      if (inCodeBlock) {
        codeBlockContent.push(line);
        return;
      }

      // Überschriften
      if (line.startsWith("# ")) {
        if (currentParagraph.length > 0) {
          elements.push(
            <p
              key={`p-${index}`}
              className="mb-4 text-gray-700 dark:text-gray-300"
            >
              {currentParagraph.join(" ")}
            </p>
          );
          currentParagraph = [];
        }
        elements.push(
          <h2
            key={`h2-${index}`}
            className="text-3xl font-bold mt-8 mb-4 text-gray-900 dark:text-white"
          >
            {line.replace("# ", "")}
          </h2>
        );
        return;
      }

      if (line.startsWith("## ")) {
        if (currentParagraph.length > 0) {
          elements.push(
            <p
              key={`p-${index}`}
              className="mb-4 text-gray-700 dark:text-gray-300"
            >
              {currentParagraph.join(" ")}
            </p>
          );
          currentParagraph = [];
        }
        elements.push(
          <h3
            key={`h3-${index}`}
            className="text-2xl font-semibold mt-6 mb-3 text-gray-800 dark:text-gray-200"
          >
            {line.replace("## ", "")}
          </h3>
        );
        return;
      }

      if (line.startsWith("### ")) {
        if (currentParagraph.length > 0) {
          elements.push(
            <p
              key={`p-${index}`}
              className="mb-4 text-gray-700 dark:text-gray-300"
            >
              {currentParagraph.join(" ")}
            </p>
          );
          currentParagraph = [];
        }
        elements.push(
          <h4
            key={`h4-${index}`}
            className="text-xl font-semibold mt-4 mb-2 text-gray-800 dark:text-gray-200"
          >
            {line.replace("### ", "")}
          </h4>
        );
        return;
      }

      // Code inline
      if (line.includes("`")) {
        const parts = line.split("`");
        const formattedLine = parts.map((part, i) => {
          if (i % 2 === 1) {
            return (
              <code
                key={i}
                className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-sm font-mono"
              >
                {part}
              </code>
            );
          }
          return part;
        });
        currentParagraph.push(...formattedLine.map((p) => p.toString()));
        return;
      }

      // Leere Zeile = neuer Absatz
      if (line.trim() === "") {
        if (currentParagraph.length > 0) {
          elements.push(
            <p
              key={`p-${index}`}
              className="mb-4 text-gray-700 dark:text-gray-300"
            >
              {currentParagraph.join(" ")}
            </p>
          );
          currentParagraph = [];
        }
        return;
      }

      currentParagraph.push(line);
    });

    // Letzten Absatz hinzufügen
    if (currentParagraph.length > 0) {
      elements.push(
        <p key="p-final" className="mb-4 text-gray-700 dark:text-gray-300">
          {currentParagraph.join(" ")}
        </p>
      );
    }

    return elements;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Zurück Button */}
      <Link href="/blog">
        <Button
          variant="light"
          startContent={<ArrowLeft className="w-4 h-4" />}
          className="mb-4"
        >
          Zurück zur Übersicht
        </Button>
      </Link>

      {/* Artikel Header */}
      <Card>
        <CardHeader className="flex flex-col items-start gap-4">
          <div className="flex items-center gap-2 flex-wrap">
            <Chip variant="flat" color="secondary">
              {artikel.kategorie}
            </Chip>
            {artikel.tags.map((tag) => (
              <Chip key={tag} size="sm" variant="flat">
                {tag}
              </Chip>
            ))}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
            {artikel.titel}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            {artikel.beschreibung}
          </p>
          <div className="flex items-center gap-6 text-sm text-gray-500 dark:text-gray-400 w-full pt-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>{artikel.autor}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>
                {new Date(artikel.datum).toLocaleDateString("de-DE", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{artikel.lesezeit} Minuten Lesezeit</span>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Artikel Inhalt */}
      <Card>
        <CardBody>
          <article className="prose prose-lg dark:prose-invert max-w-none">
            <div className="space-y-4">{formatInhalt(artikel.inhalt)}</div>
          </article>
        </CardBody>
      </Card>

      {/* Verwandte Artikel */}
      {verwandteArtikel.length > 0 && (
        <>
          <Divider className="my-8" />
          <div>
            <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
              Verwandte Artikel
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              {verwandteArtikel.map((verwandterArtikel) => (
                <Link
                  key={verwandterArtikel.id}
                  href={`/blog/${verwandterArtikel.id}`}
                  className="group"
                >
                  <Card className="h-full hover:shadow-lg transition-all duration-300 hover:scale-105">
                    <CardHeader>
                      <h3 className="text-lg font-semibold group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                        {verwandterArtikel.titel}
                      </h3>
                    </CardHeader>
                    <CardBody className="pt-0">
                      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                        {verwandterArtikel.beschreibung}
                      </p>
                      <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
                        <Clock className="w-3 h-3" />
                        <span>{verwandterArtikel.lesezeit} Min</span>
                      </div>
                    </CardBody>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Zurück Button am Ende */}
      <div className="flex justify-center py-8">
        <Link href="/blog">
          <Button
            variant="bordered"
            startContent={<ArrowLeft className="w-4 h-4" />}
          >
            Zurück zur Blog-Übersicht
          </Button>
        </Link>
      </div>
    </div>
  );
}
