const textInput = document.querySelector('.text-input');
const count = document.querySelector('.count');
const counter = document.querySelector('.counter');

textInput.addEventListener('input', function () {
  const textLength = textInput.value.length;

  count.textContent = textLength;

  if (textLength > 20) {
    counter.classList.add('red');
  } else {
    counter.classList.remove('red');
  }
});