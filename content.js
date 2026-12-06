// Oppenantimodernism - Classic Messages
(function () {
    'use strict';
    function restoreMessages() {
        document.querySelectorAll('button.foundation-web-button span.text-truncate-end').forEach(span => {
            if (span.textContent.trim() === 'Move To Inbox') {
                span.textContent = 'Unarchive';
            }
        });
    }
    restoreMessages();
    new MutationObserver(restoreMessages).observe(document.body, {
        childList: true, subtree: true, characterData: true
    });
})();
