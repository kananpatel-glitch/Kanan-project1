const opinions = {
  balanced:
    "I think life in 2050 with AI could be better if people use it wisely. AI can help us learn, stay healthier, and build cleaner cities. But I do not think every decision should be handed to machines. Humans should stay responsible for kindness, fairness, and moral choices. In my opinion, the best future is not a world where AI controls everything. It is a world where AI supports human talent and helps everyone, not just a few powerful people.",
  hopeful:
    "I feel hopeful about AI in 2050 because it could reduce many daily problems. It may help students who struggle in class, improve healthcare for remote areas, and make cities more organized and eco-friendly. If people use it with good values, AI could become one of the most useful inventions in human history.",
  careful:
    "I also think we should be careful. Powerful AI could create unfair systems, reduce privacy, or make people too dependent on machines. By 2050, success should not mean having the smartest software only. Success should mean using AI safely, honestly, and in ways that protect human dignity."
};

const buttons = document.querySelectorAll(".mode-button");
const opinionText = document.querySelector("#opinion-text");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    buttons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    opinionText.textContent = opinions[button.dataset.mode];
  });
});
