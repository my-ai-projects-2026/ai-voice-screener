import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/admin/settings")({
	component: SettingsRoute,
});

function SettingsRoute() {
	return (
		<div className="space-y-6">
			<div>
				<h1 className="text-3xl font-bold tracking-tight text-foreground">
					Settings
				</h1>
				<p className="text-muted-foreground mt-2">
					Configure platform preferences and recruitment metrics.
				</p>
			</div>
			<div className="bg-card rounded-lg border border-border p-8 flex items-center justify-center min-h-[400px]">
				<p className="text-muted-foreground text-center">
					Platform settings coming soon.
				</p>
			</div>
		</div>
	);
}
