`use strict`;

const interact = document.querySelector(`.interact`);
const foot = document.querySelector(`footer`);
const share = document.querySelector(`.share`);
const toggle = function () {
  if (foot.classList.contains(`hide`)) {
    foot.classList.remove(`hide`);
    interact.classList.add(`hide`);
  } else {
    foot.classList.add(`hide`);
    interact.classList.remove(`hide`);
  }
};

interact.addEventListener(`click`, toggle);

share.addEventListener(`click`, toggle);
