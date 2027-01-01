import { useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { cn } from "../lib/utils";

const LINKS = [
	{ id: "about", label: "About", href: "/#about" },
	{ id: "work", label: "Work", href: "/#work" },
	{ id: "projects", label: "Projects", href: "/#projects" },
] as const;

type SectionId = (typeof LINKS)[number]["id"];

export default function Header() {
	const pathname = useRouterState({
		select: (state) => state.location.pathname,
	});
	const [scrolled, setScrolled] = useState(false);
	const [scrollSection, setScrollSection] = useState<SectionId | null>(null);
	const activeSection: SectionId | null =
		pathname === "/"
			? scrollSection
			: pathname.startsWith("/traverse")
				? "projects"
				: null;

	useEffect(() => {
		const updateScroll = () => {
			setScrolled(window.scrollY > 24);
		};
		updateScroll();
		window.addEventListener("scroll", updateScroll, { passive: true });
		return () => window.removeEventListener("scroll", updateScroll);
	}, []);

	useEffect(() => {
		if (pathname !== "/") {
			return;
		}

		const updateActiveSection = () => {
			const offset = 140;
			let current: SectionId | null = null;
			for (const link of LINKS) {
				const el = document.getElementById(link.id);
				if (el && el.getBoundingClientRect().top <= offset) {
					current = link.id;
				}
			}
			setScrollSection(current);
		};

		updateActiveSection();
		window.addEventListener("scroll", updateActiveSection, { passive: true });
		return () => window.removeEventListener("scroll", updateActiveSection);
	}, [pathname]);

	return (
		<header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-5 pt-3 sm:pt-4">
			<div
				className={cn(
					"pointer-events-auto mx-auto flex max-w-6xl items-center justify-between rounded-2xl border transition-[background-color,border-color,box-shadow,padding] duration-300",
					scrolled
						? "border-foreground/12 bg-card px-4 py-2.5 shadow-[0_8px_28px_-6px_rgb(23_33_25/0.12)] sm:px-5 dark:border-foreground/15 dark:shadow-[0_12px_32px_-6px_rgb(0_0_0/0.55)]"
						: "border-transparent bg-transparent px-0 py-2",
				)}
			>
				<a
					href="/#top"
					className="font-display text-lg tracking-tight text-foreground transition-opacity hover:opacity-75"
				>
					Ben Smith
				</a>
				<nav
					aria-label="Primary"
					className="flex items-center gap-1 text-sm font-medium"
				>
					{LINKS.map((link) => {
						const active = activeSection === link.id;
						return (
							<a
								key={link.href}
								href={link.href}
								aria-current={active ? "location" : undefined}
								className={cn(
									"rounded-xl px-3 py-1.5 transition-colors duration-200 sm:px-3.5",
									active
										? "bg-foreground text-background"
										: "text-foreground/70 hover:bg-secondary hover:text-foreground",
								)}
							>
								{link.label}
							</a>
						);
					})}
				</nav>
			</div>
		</header>
	);
}
