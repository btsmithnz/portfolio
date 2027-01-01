export const SITE_URL = "https://www.btsmith.nz";
export const SITE_NAME = "Ben Smith";
export const DEFAULT_OG_IMAGE = "/og-image.png";

export function absoluteUrl(path: string): string {
	if (path.startsWith("http://") || path.startsWith("https://")) {
		return path;
	}
	const normalized = path.startsWith("/") ? path : `/${path}`;
	return `${SITE_URL}${normalized}`;
}

export interface SeoHeadOptions {
	title: string;
	description: string;
	path: string;
	ogImage?: string;
	ogImageAlt?: string;
	ogType?: "website" | "profile" | "article";
	jsonLd?: Record<string, unknown>;
}

export function buildSeoHead({
	title,
	description,
	path,
	ogImage = DEFAULT_OG_IMAGE,
	ogImageAlt = title,
	ogType = "website",
	jsonLd,
}: SeoHeadOptions) {
	const url = absoluteUrl(path);
	const imageUrl = absoluteUrl(ogImage);

	return {
		meta: [
			{ title },
			{ name: "description", content: description },
			{ property: "og:site_name", content: SITE_NAME },
			{ property: "og:type", content: ogType },
			{ property: "og:locale", content: "en_AU" },
			{ property: "og:title", content: title },
			{ property: "og:description", content: description },
			{ property: "og:url", content: url },
			{ property: "og:image", content: imageUrl },
			{ property: "og:image:width", content: "1200" },
			{ property: "og:image:height", content: "630" },
			{ property: "og:image:alt", content: ogImageAlt },
			{ name: "twitter:card", content: "summary_large_image" },
			{ name: "twitter:title", content: title },
			{ name: "twitter:description", content: description },
			{ name: "twitter:image", content: imageUrl },
			{ name: "twitter:image:alt", content: ogImageAlt },
		],
		links: [{ rel: "canonical", href: url }],
		...(jsonLd
			? {
					scripts: [
						{
							type: "application/ld+json",
							children: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
						},
					],
				}
			: {}),
	};
}
