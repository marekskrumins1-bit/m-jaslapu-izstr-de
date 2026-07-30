import {
  getFaqJsonLd,
  getLocalBusinessJsonLd,
  getServicesJsonLd,
} from "@/lib/json-ld";

export function JsonLd() {
  const payloads = [
    getLocalBusinessJsonLd(),
    ...getServicesJsonLd(),
    getFaqJsonLd(),
  ];

  return (
    <>
      {payloads.map((data, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}
    </>
  );
}
