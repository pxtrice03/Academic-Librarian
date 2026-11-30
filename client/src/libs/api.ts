/**
 * @param params - raw params
 * @returns params w/out "" and underfined
 */
export const cleanParams = (params: Record<string, string | number | undefined>) =>
    Object.fromEntries(Object.entries(params).filter(([, value]) => value !== "" && value !== undefined));
