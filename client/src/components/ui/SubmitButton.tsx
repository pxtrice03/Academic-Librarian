import type { ReactNode } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/libs/utils";
import { Button } from "@components/ui/Button";

type SubmitButtonProps = {
    loading: boolean;
    children: ReactNode;
};

/**
 * Full-width submit button with a spinner while the request runs
 * @param props - loading state and label
 * @returns the button
 */
const SubmitButton = ({ loading, children }: SubmitButtonProps) => (
    <Button
        type="button"
        disabled={loading}
        className={cn("w-full justify-center disabled:opacity-60")}
    >
        {loading && <Loader2 className="size-4 animate-spin" />}
        {children}
    </Button>
);

export default SubmitButton;
