import type { Establishment } from "@/types/establishment";

export const establishmentTypeLabels: Record<Establishment["type"], string> = {
    ecole: "Ecole / Lycee",
    universite: "Universite"
};