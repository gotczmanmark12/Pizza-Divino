function showMenu(menuId) {

  // összes menü eltüntetése
  document.querySelectorAll('.menu').forEach(menu => {
    menu.classList.remove('active');
  });

  // kiválasztott megjelenítése
  document.getElementById(menuId).classList.add('active');

  // gombok reset
  document.querySelectorAll('.menu-tabs button').forEach(btn => {
    btn.classList.remove('active');
  });

  // aktív gomb
  event.target.classList.add('active');
}