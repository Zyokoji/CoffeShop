
import { useEffect, useEffectEvent } from "react";

// Shared popup shell: dims the page and closes on an outside click
// or when the Escape key is pressed.
function Modal({ onClose, children }) {
  const onKeyDown = useEffectEvent((event) => {
    if (event.key === "Escape") {
      onClose();
    }
  });

  useEffect(() => {
    function handleKeyDown(event) {
      onKeyDown(event);
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="customizer-overlay" onClick={onClose}>
      <div onClick={(event) => event.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}

export default Modal;
