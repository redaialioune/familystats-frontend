export function showContextMenu(ctxMenu: React.RefObject<HTMLDivElement | null>) {
  if (ctxMenu.current === null) return;
  if (ctxMenu.current.hidden) {
    ctxMenu.current.hidden = false;
    ctxMenu.current.focus();
    return;
  }

  ctxMenu.current.hidden = true;
}