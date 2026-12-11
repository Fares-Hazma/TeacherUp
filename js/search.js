$(document).ready(function () {
    $('#teacherSearchForm').on('submit', function (e) {
        e.preventDefault();

        const searchValue = $('#teacherSearchInput').val().trim();

        if (searchValue === '') {
            $('#teacherSearchInput').focus();
            return;
        }

        window.location.href =
            'pages/search-teachers.html?q=' + encodeURIComponent(searchValue);
    });
});