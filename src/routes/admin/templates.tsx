import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/admin/templates")({
  component: TemplatesRoute,
});

function TemplatesRoute() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Templates
        </h1>
        <p className="text-muted-foreground mt-2">
          Manage and create interview templates for candidate screening.
        </p>
      </div>
      <div className="bg-card rounded-lg border border-border p-8 flex items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground text-center">
          Templates management coming soon.
        </p>
      </div>
    </div>
  );
}
