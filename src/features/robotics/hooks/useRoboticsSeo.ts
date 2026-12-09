import { useEffect } from "react";

const PAGE_TITLE = "Aulas de Robótica | Colégio São Francisco de Assis";
const PAGE_DESCRIPTION =
  "Aulas de robótica no contraturno com metodologia STEAM, kits LEGO® Education e parceria VIA Maker. Desenvolva raciocínio lógico, criatividade e trabalho em equipe. Garanta uma aula experimental.";

function upsertMeta(attribute: "name" | "property", key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

export function useRoboticsSeo() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = PAGE_TITLE;
    upsertMeta("name", "description", PAGE_DESCRIPTION);
    upsertMeta("property", "og:title", PAGE_TITLE);
    upsertMeta("property", "og:description", PAGE_DESCRIPTION);
    upsertMeta("property", "og:type", "website");

    return () => {
      document.title = previousTitle;
    };
  }, []);
}
