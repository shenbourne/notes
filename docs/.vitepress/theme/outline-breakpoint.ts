import { useMediaQuery } from '@vueuse/core';

export function useAside() {
  return { isAsideEnabled: useMediaQuery('(min-width: 960px)') };
}
