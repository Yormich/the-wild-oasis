export default function sortBy(
  searchParams,
  data = [],
  defaultField = "startDate",
  defaultDirection = "asc"
) {
  const sortBy =
    searchParams.get("sortBy") || `${defaultField}-${defaultDirection}`;

  const [field, direction] = sortBy.split("-");
  const modifier = direction === "asc" ? 1 : -1;

  const sortedData = data.toSorted((a, b) => {
    const aValue = a[field];
    const bValue = b[field];

    if (!aValue && !bValue) {
      return 0;
    }
    if (!aValue) {
      return modifier * -1;
    }
    if (!bValue) {
      return modifier * 1;
    }

    return (
      modifier *
      aValue.toString().localeCompare(bValue.toString(), navigator.language, {
        numeric: true,
      })
    );
  });

  return sortedData;
}
