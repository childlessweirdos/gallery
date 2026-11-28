export type Weirdo = {
  name: string;
  line: string;
  url: string;
  /** A file in public/weirdos, shown beside the link. Display on this page only. */
  banner?: string;
};

/** People already chosen for the page. Add a row to publish someone. */
export const weirdos: Weirdo[] = [];

export function listedWeirdos() {
  return [...weirdos].sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));
}
