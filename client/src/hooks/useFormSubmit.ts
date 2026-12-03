import { useState, type FormEvent } from "react";
import { getErrorMessage } from "@/libs/api";

/**
 * Handles submit, loading, error and success state for any uncontrolled form
 * The action receives the form values (keyed by input name) and may return a success message
 * @param action - async finction run on submit
 * @returns loading, error, message and the onSubmit handler for <form>
 */
const useFormSubmit = (action: (values: Record<string, string>) => Promise<string | void>) => {
    const [loading, setLoading] = useState(false); // request in progress
    const [error, setError] = useState<string | null>(null); // last error message
    const [message, setMessage] = useState<string | null>(null); // success message

    const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const values = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
        setLoading(true);
        setError(null);
        setMessage(null);
        try {
            const result = await action(values); // the page's own logic
            if(result) setMessage(result); // success message, if any
        } catch(err) {
            setError(getErrorMessage(err)); // shown in FormAlert
        } finally {
            setLoading(false); // always re-enable the button
        }
    };
    return { loading, error, message, onSubmit };
};

export default useFormSubmit;
