import type { LucideIcon } from "lucide-react";
import { cn } from "@libs/utils";
import { buttonVariants, Button } from "@components/ui/Button";

type ActionButtonProps = {
    label: string;
    icon: LucideIcon;
    danger?: boolean; // red for destrcutive actions
    onCkick?: () => void;
};

const ActionButton = ({
    label,
    icon: Icon,
    danger = false,
    onCkick,
}: ActionButtonProps) => {
    return (
        <Button
            type="button"
            title={label}
            onClick={onCkick}
            variant="secondary"
            className={
                danger ?
                "text-danger hover:text-danger/70"
                : "text-accent hover:underline"}
        >
            <Icon className="size-4" />
            <span className="hidden lg:inline">{label}</span>
        </Button>
    );
};

export default ActionButton;
