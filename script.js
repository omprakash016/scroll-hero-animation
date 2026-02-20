gsap.registerPlugin(ScrollTrigger);

// Intro text animation
gsap.to(".headline span", {
  opacity: 1,
  y: 0,
  stagger: 0.05,
  duration: 0.8,
  ease: "power3.out"
});

// Stats animation
gsap.to(".stat", {
  opacity: 1,
  y: 0,
  stagger: 0.2,
  delay: 0.8,
  duration: 0.6,
  ease: "power2.out"
});

// Scroll-driven visual animation
gsap.to(".visual img", {
  y: -200,
  scale: 1.05,
  ease: "none",
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom+=300 top",
    scrub: true
  }
});