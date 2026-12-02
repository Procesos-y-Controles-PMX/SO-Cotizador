type Ordenable = {
  orden?: number | null;
  created_at?: string | null;
  id?: string;
};

/** El PDF y el detalle usan este orden: `orden` y, si falta, la fecha de captura. */
export function sortCotizacionItems<T extends Ordenable>(items: T[]): T[] {
  return [...items].sort((a, b) => {
    const ao = a.orden ?? Number.POSITIVE_INFINITY;
    const bo = b.orden ?? Number.POSITIVE_INFINITY;
    if (ao !== bo) return ao - bo;
    const at = a.created_at ?? "";
    const bt = b.created_at ?? "";
    if (at < bt) return -1;
    if (at > bt) return 1;
    return (a.id ?? "").localeCompare(b.id ?? "");
  });
}
