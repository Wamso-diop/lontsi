import { useEffect, useRef, useState } from "react";

// Renvoie l'index de l'élément qui traverse le milieu de l'écran.
// Chaque élément suivi reçoit ref={register(i)}.
export const useActiveIndex = () => {
  const [active, setActive] = useState(0);
  const refs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.index))),
      { rootMargin: "-45% 0px -45% 0px" }
    );
    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const register = (i) => (el) => {
    refs.current[i] = el;
    if (el) el.dataset.index = i;
  };

  return [active, setActive, register];
};
