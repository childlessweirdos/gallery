export type Weirdo = {
  name: string;
  line: string;
  url: string;
};

/** People already chosen for the page. Add a row to publish someone. */
export const weirdos: Weirdo[] = [];

export function listedWeirdos() {
  return [...weirdos].sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));
}
