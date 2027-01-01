import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Github, Instagram, Linkedin } from "../components/BrandIcons";
import { buildSeoHead, SITE_URL } from "../lib/seo";
import { TRAVERSE_LINKS } from "../lib/traverse";
import { cn } from "../lib/utils";

export const Route = createFileRoute("/")({
	component: Portfolio,
	head: () =>
		buildSeoHead({
			title: "Ben Smith — Software Engineer in Sydney",
			description:
				"Ben Smith is a software engineer in Sydney building AI software at Paradino and shipping web and mobile projects with TypeScript, React, Next.js, and Postgres.",
			path: "/",
			ogType: "profile",
			ogImage: "/og-image.png",
			ogImageAlt: "Ben Smith — Software engineer in Sydney",
			jsonLd: {
				"@context": "https://schema.org",
				"@graph": [
					{
						"@type": "WebSite",
						"@id": `${SITE_URL}/#website`,
						url: `${SITE_URL}/`,
						name: "Ben Smith",
						description:
							"Portfolio of Ben Smith, a software engineer in Sydney.",
						inLanguage: "en",
						author: { "@id": `${SITE_URL}/#person` },
					},
					{
						"@type": "Person",
						"@id": `${SITE_URL}/#person`,
						name: `${PROFILE.name} ${PROFILE.surname}`,
						givenName: PROFILE.name,
						familyName: PROFILE.surname,
						url: `${SITE_URL}/`,
						image: `${SITE_URL}${PROFILE.avatar}`,
						jobTitle: "Software Engineer",
						description: PROFILE.intro,
						worksFor: {
							"@type": "Organization",
							name: "Paradino",
						},
						homeLocation: {
							"@type": "Place",
							name: "Sydney, Australia",
						},
						knowsAbout: PROFILE.stack,
						sameAs: SOCIALS.map((social) => social.url),
					},
				],
			},
		}),
	headers: () => ({
		"Cache-Control":
			"public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
	}),
});

// ============================================
// EDIT YOUR DETAILS HERE
// ============================================
const PROFILE = {
	name: "Ben",
	surname: "Smith",
	intro: "Software engineer in Sydney.",
	// The first paragraph is shown larger, as the lead-in
	bio: [
		"I'm a Kiwi in Sydney who loves taking a good idea and turning it into something people actually use.",
		"Right now that's at Paradino, building AI that takes care of meeting notes and compliance paperwork so financial advisers can spend more time with their clients. Before that, I spent three years at the New Zealand National Party, rebuilding their websites and the tools their team and volunteers relied on to run a campaign.",
		"I care as much about the product as the code: how it feels to use, how fast it is, and whether anyone actually shows up. These days Claude writes pretty much all of my code, which frees me up to focus on the product and ship a lot more side projects. Away from the screen, I'm usually out for a run or a swim, at the gym, or catching up with friends.",
	],
	stack: ["TypeScript", "React", "Next.js", "Postgres", "Claude Code"],
	avatar: "/profile.jpeg",
	avatarWebp: "/profile.webp",
};

const TONES = {
	sun: "bg-sun",
	sky: "bg-sky",
	blush: "bg-blush",
	mint: "bg-mint",
	fog: "bg-fog",
} as const;

type Tone = keyof typeof TONES;

const SOCIALS = [
	{
		name: "LinkedIn",
		url: "https://linkedin.com/in/btsmithnz",
		icon: Linkedin,
	},
	{
		name: "GitHub",
		url: "https://github.com/btsmithnz",
		icon: Github,
	},
	{
		name: "Instagram",
		url: "https://instagram.com/btsmith.nz",
		icon: Instagram,
	},
];

const EXPERIENCE: {
	title: string;
	company: string;
	period: string;
	tone: Tone;
	description: string;
}[] = [
	{
		title: "Software Engineer",
		company: "Paradino",
		period: "2026 – now",
		tone: "sky",
		description:
			"Building AI-powered software for financial advisers, automating meeting capture, advice documentation, and compliance workflows so practices can spend less time on admin and more time with clients.",
	},
	{
		title: "Software Engineer",
		company: "New Zealand National Party",
		period: "2023 – 2026",
		tone: "blush",
		description:
			"Led the build of several web applications, migrating from a legacy tech stack to Next.js on Vercel and cutting costs by 40%. Integrated generative AI into web platforms, including an agent that publishes press releases and vector search for the CMS. Built a volunteer CRM used by 250+ people, an email platform, and a React Native campaign app.",
	},
	{
		title: "Software Engineer",
		company: "Freelance",
		period: "2021 – 2023",
		tone: "mint",
		description:
			"Delivered custom web applications for clients in food manufacturing and politics, specialising in Next.js and cloud-based solutions.",
	},
	{
		title: "Software Intern",
		company: "Precision Vision Systems",
		period: "2020, 2021",
		tone: "sun",
		description:
			"Rebuilt the backend (Express.js) and frontend (React SPA) for a camera timelapse system. Also developed an Android app for capturing timelapses.",
	},
];

type ProjectLink = {
	label: string;
	url: string;
	badge?: string;
};

const PROJECTS: {
	title: string;
	description: string;
	url: string;
	tone: Tone;
	// When the project was live — leave out to hide
	period?: string;
	retired?: boolean;
	// Optional explicit action links shown at the bottom of the card
	links?: ProjectLink[];
}[] = [
	{
		title: "Prenso",
		description:
			"A smart distribution platform that plans optimised delivery routes, guides volunteers, and tracks campaign progress.",
		url: "https://prenso.app",
		tone: "mint",
		period: "2026 –",
	},
	{
		title: "SixtyOne",
		description:
			"Live results for the 2026 New Zealand general election — tracking the race to a 61-seat majority, mapping every electorate, and charting how the night unfolds.",
		url: "https://www.sixtyone.nz",
		tone: "sun",
		period: "2026",
	},
	{
		title: "Seoteric",
		description:
			"An AI agent that audited, ranked, and fixed site SEO — tracking Core Web Vitals, backlinks, keyword rankings, and technical issues across multiple sites.",
		url: "https://github.com/btsmithnz/seoteric",
		tone: "sky",
		period: "2026",
		retired: true,
	},
	{
		title: "Traverse",
		description:
			"A GPS speedometer and route recorder for iOS and Android — from a quick speed check or a recorded drive to field work like spraying, with area and application-rate maths.",
		url: "/traverse",
		tone: "mint",
		period: "2026 –",
		links: [
			{ label: "App Store", url: TRAVERSE_LINKS.appStore },
			{ label: "Play Store", url: "/traverse#play-store", badge: "Beta" },
			{ label: "GitHub", url: TRAVERSE_LINKS.github },
		],
	},
	{
		title: "National Party",
		description:
			"The official website for the New Zealand National Party, featuring news, policy information, and member engagement tools.",
		url: "https://www.national.org.nz",
		tone: "blush",
		period: "2024 – 2026",
	},
	{
		title: "COVID Tracker",
		description:
			"A COVID-19 tracker for New Zealand using data from the NZ Ministry of Health.",
		url: "https://github.com/btsmithnz/covid-nz-app",
		tone: "fog",
		period: "2020",
	},
];

// ============================================
// COMPONENTS
// ============================================

function Portfolio() {
	return (
		<main className="min-h-screen overflow-x-clip bg-background text-foreground">
			<HeroSection />
			<AboutSection />
			<ExperienceSection />
			<ProjectsSection />
			<FooterSection />
		</main>
	);
}

// onColor keeps the buttons dark-on-light when they sit on a coloured block
function SocialButtons({
	cta,
	onColor = false,
}: {
	cta: string;
	onColor?: boolean;
}) {
	const [primary, ...rest] = SOCIALS;
	return (
		<div className="flex flex-wrap items-center gap-3">
			<a
				href={primary.url}
				target="_blank"
				rel="noopener noreferrer"
				className={cn(
					"inline-flex items-center gap-2.5 rounded-xl px-6 py-3.5 font-semibold transition-transform duration-200 hover:-translate-y-0.5",
					onColor ? "bg-ink text-paper" : "bg-foreground text-background",
				)}
			>
				<primary.icon size={18} />
				{cta}
			</a>
			{rest.map((social) => (
				<a
					key={social.name}
					href={social.url}
					target="_blank"
					rel="noopener noreferrer"
					className={cn(
						"inline-flex items-center gap-2 rounded-xl border px-4 py-3.5 font-medium transition-colors duration-200 sm:px-5",
						onColor
							? "border-ink/15 bg-white text-ink hover:border-ink/50"
							: "border-foreground/15 bg-card text-foreground hover:border-foreground/50",
					)}
				>
					<social.icon size={17} />
					<span className="sr-only sm:not-sr-only">{social.name}</span>
				</a>
			))}
		</div>
	);
}

function HeroSection() {
	return (
		<section id="top" className="px-5 pt-28 pb-16 md:pt-44 md:pb-28">
			<div className="mx-auto max-w-6xl">
				{/* Photo is sized in em so it always matches the two-line headline */}
				<div className="flex flex-col items-start gap-6 text-[clamp(3.25rem,7.4vw,6.25rem)] sm:flex-row sm:items-end sm:gap-[0.3em]">
					<picture className="shrink-0">
						<source srcSet={PROFILE.avatarWebp} type="image/webp" />
						<img
							src={PROFILE.avatar}
							alt={`${PROFILE.name} ${PROFILE.surname}`}
							width={640}
							height={640}
							fetchPriority="high"
							decoding="async"
							className="animate-photo-in aspect-square h-[1.84em] w-auto rounded-2xl object-cover ring-1 ring-foreground/10"
						/>
					</picture>
					<h1 className="font-display leading-[0.92] text-foreground">
						Hey{" "}
						<span className="wave" aria-hidden="true">
							👋
						</span>
						<br />
						I'm {PROFILE.name}.
					</h1>
				</div>
				<p className="mt-8 max-w-lg text-lg leading-relaxed text-muted-foreground md:text-xl">
					{PROFILE.intro}
				</p>
				<div className="mt-9">
					<SocialButtons cta="Say hi on LinkedIn" />
				</div>
			</div>
		</section>
	);
}

function SectionHeading({
	children,
	className,
}: {
	children: React.ReactNode;
	className?: string;
}) {
	return (
		<h2
			className={cn(
				"font-display text-3xl leading-tight text-foreground md:sticky md:top-28 md:self-start md:text-4xl",
				className,
			)}
		>
			{children}
		</h2>
	);
}

function AboutSection() {
	const [lede, ...rest] = PROFILE.bio;
	return (
		<section id="about" className="px-5 py-14 md:py-24">
			<div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1fr_2fr] md:gap-12">
				<SectionHeading>A bit about me</SectionHeading>
				<div className="max-w-2xl space-y-6">
					<p className="text-2xl font-medium leading-snug text-foreground md:text-[2rem] md:leading-[1.25]">
						{lede}
					</p>
					{rest.map((paragraph) => (
						<p
							key={paragraph}
							className="text-lg leading-relaxed text-muted-foreground"
						>
							{paragraph}
						</p>
					))}
					<div className="mt-4 flex flex-wrap items-baseline gap-x-5 gap-y-2 border-t border-border pt-6 font-mono text-sm">
						<span className="text-muted-foreground">Usual stack</span>
						{PROFILE.stack.map((tool) => (
							<span key={tool} className="text-foreground">
								{tool}
							</span>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}

function ExperienceSection() {
	return (
		<section
			id="work"
			className="bg-ink bg-[radial-gradient(rgb(246_248_243/0.07)_1px,transparent_1px)] bg-[size:24px_24px] px-5 py-20 text-paper md:py-28 dark:border-y dark:border-paper/10"
		>
			<div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1fr_2fr] md:gap-12">
				<SectionHeading className="text-paper">
					Where I've worked
				</SectionHeading>
				<ul className="max-w-2xl divide-y divide-paper/10">
					{EXPERIENCE.map((job) => (
						<li
							key={`${job.company}-${job.period}`}
							className="flex gap-5 py-9 first:pt-0 last:pb-0"
						>
							<div
								aria-hidden="true"
								className={cn(
									"font-display grid size-12 shrink-0 place-items-center rounded-xl text-xl text-ink",
									TONES[job.tone],
								)}
							>
								{job.company[0]}
							</div>
							<div className="min-w-0 flex-1">
								<div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
									<h3 className="text-xl font-bold">{job.company}</h3>
									<span className="font-mono text-sm text-paper/50">
										{job.period}
									</span>
								</div>
								<p className="mt-0.5 font-medium text-sun">{job.title}</p>
								<p className="mt-3 leading-relaxed text-paper/65">
									{job.description}
								</p>
							</div>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}

// Show where a card goes: the site's address, or GitHub for code-only/archived projects
const linkLabel = (url: string, retired?: boolean) => {
	if (!url.startsWith("http")) {
		return url;
	}
	const { hostname } = new URL(url);
	if (hostname === "github.com") {
		return retired ? "View archive on GitHub" : "View on GitHub";
	}
	return hostname.replace(/^www\./, "");
};

function CardLink({
	href,
	className,
	children,
}: {
	href: string;
	className?: string;
	children: React.ReactNode;
}) {
	const external = href.startsWith("http");
	return (
		<a
			href={href}
			target={external ? "_blank" : undefined}
			rel={external ? "noopener noreferrer" : undefined}
			className={className}
		>
			{children}
		</a>
	);
}

function ProjectsSection() {
	return (
		<section id="projects" className="px-5 py-20 md:py-28">
			<div className="mx-auto max-w-6xl">
				<h2 className="font-display mb-10 text-3xl leading-tight text-foreground md:mb-14 md:text-4xl">
					Things I've built
				</h2>
				<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
					{PROJECTS.map((project, index) => {
						const featured = index === 0;
						const meta = [project.period, project.retired && "Retired"]
							.filter(Boolean)
							.join(" · ");
						return (
							<article
								key={project.title}
								className={cn(
									"group relative flex flex-col rounded-2xl p-7 text-ink transition-transform duration-300 hover:-translate-y-1 md:p-9",
									TONES[project.tone],
									featured && "md:col-span-2 md:min-h-80 md:p-12",
								)}
							>
								<div className="flex items-start justify-between gap-6">
									<div>
										<h3
											className={cn(
												"font-display leading-none",
												featured
													? "text-4xl md:text-6xl"
													: "text-3xl md:text-4xl",
											)}
										>
											<CardLink
												href={project.url}
												className="rounded-sm after:absolute after:inset-0"
											>
												{project.title}
											</CardLink>
										</h3>
										{meta && (
											<p className="mt-3 font-mono text-sm text-ink/60">
												{meta}
											</p>
										)}
									</div>
									<span
										aria-hidden="true"
										className="grid size-11 shrink-0 place-items-center rounded-xl bg-ink text-paper transition-transform duration-300 group-hover:rotate-45"
									>
										<ArrowUpRight size={22} />
									</span>
								</div>
								<p
									className={cn(
										"mt-5 flex-1 leading-relaxed text-ink/80",
										featured ? "max-w-2xl text-lg md:text-xl" : "text-lg",
									)}
								>
									{project.description}
								</p>
								{project.links ? (
									<div className="relative z-10 mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-sm font-medium">
										{project.links.map((link) => (
											<CardLink
												key={link.label}
												href={link.url}
												className="group/link inline-flex items-center gap-1.5"
											>
												<span className="underline decoration-ink/30 underline-offset-4 transition-colors group-hover/link:decoration-ink">
													{link.label}
												</span>
												{link.badge && (
													<span className="rounded-md bg-ink/10 px-1.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-ink/75">
														{link.badge}
													</span>
												)}
											</CardLink>
										))}
									</div>
								) : (
									<p className="mt-8 font-mono text-sm font-medium underline decoration-ink/30 underline-offset-4 transition-colors group-hover:decoration-ink">
										{linkLabel(project.url, project.retired)}
									</p>
								)}
							</article>
						);
					})}
				</div>
			</div>
		</section>
	);
}

function FooterSection() {
	return (
		<footer className="px-5 pt-4 pb-8">
			<div className="mx-auto max-w-6xl rounded-2xl bg-sun px-7 py-14 text-ink md:px-16 md:py-20">
				<div className="max-w-xl">
					<h2 className="font-display text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.95]">
						Let's chat
					</h2>
					<p className="mt-5 text-lg leading-relaxed text-ink/75 md:text-xl">
						Working on something interesting, hiring, or just want to swap notes
						on AI, side projects or NZ politics? My DMs are open.
					</p>
					<div className="mt-9">
						<SocialButtons cta="Message me on LinkedIn" onColor />
					</div>
				</div>
			</div>
			<div className="mx-auto mt-6 flex max-w-6xl flex-wrap justify-between gap-2 px-2 font-mono text-sm text-muted-foreground">
				<p>
					© {new Date().getFullYear()} {PROFILE.name} {PROFILE.surname}
				</p>
			</div>
		</footer>
	);
}
