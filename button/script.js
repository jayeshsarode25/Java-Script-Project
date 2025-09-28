
const button = document.querySelector(".animated-button");

// // Animation on hover
button.addEventListener("mouseenter", () => {
  gsap.to(button, {
    duration: 0.3,
    scale: 1.1,
    backgroundColor: "#2575fc",
    ease: "power2.out"
  });
});

button.addEventListener("mouseleave", () => {
  gsap.to(button, {
    duration: 0.3,
    scale: 1,
    backgroundColor: " #2575fc",
    ease: "power2.out"
  });
});

// // Click animation
button.addEventListener("click", () => {
  gsap.fromTo(
    button,
    { scale: 1 },
    { 
      scale: 0.9, 
      duration: 0.1, 
      yoyo: true, 
      repeat: 1, 
      ease: "power2.inOut" 
    }
  );
});
