import { useState } from "react";
import { PiList, PiX } from "react-icons/pi";
import { navLinks } from "../constants/mocked-data";

const RESUME = "/resume/Bassey-Hyonam-Frontend-Resume.pdf";

const Navbar = () => {
	const [open, setOpen] = useState(false);
	const close = () => setOpen(false);

	return (
		<header className="sticky top-0 z-20 border-b border-rule bg-paper">
			<nav
				aria-label="Main"
				className="mx-auto flex h-16 max-w-page items-center justify-between px-6 md:px-10"
			>
				<a
					href="#top"
					onClick={close}
					className="font-serif text-xl font-medium tracking-tight"
				>
					Bassey Hyonam
				</a>

				<ul className="hidden items-center gap-7 text-sm md:flex">
					{navLinks.map((link) => (
						<li key={link.id}>
							<a
								href={`#${link.id}`}
								className="text-muted transition-colors hover:text-ink"
							>
								{link.title}
							</a>
						</li>
					))}
					<li>
						<a href={RESUME} className="text-link">
							CV
						</a>
					</li>
				</ul>

				<button
					type="button"
					aria-expanded={open}
					aria-controls="mobile-menu"
					onClick={() => setOpen((value) => !value)}
					className="-mr-2 inline-flex items-center gap-2 p-2 text-sm md:hidden"
				>
					{open ? <PiX size={20} aria-hidden="true" /> : <PiList size={20} aria-hidden="true" />}
					{open ? "Close" : "Menu"}
				</button>
			</nav>

			<div
				id="mobile-menu"
				hidden={!open}
				className="border-t border-rule bg-paper md:hidden"
			>
				<ul className="mx-auto flex max-w-page flex-col px-6 py-4">
					{navLinks.map((link) => (
						<li key={link.id}>
							<a
								href={`#${link.id}`}
								onClick={close}
								className="block py-3 font-serif text-2xl"
							>
								{link.title}
							</a>
						</li>
					))}
					<li>
						<a href={RESUME} onClick={close} className="block py-3 font-serif text-2xl">
							CV
						</a>
					</li>
				</ul>
			</div>
		</header>
	);
};

export default Navbar;
