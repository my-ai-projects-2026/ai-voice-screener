import { CloudUpload } from "lucide-react";
import { useState } from "react";
import { Button } from "#/components/ui/button";

interface ResumeUploadProps {
	onFileChange?: (file: File | null) => void;
}

const ResumeUpload = ({ onFileChange }: ResumeUploadProps) => {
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
};
//End of component

export default ResumeUpload;
