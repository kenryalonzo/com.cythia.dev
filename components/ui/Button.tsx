"use client";

import { LazyMotion, MotionConfig, type MotionProps } from "framer-motion";
import * as m from "framer-motion/m";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const MotionLink = m.create(Link);
const motionFeatures = () =>
	import("./motionFeatures").then((mod) => mod.default);

export function MotionProvider({ children }: { children: ReactNode }) {
	return (
		<MotionConfig reducedMotion="user">
			<LazyMotion features={motionFeatures}>{children}</LazyMotion>
		</MotionConfig>
	);
}

const interaction = {
	whileHover: { scale: 1.03 },
	whileTap: { scale: 0.98 },
	transition: { type: "spring", stiffness: 400, damping: 22 },
} satisfies MotionProps;

const variants = {
	gold: "bg-gold text-royal hover:bg-gold-warm",
	"outline-gold": "border border-gold-deep text-royal hover:bg-gold-soft",
	royal: "bg-royal text-ivory hover:bg-royal-light",
	ghost: "text-royal hover:text-royal-light",
};

type Props = {
	children: ReactNode;
	variant?: keyof typeof variants;
	size?: "md" | "lg";
	className?: string;
	icon?: ReactNode;
} & (
	| { href: string; external?: boolean }
	| { href?: undefined; type?: "submit" | "button"; onClick?: () => void }
);

export function Button(props: Props) {
	const { children, variant = "gold", size = "md", className, icon } = props;
	const classes = cn(
		"group/cta inline-flex min-h-11 cursor-pointer items-center justify-center gap-3 rounded-full text-center font-sans text-xs leading-snug font-semibold uppercase tracking-[0.06em] transition-colors duration-300 ease-luxe",
		size === "lg" ? "min-h-14 px-7 py-4 sm:px-8" : "px-6 py-3",
		variants[variant],
		className,
	);
	const content = (
		<>
			{children}
			{icon && (
				<span
					aria-hidden="true"
					className="shrink-0 transition-transform duration-500 ease-luxe group-hover/cta:translate-x-0.5"
				>
					{icon}
				</span>
			)}
		</>
	);
	if (props.href === undefined)
		return (
			<m.button
				type={props.type ?? "button"}
				onClick={props.onClick}
				className={classes}
				{...interaction}
			>
				{content}
			</m.button>
		);
	if (props.external)
		return (
			<m.a
				href={props.href}
				target="_blank"
				rel="noopener noreferrer"
				className={classes}
				{...interaction}
			>
				{content}
				<span className="sr-only"> (nouvel onglet)</span>
			</m.a>
		);
	if (props.href.startsWith("#"))
		return (
			<m.a href={props.href} className={classes} {...interaction}>
				{content}
			</m.a>
		);
	return (
		<MotionLink
			href={props.href}
			prefetch={false}
			className={classes}
			{...interaction}
		>
			{content}
		</MotionLink>
	);
}
