import api, { cleanParams } from "@libs/api";
import type { Paginated } from "@types/api";
import type { Establishment } from "@/types/establishment";

// Query options of the public list
type ListParams = {
    search?: string;
    page?: number;
    limit?: number;
};

/**
 * GET /api/establishments: validated establishment only
 * @param params - search txt, page size
 * @returns 1 page of establishments
 */
export const getEstablishments = async (params: ListParams): Promise<Paginated<Establishment>> => {
    const { data } = await api.get<Paginated<Establishment>>("/establishments", { params: cleanParams(params) });
    return data;
};
