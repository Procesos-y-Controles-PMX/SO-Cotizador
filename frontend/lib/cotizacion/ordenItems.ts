export type Franja = { top: number; bottom: number };

/** Índice donde cae un arrastre. `from` es la fila que se está moviendo. */
export function indiceDestino(clientY: number, franjas: Franja[], from: number): number {
  if (franjas.length === 0) return 0;
  let to = franjas.length;
  for (let i = 0; i < franjas.length; i++) {
    const mid = (franjas[i].top + franjas[i].bottom) / 2;
    if (clientY < mid) {
      to = i;
      break;
    }
  }
  const ajustado = from < to ? to - 1 : to;
  return Math.max(0, Math.min(ajustado, franjas.length - 1));
}

export function moverEnLista<T>(items: readonly T[], from: number, to: number): T[] {
  if (from === to || from < 0 || to < 0 || from >= items.length || to >= items.length) {
    return items as T[];
  }
  const next = items.slice();
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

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
