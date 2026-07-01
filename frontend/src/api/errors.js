export function getErrorMessage(err) {
  const detail = err?.response?.data?.detail;
  if (!detail) return "Something went wrong. Please try again.";
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail)) {
    return detail
      .map((d) => `${(d.loc || []).slice(-1)[0]}: ${d.msg}`)
      .join(", ");
  }
  return "Something went wrong. Please try again.";
}
