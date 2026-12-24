import type { ReactNode } from "react";

interface SectionProps {
	/** Anchor id; kept stable for links such as /#work. */
	id?: string;
	title: string;
	children: ReactNode;
}

const slugify = (text: string) =>
	text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const Section = ({ id, title, children }: SectionProps) => {
	const headingId = `${id ?? slugify(title)}-heading`;
	return (
		<section
			id={id}
			aria-labelledby={headingId}
			className="mx-auto max-w-page px-6 md:px-10 py-12 md:py-16"
		>
			<h2
				id={headingId}
				className="border-t border-rule pt-6 text-4xl md:text-5xl leading-tight tracking-[-0.01em]"
			>
				{title}
			</h2>
			<div className="mt-10 md:mt-14">{children}</div>
		</section>
	);
};

export default Section;
