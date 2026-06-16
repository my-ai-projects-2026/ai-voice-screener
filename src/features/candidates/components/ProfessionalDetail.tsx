import { Briefcase, PlusIcon, X } from "lucide-react";
import { useState } from "react";
import type { Control } from "react-hook-form";
import { InputField, SelectField } from "#/components/shared/forms";
import { Button } from "#/components/ui/button";
import type { CandidateFormValues } from "../schema";
import SectionCard from "./SectionCard";

/*********************************************
 * 2. Professional Detail Section
 ********************************************/
const ROLE_OPTIONS = [
	{ value: "captain", label: "Captain / Master" },
	{ value: "chief_officer", label: "Chief Officer" },
	{ value: "second_officer", label: "Second Officer" },
	{ value: "third_officer", label: "Third Officer" },
	{ value: "chief_engineer", label: "Chief Engineer" },
	{ value: "second_engineer", label: "Second Engineer" },
	{ value: "electro_officer", label: "Electro-Technical Officer" },
	{ value: "bosun", label: "Bosun" },
	{ value: "ab_seaman", label: "Able Seaman" },
	{ value: "dp_operator", label: "DP Operator" },
];

interface ProfessionalDetailProps {
	control: Control<CandidateFormValues>;
	skills: string[] | undefined;
	onSkillsChange: (skills: string[]) => void;
}

const ProfessionalDetail = ({
	control,
	skills = [],
	onSkillsChange,
}: ProfessionalDetailProps) => {
	const [skillInput, setSkillInput] = useState("");

	function addSkill() {
		const trimmed = skillInput.trim();
		if (trimmed && !skills.includes(trimmed)) {
			onSkillsChange([...skills, trimmed]);
		}
		setSkillInput("");
	}

	function removeSkill(skill: string) {
		onSkillsChange(skills.filter((s) => s !== skill));
	}

	function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
		if (e.key === "Enter") {
			e.preventDefault();
			addSkill();
		}
	}

	return (
		<SectionCard
			icon={<Briefcase className="w-5 h-5" />}
			title="Professional Details"
		>
			<div className="space-y-4">
				<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
					<SelectField
						control={control}
						name="currentRole"
						label="Current Role"
						placeholder="Select Role"
						options={ROLE_OPTIONS}
					/>
					<InputField
						control={control}
						name="yearsOfExperience"
						label="Years of Experience"
						placeholder="e.g. 12"
						type="number"
					/>
				</div>

				{/* Primary Skills tag input */}
				<div className="space-y-1.5">
					<p className="text-[12px] font-semibold leading-none tracking-[0.05em] uppercase text-[#45464d]">
						Primary Skills
					</p>
					<div className="min-h-[52px] w-full flex flex-wrap items-center gap-2 rounded-lg border border-[#c6c6cd] bg-white px-3 py-2.5 focus-within:border-[#0b1c30] focus-within:ring-2 focus-within:ring-[#0b1c30]/10 transition-all">
						{skills.map((skill) => (
							<span
								key={skill}
								className="inline-flex items-center gap-1.5 bg-[#86f2e4] text-[#006a61] text-sm font-medium px-3 py-1 rounded-full"
							>
								{skill}
								<Button
									type="button"
									variant="ghost"
									size="icon-xs"
									onClick={() => removeSkill(skill)}
									className="text-[#006a61]/70 hover:bg-transparent hover:text-[#006a61] transition-colors h-auto w-auto p-0"
									aria-label={`Remove ${skill}`}
								>
									<X className="w-3 h-3" />
								</Button>
							</span>
						))}
						<div className="flex items-center gap-1.5">
							<input
								value={skillInput}
								onChange={(e) => setSkillInput(e.target.value)}
								onKeyDown={handleKeyDown}
								placeholder={skills.length === 0 ? "Type a skill…" : ""}
								className="outline-none border-none bg-transparent text-sm text-[#0b1c30] placeholder:text-[#76777d] w-24 min-w-0"
							/>
							{skillInput.trim() && (
								<Button
									type="button"
									variant="ghost"
									onClick={addSkill}
									className="inline-flex items-center gap-1 text-xs font-semibold text-[#006a61] hover:bg-transparent hover:text-[#006a61]/80 transition-colors h-auto py-1 px-2"
								>
									<PlusIcon className="w-3 h-3" /> Add
								</Button>
							)}
						</div>
						{skills.length === 0 && !skillInput && (
							<Button
								type="button"
								variant="outline"
								onClick={() => {}}
								className="inline-flex items-center gap-1 border-dashed border-[#c6c6cd] text-[#76777d] text-sm px-3 py-1 rounded-full hover:border-[#0b1c30] hover:text-[#0b1c30] transition-colors h-auto"
							>
								<PlusIcon className="w-3 h-3" /> Add Skill
							</Button>
						)}
					</div>
					<p className="text-[12px] text-[#76777d]">
						Press Enter or click Add to insert a skill.
					</p>
				</div>
			</div>
		</SectionCard>
	);
};
//End of component

export default ProfessionalDetail;
