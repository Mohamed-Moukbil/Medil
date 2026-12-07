type JsonLdData = Record<string, unknown> | Array<Record<string, unknown>>;

/** Injecte des données structurées JSON-LD en échappant les caractères dangereux. */
export function JsonLd({ data }: { data: JsonLdData }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
