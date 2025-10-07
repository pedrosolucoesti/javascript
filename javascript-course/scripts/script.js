function clicksub() {
  const subscribe = document.querySelector(".button-subscribe");

  if (subscribe.innerHTML === "Subscribe") {
    subscribe.innerHTML = "Subscribed";
  } else {
    subscribe.innerHTML = "Subscribe";
  }
}

function calculate() {
  const input = Number(document.querySelector(".input").value);
  const res = document.querySelector(".res");

  if (input < 40) {
    res.innerHTML = `$${input + 10}`;
  } else {
    res.innerHTML = `$${input}`;
  }
}
