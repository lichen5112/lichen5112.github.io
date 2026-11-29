// Template base: https://github.com/luost26/academic-homepage
$(function () {
    $('[data-toggle="tooltip"]').tooltip();

    // 点击论文框架图或期刊封面查看大图
    $(document).on('click', '.zoomable-figure', function () {
        var src = $(this).attr('src');
        var caption = $(this).data('caption') || $(this).attr('alt') || '配图预览';
        $('#figureLightboxImg').attr('src', src).attr('alt', caption);
        $('#figureLightboxCaption').text(caption);
        $('#figureLightboxModal').modal('show');
    });

    // 移动端点击导航后自动收起折叠菜单
    $('.navbar-nav .nav-link').on('click', function () {
        if ($('.navbar-toggler').is(':visible')) {
            $('#navbarResponsive').collapse('hide');
        }
    });

    // 首页滚动时同步高亮顶部锚点导航
    var anchorLinks = document.querySelectorAll('.navbar a[data-nav-anchor]');
    if (anchorLinks.length > 0 && document.getElementById('about')) {
        var sectionIds = Array.prototype.map.call(anchorLinks, function (a) {
            return a.getAttribute('data-nav-anchor');
        });
        function syncNavHighlight() {
            var scrollPos = window.scrollY + 120;
            var currentId = sectionIds[0];
            for (var i = 0; i < sectionIds.length; i++) {
                var sec = document.getElementById(sectionIds[i]);
                if (sec && sec.offsetTop <= scrollPos) {
                    currentId = sectionIds[i];
                }
            }
            anchorLinks.forEach(function (a) {
                var li = a.parentElement;
                if (a.getAttribute('data-nav-anchor') === currentId) {
                    li.classList.add('active');
                } else {
                    li.classList.remove('active');
                }
            });
        }
        window.addEventListener('scroll', syncNavHighlight, { passive: true });
        syncNavHighlight();
    }
});
