const buttons = document.querySelectorAll('.button');
const body = document.querySelector('body');

buttons.forEach(function (button) {
  console.log(button);
  button.addEventListener('click', function (eve) {
    if (eve.target.id == 'black') {
      body.style.background = eve.target.id;
    }
    if (eve.target.id == 'blue') {
      body.style.background = eve.target.id;
    }
    if (eve.target.id == 'red') {
      body.style.background = eve.target.id;
    }
    if (eve.target.id == 'yellow') {
      body.style.background = eve.target.id;
    }
    if (eve.target.id == 'orange') {
      body.style.background = eve.target.id;
    }
  });
});
