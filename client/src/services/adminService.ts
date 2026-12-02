import api, { cleanParams } from "@libs/api";
import type { Paginated } from "@types/api";
import type { AdminEstablishment } from "@types/establishment";

// Query options of the admin list
type AdminListParams = {
    search?: string;
    status?: string;
    page?: number;
    limit?: number;
};

/**
 * GET /api/admin/establishments: every establishment, newest first
 * @params params - search, status filter, page, page size
 * @returns one page establishments
 */
export const getAdminEstablishments = async (params: AdminListParams): Promise<Paginated<AdminEstablishment>> => {
    const { data } = await api.get<Paginated<AdminEstablishment>>("/admin/establisments", { params: cleanParams(params) });
    return data;
};

/**
 * PATCH /api/admin/establishments/:id/status
 * @params id - establisment id
 * @params status - target status
 * @returns void
 */
export const updateEstablishmentStatus = async (id: string, status: "valide" | "suspendu"): Promise<void> => {
    await api.patch(`/admin/establishments/${id}/status`, { status });
};

/**
 * DELETE /api/admin/establishments/:id: refuses a pending sign-up
 * @params is - establishment id
 * @returns void
 */
export const refuseEstablishment = async (id: string): Promise<void> => {
    await api.delete(`/admin/establishments/${id}`);
};
