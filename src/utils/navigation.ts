import type { NavMenuItem } from '../data/content';

export function isPathActive(currentPath: string, targetPath: string): boolean {
  const normalizedCurrent =
    currentPath.length > 1 ? currentPath.replace(/\/+$/, '') : currentPath;
  const normalizedTarget =
    targetPath.length > 1 ? targetPath.replace(/\/+$/, '') : targetPath;

  if (normalizedTarget === '/') {
    return normalizedCurrent === '/';
  }

  return (
    normalizedCurrent === normalizedTarget ||
    normalizedCurrent.startsWith(`${normalizedTarget}/`)
  );
}

export function isGroupActive(
  currentPath: string,
  children: ReadonlyArray<{ to: string }>,
): boolean {
  return children.some((child) => isPathActive(currentPath, child.to));
}

export function getActiveGroupIds(
  currentPath: string,
  menu: ReadonlyArray<NavMenuItem>,
): string[] {
  return menu
    .filter(
      (item): item is Extract<NavMenuItem, { type: 'group' }> =>
        item.type === 'group' && isGroupActive(currentPath, item.children),
    )
    .map((item) => item.id);
}
