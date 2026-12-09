(() => {
  const gsap = window.gsap;
  if (!gsap || !window.IntersectionObserver) return;

  const heroContent = document.querySelector(".hero-content");
  const recordGrid = document.querySelector("#record-grid");
  const seenCases = new Set();
  let heroPlayed = false;

  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", (context) => {
    const reveal = context.add(null, (entries, observer) => {
      const cards = [];

      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting || !target.isConnected) continue;
        observer.unobserve(target);

        if (target === heroContent) {
          heroPlayed = true;
          gsap.fromTo(target, { opacity: 0.8, y: 14 }, {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: "power2.out",
            clearProps: "opacity,transform"
          });
          continue;
        }

        const caseLink = target.firstElementChild?.getAttribute("href");
        if (!caseLink || seenCases.has(caseLink)) continue;
        seenCases.add(caseLink);
        cards.push(target);
      }

      if (cards.length) {
        gsap.fromTo(cards, { opacity: 0.82, y: 8 }, {
          opacity: 1,
          y: 0,
          duration: 0.32,
          stagger: { amount: 0.12 },
          ease: "power2.out",
          clearProps: "opacity,transform"
        });
      }
    });

    const observer = new IntersectionObserver(reveal, { threshold: 0.08 });
    if (heroContent && !heroPlayed) observer.observe(heroContent);

    const changes = new MutationObserver((records) => {
      for (const { addedNodes, removedNodes } of records) {
        for (const node of removedNodes) {
          if (node instanceof HTMLElement) observer.unobserve(node);
        }
        for (const node of addedNodes) {
          if (node instanceof HTMLElement) observer.observe(node);
        }
      }
    });
    if (recordGrid) {
      for (const card of recordGrid.children) observer.observe(card);
      changes.observe(recordGrid, { childList: true });
    }

    return () => {
      observer.disconnect();
      changes.disconnect();
    };
  });
})();
