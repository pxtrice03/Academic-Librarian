// Pagination block returned by every list endpoint
export type Pagination = {
    page: number;
    limit: number;
    total: number;
    pages: number;
};

// Standard list response: { success, data, pagination }
export type Paginated<T> = {
    success: true;
    data: T[];
    pagination: Pagination;
};
