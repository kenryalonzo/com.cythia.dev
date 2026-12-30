import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
	eyebrow,
	children,
	className,
}: {
	eyebrow: string;
	children: ReactNode;
	className?: string;
}) {
	return (
		<div className={cn("space-y-4", className)}>
			<p className="eyebrow">{eyebrow}</p>
			<h2 className="section-title">{children}</h2>
		</div>
	);
}
