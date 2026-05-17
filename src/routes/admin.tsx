import {
	createFileRoute,
	Link,
	Outlet,
	useLocation,
} from "@tanstack/react-router";
import {
	BarChart2,
	Bell,
	FileText,
	LayoutDashboard,
	Search,
	Settings,
	Users,
} from "lucide-react";
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupContent,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarProvider,
	SidebarSeparator,
	SidebarTrigger,
} from "../components/ui/sidebar";

export const Route = createFileRoute("/admin")({
	component: AdminLayout,
});

function AdminLayout() {
	const location = useLocation();

	const mainNav = [
		{ name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
		{ name: "Candidates", href: "/admin/candidates", icon: Users },
		{ name: "Templates", href: "/admin/templates", icon: FileText },
		{ name: "Analytics", href: "/admin/analytics", icon: BarChart2 },
	];

	return (
		<SidebarProvider>
			{/* Shadcn Sidebar */}
			<Sidebar>
				<SidebarHeader className="flex h-16 items-center px-6 border-b border-border justify-center shrink-0">
					<span className="text-xl font-black text-primary tracking-tight">
						Screener.AI
					</span>
				</SidebarHeader>
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupContent>
							<SidebarMenu className="gap-2 px-2 mt-4">
								{mainNav.map((item) => {
									const isActive = location.pathname.startsWith(item.href);
									return (
										<SidebarMenuItem key={item.name}>
											<SidebarMenuButton
												asChild
												isActive={isActive}
												className="px-4 py-5"
											>
												<Link to={item.href} className="flex items-center gap-3">
													<item.icon className="w-5 h-5" />
													<span className="font-semibold text-sm">{item.name}</span>
												</Link>
											</SidebarMenuButton>
										</SidebarMenuItem>
									);
								})}
								
								<div className="my-2 px-2">
									<SidebarSeparator />
								</div>
								
								<SidebarMenuItem>
									<SidebarMenuButton
										asChild
										isActive={location.pathname.startsWith("/admin/settings")}
										className="px-4 py-5"
									>
										<Link to="/admin/settings" className="flex items-center gap-3">
											<Settings className="w-5 h-5" />
											<span className="font-semibold text-sm">Settings</span>
										</Link>
									</SidebarMenuButton>
								</SidebarMenuItem>
							</SidebarMenu>
						</SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
				<SidebarFooter className="border-t border-border p-4">
					<div className="flex items-center gap-3 px-2">
						<div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm shrink-0">
							JS
						</div>
						<div className="flex flex-col">
							<span className="text-sm font-bold text-foreground">John Smith</span>
							<span className="text-xs text-muted-foreground">Admin</span>
						</div>
					</div>
				</SidebarFooter>
			</Sidebar>

			{/* Main Content */}
			<div className="flex-1 flex flex-col min-h-screen relative w-full overflow-hidden">
				{/* Topbar */}
				<header className="h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 bg-card border-b border-border sticky top-0 z-30 shrink-0">
					<div className="flex items-center gap-4">
						<SidebarTrigger className="text-muted-foreground hover:text-foreground" />
						<div className="hidden sm:flex items-center relative">
							<Search className="w-4 h-4 absolute left-3 text-muted-foreground" />
							<input
								type="text"
								placeholder="Search candidates..."
								className="pl-9 pr-4 py-2 text-sm bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent w-64"
							/>
						</div>
					</div>
					<div className="flex items-center gap-4">
						<button type="button" className="relative text-muted-foreground hover:text-foreground p-2">
							<Bell className="w-5 h-5" />
							<span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full" />
						</button>
					</div>
				</header>

				{/* Page Content */}
				<main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
					<Outlet />
				</main>
			</div>
		</SidebarProvider>
	);
}
