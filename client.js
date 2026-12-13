window.__ModuleLoader__.load({
  id: 'dsh-taiji-spinner',
  factory() {
    // A taiji on the spinner's own 24-unit box. The ring is r = 9.5 and each fish is a
    // half-disc plus a half-size (r = 4.75) circle at 25% / 75% - the classic
    // construction, whose S-curve meets the rim at the two poles.
    //
    // The figure is applied as a mask over a solid currentColor fill rather than as a
    // gradient or a border-radius disc, because the host theme sets
    // corner-shape: superellipse(1.5) on every element - which turns a 50% radius into a
    // squircle, i.e. a square with soft corners at 14px. A mask has no outline for the
    // theme to bend, so the fish stay round in every frame.
    //
    // Mask layers, bottom to top:
    //   1. the whole disc at 34% alpha      -> the dim fish body
    //   2. the bright fish at full alpha, eye punched out with fill-rule: evenodd
    //   3. the dim fish's eye at full alpha -> a bright dot inside the dim half
    const BASE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='9.5' fill='%23fff' fill-opacity='.34' /%3E%3Cpath fill-rule='evenodd' fill='%23fff' d='M12 2.5A9.5 9.5 0 0 1 12 21.5A4.75 4.75 0 0 1 12 12A4.75 4.75 0 0 0 12 2.5Z M12 15.33a1.42 1.42 0 1 0 0 2.84a1.42 1.42 0 1 0 0-2.84Z' /%3E%3Ccircle cx='12' cy='7.25' r='1.42' fill='%23fff' /%3E%3C/svg%3E")`;
    const MID = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='9.5' fill='%23fff' fill-opacity='.34' /%3E%3Cpath fill-rule='evenodd' fill='%23fff' d='M12 2.5A9.5 9.5 0 0 1 12 21.5A4.75 4.75 0 0 1 12 12A4.75 4.75 0 0 0 12 2.5Z M12 14.6a2.15 2.15 0 1 0 0 4.3a2.15 2.15 0 1 0 0-4.3Z' /%3E%3Ccircle cx='12' cy='7.25' r='2.15' fill='%23fff' /%3E%3C/svg%3E")`;
    const TINY = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='9.5' fill='%23fff' fill-opacity='.34' /%3E%3Cpath fill-rule='evenodd' fill='%23fff' d='M12 2.5A9.5 9.5 0 0 1 12 21.5A4.75 4.75 0 0 1 12 12A4.75 4.75 0 0 0 12 2.5Z M12 14.0a2.75 2.75 0 1 0 0 5.5a2.75 2.75 0 1 0 0-5.5Z' /%3E%3Ccircle cx='12' cy='7.25' r='2.75' fill='%23fff' /%3E%3C/svg%3E")`;

    const CSS = `
@keyframes dsh-taiji-turn { to { transform: rotate(360deg); } }

span[data-state="ongoing"] {
  background-color: currentColor;
  /* The host theme gives every element corner-shape: superellipse(1.5); keep the disc round. */
  corner-shape: round;
  border-radius: 50%;
  --taiji: ${BASE};
  -webkit-mask-image: var(--taiji);
  mask-image: var(--taiji);
  -webkit-mask-mode: alpha;
  mask-mode: alpha;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-size: 100% 100%;
  mask-size: 100% 100%;
  transform-origin: 50% 50%;
  animation: dsh-taiji-turn 6s linear infinite;
}

/* The eyes open up as the spinner shrinks: the inline width/height give the edge. */
span[data-state="ongoing"][style*="width: 14px"] { --taiji: ${MID}; }
span[data-state="ongoing"][style*="width: 10px"] { --taiji: ${TINY}; }

/* The stock nested spans (track, rotor, clips, arcs) all step aside. */
span[data-state="ongoing"] > span { display: none; }

@media (prefers-reduced-motion: reduce) {
  span[data-state="ongoing"] { animation: none; }
}
`;

    return {
      apply(ctx) {
        ctx.effect(() => {
          const style = document.createElement('style');
          style.setAttribute('data-dsh-taiji-spinner', '');
          style.textContent = CSS;
          document.head.appendChild(style);
          return () => style.remove();
        }, 'dsh-taiji-spinner: taiji spinner');
      },
    };
  },
});
