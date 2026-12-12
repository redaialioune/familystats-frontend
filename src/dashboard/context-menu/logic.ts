export function showContextMenu(ctxMenu: React.RefObject<HTMLDivElement | null>) {
  if (ctxMenu.current === null) return;
  if (ctxMenu.current.hidden) {
    ctxMenu.current.hidden = false;
    ctxMenu.current.focus();
    return;
  }

  ctxMenu.current.hidden = true;
}

export function baseClick(ctxMenu: React.RefObject<HTMLDivElement | null>): boolean {
  if (ctxMenu.current === null) return false;
  ctxMenu.current.hidden = true;
  return true;
}