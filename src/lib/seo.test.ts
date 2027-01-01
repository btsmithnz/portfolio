import { describe, expect, it } from "vitest";
import { absoluteUrl, buildSeoHead, SITE_URL } from "./seo";

describe("absoluteUrl", () => {
	it("resolves relative paths against SITE_URL", () => {
		expect(absoluteUrl("/")).toBe(`${SITE_URL}/`);
		expect(absoluteUrl("/traverse")).toBe(`${SITE_URL}/traverse`);
		expect(absoluteUrl("og-image.png")).toBe(`${SITE_URL}/og-image.png`);
	});

	it("preserves already-absolute URLs", () => {
		expect(absoluteUrl("https://example.com/a")).toBe("https://example.com/a");
	});
});

describe("buildSeoHead", () => {
	it("generates title, description, OG, Twitter, and canonical tags", () => {
		const head = buildSeoHead({
			title: "Test Page",
			description: "Test description",
			path: "/traverse",
			ogImage: "/og-traverse.png",
		});

		expect(head.meta).toContainEqual({ title: "Test Page" });
		expect(head.meta).toContainEqual({
			name: "description",
			content: "Test description",
		});
		expect(head.meta).toContainEqual({
			property: "og:url",
			content: `${SITE_URL}/traverse`,
		});
		expect(head.meta).toContainEqual({
			property: "og:image",
			content: `${SITE_URL}/og-traverse.png`,
		});
		expect(head.meta).toContainEqual({
			name: "twitter:card",
			content: "summary_large_image",
		});
		expect(head.links).toEqual([
			{ rel: "canonical", href: `${SITE_URL}/traverse` },
		]);
		expect(head.scripts).toBeUndefined();
	});

	it("serializes JSON-LD safely when provided", () => {
		const head = buildSeoHead({
			title: "Home",
			description: "Desc",
			path: "/",
			jsonLd: {
				"@context": "https://schema.org",
				"@type": "Person",
				name: "Ben </script> Smith",
			},
		});

		expect(head.scripts).toHaveLength(1);
		expect(head.scripts?.[0].type).toBe("application/ld+json");
		expect(head.scripts?.[0].children).not.toContain("</script>");
		expect(JSON.parse(head.scripts?.[0].children ?? "")).toEqual({
			"@context": "https://schema.org",
			"@type": "Person",
			name: "Ben </script> Smith",
		});
	});
});
