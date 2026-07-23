import { useEffect } from "react";
import { RouterProvider } from "react-router";
import { router } from "./routes";

function isEditableTarget(target: EventTarget | null) {
  return target instanceof Element && Boolean(
    target.closest('input, textarea, select, [contenteditable="true"], [contenteditable="plaintext-only"]')
  );
}

export default function App() {
  useEffect(() => {
    const preventNonEditableContextMenu = (event: MouseEvent) => {
      if (!isEditableTarget(event.target)) event.preventDefault();
    };

    const preventNonEditableDrag = (event: DragEvent) => {
      if (!isEditableTarget(event.target)) event.preventDefault();
    };

    document.addEventListener("contextmenu", preventNonEditableContextMenu, true);
    document.addEventListener("dragstart", preventNonEditableDrag, true);

    return () => {
      document.removeEventListener("contextmenu", preventNonEditableContextMenu, true);
      document.removeEventListener("dragstart", preventNonEditableDrag, true);
    };
  }, []);

  return (
    <div className="dark antialiased bg-background text-foreground min-h-screen">
      <RouterProvider router={router} />
    </div>
  );
}
