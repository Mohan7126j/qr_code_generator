const btn = document.getElementById('generate_btn');
const input = document.getElementById('input_text');
const qrContainer = document.getElementById('qr-code');

btn.addEventListener('click', () => {
  const value = input.value.trim();
  if (!value) {
    alert('Please enter a value to generate QR code.');
    qrContainer.innerHTML = '';
    return;
  }

  qrContainer.innerHTML = ''; // Clear previous QR code

  new QRCode(qrContainer, {
    text: value,
    width: 200,
    height: 200,
    colorDark: '#000000',
    colorLight: '#ffffff',
    correctLevel: QRCode.CorrectLevel.H
  });
});
