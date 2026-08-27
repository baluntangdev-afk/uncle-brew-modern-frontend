import { useState, FormEvent } from "react";
import { phoneTelHref } from "../config/siteConfig";
import { venueFacts } from "../config/venueFacts";
import { useSiteConfig } from "../context/SiteConfigContext";

function contactItems(phoneDisplay: string, hoursLabel: string) {
	return [
	{
		icon: (
			<svg
				className="w-5 h-5"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
				aria-hidden
			>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth={1.5}
					d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
				/>
			</svg>
		),
		label: "Phone",
		value: phoneDisplay,
		href: phoneTelHref(phoneDisplay),
	},
	{
		icon: (
			<svg
				className="w-5 h-5"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
				aria-hidden
			>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth={1.5}
					d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
				/>
			</svg>
		),
		label: "Hours",
		value: hoursLabel,
		href: null,
	},
	{
		icon: (
			<svg
				className="w-5 h-5"
				fill="currentColor"
				viewBox="0 0 24 24"
				aria-hidden
			>
				<path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.99H7.898v-2.888h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.242 0-1.63.773-1.63 1.563v1.875h2.773l-.443 2.888h-2.33V21.878C18.343 21.128 22 16.991 22 12z" />
			</svg>
		),
		label: "Facebook",
		value: "Uncle Brew Coffee",
		href: venueFacts.facebookUrl,
	},
	{
		icon: (
			<svg
				className="w-5 h-5"
				fill="currentColor"
				viewBox="0 0 24 24"
				aria-hidden
			>
				<path d="M7 2C4.243 2 2 4.243 2 7v10c0 2.757 2.243 5 5 5h10c2.757 0 5-2.243 5-5V7c0-2.757-2.243-5-5-5H7zm10 2c1.654 0 3 1.346 3 3v10c0 1.654-1.346 3-3 3H7c-1.654 0-3-1.346-3-3V7c0-1.654 1.346-3 3-3h10zM12 7a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6zm4.5-3a1.5 1.5 0 11.001 3.001A1.5 1.5 0 0116.5 6z" />
			</svg>
		),
		label: "Instagram",
		value: "@unclebrewcoffee",
		href: venueFacts.instagramUrl,
	},
	{
		icon: (
			<svg
				className="w-5 h-5"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
				aria-hidden
			>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth={1.5}
					d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
				/>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth={1.5}
					d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
				/>
			</svg>
		),
		label: "Location",
		value: venueFacts.addressShort,
		href: "/locations",
	},
	];
}

export default function Contact() {
	const { config } = useSiteConfig();
	const contactInfo = contactItems(config.phoneDisplay, config.hoursLabel);
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [message, setMessage] = useState("");
	const [website, setWebsite] = useState(""); // honeypot
	const [loading, setLoading] = useState(false);
	const [success, setSuccess] = useState<string | null>(null);
	const [error, setError] = useState<string | null>(null);

	async function handleSubmit(e: FormEvent) {
		e.preventDefault();
		setLoading(true);
		setError(null);
		setSuccess(null);
		try {
			// Bot filled honeypot (fake success)
			if (website.trim()) {
				setSuccess("Thanks - we'll get back to you soon.");
				setName("");
				setEmail("");
				setMessage("");
				return;
			}

			const accessKey = (
				import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined
			)?.trim();
			if (!accessKey) {
				setError("Contact form is not configured yet. Please message us on Facebook or Instagram.");
				return;
			}
			const res = await fetch("https://api.web3forms.com/submit", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Accept: "application/json",
				},
				body: JSON.stringify({
					access_key: accessKey,
					name,
					email,
					message,
					subject: `Uncle Brew inquiry from ${name}`,
					from_name: "Uncle Brew Website",
					replyto: email,
					botcheck: website,
				}),
			});
			const payload = (await res.json().catch(() => ({}))) as {
				success?: boolean;
				message?: string;
			};
			if (res.ok && payload.success !== false) {
				setSuccess("Thanks - we'll get back to you soon.");
				setName("");
				setEmail("");
				setMessage("");
			} else {
				setError(payload.message ?? "Submission failed. Please try again.");
			}
		} catch {
			setError("Network error. Please try again later.");
		} finally {
			setLoading(false);
		}
	}

	return (
		<section
			className="relative py-24 px-4 bg-[#f3ece3] overflow-hidden"
			id="contact"
		>
			<div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(161,26,26,0.07)_0%,transparent_70%)]" />
			<div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#111111]/50 to-transparent" />

			<div className="max-w-6xl mx-auto relative z-10">
				{/* Header */}
				<div className="text-center mb-14">
					<span className="inline-block text-xs font-bold uppercase tracking-widest text-[#6d50a8] mb-3">
						Get In Touch
					</span>
					<h2 className="text-4xl md:text-5xl font-black text-stone-900 mb-4">
						Contact Uncle Brew in{" "}
						<span className="text-gradient">Cebu</span>
					</h2>
					<p className="text-stone-500 max-w-md mx-auto">
						Questions about branches, ordering, merch, or events? Message us and we&apos;ll get back to you.
					</p>
				</div>

				<div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
					{/* Left: contact info */}
					<div className="lg:col-span-2 flex flex-col gap-6">
						<div className="glass border border-stone-200/80 rounded-2xl p-7">
							<h3 className="text-lg font-bold text-stone-900 mb-6">
								Contact Info
							</h3>
							<div className="flex flex-col gap-5">
								{contactInfo.map((item) => (
									<div
										key={item.label}
										className="flex items-start gap-4"
									>
										<div className="shrink-0 w-10 h-10 rounded-xl bg-[#111111]/15 border border-[#111111]/20 flex items-center justify-center text-[#6d50a8]">
											{item.icon}
										</div>
										<div>
											<div className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-0.5">
												{item.label}
											</div>
											{item.href ? (
												<a
													href={item.href}
													{...(item.href.startsWith("http")
														? { target: "_blank", rel: "noreferrer noopener" }
														: {})}
													className="text-sm font-semibold text-stone-700 hover:text-white transition-colors"
												>
													{item.value}
												</a>
											) : (
												<span className="text-sm font-semibold text-stone-700">
													{item.value}
												</span>
											)}
										</div>
									</div>
								))}
							</div>
						</div>

						<div className="relative rounded-2xl overflow-hidden border border-stone-200 bg-[#f3ece3] p-6 flex flex-col items-center text-center">
							<img
								src="/assets/uncle-brew-icon.png"
								alt=""
								aria-hidden
								className="w-20 h-20 object-contain mb-3"
								loading="lazy"
							/>
							<span className="text-stone-900 font-bold text-sm">
								Uncle Brew Menu
							</span>
							<div className="text-xs text-stone-500 mt-1">Coffee · Choco · Milktea · Ice Cream</div>
						</div>
					</div>

					{/* Right: form */}
					<div className="lg:col-span-3">
						<form
							onSubmit={handleSubmit}
							className="relative glass border border-stone-200/80 rounded-2xl p-5 sm:p-8"
							aria-describedby="contact-feedback"
						>
							<h3 className="text-lg font-bold text-stone-900 mb-6">
								Send a Message
							</h3>

							<div className="flex flex-col gap-5">
								{/* Honeypot: leave empty (hidden from users) */}
								<input
									type="text"
									name="website"
									value={website}
									onChange={(e) => setWebsite(e.target.value)}
									tabIndex={-1}
									autoComplete="off"
									aria-hidden="true"
									className="absolute left-[-10000px] top-auto h-0 w-0 opacity-0 overflow-hidden"
								/>
								<div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
									<label htmlFor="contact-name" className="flex flex-col gap-2">
										<span className="text-xs font-semibold uppercase tracking-wider text-stone-500">
											Name
										</span>
										<input
											id="contact-name"
											value={name}
											onChange={(e) => setName(e.target.value)}
											type="text"
											name="name"
											placeholder="Your name"
											className="px-4 py-3.5 rounded-xl bg-white/70 text-white placeholder-[#4b4b4b] border border-white/8 focus:outline-none focus:ring-2 focus:ring-[#a11a1a]/50 focus:border-[#111111]/50 transition-all"
											required
										/>
									</label>
									<label htmlFor="contact-email" className="flex flex-col gap-2">
										<span className="text-xs font-semibold uppercase tracking-wider text-stone-500">
											Email
										</span>
										<input
											id="contact-email"
											value={email}
											onChange={(e) => setEmail(e.target.value)}
											type="email"
											name="email"
											placeholder="your@email.com"
											className="px-4 py-3.5 rounded-xl bg-white/70 text-white placeholder-[#4b4b4b] border border-white/8 focus:outline-none focus:ring-2 focus:ring-[#a11a1a]/50 focus:border-[#111111]/50 transition-all"
											required
										/>
									</label>
								</div>

								<label htmlFor="contact-message" className="flex flex-col gap-2">
									<span className="text-xs font-semibold uppercase tracking-wider text-stone-500">
										Message
									</span>
									<textarea
										id="contact-message"
										value={message}
										onChange={(e) => setMessage(e.target.value)}
										name="message"
										placeholder="Tell us about branches, merch, events, or anything else..."
										rows={6}
										className="px-4 py-3.5 rounded-xl bg-white/70 text-white placeholder-[#4b4b4b] border border-white/8 focus:outline-none focus:ring-2 focus:ring-[#a11a1a]/50 focus:border-[#111111]/50 transition-all resize-none"
										required
									/>
								</label>

								<button
									type="submit"
									disabled={loading}
									className="inline-flex items-center justify-center gap-3 bg-[#111111] hover:bg-[#333333] disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 px-8 rounded-xl shadow-xl shadow-black/20 hover:shadow-black/40 transition-all duration-300 hover:-translate-y-0.5 text-base"
								>
									{loading ? (
										<>
											<svg
												className="w-5 h-5 animate-spin"
												fill="none"
												viewBox="0 0 24 24"
											>
												<circle
													className="opacity-25"
													cx="12"
													cy="12"
													r="10"
													stroke="currentColor"
													strokeWidth="4"
												/>
												<path
													className="opacity-75"
													fill="currentColor"
													d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
												/>
											</svg>
											Sending...
										</>
									) : (
										<>
											Send Message
											<svg
												className="w-5 h-5"
												fill="none"
												viewBox="0 0 24 24"
												stroke="currentColor"
											>
												<path
													strokeLinecap="round"
													strokeLinejoin="round"
													strokeWidth={2}
													d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
												/>
											</svg>
										</>
									)}
								</button>

								<div id="contact-feedback" role="status" aria-live="polite">
									{success && (
										<div className="flex items-center gap-3 bg-emerald-900/20 border border-emerald-500/20 text-emerald-400 px-4 py-3 rounded-xl text-sm font-semibold">
											<svg
												className="w-5 h-5 shrink-0"
												fill="none"
												viewBox="0 0 24 24"
												stroke="currentColor"
											>
												<path
													strokeLinecap="round"
													strokeLinejoin="round"
													strokeWidth={2}
													d="M5 13l4 4L19 7"
												/>
											</svg>
											{success}
										</div>
									)}
									{error && (
										<div className="flex items-center gap-3 bg-rose-900/20 border border-rose-500/20 text-rose-400 px-4 py-3 rounded-xl text-sm font-semibold">
											<svg
												className="w-5 h-5 shrink-0"
												fill="none"
												viewBox="0 0 24 24"
												stroke="currentColor"
											>
												<path
													strokeLinecap="round"
													strokeLinejoin="round"
													strokeWidth={2}
													d="M6 18L18 6M6 6l12 12"
												/>
											</svg>
											{error}
										</div>
									)}
								</div>
							</div>
						</form>
					</div>
				</div>
			</div>
		</section>
	);
}
