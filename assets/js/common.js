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

    // 国际期刊审稿人分页墙（每页 6 本）
    document.querySelectorAll('.reviewer-pager-wrap').forEach(function (wrap) {
        var pageSize = parseInt(wrap.getAttribute('data-page-size') || '6', 10);
        var items = Array.prototype.slice.call(wrap.querySelectorAll('.reviewer-cover-item'));
        var totalPages = Math.ceil(items.length / pageSize);
        var controls = wrap.querySelector('.reviewer-pager-controls');
        if (totalPages <= 1) {
            if (controls) controls.classList.add('d-none');
            items.forEach(function (el) { el.classList.remove('d-none'); });
            return;
        }
        var currentPage = 1;
        var prevBtn = wrap.querySelector('.reviewer-prev');
        var nextBtn = wrap.querySelector('.reviewer-next');
        var numsBox = wrap.querySelector('.reviewer-page-nums');

        var pageBtns = [];
        if (numsBox) {
            numsBox.innerHTML = '';
            for (var p = 1; p <= totalPages; p++) {
                (function (pageNum) {
                    var b = document.createElement('button');
                    b.type = 'button';
                    b.className = 'reviewer-page-btn';
                    b.textContent = String(pageNum);
                    b.setAttribute('aria-label', 'Page ' + pageNum);
                    b.addEventListener('click', function () {
                        renderPage(pageNum);
                    });
                    numsBox.appendChild(b);
                    pageBtns.push(b);
                })(p);
            }
        }

        function renderPage(page) {
            currentPage = Math.max(1, Math.min(totalPages, page));
            var start = (currentPage - 1) * pageSize;
            var end = start + pageSize;
            items.forEach(function (el, idx) {
                if (idx >= start && idx < end) {
                    el.classList.remove('d-none');
                } else {
                    el.classList.add('d-none');
                }
            });
            if (prevBtn) prevBtn.disabled = currentPage <= 1;
            if (nextBtn) nextBtn.disabled = currentPage >= totalPages;
            pageBtns.forEach(function (b, idx) {
                if (idx + 1 === currentPage) {
                    b.classList.add('active');
                    b.setAttribute('aria-current', 'page');
                } else {
                    b.classList.remove('active');
                    b.removeAttribute('aria-current');
                }
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', function () {
                if (currentPage > 1) renderPage(currentPage - 1);
            });
        }
        if (nextBtn) {
            nextBtn.addEventListener('click', function () {
                if (currentPage < totalPages) renderPage(currentPage + 1);
            });
        }

        renderPage(1);
    });
});
