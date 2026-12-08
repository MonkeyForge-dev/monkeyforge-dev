export const basePath = '/monkeyforge-dev/';

export function sitePath(path = ''): string {
  return basePath + path.replace(/^\/+/, '');
}
