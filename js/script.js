// Vanilla JS: demo form handling (connect to your backend here)
document.querySelectorAll('#bookForm, #news').forEach(function (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    form.querySelector('.msg').textContent = 'Thank you! (Demo: nothing is sent yet.)';
    form.reset();
  });
});

$(function () {
  // Close the mobile menu after tapping a link
  $('#menu a').on('click', function () {
    var el = document.getElementById('menu');
    if ($(el).hasClass('show')) bootstrap.Collapse.getOrCreateInstance(el).hide();
  });

  // Highlight the current section in the menu
  function spy() {
    var current = 'home';
    $('header[id], section[id], footer[id]').each(function () {
      if ($(window).scrollTop() >= $(this).offset().top - 120) current = this.id;
    });
    if ($(window).scrollTop() + $(window).height() >= $(document).height() - 5) current = 'contact';
    $('.nav-link').removeClass('active').filter('[href="#' + current + '"]').addClass('active');
  }
  $(window).on('scroll', spy);
  spy();

  // Preselect the chosen package
  $('#book').on('show.bs.modal', function (e) {
    $('#plan').val($(e.relatedTarget).data('plan') || '');
    $(this).find('.msg').text('');
  });

  // Gallery lightbox
  var index = 1;
  function show(i) {
    index = (i + 5) % 6 + 1;
    $('#big').attr('src', $('.shot[data-i="' + index + '"] img').attr('src'));
  }
  function open(i) {
    show(i);
    bootstrap.Modal.getOrCreateInstance('#view').show();
  }
  $('.shot').on('click', function () { open($(this).data('i')); });
  $('#more').on('click', function () { open(1); });
  $('[data-step]').on('click', function () { show(index + Number($(this).data('step'))); });
});
