const form = document.getElementById('subscription-form')
const email = document.getElementById('subscription-input')
const error = document.getElementById('subscription-error')
const list = document.getElementById('subscription-list')

let errorVisible = false

const checkValidEmail = (str) => {
  const regex = /@.*\./
  return regex.test(str)
}

const showAnimate = (element) => {
  const animation = element.animate([
    { transform: 'translateX(-120px)', opacity: '0' },
    { transform: 'translateX(0%)', opacity: '1' }
  ], {
    duration: 1000,
    easing: 'ease-in-out',
    fill: 'forwards'
  });
}

const hideAnimate = (element) => {
  const animation = error.animate([
    { transform: 'translateX(0%)', opacity: '1' },
    { transform: 'translateX(-120px)', opacity: '0' }
  ], {
    duration: 1000,
    easing: 'ease-in-out',
    fill: 'forwards'
  });
}

const addSubscriber = () => {
  for (let i = 0; i < list.children.length; i++) {
    if (email.value.toUpperCase() === list.children[i].textContent.toUpperCase()) {
      showError('Данный Email уже подписан')
      return
    }
  }

  errorVisible && hideAnimate(error)
  errorVisible = false
  const newsubscriber = document.createElement('li');
  newsubscriber.textContent = email.value;
  list.appendChild(newsubscriber)
  email.value = ''
  showAnimate(newsubscriber)
}

const showError = (message) => {
  error.textContent = message
  showAnimate(error)
  errorVisible = true
}

form.addEventListener("submit", function (event) {
  event.preventDefault()
  checkValidEmail(email.value) ? addSubscriber() : showError('Неверно указан Email')
});