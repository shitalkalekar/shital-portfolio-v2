import { useEffect } from "react";

const useRobotsMeta = (content = "index, follow") => {
  useEffect(() => {
    let meta = document.querySelector('meta[name="robots"]');
    const previousContent = meta?.getAttribute("content");

    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "robots");
      document.head.appendChild(meta);
    }

    meta.setAttribute("content", content);

    return () => {
      if (previousContent) {
        meta.setAttribute("content", previousContent);
      } else {
        meta.setAttribute("content", "index, follow");
      }
    };
  }, [content]);
};

export default useRobotsMeta;
