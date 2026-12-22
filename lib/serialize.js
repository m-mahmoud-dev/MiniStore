/** Mongoose documents hold ObjectIds and Dates, which Client Components can't receive. */
export function serialize(value) {
  return JSON.parse(JSON.stringify(value));
}
