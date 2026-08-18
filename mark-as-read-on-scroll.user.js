// ==UserScript==
// @name         mark as read on scroll
// @namespace    http://tampermonkey.net
// @version      2026-08-18
// @description  mark as read on scroll in inoreader
// @author       seunguk shin
// @match        https://www.inoreader.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=inoreader.com
// @updateURL    https://raw.githubusercontent.com/seungukshin/user-scripts/refs/heads/master/mark-as-read-on-scroll.user.js
// @downloadURL  https://raw.githubusercontent.com/seungukshin/user-scripts/refs/heads/master/mark-as-read-on-scroll.user.js
// ==/UserScript==

(function() {
    'use strict';

    const ARTICLE_SELECTOR = '.article_unreaded';

    // set up the intersection observer
    const observerOptions = {
        root: null, // uses the browser viewport
        rootMargin: '-1px 0px 0px 0px',
        threshold: 0
    };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting && entry.boundingClientRect.top < 0) {
                mark_read(entry.target.getAttribute('data-aid'))
                console.log('inireader: marked as read:', entry.target);
            }
        });
    }, observerOptions);

    // watch for existing and newly added articles
    function observeArticles() {
        const articles = document.querySelectorAll(ARTICLE_SELECTOR);
        articles.forEach(article => {
            if (!article.dataset.observed) {
                observer.observe(article);
                article.dataset.observed = 'true';
            }
        });
    }

    // initial run
    observeArticles();

    // monitor the page for dynamically loaded articles (infinite scroll)
    const mutationObserver = new MutationObserver(() => {
        observeArticles();
    });

    mutationObserver.observe(document.body, {
        childList: true,
        subtree: true
    });
})();
