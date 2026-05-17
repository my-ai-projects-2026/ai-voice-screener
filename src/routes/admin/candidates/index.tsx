import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/admin/candidates/")({
	component: CandidatesRoute,
});

function CandidatesRoute() {
	return (
		<div className="space-y-6">
			<div>
				<h1 className="text-3xl font-bold tracking-tight text-foreground">
					Candidates
				</h1>
				<p className="text-muted-foreground mt-2">
					Manage your candidate pool and review their profiles.
				</p>
			</div>
			<div className="bg-card rounded-lg border border-border p-8 flex items-center justify-center min-h-[400px]">
				<p className="text-muted-foreground text-center">
					Candidates directory coming soon.
				</p>
			</div>
		</div>
	);
}
