const tg = window.Telegram && Telegram.WebApp;
if (tg) { tg.ready(); tg.expand(); }
const $ = id => document.getElementById(id);
let chips = 1000, bonusAt = 0;
function load() {
  try { const d = JSON.parse(localStorage.getItem('slots')); if (d) ({chips, bonusAt} = d); } catch (e) {}
}
function save() {
  try { localStorage.setItem('slots', JSON.stringify({chips, bonusAt})); } catch (e) {}
}
function show() { $('chips').textContent = chips; }
// Списывает ставку, сразу сохраняет итог, показывает его после анимации
function play(mult) {
  load();
  const bet = +$('bet').value;
  if (chips < bet) { $('msg').textContent = 'Не хватает фишек, возьми бонус в меню'; return false; }
  const win = bet * mult;
  show(); $('chips').textContent = chips - bet;
  chips += win - bet; save();
  const btns = document.querySelectorAll('button');
  btns.forEach(b => b.disabled = true);
  $('msg').textContent = 'Крутим…';
  setTimeout(() => {
    show(); btns.forEach(b => b.disabled = false);
    $('msg').textContent = win ? `Выигрыш ${win}!` : 'Мимо';
  }, 1300);
  return true;
}
load(); show();
addEventListener('pageshow', () => { load(); show(); });
