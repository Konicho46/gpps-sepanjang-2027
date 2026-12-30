export function cn(...values) {
  return values
    .flatMap((value) =>
      typeof value === "string"
        ? value.split(" ")
        : value && typeof value === "object"
          ? Object.entries(value)
              .filter(([, enabled]) => Boolean(enabled))
              .map(([className]) => className)
          : []
    )
    .filter(Boolean)
    .join(" ");
}
