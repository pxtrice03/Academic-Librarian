import {
    useEffect,
    useState
} from "react";

/**
 * @param value - the fast-changing value
 * @param delay - wait in milliseconds
 * @returns the delayed value
 */
const useDebounce = <T,>(value: T, delay = 300): T => {
    const [debounced, setDebounced] = useState(value); // delayed copy
    useEffect(() => {
        const timer = setTimeout(() => setDebounced(value), delay); // update after the pause
        return () => clearTimeout(timer);
    }, [value, delay])
    return debounced;
};

export default useDebounce;
