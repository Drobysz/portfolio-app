import { jsonLd } from "@/helpers/seo";

/**
 * Structured data block for search engines.
 * The only place that inlines JSON into a <script>: always go through it,
 * so the escaping in jsonLd() is never skipped.
 */
export const JsonLd = ({ data }: { data: object }) => (
    <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(data) }}
    />
);
