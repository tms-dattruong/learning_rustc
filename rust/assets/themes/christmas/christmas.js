/* Chủ đề Giáng sinh: tạo người tuyết và lớp tuyết rơi (chạy bằng CSS, chỉ ở hai lề).
   Bông tuyết lấy từ crates.io (github.com/rust-lang/crates.io, MIT OR Apache-2.0). */
(function christmas() {
  if (!document.querySelector('main') || !document.getElementById('rb-progress')) return;
  var man = document.createElement('div'); man.id = 'rb-snowman'; document.body.appendChild(man);
  var snow = document.createElement('div'); snow.id = 'rb-snow'; snow.setAttribute('aria-hidden', 'true');
  snow.innerHTML = '<i class="far"></i><i class="near"></i>';
  document.body.appendChild(snow);
})();
