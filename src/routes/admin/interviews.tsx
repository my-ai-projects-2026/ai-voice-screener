import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/admin/interviews")({
	component: InterviewsRoute,
});

function InterviewsRoute() {
	return (
		<div className="space-y-6">
			<div>
				<h1 className="text-3xl font-bold tracking-tight text-foreground">
					Interviews
				</h1>
				<p className="text-muted-foreground mt-2">
					Manage and review all your candidate voice interviews.
				</p>
			</div>
			<div className="bg-card rounded-lg border border-border p-8 flex items-center justify-center min-h-[400px]">
				<p className="text-muted-foreground text-center">
					Interviews list implementation coming soon.
				</p>
			</div>
		</div>
	);
}
