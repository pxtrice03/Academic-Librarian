// Error carrying an HTTP status, so code can write: throw new ApiError(404, "...")
class ApiError extends Error {
   /**
    * @param {number} status - HTTP status code
    * @param {string} message - message sent to the client
    */
   constructor(status, message) {
       super(message); // standard error message
       this.status = status; // read by errorHandler
   }
}

export default ApiError;
