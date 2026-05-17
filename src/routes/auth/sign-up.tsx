import { useSignUp } from "@clerk/tanstack-react-start";
import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { Anchor, ArrowRight, Lock, Mail, User } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { Form } from "@/components/ui/form";
import { InputField, CheckboxField, ButtonLoading } from "@/components/shared/forms";

export const Route = createFileRoute("/auth/sign-up")({
	component: SignUpRoute,
});

const signUpSchema = z.object({
	firstName: z.string().min(2, "First name must be at least 2 characters"),
	lastName: z.string().min(2, "Last name must be at least 2 characters"),
	email: z.string().min(1, "Email is required").email("Invalid email address"),
	password: z.string().min(8, "Password must be at least 8 characters"),
	terms: z.boolean().refine((val) => val === true, "You must accept the terms and conditions"),
});

type SignUpFormValues = z.infer<typeof signUpSchema>;

function SignUpRoute() {
	const { signUp, fetchStatus } = useSignUp();
	const navigate = useNavigate();
	const [globalError, setGlobalError] = useState("");
	const [pendingVerification, setPendingVerification] = useState(false);
	const [code, setCode] = useState("");

	const form = useForm<SignUpFormValues>({
		resolver: zodResolver(signUpSchema),
		defaultValues: {
			firstName: "",
			lastName: "",
			email: "",
			password: "",
			terms: false,
		},
	});

	const { control, handleSubmit, formState: { isSubmitting } } = form;

	const onSubmit = async (values: SignUpFormValues) => {
		if (fetchStatus === 'fetching') return;
		setGlobalError("");

		try {
			const { error: clerkError } = await signUp.password({
				firstName: values.firstName,
				lastName: values.lastName,
				emailAddress: values.email,
				password: values.password,
			});

			if (clerkError) {
				setGlobalError(clerkError.message || "Error creating account.");
				return;
			}

			const { error: verificationError } = await signUp.verifications.sendEmailCode();
			
			if (verificationError) {
				setGlobalError(verificationError.message || "Error sending verification code.");
				return;
			}
			
			setPendingVerification(true);
		} catch (err: unknown) {
			console.error("Signup error:", err);
			const clerkError = err as { errors?: { longMessage?: string; message?: string }[] };
			setGlobalError(clerkError.errors?.[0]?.longMessage || clerkError.errors?.[0]?.message || "Error creating account.");
		}
	};

	const onVerify = async (e: React.FormEvent) => {
		e.preventDefault();
		if (fetchStatus === 'fetching') return;

		try {
			const { error: verifyError } = await signUp.verifications.verifyEmailCode({ code });
			
			if (verifyError) {
				setGlobalError(verifyError.message || "Verification failed.");
				return;
			}

			if (signUp.status === "complete") {
				await signUp.finalize({
					navigate: ({ decorateUrl }) => {
						const url = decorateUrl("/");
						if (url.startsWith('http')) {
							window.location.href = url;
						} else {
							navigate({ to: url });
						}
					}
				});
			} else {
				setGlobalError("Additional steps required for verification.");
			}
		} catch (err: unknown) {
			console.error("Verification error:", err);
			const clerkError = err as { errors?: { longMessage?: string; message?: string }[] };
			setGlobalError(clerkError.errors?.[0]?.longMessage || clerkError.errors?.[0]?.message || "Invalid code.");
		}
	};

	const isLoading = isSubmitting;

	return (
		<main className="flex min-h-screen flex-col md:flex-row overflow-hidden bg-background text-foreground">
			{/* Left Section: Maritime/Logistics Visual */}
			<section className="hidden md:flex md:w-1/2 lg:w-3/5 relative overflow-hidden bg-primary-container">
				<img
					alt="Maritime Command Center"
					className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-overlay"
					src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDMi5dzphcELYBLHKFLdr04Ty3Ack3BTHouEZgmMVghMjW2yLbYnS-5-HoNPkmyiQQOXlYxt2CIgQjKwFGiN-Xg8zQVYHPgqJzYKE7NpESXrY9ZBNXoALfdZxqNbup182eLPwEdQEkqbsBoHlf9osZ0CgUNb2j2P0FubAxaVaLQbLjx7dQStX3E-9LyAsHRrh45DwMwA7LqRP8NlZIG2KL5BbsJ3SvZPqE1zaTpLhhmwqR3h5LagIVlzFF2io95Qbsc8-TNH-cJsc"
				/>
				<div className="relative z-10 flex flex-col justify-end p-st-xl h-full bg-gradient-to-t from-primary-container via-transparent to-transparent">
					<div className="max-w-xl">
						<span className="font-label-caps text-label-caps text-secondary-container mb-st-xs block uppercase">
							RECRUITMENT INTELLIGENCE
						</span>
						<h1 className="font-headline-lg text-headline-lg text-white mb-st-md">
							Join the Talent Horizon.
						</h1>
						<p className="font-body-lg text-body-lg text-white/90">
							Create an account to leverage Screener.AI's advanced audio analysis. 
							Identify top-tier candidates and manage your pipeline effectively.
						</p>
					</div>
				</div>
				{/* Accent Element */}
				<div className="absolute top-st-xl left-st-xl z-20">
					<div className="flex items-center gap-st-xs">
						<Anchor className="text-white w-8 h-8" />
						<span className="font-headline-md text-headline-md font-black text-white tracking-tight">
							Screener.AI
						</span>
					</div>
				</div>
			</section>

			{/* Right Section: Sign Up Form */}
			<section className="w-full md:w-1/2 lg:w-2/5 flex items-center justify-center p-st-md bg-surface-bright overflow-y-auto">
				<div className="w-full max-w-md py-8">
					{/* Mobile Branding */}
					<div className="md:hidden flex items-center gap-st-xs mb-st-xl">
						<Anchor className="text-primary w-8 h-8" />
						<span className="font-headline-md text-headline-md font-black text-primary tracking-tight">
							Screener.AI
						</span>
					</div>

					{!pendingVerification ? (
						<>
							<div className="mb-st-xl">
								<h2 className="font-headline-lg text-headline-lg text-on-surface mb-st-xs">
									Create Account
								</h2>
								<p className="font-body-md text-body-md text-on-surface-variant">
									Enter your details to register for the recruitment suite.
								</p>
							</div>

							{globalError && (
								<div className="mb-6 p-st-md bg-surface border border-outline-variant text-on-surface font-body-md text-body-md rounded-lg">
									{globalError}
								</div>
							)}

							<Form {...form}>
								<form className="space-y-st-lg" onSubmit={handleSubmit(onSubmit)}>
									<div className="grid grid-cols-2 gap-4">
										<InputField
											control={control}
											name="firstName"
											label="First Name"
											placeholder="Jane"
											icon={<User className="w-5 h-5" />}
										/>
										<InputField
											control={control}
											name="lastName"
											label="Last Name"
											placeholder="Doe"
											icon={<User className="w-5 h-5" />}
										/>
									</div>

									<InputField
										control={control}
										name="email"
										label="Email Address"
										type="email"
										placeholder="name@screener.ai"
										icon={<Mail className="w-5 h-5" />}
									/>

									<InputField
										control={control}
										name="password"
										label="Password"
										type="password"
										placeholder="••••••••"
										icon={<Lock className="w-5 h-5" />}
									/>

									<CheckboxField
										control={control}
										name="terms"
										label="I agree to the Terms of Service and Privacy Policy"
									/>

									<ButtonLoading
										type="submit"
										loading={isLoading}
										label="Sign Up"
										icon={<ArrowRight className="w-5 h-5" />}
										className="w-full bg-primary text-white py-st-md px-st-lg rounded-lg font-headline-md text-headline-md hover:bg-primary/90 active:scale-[0.98] transition-all flex justify-center items-center gap-st-xs flex-row-reverse"
									/>
								</form>
							</Form>

							{/* Footer Info */}
							<div className="mt-st-xl pt-st-lg border-t border-outline-variant flex flex-col gap-st-md mt-8">
								<p className="font-body-md text-body-md text-on-surface-variant text-center">
									Already have an account?{" "}
									<Link to="/auth/login" className="text-primary font-bold hover:underline">
										Sign In
									</Link>
								</p>
							</div>
						</>
					) : (
						<>
							<div className="mb-st-xl">
								<h2 className="font-headline-lg text-headline-lg text-on-surface mb-st-xs">
									Verify Email
								</h2>
								<p className="font-body-md text-body-md text-on-surface-variant">
									Enter the verification code sent to your email address.
								</p>
							</div>

							{globalError && (
								<div className="mb-6 p-st-md bg-surface border border-outline-variant text-on-surface font-body-md text-body-md rounded-lg">
									{globalError}
								</div>
							)}

							<form className="space-y-st-lg" onSubmit={onVerify}>
								<div className="space-y-1.5 w-full">
									<label className="font-label-caps text-label-caps text-on-surface-variant">
										Verification Code
									</label>
									<input
										value={code}
										onChange={(e) => setCode(e.target.value)}
										placeholder="123456"
										className="w-full pl-3 pr-4 py-2.5 bg-white border border-outline-variant rounded-lg text-body-md focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-outline-variant"
										required
									/>
								</div>
								
								<ButtonLoading
									loading={fetchStatus === 'fetching'}
									label="Verify Email"
									icon={<ArrowRight className="w-5 h-5" />}
									className="w-full bg-primary text-white py-st-md px-st-lg rounded-lg font-headline-md text-headline-md hover:bg-primary/90 active:scale-[0.98] transition-all flex justify-center items-center gap-st-xs flex-row-reverse"
								/>
							</form>
						</>
					)}
				</div>
			</section>
		</main>
	);
}
