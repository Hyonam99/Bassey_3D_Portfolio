import Section from "./Section";
import { EarthCanvas } from "./canvas";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

const details = [
	{ label: "Phone", text: "+234 707 956 3898", href: "tel:+2347079563898" },
	{ label: "WhatsApp", text: "+234 818 038 7593", href: "https://wa.me/2348180387593", external: true },
	{ label: "LinkedIn", text: "hyonam-bassey", href: "https://www.linkedin.com/in/hyonam-bassey-482191207", external: true },
	{ label: "GitHub", text: "Hyonam99", href: "https://github.com/Hyonam99", external: true },
	{ label: "CV", text: "Download (PDF)", href: "/resume/Bassey-Hyonam-Frontend-Resume.pdf" },
];

const Contact = () => (
	<Section id="contact" title="Contact">
		<div className="grid items-center gap-12 md:grid-cols-12">
			<div className="md:col-span-7">
				<p className="max-w-[24ch] font-serif text-3xl leading-snug md:text-4xl">
					Open to frontend and product engineering roles.
				</p>
				<p className="mt-4 max-w-[52ch] text-muted">
					Remote with global teams, or on-site and hybrid in Lagos, Nigeria.
				</p>
				<p className="mt-8">
					<a
						href="mailto:victorbassey767@gmail.com"
						className="text-link break-all font-serif text-2xl md:text-3xl"
					>
						victorbassey767@gmail.com
					</a>
				</p>
				<dl className="mt-8 grid max-w-md grid-cols-[auto_1fr] gap-x-8 gap-y-2 text-[15px]">
					{details.map((item) => (
						<div key={item.label} className="contents">
							<dt className="text-muted">{item.label}</dt>
							<dd>
								<a
									href={item.href}
									{...(item.external ? external : {})}
									className="text-link"
								>
									{item.text}
								</a>
							</dd>
						</div>
					))}
				</dl>
			</div>

			<div className="md:col-span-5">
				<div className="mx-auto h-[260px] w-full max-w-[420px] md:h-[380px]">
					<EarthCanvas />
				</div>
				<p className="mt-2 text-center text-xs text-muted">
					3D model:{" "}
					<a
						href="https://sketchfab.com/3d-models/stylized-planet-789725db86f547fc9163b00f302c3e70"
						{...external}
						className="text-link"
					>
						&ldquo;Stylized planet&rdquo; by cmzw
					</a>
					,{" "}
					<a href="https://creativecommons.org/licenses/by/4.0/" {...external} className="text-link">
						CC BY 4.0
					</a>
				</p>
			</div>
		</div>
	</Section>
);

export const Footer = () => (
	<footer className="mx-auto max-w-page px-6 md:px-10">
		<div className="flex flex-wrap items-center justify-between gap-4 border-t border-rule py-8 text-sm text-muted">
			<p>&copy; {new Date().getFullYear()} Bassey Hyonam Victor</p>
			<a href="#top" className="text-link">
				Back to top
			</a>
		</div>
	</footer>
);

export default Contact;
