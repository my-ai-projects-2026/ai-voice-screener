import { Badge } from "#/components/ui/badge";
import type { InterviewStatus } from "./data.candidates";

/*********************************************
 * KPI Card Component for Candidates Dashboard
 ********************************************/
interface KpiCardProps {
	label: string;
	value: string;
	sub: string;
	subIcon: React.ReactNode;
	highlight?: boolean;
	bar?: number;
}

export const KpiCard = ({
	label,
	value,
	sub,
	subIcon,
	highlight,
	bar,
}: KpiCardProps) => {
	return (
		<div className="bg-white border border-[#e5eeff] rounded-xl p-6 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05)] flex flex-col gap-3 hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.08)] transition-shadow duration-200">
			<p className="text-[10px] font-semibold tracking-[0.08em] uppercase text-[#45464d]">
				{label}
			</p>
			<p
				className={`text-4xl font-bold leading-none ${highlight ? "text-[#3B82F6]" : "text-[#0b1c30]"}`}
			>
				{value}
			</p>
			{bar !== undefined && (
				<div className="h-1 w-full bg-[#e5eeff] rounded-full overflow-hidden">
					<div
						className="h-full bg-[#3B82F6] rounded-full"
						style={{ width: `${bar}%` }}
					/>
				</div>
			)}
			<div className="flex items-center gap-1.5 text-xs text-[#45464d]">
				{subIcon}
				<span>{sub}</span>
			</div>
		</div>
	);
};
//End of component

/********************************
 * Score Cell Component for Candidates Table
 ********************************/

interface ScoreCellProps {
	score: number;
}

export const ScoreCell = ({ score }: ScoreCellProps) => {
	const isHigh = score >= 80;
	const isMid = score >= 50;

	const numColor = isHigh
		? "text-[#0D9488]"
		: isMid
			? "text-[#3B82F6]"
			: "text-[#45464d]";

	const barColor = isHigh
		? "bg-[#0D9488]"
		: isMid
			? "bg-[#3B82F6]"
			: "bg-[#c6c6cd]";

	return (
		<div className="flex items-center gap-3 min-w-[130px]">
			<span
				className={`text-[18px] font-bold leading-none tabular-nums ${numColor}`}
			>
				{score}%
			</span>
			<div className="flex-1 h-1.5 bg-[#e5eeff] rounded-full overflow-hidden">
				<div
					className={`h-full rounded-full transition-all duration-500 ${barColor}`}
					style={{ width: `${score}%` }}
				/>
			</div>
		</div>
	);
};
//End of component

/** ******************************
 * Status Badge Component for Candidates Table
 ********************************/
const statusConfig: Record<
	InterviewStatus,
	{ label: string; className: string }
> = {
	Shortlisted: {
		label: "Shortlisted",
		className:
			"bg-[#86f2e4]/30 text-[#006f66] border-[#6bd8cb]/50 hover:bg-[#86f2e4]/40",
	},
	"To Review": {
		label: "To Review",
		className:
			"bg-[#dae2fd]/50 text-[#3B82F6] border-[#bec6e0]/50 hover:bg-[#dae2fd]/70",
	},
	Rejected: {
		label: "Rejected",
		className:
			"bg-[#ffdad6]/50 text-[#ba1a1a] border-[#ffdad6] hover:bg-[#ffdad6]/70",
	},
	Hired: {
		label: "Hired",
		className:
			"bg-[#0D9488]/15 text-[#0D9488] border-[#0D9488]/30 hover:bg-[#0D9488]/20",
	},
	Pending: {
		label: "Pending",
		className:
			"bg-[#e5eeff] text-[#45464d] border-[#c6c6cd]/50 hover:bg-[#dce9ff]",
	},
};

export const StatusBadge = ({ status }: { status: InterviewStatus }) => {
	const cfg = statusConfig[status];
	return (
		<Badge
			variant="outline"
			className={`text-xs font-semibold px-3 py-1 rounded-full border ${cfg.className}`}
		>
			{cfg.label}
		</Badge>
	);
};

//End of component

// ─────────────────────────────────────────────────────────────────────────────
// CANDIDATE FORM SECTION COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────

import {
	Briefcase,
	CloudUpload,
	MapPin,
	Plus as PlusIcon,
	Ship,
	User,
	X,
} from "lucide-react";
import { useState } from "react";
import type { Control } from "react-hook-form";
import { CheckboxField } from "#/components/shared/forms/CheckboxField";
import { InputField } from "#/components/shared/forms/InputField";
import { SelectField } from "#/components/shared/forms/SelectField";
import { Button } from "#/components/ui/button";
import type { CandidateFormValues } from "./type.candidate";

// Shared section card shell
function SectionCard({
	icon,
	title,
	children,
}: {
	icon: React.ReactNode;
	title: string;
	children: React.ReactNode;
}) {
	return (
		<div className="bg-white border border-[#e5eeff] rounded-xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05)] overflow-hidden">
			<div className="px-6 pt-6 pb-4">
				<div className="flex items-center gap-3 mb-4">
					<span className="text-[#45464d]">{icon}</span>
					<h2 className="text-lg font-semibold text-[#0b1c30]">{title}</h2>
				</div>
				<div className="h-px bg-[#e5eeff] mb-5" />
				{children}
			</div>
		</div>
	);
}

/*********************************************
 * 1. Personal Information Section
 ********************************************/
interface PersonalInformationProps {
	control: Control<CandidateFormValues>;
}

export function PersonalInformation({ control }: PersonalInformationProps) {
	return (
		<SectionCard
			icon={<User className="w-5 h-5" />}
			title="Personal Information"
		>
			<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
				<InputField
					control={control}
					name="fullName"
					label="Full Name"
					placeholder="e.g. Capt. James Sullivan"
				/>
				<InputField
					control={control}
					name="email"
					label="Email Address"
					type="email"
					placeholder="james.sullivan@maritime.com"
				/>
				<InputField
					control={control}
					name="phone"
					label="Phone Number"
					type="tel"
					placeholder="+1 (555) 000-0000"
				/>
				<InputField
					control={control}
					name="location"
					label="Location"
					placeholder="Oslo, Norway"
					icon={<MapPin className="w-4 h-4" />}
				/>
			</div>
		</SectionCard>
	);
}
//End of component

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
	skills: string[];
	onSkillsChange: (skills: string[]) => void;
}

export function ProfessionalDetail({
	control,
	skills,
	onSkillsChange,
}: ProfessionalDetailProps) {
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
}
//End of component

/*********************************************
 * 3. Certifications & Sea Time Section
 ********************************************/
interface CertificationProps {
	control: Control<CandidateFormValues>;
}

export function Certification({ control }: CertificationProps) {
	return (
		<SectionCard
			icon={<Ship className="w-5 h-5" />}
			title="Certifications & Sea Time"
		>
			<div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
				{/* STCW Certifications */}
				<div className="space-y-3">
					<p className="text-[12px] font-semibold leading-none tracking-[0.05em] uppercase text-[#45464d]">
						STCW Certifications
					</p>
					<div className="space-y-3">
						<CheckboxField
							control={control}
							name="certCocClass1"
							label="COC Class 1 (Master)"
						/>
						<CheckboxField
							control={control}
							name="certGmdss"
							label="GMDSS General Operator"
						/>
						<CheckboxField
							control={control}
							name="certFireFighting"
							label="Advanced Fire Fighting"
						/>
					</div>
				</div>

				{/* Total Sea Time */}
				<div className="space-y-1.5">
					<p className="text-[12px] font-semibold leading-none tracking-[0.05em] uppercase text-[#45464d]">
						Total Sea Time (Months)
					</p>
					<div className="relative">
						<InputField
							control={control}
							name="totalSeaTime"
							label=""
							placeholder="Total months"
							type="number"
							className="pr-14"
						/>
						<span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#45464d] bg-[#eff4ff] px-2 py-1 rounded-md pointer-events-none">
							Mo
						</span>
					</div>
					<p className="text-[11px] text-[#76777d] italic">
						Calculated across all vessel types.
					</p>
				</div>
			</div>
		</SectionCard>
	);
}
//End of component

/*********************************************
 * 4. Resume Upload Section
 ********************************************/
interface ResumeUploadProps {
	onFileChange?: (file: File | null) => void;
}

export function ResumeUpload({ onFileChange }: ResumeUploadProps) {
	const [fileName, setFileName] = useState<string | null>(null);

	function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
		const file = e.target.files?.[0] ?? null;
		setFileName(file?.name ?? null);
		onFileChange?.(file);
	}

	return (
		<div className="bg-white border-2 border-dashed border-[#c6c6cd] rounded-xl p-8 flex flex-col items-center text-center gap-4 hover:border-[#0b1c30] hover:bg-[#f8f9ff] transition-all duration-200">
			<div className="w-14 h-14 rounded-full bg-[#eff4ff] flex items-center justify-center">
				<CloudUpload className="w-7 h-7 text-[#45464d]" />
			</div>

			<div className="space-y-1">
				<p className="font-semibold text-[#0b1c30] text-base">Parse Resume</p>
				<p className="text-sm text-[#45464d] max-w-[200px]">
					Upload CV to auto-fill candidate details using Screener.AI.
				</p>
			</div>

			{fileName && (
				<p className="text-xs text-[#006a61] font-medium truncate max-w-full">
					{fileName}
				</p>
			)}

			<Button
				variant="outline"
				asChild
				className="rounded-lg border-[#0b1c30] text-[#0b1c30] text-sm font-semibold px-6 py-2.5 hover:bg-[#0b1c30] hover:text-white transition-colors duration-200 w-full h-auto"
			>
				<label
					htmlFor="resume-upload"
					className="cursor-pointer flex items-center justify-center w-full h-full"
				>
					Choose File
					<input
						id="resume-upload"
						type="file"
						accept=".pdf,.docx,.doc"
						className="sr-only"
						onChange={handleFileChange}
					/>
				</label>
			</Button>

			<p className="text-[11px] text-[#76777d]">PDF, DOCX up to 10MB</p>
		</div>
	);
}
//End of component
