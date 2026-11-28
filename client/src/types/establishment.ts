// etablissement dans lannuaire public
export type Establishment = {
    slug: string; // URL ID
    name: string;
    type: string;
    city: string; // ville / quartier
    books: number; // number of books
};

// establishment viewed by ADMIN
export type AdminEstablishment = Establishment & {
    status: "valide" | "en_attente" | "suspendus"; // account state
    createdAt: string;
};
