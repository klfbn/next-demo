import { Card, CardHeader, CardBody, Chip, Divider } from "@nextui-org/react";
import Link from "next/link";
import { blogArtikel } from "./data";

export default function BlogPage() {
  const kategorien = Array.from(
    new Set(blogArtikel.map((artikel) => artikel.kategorie))
  );

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center py-8">
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Blog
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Entdecken Sie unsere neuesten Artikel über Web Development, React,
          Next.js und mehr
        </p>
      </div>

      {/* Kategorien */}
      <div className="flex flex-wrap gap-2 justify-center">
        {kategorien.map((kategorie) => (
          <Chip
            key={kategorie}
            variant="flat"
            color="primary"
            className="cursor-pointer hover:scale-105 transition-transform"
          >
            {kategorie}
          </Chip>
        ))}
      </div>

      <Divider className="my-8" />

      {/* Artikel Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogArtikel.map((artikel) => (
          <Link key={artikel.id} href={`/blog/${artikel.id}`} className="group">
            <Card className="h-full hover:shadow-lg transition-all duration-300 hover:scale-105">
              <CardHeader className="flex flex-col items-start gap-2">
                <div className="flex items-center justify-between w-full">
                  <Chip
                    size="sm"
                    variant="flat"
                    color="secondary"
                    className="text-xs"
                  >
                    {artikel.kategorie}
                  </Chip>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {artikel.lesezeit} Min
                  </span>
                </div>
                <h2 className="text-xl font-semibold group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                  {artikel.titel}
                </h2>
              </CardHeader>
              <CardBody className="pt-0">
                <p className="text-gray-600 dark:text-gray-400 line-clamp-3 mb-4">
                  {artikel.beschreibung}
                </p>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500 dark:text-gray-400">
                      {artikel.autor}
                    </span>
                    <span className="text-gray-400">•</span>
                    <span className="text-gray-500 dark:text-gray-400">
                      {new Date(artikel.datum).toLocaleDateString("de-DE", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1 mt-4">
                  {artikel.tags.slice(0, 3).map((tag) => (
                    <Chip
                      key={tag}
                      size="sm"
                      variant="flat"
                      className="text-xs"
                    >
                      {tag}
                    </Chip>
                  ))}
                </div>
              </CardBody>
            </Card>
          </Link>
        ))}
      </div>

      {/* Statistik */}
      <Card className="mt-8">
        <CardBody>
          <div className="grid md:grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                {blogArtikel.length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Artikel insgesamt
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                {kategorien.length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Kategorien
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                {blogArtikel.reduce(
                  (sum, artikel) => sum + artikel.lesezeit,
                  0
                )}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Minuten Lesezeit
              </div>
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
