import { inBrowser, onContentUpdated } from 'vitepress';
import { nextTick, onMounted, onUnmounted } from 'vue';

const outline = ':is(.VPDocAsideOutline, .VPLocalNavOutlineDropdown)';
const ignored = '.header-anchor, .VPBadge, .footnote-ref, .ignore-header';

function clipOverflowingMath(link: HTMLAnchorElement) {
  const truncated = link.clientWidth > 0 && link.scrollWidth > link.clientWidth;
  const style = getComputedStyle(link);
  const cutoff = link.getBoundingClientRect().right - parseFloat(style.paddingRight) - parseFloat(style.fontSize);
  for (const math of link.querySelectorAll('.katex')) {
    math.classList.toggle('outline-math-clipped', truncated && math.getBoundingClientRect().right > cutoff);
  }
}

function mathText(node: Node): string {
  if (!(node instanceof Element)) return node.textContent ?? '';
  const children = [...node.childNodes].map(mathText);
  if (node.localName === 'msup') {
    const [base, exponent] = children;
    return /^\d+$/.test(exponent)
      ? base + exponent.replace(/\d/g, (digit) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(digit)])
      : `${base} 上标 ${exponent}`;
  }
  if (node.localName === 'msub') return `${children[0]} 下标 ${children[1]}`;
  if (node.localName === 'mfrac') return `(${children[0]})/(${children[1]})`;
  return children.join('');
}

export function useOutlineMath() {
  if (!inBrowser) return;

  const synced = new WeakMap<HTMLAnchorElement, { heading: HTMLElement; firstChild: ChildNode | null }>();
  let observer: MutationObserver | undefined;
  let resizeObserver: ResizeObserver | undefined;
  let observedLinks = new Set<HTMLAnchorElement>();
  let scheduled = false;

  function sync() {
    const currentLinks = new Set<HTMLAnchorElement>();
    for (const link of document.querySelectorAll<HTMLAnchorElement>(`${outline} a.outline-link[href^="#"]`)) {
      const hash = link.hash.slice(1);
      let heading = document.getElementById(hash);
      if (!heading) {
        try {
          heading = document.getElementById(decodeURIComponent(hash));
        } catch {
          continue;
        }
      }
      const previous = synced.get(link);
      if (!heading?.matches('h1,h2,h3,h4,h5,h6') || !heading.querySelector('.katex')) {
        if (previous) {
          link.removeAttribute('aria-label');
          synced.delete(link);
        }
        continue;
      }
      currentLinks.add(link);
      if (!observedLinks.has(link)) resizeObserver?.observe(link);
      if (previous?.heading === heading && previous.firstChild === link.firstChild) {
        clipOverflowingMath(link);
        continue;
      }

      const content = heading.cloneNode(true) as HTMLElement;
      content.querySelectorAll(ignored).forEach((element) => element.remove());
      const label = content.cloneNode(true) as HTMLElement;
      label.querySelectorAll('.katex').forEach((math) => {
        const mathml = math.querySelector('math');
        math.replaceWith(mathml ? mathText(mathml) : math.textContent ?? '');
      });
      const text = (label.textContent ?? '').replace(/[\u200B\u2061]/g, '').replace(/\s+/g, ' ').trim();

      content.querySelectorAll('.katex-mathml').forEach((element) => element.remove());
      content.querySelectorAll('[id]').forEach((element) => element.removeAttribute('id'));
      content.querySelectorAll('a').forEach((anchor) => anchor.replaceWith(...anchor.childNodes));
      link.replaceChildren(...content.childNodes);
      link.title = text;
      link.setAttribute('aria-label', text);
      synced.set(link, { heading, firstChild: link.firstChild });
      clipOverflowingMath(link);
    }
    for (const link of observedLinks) {
      if (!currentLinks.has(link)) resizeObserver?.unobserve(link);
    }
    observedLinks = currentLinks;
  }

  function schedule() {
    if (scheduled || !observer) return;
    scheduled = true;
    void nextTick(() => {
      scheduled = false;
      if (observer) sync();
    });
  }

  onContentUpdated(schedule);
  onMounted(() => {
    resizeObserver = new ResizeObserver(schedule);
    observer = new MutationObserver((records) => {
      if (records.some(({ target, addedNodes }) =>
        (target instanceof Element && target.closest(outline)) ||
        [...addedNodes].some((node) => node instanceof Element && (node.matches(outline) || node.querySelector(outline))),
      )) schedule();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    document.fonts.addEventListener('loadingdone', schedule);
    schedule();
  });
  onUnmounted(() => {
    observer?.disconnect();
    observer = undefined;
    resizeObserver?.disconnect();
    observedLinks.clear();
    document.fonts.removeEventListener('loadingdone', schedule);
  });
}
