"use client";

import { PlayCircle } from "lucide-react";
import { useState } from "react";

type YouTubeProps = {
	/** YouTube video id, e.g. "6Z3d7uaXYQE" */
	id: string;
	/** Title shown before loading and used as iframe title */
	title: string;
	/** Start time in seconds (for a chapter of a longer video) */
	start?: number;
	/** End time in seconds (for a chapter of a longer video) */
	end?: number;
	/** Short note under the title, e.g. "Kapitel 4 aus …" */
	note?: string;
};

function formatTime(seconds: number) {
	const m = Math.floor(seconds / 60);
	const s = Math.floor(seconds % 60);
	return `${m}:${s.toString().padStart(2, "0")}`;
}

/**
 * Click-to-load YouTube embed. Nothing is requested from YouTube until the
 * reader clicks, and the player then uses youtube-nocookie.com.
 */
export function YouTube({ id, title, start, end, note }: YouTubeProps) {
	const [loaded, setLoaded] = useState(false);

	const params = new URLSearchParams({ autoplay: "1", rel: "0" });
	if (start !== undefined) params.set("start", String(Math.floor(start)));
	if (end !== undefined) params.set("end", String(Math.floor(end)));
	const src = `https://www.youtube-nocookie.com/embed/${id}?${params.toString()}`;

	const range =
		start !== undefined && end !== undefined
			? `${formatTime(start)} bis ${formatTime(end)}`
			: undefined;

	return (
		<figure className="not-prose my-6">
			<div className="relative aspect-video w-full overflow-hidden rounded-xl border border-fd-border bg-[#070B14]">
				{loaded ? (
					<iframe
						className="absolute inset-0 h-full w-full"
						src={src}
						title={title}
						allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
						referrerPolicy="strict-origin-when-cross-origin"
					/>
				) : (
					<button
						type="button"
						onClick={() => setLoaded(true)}
						className="group absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center text-white"
					>
						<PlayCircle className="size-14 text-[#0E9DFD] transition-transform group-hover:scale-110" />
						<span className="max-w-xl font-semibold text-lg leading-snug">
							{title}
						</span>
						{(note || range) && (
							<span className="text-[#B9C8D7] text-sm">
								{[note, range].filter(Boolean).join(" · ")}
							</span>
						)}
						<span className="max-w-md text-[#B9C8D7] text-xs">
							Mit dem Klick lädst du das Video von YouTube. Dabei werden Daten
							an YouTube übertragen.
						</span>
					</button>
				)}
			</div>
		</figure>
	);
}
