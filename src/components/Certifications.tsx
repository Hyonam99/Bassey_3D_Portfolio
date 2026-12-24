import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
	PiArrowsOut,
	PiCaretDown,
	PiCaretLeft,
	PiCaretRight,
	PiDownloadSimple,
	PiX,
} from "react-icons/pi";
import Section from "./Section";
import { certifications } from "../constants/mocked-data";
import type { Certification } from "../types";

const arrowClass =
	"absolute top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-rule bg-paper text-ink transition-colors hover:text-accent";

const SliderArrows = ({ onPrev, onNext }: { onPrev: () => void; onNext: () => void }) => (
	<>
		<button
			type="button"
			aria-label="Previous certificate"
			onClick={(event) => {
				event.stopPropagation();
				onPrev();
			}}
			className={`${arrowClass} left-2`}
		>
			<PiCaretLeft size={18} aria-hidden="true" />
		</button>
		<button
			type="button"
			aria-label="Next certificate"
			onClick={(event) => {
				event.stopPropagation();
				onNext();
			}}
			className={`${arrowClass} right-2`}
		>
			<PiCaretRight size={18} aria-hidden="true" />
		</button>
	</>
);

const CertificatePreviewModal = ({
	images,
	title,
	startIndex,
	onClose,
}: {
	images: string[];
	title: string;
	startIndex: number;
	onClose: () => void;
}) => {
	const [index, setIndex] = useState(startIndex);
	const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);
	const next = () => setIndex((i) => (i + 1) % images.length);

	useEffect(() => {
		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") onClose();
			if (event.key === "ArrowLeft") setIndex((i) => (i - 1 + images.length) % images.length);
			if (event.key === "ArrowRight") setIndex((i) => (i + 1) % images.length);
		};
		document.addEventListener("keydown", handleKeyDown);
		document.body.style.overflow = "hidden";
		return () => {
			document.removeEventListener("keydown", handleKeyDown);
			document.body.style.overflow = "";
		};
	}, [onClose, images.length]);

	return createPortal(
		<div
			role="dialog"
			aria-modal="true"
			aria-label={`${title} certificate preview`}
			className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(10,10,12,0.82)] p-4 md:p-8"
			onClick={onClose}
		>
			<div
				className="relative flex h-[92vh] w-[94vw] flex-col rounded-[4px] border border-rule bg-paper p-4"
				onClick={(event) => event.stopPropagation()}
			>
				<div className="flex items-center justify-between gap-4 pb-3">
					<h3 className="truncate text-xl">
						{title}
						{images.length > 1 && (
							<span className="ml-3 font-sans text-sm text-muted">
								{index + 1} of {images.length}
							</span>
						)}
					</h3>
					<button
						type="button"
						aria-label="Close preview"
						autoFocus
						onClick={onClose}
						className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-rule transition-colors hover:text-accent"
					>
						<PiX size={20} aria-hidden="true" />
					</button>
				</div>
				<div className="relative flex min-h-0 flex-1 items-center justify-center">
					<img
						src={images[index]}
						alt={`${title} certificate ${index + 1} of ${images.length}`}
						className="max-h-full max-w-full object-contain"
					/>
					{images.length > 1 && <SliderArrows onPrev={prev} onNext={next} />}
				</div>
			</div>
		</div>,
		document.body
	);
};

const CredentialRow = ({ certification }: { certification: Certification }) => {
	const [expanded, setExpanded] = useState(false);
	const [imageIndex, setImageIndex] = useState(0);
	const [previewOpen, setPreviewOpen] = useState(false);
	const reduceMotion = useReducedMotion();
	const images = certification.images ?? [];
	const expandable = images.length > 0;
	const panelId = `cert-${certification.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
	const prev = () => setImageIndex((i) => (i - 1 + images.length) % images.length);
	const next = () => setImageIndex((i) => (i + 1) % images.length);

	const summary = (
		<>
			<span className="min-w-0 flex-1">
				<span className="block font-serif text-2xl leading-tight">{certification.title}</span>
				<span className="mt-1 block text-sm text-muted">{certification.issuer}</span>
				{certification.note && (
					<span className="block text-sm text-muted">{certification.note}</span>
				)}
			</span>
			<span className="shrink-0 text-sm text-muted">
				{certification.status === "In progress" ? <em>In progress</em> : "Certified"}
			</span>
			{expandable && (
				<PiCaretDown
					size={18}
					aria-hidden="true"
					className={`shrink-0 transition-transform ${expanded ? "rotate-180" : ""}`}
				/>
			)}
		</>
	);

	return (
		<li className="border-t border-rule">
			{expandable ? (
				<button
					type="button"
					aria-expanded={expanded}
					aria-controls={panelId}
					onClick={() => setExpanded((value) => !value)}
					className="flex w-full items-center gap-4 py-6 text-left transition-colors hover:text-accent"
				>
					{summary}
				</button>
			) : (
				<div className="flex items-center gap-4 py-6">{summary}</div>
			)}

			<AnimatePresence initial={false}>
				{expandable && expanded && (
					<motion.div
						id={panelId}
						initial={reduceMotion ? false : { height: 0, opacity: 0 }}
						animate={{ height: "auto", opacity: 1 }}
						exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
						transition={{ duration: reduceMotion ? 0 : 0.3, ease: "easeInOut" }}
						className="overflow-hidden"
					>
						<div className="pb-8">
							<div className="relative rounded-[4px] border border-rule bg-surface p-3">
								<img
									src={images[imageIndex]}
									alt={`${certification.title} certificate ${imageIndex + 1} of ${images.length}`}
									className="mx-auto block h-[280px] w-full rounded-[2px] object-contain sm:h-[400px] md:h-[480px]"
								/>
								{images.length > 1 && (
									<>
										<SliderArrows onPrev={prev} onNext={next} />
										<span className="absolute bottom-4 right-4 rounded-full border border-rule bg-paper px-2.5 py-0.5 text-xs">
											{imageIndex + 1} of {images.length}
										</span>
									</>
								)}
							</div>
							<div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
								<a
									href={images[imageIndex]}
									download={`${certification.title.replace(/\s+/g, "-")}-certificate-${imageIndex + 1}`}
									className="text-link inline-flex items-center gap-1.5"
								>
									<PiDownloadSimple size={16} aria-hidden="true" />
									Download
								</a>
								<button
									type="button"
									onClick={() => setPreviewOpen(true)}
									className="text-link hidden items-center gap-1.5 md:inline-flex"
								>
									<PiArrowsOut size={16} aria-hidden="true" />
									Full screen
								</button>
							</div>
						</div>
					</motion.div>
				)}
			</AnimatePresence>

			{previewOpen && expandable && (
				<CertificatePreviewModal
					images={images}
					title={certification.title}
					startIndex={imageIndex}
					onClose={() => setPreviewOpen(false)}
				/>
			)}
		</li>
	);
};

const Certifications = () => (
	<Section id="certifications" title="Certifications">
		<ul className="border-b border-rule">
			{certifications.map((certification) => (
				<CredentialRow key={certification.title} certification={certification} />
			))}
		</ul>
	</Section>
);

export default Certifications;
