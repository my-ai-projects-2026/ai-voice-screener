import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { FormProvider, useForm } from "react-hook-form";
import { PageHeader } from "@/components/shared/containers/page-header";
import { Button } from "@/components/ui/button";
import type { CandidateFormValues } from "@/features/candidates/type.candidate";
import {
	Certification,
	PersonalInformation,
	ProfessionalDetail,
	ResumeUpload,
} from "@/features/candidates/ui.components";

export const Route = createFileRoute("/admin/candidates/new")({
	component: NewCandidatePage,
});

function NewCandidatePage() {
	const navigate = useNavigate({ from: "/admin/candidates/new" });

	const form = useForm<CandidateFormValues>({
		defaultValues: {
			fullName: "",
			email: "",
			phone: "",
			location: "",
			currentRole: "",
			yearsOfExperience: "",
			skills: [],
			certCocClass1: false,
			certGmdss: false,
			certFireFighting: false,
			totalSeaTime: "",
		},
	});

	function onSubmit(data: CandidateFormValues) {
		console.log("Candidate Form Submitted:", data);
	}

	return (
		<div className="flex flex-col flex-1 h-full max-w-[1200px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in duration-500">
			<FormProvider {...form}>
				<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
					<PageHeader
						title="Create New Candidate"
						subtitle="Add a new professional to the recruitment pool with comprehensive maritime and skill details."
						navigationChildren={
							<>
								<Button
									type="button"
									variant="ghost"
									className="text-[#0b1c30] font-semibold hover:bg-[#e5eeff]"
									onClick={() => navigate({ to: "/admin/candidates" })}
								>
									Cancel
								</Button>
								<Button
									type="submit"
									className="bg-[#0b1c30] text-white hover:bg-[#131b2e] font-semibold px-6 py-2.5 rounded-lg h-auto"
								>
									Save Candidate
								</Button>
							</>
						}
					/>

					<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
						{/* Left Column: Form Sections */}
						<div className="lg:col-span-2 space-y-6">
							<PersonalInformation control={form.control} />
							<ProfessionalDetail
								control={form.control}
								skills={form.watch("skills")}
								onSkillsChange={(skills) =>
									form.setValue("skills", skills, {
										shouldDirty: true,
										shouldValidate: true,
									})
								}
							/>
							<Certification control={form.control} />
						</div>

						{/* Right Column: Resume Upload */}
						<div className="lg:col-span-1">
							<ResumeUpload />
						</div>
					</div>
				</form>
			</FormProvider>
		</div>
	);
}
