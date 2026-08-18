// ==UserScript==
// @name         ai korean translation
// @namespace    http://tampermonkey.net
// @version      2026-08-18
// @description  ai korean translation
// @author       seunguk shin
// @match        *://*/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=google.com
// @run-at       document-end
// @updateURL    https://raw.githubusercontent.com/seungukshin/user-scripts/refs/heads/master/ai-korean-translation.user.js
// @downloadURL  https://raw.githubusercontent.com/seungukshin/user-scripts/refs/heads/master/ai-korean-translation.user.js
// ==/UserScript==

(function() {
    'use strict';

    const menu = document.createElement('div');
    menu.innerHTML = '🔤 Translate';
    Object.assign(menu.style, {
        position: 'fixed',
        display: 'none',
        zIndex: '10000',
        background: '#333',
        color: '#fff',
        padding: '5px 10px',
        borderRadius: '5px',
        cursor: 'pointer',
        fontSize: '14px',
        boxShadow: '0 2px 5px rgba(0,0,0,0.3)',
        pointerEvents: 'auto',
        userSelect: 'none', // prevents the menu text itself from being selected
        webkitUserSelect: 'none'
    });
    document.body.appendChild(menu);

    menu.onclick = () => {
        const text = window.getSelection().toString() + ' 번역';
        const base = "https://www.google.com/search?q=";
        const link = base + encodeURIComponent(text);
        window.open(link);
        menu.style.display = 'none';
    };

    document.addEventListener('selectionchange', () => {
        const selection = window.getSelection();
        const text = selection.toString().trim();

        if (text && selection.rangeCount > 0) {
            const range = selection.getRangeAt(0);
            const rect = range.getBoundingClientRect();

            // position menu above the selection
            menu.style.left = `${rect.left + (rect.width / 2) - 30}px`;
            menu.style.top = `${rect.top - 40}px`;
            menu.style.display = 'block';
        } else {
            menu.style.display = 'none';
        }
    });

    if (window.location.href.includes("google.com")) {
        let element = document.querySelector('textarea[aria-label="Search"]');
        if (element && element.value.includes('번역')) {
            const xpath = "//*[contains(text(), 'AI Mode')]";
            const el = document.evaluate(xpath, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE,null).singleNodeValue;
            el?.click();
        }
    }
})();
