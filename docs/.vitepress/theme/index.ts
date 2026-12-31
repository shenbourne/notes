import DefaultTheme from 'vitepress/theme';
import { defineComponent, h, onMounted, onUnmounted } from 'vue';
import { useOutlineMath } from './outline-math';
import 'katex/dist/katex.min.css';
import './custom.css';

export default {
  extends: DefaultTheme,
  Layout: defineComponent({
    setup(_, { slots }) {
      useOutlineMath();
      let wideScreen: MediaQueryList | undefined;
      function closeDrawerOnWideScreen(event: MediaQueryListEvent) {
        if (event.matches) document.querySelector<HTMLElement>('.Layout > .VPBackdrop')?.click();
      }
      onMounted(() => {
        wideScreen = window.matchMedia('(min-width: 1440px)');
        wideScreen.addEventListener('change', closeDrawerOnWideScreen);
      });
      onUnmounted(() => wideScreen?.removeEventListener('change', closeDrawerOnWideScreen));
      return () => h(DefaultTheme.Layout, null, slots);
    },
  }),
};
