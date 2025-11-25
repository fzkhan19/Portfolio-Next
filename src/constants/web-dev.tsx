import {
	Code,
	GitBranch,
	Palette,
	Rocket,
	Smartphone,
	Wrench,
} from "lucide-react";

export const services = [
	{
		title: "Web Development",
		description:
			"I build fast, responsive, and secure websites tailored to your needs.",
		icon: <Code className="h-12 w-12 text-primary" />,
	},
	{
		title: "UI/UX Design",
		description:
			"I design beautiful and intuitive user interfaces that are easy to use.",
		icon: <Palette className="h-12 w-12 text-primary" />,
	},
	{
		title: "Mobile-First",
		description:
			"I design and develop websites that look great on all devices.",
		icon: <Smartphone className="h-12 w-12 text-primary" />,
	},
	{
		title: "Performance",
		description:
			"I optimize websites for speed and performance to provide a better user experience.",
		icon: <Rocket className="h-12 w-12 text-primary" />,
	},
	{
		title: "Maintenance",
		description:
			"I provide ongoing support and maintenance to keep your website up-to-date.",
		icon: <Wrench className="h-12 w-12 text-primary" />,
	},
	{
		title: "Version Control",
		description:
			"I use Git and GitHub to track changes and collaborate with others.",
		icon: <GitBranch className="h-12 w-12 text-primary" />,
	},
];

export const projects = [
	{
		title: "Phone Empire",
		description:
			"A sleek, modern e-commerce and repair service website for a local phone shop. Features a clean UI and intuitive navigation.",
		image: "/phone-empire.png",
		liveUrl: "https://phone-empire.com",
		tags: ["Next.js", "Tailwind CSS", "E-commerce"],
	},
	{
		title: "Kuhn & Partner",
		description:
			"An elegant and professional website for a real estate agency. The dark-mode design exudes sophistication and highlights property listings effectively.",
		image: "/kuhn-partner.png",
		liveUrl: "https://kuhnandpartner.pages.dev/en",
		tags: ["Next.js", "Tailwind CSS", "Real Estate"],
	},
	{
		title: "Landscaper",
		description:
			"A vibrant and engaging website for a landscaping company. The design uses nature-inspired colors and animations to create a fresh and inviting user experience.",
		image: "/landscaper.png",
		liveUrl: "https://landscaper-lime.vercel.app",
		tags: ["Next.js", "Tailwind CSS", "Services"],
	},
];
