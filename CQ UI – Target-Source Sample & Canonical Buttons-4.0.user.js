// ==UserScript==
// @name         CQ UI – Target/Source Sample & Canonical Buttons
// @namespace    http://tampermonkey.net/
// @version      4.0
// @description  Adds Sample & Canonical buttons under Target and Source ASIN sections
// @match        https://darwin-corrections.amazon.com/*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const SAMPLE_URL = "https://image-gallery.prod.item-matrix.aft.amazon.dev/sampleItemImages";
    const CANONICAL_URL = "https://image-gallery.prod.item-matrix.aft.amazon.dev/canonicalImages";

    // Create button
    function makeButton(label, url, id) {
        const btn = document.createElement("button");
        btn.id = id;
        btn.innerText = label;
        btn.style.marginLeft = "6px";
        btn.style.marginTop = "4px";
        btn.style.padding = "4px 10px";
        btn.style.background = "#0073bb";
        btn.style.color = "white";
        btn.style.border = "none";
        btn.style.borderRadius = "4px";
        btn.style.cursor = "pointer";
        btn.onclick = () => window.open(url, "_blank");
        return btn;
    }

    function inject() {
        // Find all ASIN title blocks
        const asinTitles = Array.from(document.querySelectorAll("a"))
            .filter(a => a.href.includes("/dp/") || a.textContent.match(/^B0[A-Z0-9]{8}/));

        if (asinTitles.length < 2) return; // not loaded yet

        const targetASIN = asinTitles[0];
        const sourceASIN = asinTitles[1];

        // Inject for TARGET
        if (!document.getElementById("sampleTarget")) {
            const div = document.createElement("div");
            div.appendChild(makeButton("Sample", SAMPLE_URL, "sampleTarget"));
            div.appendChild(makeButton("Canonical", CANONICAL_URL, "canonicalTarget"));
            targetASIN.parentElement.appendChild(div);
        }

        // Inject for SOURCE
        if (!document.getElementById("sampleSource")) {
            const div = document.createElement("div");
            div.appendChild(makeButton("Sample", SAMPLE_URL, "sampleSource"));
            div.appendChild(makeButton("Canonical", CANONICAL_URL, "canonicalSource"));
            sourceASIN.parentElement.appendChild(div);
        }
    }

    setInterval(inject, 1000);

})();
