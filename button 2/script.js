// script.js
const button = document.querySelector(".animated-button");
const buttonText = document.querySelector(".button-text");

// Hover animation to rotate the text
button.addEventListener("mouseenter", () => {
  gsap.to(buttonText, {
    duration: 0.5,
    rotationY: 360,
    ease: "power2.out"
  });
});

button.addEventListener("mouseleave", () => {
  gsap.to(buttonText, {
    duration: 0.5,
    rotationX: 360,
    ease: "power2.out"
  });
});
