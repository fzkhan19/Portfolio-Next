import { encode } from "qss";

export function getScreenshotUrl(
	url: string,
	options: Record<string, string | number | boolean | null | undefined> = {},
) {
	const params = encode({
		url,
		screenshot: true,
		meta: false,
		embed: "screenshot.url",
		colorScheme: "system",
		"viewport.isMobile": true,
		"viewport.deviceScaleFactor": 1,
		"viewport.width": 200 * 3,
		"viewport.height": 150 * 3,
		...options,
	});
	return `https://api.microlink.io/?${params}`;
}
