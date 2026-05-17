import { createFileRoute, Outlet } from "@tanstack/react-router";
import { Anchor } from "lucide-react";

export const Route = createFileRoute("/auth")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <main className="flex min-h-screen flex-col md:flex-row overflow-hidden bg-background text-foreground">
      {/* Left Section: Maritime/Logistics Visual */}
      <section className="hidden md:flex md:w-1/2 lg:w-3/5 relative overflow-hidden bg-primary-container ">
        <img
          alt="Maritime Command Center"
          className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-overlay"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDMi5dzphcELYBLHKFLdr04Ty3Ack3BTHouEZgmMVghMjW2yLbYnS-5-HoNPkmyiQQOXlYxt2CIgQjKwFGiN-Xg8zQVYHPgqJzYKE7NpESXrY9ZBNXoALfdZxqNbup182eLPwEdQEkqbsBoHlf9osZ0CgUNb2j2P0FubAxaVaLQbLjx7dQStX3E-9LyAsHRrh45DwMwA7LqRP8NlZIG2KL5BbsJ3SvZPqE1zaTpLhhmwqR3h5LagIVlzFF2io95Qbsc8-TNH-cJsc"
        />
        <div className="relative z-10 flex flex-col justify-end p-st-xl h-full bg-gradient-to-t from-primary-container via-transparent to-transparent">
          <div className="max-w-xl">
            <span className="font-label-caps text-label-caps text-secondary-container mb-st-xs block uppercase">
              RECRUITMENT INTELLIGENCE
            </span>
            <h1 className="font-headline-lg text-headline-lg text-white mb-st-md">
              Navigate the Talent Horizon.
            </h1>
            <p className="font-body-lg text-body-lg text-white/90">
              Screener.AI leverages advanced audio analysis to identify top-tier
              Deck Officers and maritime leaders. Securely manage your candidate
              pipeline with industry-leading precision.
            </p>
          </div>
        </div>
        {/* Accent Element */}
        <div className="absolute top-st-xl left-st-xl z-20">
          <div className="flex items-center gap-st-xs">
            <Anchor className="text-white w-8 h-8" />
            <span className="font-headline-md text-headline-md font-black text-white tracking-tight">
              Screener.AI
            </span>
          </div>
        </div>
      </section>
      <section className="w-full md:w-1/2 lg:w-2/5 flex items-center justify-center p-st-md bg-surface-bright">
        <Outlet />
      </section>
    </main>
  );
}
