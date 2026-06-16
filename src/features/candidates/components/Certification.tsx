import { Ship } from "lucide-react";
import type { Control } from "react-hook-form";
import { CheckboxField, InputField } from "#/components/shared/forms";
import type { CandidateFormValues } from "../schema";
import SectionCard from "./SectionCard";

/*********************************************
 * 3. Certifications & Sea Time Section
 ********************************************/
interface CertificationProps {
	control: Control<CandidateFormValues>;
}

const Certification = ({ control }: CertificationProps) => {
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
};
//End of component

export default Certification;
