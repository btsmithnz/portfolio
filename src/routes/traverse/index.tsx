import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Github } from "../../components/BrandIcons";
import { buildSeoHead, SITE_URL } from "../../lib/seo";
import { TRAVERSE_LINKS } from "../../lib/traverse";

export const Route = createFileRoute("/traverse/")({
	component: TraversePage,
	head: () =>
		buildSeoHead({
			title: "Traverse — GPS Speedometer & Route Recorder",
			description:
				"A free, offline GPS speedometer and route recorder for iOS and Android with area and application-rate maths. No accounts, no ads — data stays on your phone.",
			path: "/traverse",
			ogImage: "/og-traverse.png",
			ogImageAlt: "Traverse — GPS speedometer and route recorder",
			jsonLd: {
				"@context": "https://schema.org",
				"@type": "MobileApplication",
				name: "Traverse",
				description:
					"A GPS speedometer and route recorder for iOS and Android — from a quick speed check or a recorded drive to field work like spraying, with area and application-rate maths.",
				operatingSystem: "iOS, Android",
				applicationCategory: "UtilitiesApplication",
				url: `${SITE_URL}/traverse`,
				downloadUrl: TRAVERSE_LINKS.appStore,
				installUrl: [TRAVERSE_LINKS.appStore, TRAVERSE_LINKS.playOptIn],
				image: `${SITE_URL}/og-traverse.png`,
				offers: {
					"@type": "Offer",
					price: "0",
					priceCurrency: "USD",
				},
				author: {
					"@type": "Person",
					"@id": `${SITE_URL}/#person`,
					name: "Ben Smith",
					url: `${SITE_URL}/`,
				},
			},
		}),
	headers: () => ({
		"Cache-Control":
			"public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
	}),
});

function TraversePage() {
	return (
		<main className="min-h-screen bg-background px-5 pt-28 pb-24 text-foreground md:pt-40">
			<div className="mx-auto max-w-4xl">
				<Link
					to="/"
					hash="projects"
					className="inline-flex items-center gap-1.5 font-mono text-sm text-muted-foreground transition-colors hover:text-foreground"
				>
					<ArrowLeft size={15} aria-hidden="true" />
					Back to projects
				</Link>

				<h1 className="mt-5 font-display text-5xl leading-none text-foreground md:text-7xl">
					Traverse
				</h1>
				<p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
					A GPS speedometer and route recorder for iOS and Android — from a
					quick speed check or a recorded drive to field work like spraying,
					with area and application-rate maths.
				</p>
				<p className="mt-4 font-mono text-sm text-muted-foreground">
					Free · No accounts · No ads · Data stays on your phone
				</p>

				<div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
					<section className="flex flex-col rounded-2xl bg-mint p-7 text-ink md:p-9">
						<p className="font-mono text-sm text-ink/65">
							iOS · iPhone &amp; iPad
						</p>
						<h2 className="mt-3 font-display text-3xl leading-tight">
							App Store
						</h2>
						<p className="mt-4 flex-1 leading-relaxed text-ink/80">
							Live now on the App Store. Free to download, with no accounts or
							in-app purchases.
						</p>
						<div className="mt-8">
							<a
								href={TRAVERSE_LINKS.appStore}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3.5 font-semibold text-paper transition-transform duration-200 hover:-translate-y-0.5"
							>
								Download on the App Store
								<ArrowUpRight size={18} aria-hidden="true" />
							</a>
						</div>
					</section>

					<section
						id="play-store"
						className="flex flex-col rounded-2xl bg-sun p-7 text-ink md:p-9"
					>
						<p className="font-mono text-sm text-ink/65">Android</p>
						<div className="mt-3 flex flex-wrap items-center gap-2.5">
							<h2 className="font-display text-3xl leading-tight">
								Play Store
							</h2>
							<span className="rounded-md bg-ink/10 px-2 py-0.5 font-mono text-xs font-medium uppercase tracking-wider text-ink/75">
								Beta
							</span>
						</div>
						<p className="mt-4 leading-relaxed text-ink/80">
							Google Play requires a closed test before public release. Sign up
							in two quick steps using the same Google account you use in the
							Play Store:
						</p>
						<ol className="mt-6 space-y-5">
							<li className="flex items-start gap-3.5">
								<span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg bg-ink font-mono text-xs font-medium text-paper">
									1
								</span>
								<div className="min-w-0">
									<p className="font-semibold">Join the tester group</p>
									<p className="mt-1 text-sm leading-relaxed text-ink/75">
										Join the{" "}
										<span className="font-mono">traverse-android-testers</span>{" "}
										Google Group so Play unlocks the beta track for your
										account.
									</p>
									<a
										href={TRAVERSE_LINKS.androidGroup}
										target="_blank"
										rel="noopener noreferrer"
										className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-paper transition-transform duration-200 hover:-translate-y-0.5"
									>
										Join Google Group
										<ArrowUpRight size={16} aria-hidden="true" />
									</a>
								</div>
							</li>
							<li className="flex items-start gap-3.5">
								<span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg bg-ink font-mono text-xs font-medium text-paper">
									2
								</span>
								<div className="min-w-0">
									<p className="font-semibold">Opt in &amp; install</p>
									<p className="mt-1 text-sm leading-relaxed text-ink/75">
										Once you've joined the group, open the Play Store testing
										link to opt in and install Traverse.
									</p>
									<a
										href={TRAVERSE_LINKS.playOptIn}
										target="_blank"
										rel="noopener noreferrer"
										className="mt-3 inline-flex items-center gap-1.5 rounded-xl border border-ink/20 bg-white px-4 py-2.5 text-sm font-semibold text-ink transition-colors duration-200 hover:border-ink/50"
									>
										Open Play Store opt-in
										<ArrowUpRight size={16} aria-hidden="true" />
									</a>
								</div>
							</li>
						</ol>
					</section>
				</div>

				<div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-6 font-mono text-sm">
					<a
						href={TRAVERSE_LINKS.github}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex items-center gap-2 text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground"
					>
						<Github size={15} />
						Source on GitHub
					</a>
					<Link
						to="/traverse/privacy"
						className="text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground"
					>
						Privacy policy
					</Link>
					<a
						href={TRAVERSE_LINKS.issues}
						target="_blank"
						rel="noopener noreferrer"
						className="text-muted-foreground underline decoration-muted-foreground/30 underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground"
					>
						Report an issue
					</a>
				</div>
			</div>
		</main>
	);
}
