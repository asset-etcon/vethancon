interface JsonLdProps {
  data: Record<string, unknown> | Record<string, unknown>[];
}

export function JsonLd({ data }: JsonLdProps) {
  const json = JSON.stringify(data);
  return (
    <script
      key={json.slice(0, 64)}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}