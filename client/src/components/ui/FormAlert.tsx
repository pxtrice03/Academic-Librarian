import { cn } from "@/libs/utils";

type FormAlertProps = {
    message: string | null;
    tone?: "error" | "success";
};

/**
 * Feedback box for forms. Renders nothing when there is no message
 * @param props - message and tone
 * @returns the alert or null
 */
const FormAlert = ({ message, tone = "error" }: FormAlertProps) =>
    message ? (
        // role="alert": screen readers announce it immediately
        <div
            role="alert"
            className={cn(
                "rounded-2xl px-4 py-3 text-sm",
                tone === "error" ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary"
            )}
        >
            {message}
        </div>
    ) : null;

export default FormAlert;
