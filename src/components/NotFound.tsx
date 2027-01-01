import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Compass, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "../lib/utils";

const RECALC_MESSAGES = [
	"Recalculating… still somewhere in the Tasman Sea.",
	"Make a legal U-turn at the next browser tab.",
	"Even Claude couldn't hallucinate this route into existence.",
	"Signal strong. Destination imaginary.",
	"Best guess: try one of the waypoints below.",
] as const;

const WAYPOINTS = [
	{
		title: "Home",
		description: "Start from the top — bio, experience, and everything else.",
		to: "/" as const,
		hash: undefined,
		tone: "bg-sun",
		meta: "/",
	},
	{
		title: "Traverse",
		description:
			"Ironically, my GPS speedometer & route recorder actually lives here.",
		to: "/traverse" as const,
		hash: undefined,
		tone: "bg-mint",
		meta: "/traverse",
	},
	{
		title: "Projects",
		description: "Jump straight to Prenso, SixtyOne, and side projects.",
		to: "/" as const,
		hash: "projects",
		tone: "bg-sky",
		meta: "/#projects",
	},
] as const;

function CompassDial({ angle }: { angle: number }) {
	return (
		<svg
			viewBox="0 0 120 120"
			className="size-[0.82em] shrink-0 select-none"
			aria-hidden="true"
		>
			<circle
				cx="60"
				cy="60"
				r="54"
				className="fill-paper/6 stroke-paper/20"
				strokeWidth="2.5"
			/>
			<circle
				cx="60"
				cy="60"
				r="44"
				className="fill-none stroke-paper/12"
				strokeWidth="1.5"
				strokeDasharray="3 5"
			/>
			<text
				x="60"
				y="23"
				textAnchor="middle"
				className="fill-sun font-mono text-[11px] font-medium"
			>
				N
			</text>
			<text
				x="60"
				y="106"
				textAnchor="middle"
				className="fill-paper/40 font-mono text-[10px]"
			>
				S
			</text>
			<text
				x="101"
				y="64"
				textAnchor="middle"
				className="fill-paper/40 font-mono text-[10px]"
			>
				E
			</text>
			<text
				x="19"
				y="64"
				textAnchor="middle"
				className="fill-paper/40 font-mono text-[10px]"
			>
				W
			</text>
			<g
				style={{
					transform: `rotate(${angle}deg)`,
					transformOrigin: "60px 60px",
					transition: "transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1)",
				}}
			>
				<polygon points="60,24 67,60 53,60" className="fill-blush" />
				<polygon points="60,96 67,60 53,60" className="fill-paper/35" />
				<circle cx="60" cy="60" r="6" className="fill-paper" />
				<circle cx="60" cy="60" r="2.5" className="fill-ink" />
			</g>
		</svg>
	);
}

export default function NotFound() {
	const pathname = useRouterState({
		select: (state) => state.location.pathname,
	});
	const dialRef = useRef<HTMLDivElement>(null);
	const [angle, setAngle] = useState(42);
	const [recalcIndex, setRecalcIndex] = useState<number | null>(null);
	const [spinBoost, setSpinBoost] = useState(0);

	useEffect(() => {
		const reduced = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;
		if (reduced) {
			return;
		}

		const handlePointerMove = (event: PointerEvent) => {
			const el = dialRef.current;
			if (!el) {
				return;
			}
			const rect = el.getBoundingClientRect();
			const cx = rect.left + rect.width / 2;
			const cy = rect.top + rect.height / 2;
			const radians = Math.atan2(event.clientY - cy, event.clientX - cx);
			const degrees = Math.round((radians * 180) / Math.PI + 90);
			setAngle(degrees);
		};

		window.addEventListener("pointermove", handlePointerMove, {
			passive: true,
		});
		return () => window.removeEventListener("pointermove", handlePointerMove);
	}, []);

	const handleRecalculate = () => {
		setSpinBoost((prev) => prev + 360);
		setRecalcIndex((prev) =>
			prev === null ? 0 : (prev + 1) % RECALC_MESSAGES.length,
		);
	};

	const normalizedHeading = (((angle + spinBoost) % 360) + 360) % 360;
	const statusLine =
		recalcIndex === null
			? "Either this page moved to Sydney too, never existed, or the GPS drifted into the Tasman Sea."
			: RECALC_MESSAGES[recalcIndex];

	return (
		<>
			<title>404 — Off the map | Ben Smith</title>
			<meta name="robots" content="noindex, follow" />
			<main className="min-h-screen bg-background px-5 pt-28 pb-20 text-foreground md:pt-36">
				<div className="mx-auto max-w-6xl">
					<section className="relative overflow-hidden rounded-2xl bg-ink bg-[radial-gradient(rgb(246_248_243/0.07)_1px,transparent_1px)] bg-[size:24px_24px] p-7 text-paper md:p-14 dark:border dark:border-paper/10">
						<div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs uppercase tracking-wider text-paper/65">
							<span className="inline-flex items-center gap-2 rounded-full border border-paper/15 bg-paper/5 px-3 py-1">
								<span
									aria-hidden="true"
									className="size-2 animate-pulse rounded-full bg-blush"
								/>
								Signal lost · HTTP 404
							</span>
							<span className="max-w-full truncate rounded-lg bg-paper/5 px-2.5 py-1 text-sun">
								{`GET ${pathname}`}
							</span>
						</div>

						<div className="mt-8 flex flex-col gap-6 md:mt-10">
							<div
								ref={dialRef}
								className="font-display inline-flex items-center gap-[0.06em] text-[clamp(4.5rem,14vw,9.5rem)] leading-none tracking-tight text-paper"
							>
								<span>4</span>
								<CompassDial angle={angle + spinBoost} />
								<span>4</span>
							</div>

							<div className="max-w-2xl">
								<h1 className="font-display text-3xl leading-tight text-paper md:text-5xl">
									You've wandered off the map.
								</h1>
								<p className="mt-4 text-lg leading-relaxed text-paper/75 md:text-xl">
									{statusLine}
								</p>
							</div>

							<div className="mt-2 flex flex-wrap items-center gap-3">
								<Link
									to="/"
									className="inline-flex items-center gap-2 rounded-xl bg-sun px-6 py-3.5 font-semibold text-ink transition-transform duration-200 hover:-translate-y-0.5"
								>
									<ArrowLeft size={18} aria-hidden="true" />
									Back to home
								</Link>
								<button
									type="button"
									onClick={handleRecalculate}
									className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-paper/20 bg-paper/5 px-5 py-3.5 font-medium text-paper transition-colors duration-200 hover:border-paper/50 hover:bg-paper/10"
								>
									<RotateCcw size={16} aria-hidden="true" />
									Recalculate route
								</button>
							</div>
						</div>

						<div className="mt-10 grid grid-cols-2 gap-4 border-t border-paper/10 pt-6 font-mono text-xs text-paper/55 sm:grid-cols-3">
							<div>
								<span className="block text-paper/35">HEADING</span>
								<span className="mt-1 inline-flex items-center gap-1.5 text-sm text-paper">
									<Compass size={14} aria-hidden="true" className="text-mint" />
									{String(normalizedHeading).padStart(3, "0")}°
								</span>
							</div>
							<div>
								<span className="block text-paper/35">GROUND SPEED</span>
								<span className="mt-1 block text-sm text-paper">0.0 km/h</span>
							</div>
							<div className="col-span-2 sm:col-span-1">
								<span className="block text-paper/35">LAST KNOWN</span>
								<span className="mt-1 block text-sm text-paper">
									33.8688° S, 151.2093° E
								</span>
							</div>
						</div>
					</section>

					<section aria-label="Suggested pages" className="mt-6">
						<div className="grid grid-cols-1 gap-4 md:grid-cols-3">
							{WAYPOINTS.map((item) => (
								<article
									key={item.title}
									className={cn(
										"group relative flex flex-col rounded-2xl p-6 text-ink transition-transform duration-300 hover:-translate-y-1 md:p-7",
										item.tone,
									)}
								>
									<div className="flex items-start justify-between gap-4">
										<h2 className="font-display text-2xl leading-tight md:text-3xl">
											<Link
												to={item.to}
												hash={item.hash}
												className="rounded-sm after:absolute after:inset-0"
											>
												{item.title}
											</Link>
										</h2>
										<span
											aria-hidden="true"
											className="grid size-10 shrink-0 place-items-center rounded-xl bg-ink text-paper transition-transform duration-300 group-hover:rotate-45"
										>
											<ArrowUpRight size={19} />
										</span>
									</div>
									<p className="mt-3 flex-1 leading-relaxed text-ink/80">
										{item.description}
									</p>
									<p className="mt-6 font-mono text-xs font-medium text-ink/65">
										{item.meta}
									</p>
								</article>
							))}
						</div>
					</section>
				</div>
			</main>
		</>
	);
}
