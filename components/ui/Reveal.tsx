"use client";

import { type ReactNode, useEffect, useRef } from "react";

interface Props {
	children: ReactNode;
	className?: string;
	delay?: number;
}

/** Contenu visible côté serveur. Seuls les blocs hors champ s'animent à leur première entrée. */
export function Reveal({ children, className, delay = 0 }: Props) {
	const ref = useRef<HTMLDivElement>(null);
	useEffect(() => {
		const node = ref.current;
		const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
		if (
			!node ||
			motion.matches ||
			node.getBoundingClientRect().top < window.innerHeight ||
			!("IntersectionObserver" in window)
		)
			return;
		let animation: Animation | undefined;
		const observer = new IntersectionObserver(([entry]) => {
			if (!entry.isIntersecting) return;
			observer.disconnect();
			if (motion.matches || node.contains(document.activeElement)) return;
			animation = node.animate(
				[
					{ opacity: 0, transform: "translateY(28px)" },
					{ opacity: 1, transform: "none" },
				],
				{
					duration: 750,
					delay: delay * 1000,
					fill: "backwards",
					easing: "cubic-bezier(0.22, 1, 0.36, 1)",
				},
			);
		});
		observer.observe(node);
		const cancel = () => animation?.cancel();
		node.addEventListener("focusin", cancel);
		motion.addEventListener("change", cancel);
		return () => {
			observer.disconnect();
			cancel();
			node.removeEventListener("focusin", cancel);
			motion.removeEventListener("change", cancel);
		};
	}, [delay]);
	return (
		<div className={className} ref={ref}>
			{children}
		</div>
	);
}
