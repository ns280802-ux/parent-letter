const dates = document.querySelectorAll('input[name="date"]');
const selectedLabel = document.getElementById('selected-date');
const copyButton = document.getElementById('copy-message');
const copyStatus = document.getElementById('copy-status');
let selectedDate = document.querySelector('input[name="date"]:checked').value;
const telegramSignup = document.getElementById('telegram-signup');
const signupMessage = () => `Здравствуйте, Анастасия! Хочу записаться на вебинар «Родительское письмо Деду Морозу» ${selectedDate}. Подскажите, пожалуйста, как оплатить участие.`;
const updateTelegramLink = () => {
  telegramSignup.href = `https://t.me/Pomogay_beregno_Anastasia?text=${encodeURIComponent(signupMessage())}`;
};
updateTelegramLink();
dates.forEach(input => input.addEventListener('change', () => {
  selectedDate = input.value;
  selectedLabel.textContent = `Вы выбрали: ${selectedDate}`;
  copyStatus.textContent = '';
  updateTelegramLink();
}));
copyButton.addEventListener('click', async () => {
  const message = signupMessage();
  try {
    await navigator.clipboard.writeText(message);
    copyStatus.textContent = 'Скопировано! Вставьте сообщение в переписку.';
  } catch {
    copyStatus.textContent = message;
  }
});
