import Hero from "@/components/layout/Hero";
import Contact from "@/components/layout/contact";
import LifeChangelog from "@/components/layout/life-changelog";
import Projects from "@/components/layout/projects";
import Spotify from "@/components/spotify";
import BlurFadeText from "@/components/ui/blur-fade-text";
import { BLUR_FADE_DELAY } from "@/constants/resume";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
	return (
		<article className="relative flex min-h-[100dvh] flex-col space-y-10 px-6 pt-48 pb-40 md:pt-48">
			<div className="absolute top-0 left-0 flex w-full justify-between bg-background">
				<div className="flex w-full justify-between bg-foreground p-2 text-background md:p-8">
					<BlurFadeText
						delay={BLUR_FADE_DELAY}
						className="w-1/2 font-bold text-xl capitalize tracking-tighter md:text-5xl"
						yOffset={-4}
						text={"Want to build your amazing website?"}
					/>
					<div className="flex flex-col items-end justify-center md:items-start md:justify-normal md:gap-2">
						<h1 className="font-bold text-lg md:text-4xl">Contact me today</h1>
						<Link
							href={"mailto:faizpathan1717@gmail.com"}
							className="font-bold text-sky-500 text-sm underline md:text-2xl"
						>
							faizpathan1717@gmail.com
						</Link>
						<Link
							href={"tel:+49015510862414"}
							className="font-bold text-sky-500 text-sm underline md:text-2xl"
						>
							+49 015510862414
						</Link>
						<h1 className="flex items-center font-bold text-sm md:text-2xl">
							<span>Connect on my </span>
							<Link
								href={"#contact"}
								className="ml-1.5 flex items-center text-emerald-400 underline"
							>
								Socials
								<ArrowUpRight size={24} />
							</Link>
						</h1>
					</div>{" "}
				</div>
			</div>
			<div className="mx-auto w-full max-w-2xl space-y-8">
				<Hero />

				<Projects collapsed={true} />

				<LifeChangelog />

				<Contact />

				<Spotify />
			</div>
		</article>
	);
}
