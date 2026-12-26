// Use browser history when the previous page is on this site;
// otherwise fall back to the link's href (home or the writings index).
document.querySelectorAll('a[data-back]').forEach(function (link) {
    link.addEventListener('click', function (event) {
        if (
            event.defaultPrevented ||
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
        ) {
            return;
        }

        var sameSiteReferrer = false;
        if (document.referrer) {
            try {
                sameSiteReferrer =
                    new URL(document.referrer).origin === window.location.origin;
            } catch (err) {
                sameSiteReferrer = false;
            }
        }

        if (sameSiteReferrer && window.history.length > 1) {
            event.preventDefault();
            window.history.back();
        }
    });
});
