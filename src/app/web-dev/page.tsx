"use client";
import { ProjectCard } from "@/components/layout/project-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { projects } from "@/constants/web-dev";
import { cn } from "@/lib/utils";
import { Separator } from "@radix-ui/react-separator";
import {
	ArrowRight,
	Code,
	Database,
	ExternalLink,
	Layout,
	Mail,
	Smartphone,
} from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { useState } from "react";

const ServiceCard = ({
	icon: Icon,
	title,
	description,
	// biome-ignore lint/suspicious/noExplicitAny: <explanation>
}: { icon: any; title: string; description: string }) => (
	<Card className="group/card flex h-full flex-col overflow-hidden border shadow-sm transition-all duration-300 ease-out hover:shadow-sm">
		<CardHeader>
			<div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-md border border-neutral-200 bg-neutral-100 text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-50">
				<Icon size={20} />
			</div>
			<CardTitle className="text-xl">{title}</CardTitle>
		</CardHeader>
		<CardContent>
			<CardDescription className="text-base leading-relaxed">
				{description}
			</CardDescription>
		</CardContent>
	</Card>
);

// --- Main Application ---

export default function App() {
	const { theme } = useTheme();
	const [isDarkMode, setIsDarkMode] = useState(theme === "dark");

	const scrollToSection = (id: string) => {
		const element = document.getElementById(id);
		if (element) {
			element.scrollIntoView({ behavior: "smooth" });
		}
	};

	return (
		// We add the 'dark' class to this wrapper div based on state to simulate theme switching
		<div
			className={cn(
				"min-h-screen font-sans transition-colors duration-300",
				isDarkMode ? "dark bg-black" : "bg-white",
			)}
		>
			<div className="min-h-screen bg-white text-neutral-950 selection:bg-neutral-900 selection:text-white dark:bg-black dark:text-neutral-50 dark:selection:bg-white dark:selection:text-black">
				{/* Hero Section */}
				<section className="relative px-6 pt-12 pb-20 md:pt-24 md:pb-32">
					<div className="mx-auto max-w-6xl space-y-8">
						<Badge
							variant="outline"
							className="border-neutral-200 px-4 py-1.5 font-mono text-neutral-500 text-sm dark:border-neutral-800 dark:text-neutral-400"
						>
							AVAILABLE FOR FREELANCE
						</Badge>

						<h1 className="font-bold text-5xl text-neutral-950 leading-none tracking-tighter md:text-7xl lg:text-8xl dark:text-white">
							Digital experiences <br />
							<span className="text-neutral-400 dark:text-neutral-600">
								that matter.
							</span>
						</h1>

						<p className="max-w-2xl text-lg text-neutral-600 leading-relaxed md:text-xl dark:text-neutral-400">
							I help brands and businesses build modern, performant, and
							scalable web applications. No bloat, just clean code and
							exceptional user experience.
						</p>

						<div className="flex flex-col gap-4 pt-4 sm:flex-row">
							<Button
								size="lg"
								onClick={() => scrollToSection("work")}
								className="group gap-2 font-bold text-base"
							>
								View Work
								<ArrowRight
									size={18}
									className="transition-transform group-hover:translate-x-1"
								/>
							</Button>
							<Button
								variant="outline"
								size="lg"
								onClick={() => scrollToSection("contact")}
								className="font-bold text-base"
							>
								Contact Me
							</Button>
						</div>
					</div>
				</section>

				<Separator />

				{/* Services Section */}
				<section
					id="services"
					className="bg-white px-6 py-24 transition-colors duration-300 dark:bg-black"
				>
					<div className="mx-auto max-w-6xl">
						<div className="mb-16 flex flex-col items-start justify-between gap-8 md:flex-row">
							<div className="space-y-2">
								<h2 className="font-bold text-3xl tracking-tight md:text-4xl">
									Expertise
								</h2>
								<Separator className="w-20 bg-neutral-950 dark:bg-white/20" />
							</div>
							<p className="max-w-md text-lg text-neutral-600 dark:text-neutral-400">
								A full-service approach to digital product development. From
								initial concept to deployment and scaling.
							</p>
						</div>

						<div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
							<ServiceCard
								icon={Layout}
								title="Frontend Development"
								description="Pixel-perfect responsive interfaces using React, Next.js, and Tailwind CSS. Smooth animations and accessibility built-in."
							/>
							<ServiceCard
								icon={Database}
								title="Backend Architecture"
								description="Robust APIs and server-side logic using Node.js, Python, or Go. Scalable database design and secure authentication."
							/>
							<ServiceCard
								icon={Smartphone}
								title="Responsive Design"
								description="Mobile-first approach ensuring your application looks and feels amazing on every device and screen size."
							/>
							<ServiceCard
								icon={Code}
								title="Technical Strategy"
								description="Consulting on tech stack choices, performance optimization, and code quality standards for your team."
							/>
						</div>
					</div>
				</section>

				{/* Selected Work Section */}
				<section id="work" className="px-6 py-24">
					<div className="mx-auto max-w-6xl">
						<div className="mb-16 space-y-4">
							<h2 className="font-bold text-3xl tracking-tight md:text-4xl">
								Selected Work
							</h2>
							<p className="text-lg text-neutral-600 dark:text-neutral-400">
								A curated list of projects that push boundaries.
							</p>
						</div>

						<div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
							{projects.map((project) => (
								<ProjectCard
									key={project.title}
									url={project.liveUrl}
									title={project.title}
									description={project.description}
									tags={project.tags}
									dates={""}
								/>
							))}
						</div>

						<div className="mt-12 text-center md:text-left">
							<Button
								asChild
								variant="link"
								className="gap-2 pl-0 text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
							>
								<Link href="/projects">
									VIEW ALL PROJECTS <ExternalLink size={14} />
								</Link>
							</Button>
						</div>
					</div>
				</section>

				<Separator />

				{/* Process/Stats Section */}
				<section
					id="process"
					className="bg-neutral-50 px-6 py-24 transition-colors duration-300 dark:bg-neutral-950"
				>
					<div className="mx-auto grid max-w-6xl grid-cols-2 gap-12 md:grid-cols-4">
						<div className="space-y-2">
							<div className="font-bold text-4xl text-neutral-900 tracking-tighter md:text-5xl dark:text-white">
								5+
							</div>
							<p className="font-medium text-neutral-500 text-sm uppercase tracking-wide">
								Years Experience
							</p>
						</div>
						<div className="space-y-2">
							<div className="font-bold text-4xl text-neutral-900 tracking-tighter md:text-5xl dark:text-white">
								40+
							</div>
							<p className="font-medium text-neutral-500 text-sm uppercase tracking-wide">
								Projects Launched
							</p>
						</div>
						<div className="space-y-2">
							<div className="font-bold text-4xl text-neutral-900 tracking-tighter md:text-5xl dark:text-white">
								100%
							</div>
							<p className="font-medium text-neutral-500 text-sm uppercase tracking-wide">
								Client Satisfaction
							</p>
						</div>
						<div className="space-y-2">
							<div className="font-bold text-4xl text-neutral-900 tracking-tighter md:text-5xl dark:text-white">
								24/7
							</div>
							<p className="font-medium text-neutral-500 text-sm uppercase tracking-wide">
								Support
							</p>
						</div>
					</div>
				</section>

				<Separator />

				{/* Contact Section */}
				<section id="contact" className="px-6 py-24">
					<div className="mx-auto max-w-3xl space-y-8 text-center">
						<h2 className="font-bold text-4xl tracking-tighter md:text-6xl">
							Let's work together.
						</h2>
						<p className="text-neutral-600 text-xl leading-relaxed dark:text-neutral-400">
							Have a project in mind? I'm currently available for new
							opportunities. Let's discuss how we can bring your vision to life.
						</p>

						<Button
							size="lg"
							className="h-16 gap-3 px-8 font-bold text-xl"
							onClick={() =>
								// biome-ignore lint/suspicious/noAssignInExpressions: <explanation>
								(window.location.href = "mailto:faizpathan1717@gmail.com")
							}
						>
							<Mail size={24} />
							faizpathan1717@gmail.com
						</Button>
					</div>
				</section>
			</div>
		</div>
	);
}
