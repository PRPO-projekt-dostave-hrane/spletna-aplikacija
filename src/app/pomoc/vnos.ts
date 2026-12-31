/** Vrednost polja iz dogodka input ali change. */
export function vrednost(dogodek: Event): string {
  return (dogodek.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement).value;
}

/** Ali je potrditveno polje označeno. */
export function oznaceno(dogodek: Event): boolean {
  return (dogodek.target as HTMLInputElement).checked;
}
