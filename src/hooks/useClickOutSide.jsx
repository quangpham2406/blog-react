import { useEffect, useRef, useState } from "react";

export default function useClickOutSide() {
  const nodeRef = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleClickOutSide = (e) => {
      if (nodeRef.current && !nodeRef.current.contains(e.target)) {
        setShow(false);
      }
    };
    document.addEventListener("click", handleClickOutSide);
    return () => {
      document.removeEventListener("click", handleClickOutSide);
    };
  }, []);
  return { show, setShow, nodeRef };
}
