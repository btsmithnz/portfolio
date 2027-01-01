import { createFileRoute, Link } from "@tanstack/react-router";
import { buildSeoHead } from "../../lib/seo";
import { TRAVERSE_LINKS } from "../../lib/traverse";

export const Route = createFileRoute("/traverse/privacy")({
	component: TraversePrivacy,
	head: () =>
		buildSeoHead({
			title: "Traverse Privacy Policy — Ben Smith",
			description:
				"Traverse has no accounts, servers, analytics or ads. Your GPS routes stay stored locally on your phone.",
			path: "/traverse/privacy",
			ogImage: "/og-traverse.png",
			ogImageAlt: "Traverse — GPS speedometer and route recorder",
		}),
	headers: () => ({
		"Cache-Control":
			"public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
	}),
});

const UPDATED = "18 December 2026";
const CONTACT_URL = TRAVERSE_LINKS.issues;

const SECTIONS: { heading: string; body: React.ReactNode }[] = [
	{
		heading: "Location",
		body: (
			<p>
				Traverse uses your phone's location to show your ground speed and to
				record the path, distance and area of routes you choose to record. It
				only uses location while the app is open or while a recording you
				started is running. On iPhone a blue location indicator shows during
				this time, and on Android a notification shows. Traverse never asks for
				"Always" or "All the time" location access.
			</p>
		),
	},
	{
		heading: "What's stored, and where",
		body: (
			<p>
				Recorded routes, equipment profiles and settings are stored only in the
				app's storage on your phone. They are not sent anywhere. Deleting a
				route in the app removes it, and uninstalling the app removes
				everything.
			</p>
		),
	},
	{
		heading: "Sharing and exports",
		body: (
			<p>
				You can export a route as a GPX, CSV or GeoJSON file. The file only
				leaves your phone if you choose where to send it from the share sheet,
				for example email or a files app. What happens to it after that is up to
				the app or service you send it to.
			</p>
		),
	},
	{
		heading: "Maps",
		body: (
			<p>
				To draw maps, Traverse uses Apple Maps on iPhone and Google Maps on
				Android. When a map is on screen, your phone downloads map imagery for
				the area shown from Apple or Google, under their own privacy policies (
				<ExternalLink href="https://www.apple.com/legal/privacy/">
					Apple
				</ExternalLink>
				,{" "}
				<ExternalLink href="https://policies.google.com/privacy">
					Google
				</ExternalLink>
				). Traverse doesn't send your recorded routes to either of them.
			</p>
		),
	},
	{
		heading: "Children",
		body: (
			<p>
				Traverse doesn't collect personal information from anyone, including
				children.
			</p>
		),
	},
	{
		heading: "Changes",
		body: (
			<p>
				If this policy changes, the new version will be posted on this page with
				a new date.
			</p>
		),
	},
	{
		heading: "Contact",
		body: (
			<p>
				Questions about this policy?{" "}
				<ExternalLink href={CONTACT_URL}>Open an issue on GitHub</ExternalLink>.
			</p>
		),
	},
];

function ExternalLink({
	href,
	children,
}: {
	href: string;
	children: React.ReactNode;
}) {
	return (
		<a
			href={href}
			target="_blank"
			rel="noopener noreferrer"
			className="font-medium text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground"
		>
			{children}
		</a>
	);
}

function TraversePrivacy() {
	return (
		<main className="px-5 pt-28 pb-24 md:pt-40">
			<article className="mx-auto max-w-2xl">
				<Link
					to="/traverse"
					className="text-sm font-semibold tracking-wide text-muted-foreground uppercase transition-colors hover:text-foreground"
				>
					Traverse
				</Link>
				<h1 className="mt-3 font-display text-4xl leading-tight text-foreground md:text-5xl">
					Privacy policy
				</h1>
				<p className="mt-3 text-muted-foreground">Last updated {UPDATED}</p>

				<p className="mt-10 text-lg leading-relaxed text-foreground md:text-xl">
					Traverse is a GPS speedometer and route recorder. It has no accounts,
					no servers, no analytics and no ads. We don't collect, receive or sell
					any of your data.
				</p>

				<div className="mt-12 space-y-10">
					{SECTIONS.map((section) => (
						<section key={section.heading}>
							<h2 className="font-display text-xl text-foreground md:text-2xl">
								{section.heading}
							</h2>
							<div className="mt-3 leading-relaxed text-muted-foreground">
								{section.body}
							</div>
						</section>
					))}
				</div>
			</article>
		</main>
	);
}
