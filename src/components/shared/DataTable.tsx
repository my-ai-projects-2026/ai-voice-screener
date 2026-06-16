import {
	type ColumnDef,
	flexRender,
	getCoreRowModel,
	getPaginationRowModel,
	useReactTable,
} from "@tanstack/react-table";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "#/lib/utils";
import { Button } from "@/components/ui/button";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";

interface DataTableProps<TData, TValue> {
	columns: ColumnDef<TData, TValue>[];
	data: TData[];
	pageSize?: number;
	onRowClick?: (row: TData) => void;
	className?: string;
	itemName?: string; // e.g. "candidate", "screening"
	showPagination?: boolean;
}

export function DataTable<TData, TValue>({
	columns,
	data,
	pageSize = 8,
	onRowClick,
	className,
	itemName = "result",
	showPagination = true,
}: DataTableProps<TData, TValue>) {
	const table = useReactTable({
		data,
		columns,
		getCoreRowModel: getCoreRowModel(),
		getPaginationRowModel: getPaginationRowModel(),
		initialState: {
			pagination: {
				pageSize,
			},
		},
	});

	const { pageIndex, pageSize: tablePageSize } = table.getState().pagination;
	const total = data.length;
	const from = total === 0 ? 0 : pageIndex * tablePageSize + 1;
	const to = Math.min((pageIndex + 1) * tablePageSize, total);

	const pluralize = (word: string, count: number) => {
		if (count === 1) return word;
		if (word.endsWith("s")) return word;
		return `${word}s`;
	};

	return (
		<div className={cn("flex flex-col w-full", className)}>
			<div className="overflow-x-auto border border-[#e5eeff] rounded-xl bg-white shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05)]">
				<Table>
					<TableHeader>
						{table.getHeaderGroups().map((headerGroup) => (
							<TableRow
								key={headerGroup.id}
								className="border-b border-[#e5eeff] hover:bg-transparent"
							>
								{headerGroup.headers.map((header) => (
									<TableHead
										key={header.id}
										className="h-12 px-4 text-[10px] font-semibold tracking-[0.08em] uppercase text-[#45464d] bg-[#f8f9ff]"
									>
										{header.isPlaceholder
											? null
											: flexRender(
													header.column.columnDef.header,
													header.getContext(),
												)}
									</TableHead>
								))}
							</TableRow>
						))}
					</TableHeader>
					<TableBody>
						{table.getRowModel().rows?.length ? (
							table.getRowModel().rows.map((row) => (
								<TableRow
									key={row.id}
									onClick={() => onRowClick?.(row.original)}
									className={cn(
										"h-14 border-b border-[#e5eeff] hover:bg-[#f8f9ff] transition-colors",
										onRowClick && "cursor-pointer",
									)}
								>
									{row.getVisibleCells().map((cell) => (
										<TableCell
											key={cell.id}
											className="px-4 py-0 text-sm text-[#0b1c30]"
										>
											{flexRender(
												cell.column.columnDef.cell,
												cell.getContext(),
											)}
										</TableCell>
									))}
								</TableRow>
							))
						) : (
							<TableRow>
								<TableCell
									colSpan={columns.length}
									className="h-24 text-center text-sm text-[#45464d]"
								>
									No {pluralize(itemName, 2)} found.
								</TableCell>
							</TableRow>
						)}
					</TableBody>
				</Table>
			</div>

			{showPagination && total > 0 && (
				<div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3.5 border-t border-[#e5eeff] bg-white rounded-b-xl -mt-px border border-t-0 border-[#e5eeff]">
					<p className="text-xs text-[#45464d]">
						Showing {from} to {to} of {total} {pluralize(itemName, total)}
					</p>
					<div className="flex items-center gap-2">
						<Button
							variant="outline"
							size="sm"
							className="gap-1.5 border-[#c6c6cd] text-[#0b1c30] hover:bg-[#eff4ff] h-8 px-3 text-xs disabled:opacity-50 cursor-pointer"
							onClick={() => table.previousPage()}
							disabled={!table.getCanPreviousPage()}
						>
							<ChevronLeft className="w-3.5 h-3.5" />
							Previous
						</Button>
						<Button
							variant="outline"
							size="sm"
							className="gap-1.5 border-[#c6c6cd] text-[#0b1c30] hover:bg-[#eff4ff] h-8 px-3 text-xs disabled:opacity-50 cursor-pointer"
							onClick={() => table.nextPage()}
							disabled={!table.getCanNextPage()}
						>
							Next
							<ChevronRight className="w-3.5 h-3.5" />
						</Button>
					</div>
				</div>
			)}
		</div>
	);
}
