const bulb = document.getElementById('bulb');
const switchBtn = document.getElementById('switchBtn');
let isOn = false;

switchBtn.addEventListener('click', function() {
  isOn = !isOn;
  if (isOn) {
    bulb.classList.remove('bulb-off');
    bulb.classList.add('bulb-on');
    switchBtn.textContent = 'Switch OFF';
  } else {
    bulb.classList.remove('bulb-on');
    bulb.classList.add('bulb-off');
    switchBtn.textContent = 'Switch ON';
  }
});