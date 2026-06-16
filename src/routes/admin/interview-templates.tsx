import {
	useMutation,
	useQueryClient,
	useSuspenseQuery,
} from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import {
	Anchor,
	ArrowRight,
	BrainCircuit,
	ChevronDown,
	Clock,
	Code2,
	FileQuestion,
	FileText,
	Plus,
	Search,
	SlidersHorizontal,
	Sparkles,
	Terminal,
	User,
} from "lucide-react";
import { useDeferredValue, useState } from "react";
import { CreateTemplateForm } from "@/components/shared/forms/CreateTemplateForm";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { createTemplate } from "@/features/templates/mutations/createTemplateMutation";
import { getTemplatesQueryOptions } from "@/features/templates/queries/getTemplatesQuery";
import type { TemplateFormValues } from "@/features/templates/schema";
import type { TemplateCategory } from "@/features/templates/type.template";

export const Route = createFileRoute("/admin/interview-templates")({
	component: InterviewTemplatesRoute,
	loader: ({ context }) =>
		context.queryClient.ensureQueryData(getTemplatesQueryOptions()),
});

// Helper to get category icons and style classes
function getCategoryMeta(category: TemplateCategory, title: string) {
	switch (category) {
		case "Technical":
			// DevOps gets Terminal, other technical get Code2
			return {
				icon: title.toLowerCase().includes("devops") ? Terminal : Code2,
				badgeBg: "bg-[#86f2e4]/20 text-[#006f66] border-[#86f2e4]/30",
				avatarBg: "bg-[#e6fcf9] text-[#006a61] border border-[#86f2e4]/30",
			};
		case "Standardized":
			return {
				icon: title.toLowerCase().includes("deckhand") ? Anchor : User,
				badgeBg: "bg-[#dae2fd]/50 text-[#131b2e] border-[#dae2fd]/70",
				avatarBg: "bg-[#eff4ff] text-[#131b2e] border border-[#dae2fd]/70",
			};
		case "Behavioral":
			return {
				icon: BrainCircuit,
				badgeBg: "bg-[#eff4ff] text-[#3B82F6] border-[#dae2fd]/70",
				avatarBg: "bg-[#f3f6ff] text-[#3B82F6] border border-[#dae2fd]/70",
			};
		default:
			return {
				icon: FileText,
				badgeBg: "bg-muted text-muted-foreground",
				avatarBg: "bg-muted text-muted-foreground border",
			};
	}
}

function InterviewTemplatesRoute() {
	const queryClient = useQueryClient();
	const { data: templatesData } = useSuspenseQuery(getTemplatesQueryOptions());
	const { templates, totalTemplates, avgDuration, mostUsed } = templatesData;

	const [searchQuery, setSearchQuery] = useState("");
	const deferredSearchQuery = useDeferredValue(searchQuery);
	const [activeCategory, setActiveCategory] = useState<
		TemplateCategory | "All"
	>("All");
	const [isCreateOpen, setIsCreateOpen] = useState(false);

	// Create mutation
	const { mutate: handleCreateTemplate, isPending: isCreating } = useMutation({
		mutationFn: (variables: TemplateFormValues) =>
			createTemplate({ data: variables }),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["templates"] });
			setIsCreateOpen(false);
		},
	});

	// Filtering
	const filteredTemplates = templates.filter((t) => {
		const categoryMatches =
			activeCategory === "All" || t.category === activeCategory;
		const searchMatches =
			t.title.toLowerCase().includes(deferredSearchQuery.toLowerCase()) ||
			t.description.toLowerCase().includes(deferredSearchQuery.toLowerCase());
		return categoryMatches && searchMatches;
	});

	return (
		<div className="space-y-8 pb-12">
			{/* ── Header ── */}
			<div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
				<div>
					<h1 className="text-3xl font-bold tracking-tight text-[#0b1c30]">
						Template Library
					</h1>
					<p className="text-sm text-[#45464d] mt-1.5">
						Manage and organize your standardized interview question sets.
					</p>
				</div>
				<Button
					onClick={() => setIsCreateOpen(true)}
					className="bg-[#0b1c30] hover:bg-[#131b2e] text-white flex items-center gap-2 px-5 py-5 rounded-lg shadow-sm hover:shadow transition-all duration-150 cursor-pointer w-full md:w-auto"
				>
					<Plus className="w-4 h-4" />
					Create Template
				</Button>
			</div>

			{/* ── Filters & Search ── */}
			<div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-[#e5eeff] shadow-[0_4px_6px_-1px_rgba(0,0,0,0.03)]">
				{/* Category Tabs */}
				<div className="flex flex-wrap items-center gap-2">
					{(["All", "Standardized", "Technical", "Behavioral"] as const).map(
						(cat) => {
							const isSelected =
								cat === "All"
									? activeCategory === "All"
									: activeCategory === cat;

							return (
								<Button
									key={cat}
									variant="ghost"
									onClick={() => setActiveCategory(cat === "All" ? "All" : cat)}
									className={`h-9 px-4 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer ${
										isSelected
											? "bg-[#0b1c30] text-white hover:bg-[#0b1c30] hover:text-white"
											: "text-[#45464d] hover:bg-[#eff4ff] hover:text-[#0b1c30]"
									}`}
								>
									{cat === "All" ? "All Templates" : cat}
								</Button>
							);
						},
					)}
				</div>

				{/* Right Side: Search & Additional Filter Buttons */}
				<div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
					<div className="relative w-full sm:w-64">
						<Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#76777d]" />
						<Input
							type="text"
							placeholder="Search templates..."
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.target.value)}
							className="pl-9 bg-[#f8f9ff] border-[#c6c6cd] rounded-lg text-sm text-[#0b1c30] focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-transparent placeholder:text-[#76777d]/60 w-full"
						/>
					</div>

					<div className="flex items-center gap-2 w-full sm:w-auto justify-end">
						<Button
							variant="outline"
							className="border-[#c6c6cd] text-xs font-semibold text-[#0b1c30] hover:bg-[#f8f9ff] flex items-center gap-1.5 h-10 px-4 rounded-lg cursor-pointer"
						>
							<SlidersHorizontal className="w-3.5 h-3.5" />
							More Filters
						</Button>
						<Button
							variant="outline"
							className="border-[#c6c6cd] text-xs font-semibold text-[#0b1c30] hover:bg-[#f8f9ff] flex items-center gap-1.5 h-10 px-4 rounded-lg cursor-pointer"
						>
							Sorted by: Recently Modified
							<ChevronDown className="w-3.5 h-3.5" />
						</Button>
					</div>
				</div>
			</div>

			{/* ── Templates Grid ── */}
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
				{filteredTemplates.map((template) => {
					const {
						icon: IconComponent,
						badgeBg,
						avatarBg,
					} = getCategoryMeta(template.category, template.title);
					return (
						<div
							key={template.id}
							className="group bg-white border border-[#e5eeff] rounded-xl p-6 flex flex-col justify-between shadow-[0_4px_6px_-1px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_20px_-3px_rgba(0,0,0,0.08)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
						>
							<div className="space-y-4">
								{/* Card Badges / Header */}
								<div className="flex items-center justify-between">
									<div
										className={`w-9 h-9 rounded-lg flex items-center justify-center ${avatarBg}`}
									>
										<IconComponent className="w-5 h-5 shrink-0" />
									</div>
									<Badge
										variant="outline"
										className={`text-[10px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full border ${badgeBg}`}
									>
										{template.category}
									</Badge>
								</div>

								{/* Title & Description */}
								<div className="space-y-1.5">
									<h3 className="text-[17px] font-bold text-[#0b1c30] leading-snug group-hover:text-secondary transition-colors">
										{template.title}
									</h3>
									<p className="text-sm text-[#45464d] leading-relaxed line-clamp-2">
										{template.description}
									</p>
								</div>
							</div>

							{/* Card Footer Divider & Info */}
							<div className="mt-6 pt-4 border-t border-[#eff4ff]">
								<div className="flex items-center justify-between text-xs text-[#45464d] font-medium">
									<div className="flex items-center gap-1.5">
										<FileQuestion className="w-4 h-4 text-outline" />
										<span>{template.questionsCount} Questions</span>
									</div>
									<div className="flex items-center gap-1.5">
										<Clock className="w-4 h-4 text-outline" />
										<span>{template.durationMin} Min</span>
									</div>
									<span className="text-[#3B82F6] hover:underline font-semibold text-xs">
										View Details
									</span>
								</div>
							</div>
						</div>
					);
				})}

				{/* Add New Template Card */}
				<button
					type="button"
					onClick={() => setIsCreateOpen(true)}
					className="group bg-white border-2 border-dashed border-[#c6c6cd]/80 hover:border-[#006a61] rounded-xl p-8 flex flex-col items-center justify-center text-center gap-4 hover:bg-[#eff4ff]/30 hover:shadow-[0_10px_20px_-3px_rgba(0,0,0,0.04)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer min-h-[240px]"
				>
					<div className="w-12 h-12 rounded-full bg-[#f8f9ff] group-hover:bg-[#006a61]/10 flex items-center justify-center border border-[#c6c6cd]/40 group-hover:border-[#006a61]/20 transition-all duration-200">
						<Plus className="w-5 h-5 text-[#45464d] group-hover:text-[#006a61] transition-colors" />
					</div>
					<div className="space-y-1">
						<h3 className="text-[16px] font-bold text-[#0b1c30] group-hover:text-[#006a61] transition-colors">
							Add New Template
						</h3>
						<p className="text-xs text-[#76777d] max-w-[200px]">
							Start from scratch or import from existing documentation.
						</p>
					</div>
				</button>
			</div>

			{/* ── Bottom Section: AI Insight & Stats ── */}
			<div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-4">
				{/* AI Insights Card */}
				<div className="lg:col-span-2 bg-[#131b2e] text-white rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_10px_30px_rgba(19,27,46,0.15)] relative overflow-hidden">
					{/* Decorative backdrop glow */}
					<div className="absolute top-0 right-0 w-80 h-80 bg-radial from-[#006a61]/25 to-transparent rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none" />

					<div className="space-y-5 max-w-md z-10">
						<div className="flex items-center gap-2">
							<Sparkles className="w-4 h-4 text-[#6bd8cb] animate-pulse" />
							<span className="text-xs font-bold uppercase tracking-widest text-[#6bd8cb]">
								AI Insight
							</span>
						</div>
						<h2 className="text-2xl font-bold tracking-tight text-white leading-tight">
							Optimize your questions with Screener AI
						</h2>
						<p className="text-sm text-white/70 leading-relaxed">
							Our data shows that 'Technical' templates with 10-12 questions
							yield the highest applicant completion rate. Try our template
							analyzer to see how yours perform.
						</p>
						<Button className="bg-[#6bd8cb] hover:bg-[#6bd8cb]/90 text-[#131b2e] font-bold px-6 py-2 rounded-lg cursor-pointer transition-all">
							Analyze Library
						</Button>
					</div>

					{/* Custom Mock Illustration */}
					<div className="w-full md:w-64 shrink-0 flex items-center justify-center z-10">
						<div className="relative w-52 h-36 bg-[#0b1c30] border border-white/10 rounded-lg shadow-2xl p-4 flex flex-col justify-between overflow-hidden">
							{/* Top UI Bar */}
							<div className="flex items-center justify-between border-b border-white/5 pb-2">
								<span className="text-[9px] font-bold text-white/50 tracking-wider uppercase">
									Template Efficiency
								</span>
								<div className="flex items-center gap-1">
									<div className="w-1.5 h-1.5 rounded-full bg-red-400" />
									<div className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
									<div className="w-1.5 h-1.5 rounded-full bg-green-400" />
								</div>
							</div>
							{/* Mini Chart Area */}
							<div className="flex items-end gap-1.5 h-16 pt-2">
								<div className="w-full bg-[#006a61]/30 rounded-t h-[40%]" />
								<div className="w-full bg-[#006a61]/40 rounded-t h-[55%]" />
								<div className="w-full bg-[#6bd8cb] rounded-t h-[92%] relative">
									<span className="absolute -top-4 left-1/2 -translate-x-1/2 text-[8px] text-[#6bd8cb] font-bold">
										94%
									</span>
								</div>
								<div className="w-full bg-[#006a61]/25 rounded-t h-[30%]" />
								<div className="w-full bg-[#006a61]/35 rounded-t h-[50%]" />
							</div>
							{/* Mini Label */}
							<div className="text-[8px] text-white/45 flex justify-between">
								<span>Standard</span>
								<span>Technical (10-12 Qs)</span>
								<span>Behavioral</span>
							</div>
						</div>
					</div>
				</div>

				{/* Quick Stats Card */}
				<div className="bg-[#eff4ff] border border-[#e5eeff] rounded-xl p-8 flex flex-col justify-between shadow-[0_4px_6px_-1px_rgba(0,0,0,0.02)]">
					<div className="space-y-6">
						<h2 className="text-lg font-bold text-[#0b1c30]">Quick Stats</h2>
						<div className="space-y-4">
							<div className="flex justify-between items-center py-2 border-b border-white">
								<span className="text-sm text-[#45464d]">Total Templates</span>
								<span className="text-[17px] font-bold text-[#0b1c30]">
									{filteredTemplates.length === templates.length
										? totalTemplates
										: filteredTemplates.length}
								</span>
							</div>
							<div className="flex justify-between items-center py-2 border-b border-white">
								<span className="text-sm text-[#45464d]">Most Used</span>
								<span className="text-[17px] font-bold text-[#0b1c30]">
									{mostUsed}
								</span>
							</div>
							<div className="flex justify-between items-center py-2">
								<span className="text-sm text-[#45464d]">Average Duration</span>
								<span className="text-[17px] font-bold text-[#0b1c30]">
									{avgDuration}m
								</span>
							</div>
						</div>
					</div>
					<Button
						variant="outline"
						className="w-full border-[#0b1c30] text-[#0b1c30] hover:bg-[#0b1c30] hover:text-white transition-all duration-200 mt-6 h-11 flex items-center justify-center gap-2 rounded-lg font-semibold cursor-pointer"
					>
						View Full Report
						<ArrowRight className="w-4 h-4" />
					</Button>
				</div>
			</div>

			{/* ── Dialog Form ── */}
			<Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
				<DialogContent className="sm:max-w-[500px] bg-white border border-[#e5eeff] rounded-xl">
					<DialogHeader>
						<DialogTitle className="text-xl font-bold text-[#0b1c30]">
							Create New Template
						</DialogTitle>
						<DialogDescription className="text-[#45464d] text-sm">
							Add a new interview question set to your template library.
						</DialogDescription>
					</DialogHeader>
					<CreateTemplateForm
						onSubmit={handleCreateTemplate}
						onCancel={() => setIsCreateOpen(false)}
						isLoading={isCreating}
					/>
				</DialogContent>
			</Dialog>
		</div>
	);
}
