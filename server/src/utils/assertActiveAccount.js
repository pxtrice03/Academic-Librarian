import ApiError from "./ApiError.js";

/**
 * Throws if the account may not use the platform right now.
 * Shared by login and protect, so the rule exists in one place (DRY).
 * The user must be loaded with its establishment populated.
 * @param {{status: string, role: string, establishment?: {status: string}}} user - the user to check
 * @returns {void}
 * @throws {ApiError} 403 if the account or its establishment is not usable
 */
const assertActiveAccount = (user) => {
    if (user.status !== "actif") throw new ApiError(403, "Account suspended"); // suspended by an admin
    if (user.role === "admin") return; // admins belong to no establishment
    const status = user.establishment?.status; // state of the establishment
    if (status === "en_attente") throw new ApiError(403, "Your establishment is awaiting validation by an administrator");
    if (status !== "valide") throw new ApiError(403, "Your establishment is suspended"); // suspended or missing
};

export default assertActiveAccount;
