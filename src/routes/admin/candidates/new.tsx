import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { FormProvider, useForm } from "react-hook-form";
import { createCandidate } from "#/features/candidates/mutations/createMutation";
import type { CandidateFormValues } from "#/features/candidates/schema";
import { PageHeader } from "@/components/shared/containers/page-header";
import { Button } from "@/components/ui/button";
import {
	Certification,
	PersonalInformation,
	ProfessionalDetail,
	ResumeUpload,
} from "@/features/candidates";

export const Route = createFileRoute("/admin/candidates/new")({
	component: NewCandidatePage,
});

function NewCandidatePage() {
	const navigate = useNavigate({ from: "/admin/candidates/new" });
	const queryClient = useQueryClient();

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

	const { mutate, isPending } = useMutation({
		mutationFn: (variables: CandidateFormValues) =>
			createCandidate({ data: variables }),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["candidates"] });
			navigate({ to: "/admin/candidates" });
		},
		onError: (error) => {
			console.error("Failed to create candidate:", error);
		},
	});

	function onSubmit(data: CandidateFormValues) {
		mutate(data);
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
									disabled={isPending}
									className="bg-[#0b1c30] text-white hover:bg-[#131b2e] font-semibold px-6 py-2.5 rounded-lg h-auto disabled:opacity-50 disabled:cursor-not-allowed"
								>
									{isPending ? "Saving..." : "Save Candidate"}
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
