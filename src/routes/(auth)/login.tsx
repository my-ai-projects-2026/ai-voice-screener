import { createFileRoute } from "@tanstack/react-router";
import { Anchor, Mail, Lock, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/(auth)/login")({
	component: LoginRoute,
});

function LoginRoute() {
	return (
		<main className="flex min-h-screen flex-col md:flex-row overflow-hidden bg-background text-foreground">
			{/* Left Section: Maritime/Logistics Visual */}
			<section className="hidden md:flex md:w-1/2 lg:w-3/5 relative overflow-hidden bg-[#131b2e]">
				<img
					alt="Maritime Command Center"
					className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-overlay"
					src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDMi5dzphcELYBLHKFLdr04Ty3Ack3BTHouEZgmMVghMjW2yLbYnS-5-HoNPkmyiQQOXlYxt2CIgQjKwFGiN-Xg8zQVYHPgqJzYKE7NpESXrY9ZBNXoALfdZxqNbup182eLPwEdQEkqbsBoHlf9osZ0CgUNb2j2P0FubAxaVaLQbLjx7dQStX3E-9LyAsHRrh45DwMwA7LqRP8NlZIG2KL5BbsJ3SvZPqE1zaTpLhhmwqR3h5LagIVlzFF2io95Qbsc8-TNH-cJsc"
				/>
				<div className="relative z-10 flex flex-col justify-end p-8 md:p-12 h-full bg-gradient-to-t from-[#131b2e] via-transparent to-transparent">
					<div className="max-w-xl">
						<span className="text-xs font-semibold tracking-wide uppercase text-secondary mb-2 block">
							RECRUITMENT INTELLIGENCE
						</span>
						<h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
							Navigate the Talent Horizon.
						</h1>
						<p className="text-base text-white/90">
							Screener.AI leverages advanced audio analysis to identify top-tier
							Deck Officers and maritime leaders. Securely manage your candidate
							pipeline with industry-leading precision.
						</p>
					</div>
				</div>
				{/* Accent Element */}
				<div className="absolute top-8 left-8 md:top-12 md:left-12 z-20">
					<div className="flex items-center gap-2">
						<Anchor className="text-white w-8 h-8" />
						<span className="text-xl font-black text-white tracking-tight">
							Screener.AI
						</span>
					</div>
				</div>
			</section>

			{/* Right Section: Login Form */}
			<section className="w-full md:w-1/2 lg:w-2/5 flex items-center justify-center p-6 md:p-12 bg-card">
				<div className="w-full max-w-md">
					{/* Mobile Branding */}
					<div className="md:hidden flex items-center gap-2 mb-8">
						<Anchor className="text-primary w-6 h-6" />
						<span className="text-xl font-black text-primary tracking-tight">
							Screener.AI
						</span>
					</div>

					<div className="mb-8">
						<h2 className="text-2xl font-bold text-card-foreground mb-2">
							Recruiter Sign In
						</h2>
						<p className="text-sm text-muted-foreground">
							Enter your credentials to access the recruitment suite.
						</p>
					</div>

					<form className="space-y-6">
						{/* Email Field */}
						<div className="space-y-1">
							<label
								className="text-xs font-semibold tracking-wide uppercase text-muted-foreground"
								htmlFor="email"
							>
								Email Address
							</label>
							<div className="relative">
								<Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
								<input
									className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg text-sm focus:ring-2 focus:ring-primary focus:ring-offset-2 outline-none transition-all placeholder:text-muted-foreground"
									id="email"
									name="email"
									placeholder="name@screener.ai"
									type="email"
								/>
							</div>
						</div>

						{/* Password Field */}
						<div className="space-y-1">
							<div className="flex justify-between items-center">
								<label
									className="text-xs font-semibold tracking-wide uppercase text-muted-foreground"
									htmlFor="password"
								>
									Password
								</label>
								<a
									className="text-xs font-semibold text-accent hover:underline"
									href="#"
								>
									Forgot Password?
								</a>
							</div>
							<div className="relative">
								<Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
								<input
									className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg text-sm focus:ring-2 focus:ring-primary focus:ring-offset-2 outline-none transition-all placeholder:text-muted-foreground"
									id="password"
									name="password"
									placeholder="••••••••"
									type="password"
								/>
							</div>
						</div>

						{/* Remember Me */}
						<div className="flex items-center gap-2">
							<input
								className="w-4 h-4 text-primary border-border rounded focus:ring-primary"
								id="remember"
								type="checkbox"
							/>
							<label
								className="text-sm text-muted-foreground"
								htmlFor="remember"
							>
								Stay signed in for 30 days
							</label>
						</div>

						{/* CTA */}
						<button
							className="w-full bg-primary text-primary-foreground py-3 px-6 rounded-lg text-lg font-semibold hover:bg-primary/90 active:scale-[0.98] transition-all flex justify-center items-center gap-2"
							type="submit"
						>
							Sign In
							<ArrowRight className="w-5 h-5" />
						</button>
					</form>

					{/* Footer Info */}
					<div className="mt-8 pt-6 border-t border-border flex flex-col gap-4">
						<p className="text-sm text-muted-foreground text-center">
							Don't have an account?{" "}
							<a className="text-primary font-bold hover:underline" href="#">
								Contact Administrator
							</a>
						</p>
						<div className="flex justify-center gap-6">
							<a
								className="text-xs font-semibold tracking-wide uppercase text-muted-foreground hover:text-card-foreground"
								href="#"
							>
								Privacy Policy
							</a>
							<a
								className="text-xs font-semibold tracking-wide uppercase text-muted-foreground hover:text-card-foreground"
								href="#"
							>
								Terms of Service
							</a>
						</div>
					</div>
				</div>
			</section>
		</main>
	);
}
