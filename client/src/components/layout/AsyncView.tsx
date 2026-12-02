import type { ReactNode} from "react";
import { Loader2 } from "lucide-react";
import FormAlert from "@components/ui/FormAlert";
import { Button } from "@components/ui/Button";

type AsyncViewProps = {
    loading: boolean;
    error: string | null;
    onRetry: () => void;
    isEmpty?: boolean;
    empty?: ReactNode;
    children: ReactNode;
};

/**
 * Shows loading, error, empty or content: one wrapper for every data-driven page
 * @param props - state and content
 * @returns the right view for the current state
 */
const AsyncView = ({
    loading,
    error,
    onRetry,
    isEmpty,
    empty,
    children
}: AsyncViewProps) => {
    if(loading) return (
        <div className="mt-12 flex items-center justify-center gap-2 text-sm text-muted">
            <Loader2 className="size-4 animate-spin" /> Chargement...
        </div>
    );
    if(error) return (
        <div className="mt-8 space-y-4">
            <FormAlert message={error} />
            <Button type="button" variant="outline" onClick={onRetry}>
                Reessayer
            </Button>
        </div>
    );
    if(isEmpty) return <>{empty}</>;
    return <>{children}</>;
}

export default AsyncView;
