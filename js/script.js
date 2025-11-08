// script.js - filter, search, modal (jQuery)
$(document).ready(function() {
  function filterAndSearch(category, keyword) {
    keyword = (keyword || '').toLowerCase();
    $('#newsGrid > [data-category]').each(function() {
      const cardCat = $(this).attr('data-category') || '';
      const title = $(this).find('.card-title').text().toLowerCase();
      const categoryMatch = (category === 'all') || (cardCat === category);
      const keywordMatch = (keyword === '') || (title.indexOf(keyword) !== -1);
      if (categoryMatch && keywordMatch) { $(this).show(); } else { $(this).hide(); }
    });
  }

  $('#categorySelect').on('change', function() {
    filterAndSearch($(this).val(), $('#searchInput').val().trim());
  });

  $('#searchInput').on('input', function() {
    filterAndSearch($('#categorySelect').val(), $(this).val().trim());
  });

  $('.read-more').on('click', function() {
    const title = $(this).data('title') || '';
    const image = $(this).data('image') || '';
    const content = $(this).data('content') || 'Belum ada isi lengkap untuk berita ini.';
    $('#modalTitle').text(title);
    $('#modalImage').attr('src', image);
    $('#modalContent').html('<p>' + content + '</p>');
    const modalEl = document.getElementById('readModal');
    const modal = new bootstrap.Modal(modalEl);
    modal.show();
  });

  // initial show all
  filterAndSearch('all', '');
});
