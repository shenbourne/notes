import DefaultTheme from 'vitepress/theme';
import { defineComponent, h } from 'vue';
import { useOutlineMath } from './outline-math';
import 'katex/dist/katex.min.css';
import './custom.css';

export default {
  extends: DefaultTheme,
  Layout: defineComponent({
    setup(_, { slots }) {
      useOutlineMath();
      return () => h(DefaultTheme.Layout, null, slots);
    },
  }),
};
