import {
    ChevronLeft,
    ChevronRight
} from "lucide-react";
import { Button, buttonVariants } from "@components/ui/Button";
import { cn } from "@libs/utils";

type PaginationProps = {
    page: number;
    pages: number;
    onChange: (page: number) => void;
};

const arrow = "rounded-btn border border-line bg-card p-2 hover:bg-muted disabled:opacity-40";

/**
 * Previos / next controls. Hidden when there is only one page.
 * @param props - current page, total pages and change handler
 * @returns the controls or null
 */
const Pagination = ({
    page, pages,
    onChange
}: PaginationProps) => 
    pages > 1 ? (
        <nav aria-label="Pagination" className="mt-8 flex items-center justify-center gap-4 text-sm">
            <Button
                type="button"
                aria-label="Page precedente"
                disabled={page <= 1}
                onChange={() => onChange(page - 1)}
                className={cn(buttonVariants({ variant:"outline" }), arrow)}
            >
                <ChevronLeft className="size-4" />
            </Button>
            <span className="text-muted-foreground">Page {page} / {pages}</span>
            <Button
                type="button"
                aria-label="Page suivante"
                disabled={page <= 1}
                onChange={() => onChange(page + 1)}
                className={cn(buttonVariants({ variant:"outline" }), arrow)}
            >
                <ChevronRight className="size-4" />
            </Button>
        </nav>
    ) : null;

export default Pagination;
