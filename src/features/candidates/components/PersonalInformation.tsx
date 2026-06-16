import { MapPin, User } from "lucide-react";
import type { Control } from "react-hook-form";
import { InputField } from "#/components/shared/forms";
import type { CandidateFormValues } from "../schema";
import SectionCard from "./SectionCard";

interface PersonalInformationProps {
	control: Control<CandidateFormValues>;
}

const PersonalInformation = ({ control }: PersonalInformationProps) => {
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
};
//End of component

export default PersonalInformation;
