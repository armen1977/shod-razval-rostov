document.addEventListener('DOMContentLoaded', () => {
  // Калькулятор стоимости
  const carBtns = document.querySelectorAll('#carTypeGroup .seg-btn');
  const taskBtns = document.querySelectorAll('#taskTypeGroup .seg-btn');
  const priceEl = document.getElementById('calcPrice');
  const timeEl = document.getElementById('calcTime');
  const noteEl = document.getElementById('calcNote');

  let mult = 1;
  let base = 1500;

  function updateCalc() {
    let total = base;
    if (base === 1500) {
      if (mult === 1.2) total = 2500;
      else if (mult === 1.35) total = 3500;
    } else {
      total = Math.round((base * mult) / 100) * 100;
    }
    priceEl.textContent = `от ${total.toLocaleString('ru-RU')} ₽`;
  }

  carBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      carBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      mult = parseFloat(btn.dataset.mult || '1');
      updateCalc();
    });
  });

  taskBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      taskBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      base = parseInt(btn.dataset.base || '1500', 10);
      timeEl.textContent = btn.dataset.time || '15–20 минут';
      noteEl.textContent = btn.dataset.note || '';
      updateCalc();
    });
  });

  // FAQ аккордеон
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
});
