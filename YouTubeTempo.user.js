// ==UserScript==
// @name         YouTubeTempo - Ultimate Playback Speed Controller
// @namespace    https://github.com/hasanbeder/YouTubeTempo
// @version      2.0.0
// @author       hasanbeder
// @description  Master your YouTube experience with precision speed controls, Silence Skipper, Turbo Mode, Smart Review, EQ & Spatial Audio, Podcast Mode, Live Rewind, and Shorts/Embed support.
// @license      GPL-3.0
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAJuUlEQVR4nNRae1BU1xn/3bvvZWGBBeSxAiIBFBONKSCNilY7IuOjmqQzmSSmaWqVxGQyk2mbmrTRNmna+EfSmGlSZzppHjadjkDUTsDYGCsZkYcRjA8EI++HIOwusC92995+d4m7XLgsu0Sr/mZg7nncs993zvc+V45pkL9sTS4PdiPPYCU4JDMsk4SbCJ7ju8CineHxhYflP6n9b0VtoPnMVANLlhX9hAf/G4Zh0oS2wzYCt8sFl9sl/AxuDhgo5ArIFQqotTpvD8+jmWf4V2pOlH8g/cYE5OevieblbAUYJsdmHXFaTH0qh92KWwG1JgyR0XGjGq1OyfN8NevmiqqqjgyOnyNi4L77VyfLWflxnkSlr7dNZqddvx2gCQtHXHyyh6ShDTIUVB8v77w+5mNg/ooVOp1b3cDxXEpvR4vM5XLgdoJCqUZ84hyOZZkrjmF+0dmzn3nFQn59gs6j/ieJdurVrhb2uxCfHx+LBK0GUWolopVK2iEGHTYbWkesaLKMYMBqw0zgGnXgancrmzA7LU2jZz+irk1Cv/cEliwv3AywJf29nRgZNiFUrJszGz9KTkBBjB7hcnnAuVdsDhzvN6G8oxeVXb0IFbqIKMTOMgIcv+HUl+WHBQbYvGVrW12u0aSutiY22IWEFx/OTMMzmSmYo1FjJuhyOLG3qR0fNl6GJwTDlpSSwckVypaayvIMJndp0TqWxeGr3W2wWYeCWmBBTDT25S9EmnZmhE9ENzHy4pmLKG/vCWq+NlyPWfHJJPH8GjnDopAjzbVZh4Pa/XVpKXhrcSa0MpnkuMPDoWFoBH0OF3odDng4HnFqFQwqBebqtDCSbkxEIo2/l78IL+p0+NuFZkwH+8iQ4PA4EoO1cvJ49zqcNiYY57Rj4Xy8lJUiOVbW3YfS1m4c7Qi8i/MNkShKScLW1EToFWJ9efXudMTTqb5a93XANcgnwEk0q9Rhi2VJKXN3O+x2/XTi80T2Xfjd/LRJ/ZUDZmyprMP7Ta24MjS93+i3O3Cypx8ft3bBGB6OrHCtaDwvOgKNTjeaBs0B1yHnxiiVSp7Eholzu0YDTt6YnoLXFqSL+mweD54nuX3oP1W4ZB5GqBiwO7GtshbFtefg5DjR2AayaHq9PuD7As3k2BJY+qcMJD7GCB3eWJgl6utxjKLgyEnsp13/rii70oGiz6vJIvk38UCfCQZDNGiHp3xPECPafJV8mvXxeu490Mr9+j3kduPHJ+rQMXzjwozzJC6rj57ETxdk4vSIDe0Ol7c/Li4WnZ1dAd8NaHkKyUH9wCA+yu3V59Bssnif70pPx9atT4JlpzdgGqMexo3zIQ9XSY6bbHb85etLaLO7oM6IQvKeAmS+tx5J+emYMQM7s+eK2p909+NYp9/KFBdvw+93v4zSkn8hxmCYch1FpBr3f/wIsneuxtIDW6BNiZScZ7fbYbGYkfRCHlTGCMgjlEh/9vuYEQPZsdHICNP42oMuN35VfVY0RyYbez0vNwfHPj+CexctlFwrPCMOMuWYtKoiNch990GEpUZJzjWbLXAN+mMxdVok9KmG0BnYki629/9o64FlVGytBEXykDUiQ0BKZ8Chg6V47NFHJq01UNOOwXq/LKuitcj9qzQTHFkky1fdor7ElZkImYGlBvExH27vRiDIyDOzrAx7Xn8Ne996AwrKqq5DiJtOP3cI5gtXfX1KOokcYkJKnHqONYnahvxkhMSAgpRyjtavbHYhPOgfnDRP2HkxE2PLPfjAZnz674NISIj3jXGknLVPlYqY8IrTvocmMdF7qhWeYaevrVkQM6XySzKQHRMFdhxxzVY7QoHA2Lx5WTh+7Cjy8nIRMhMUP1mq/SfO0sboU2IQNAPz9BGi9qXh0HNiOeUFOgrOyshCFW//OSYxca5XzAQptmBqr8PaIj5xhUYZPANqhTjSnKi8wWJML1i8/NuX8PbeN339XiZ2lIlPghQ742m/yfSQwxStNYXPlex1TYhNlKx06BwsnE4nVKrJMjxqEqeXFCL7G+4Jk2XSFSBpBiakRwpmyvJRQAhmVvj745/24J139/n6WY0C3/vzRkQtTPT1Oc12NL9T5X95wiYyoTDQYxcrrXEGmZdgz0cokX/s8SdQXV2D8cTnvL0JkQv8FspJJ1G7vQT2TouvTztbbJk4Nyf5O5I6UE8xPsf7T2FxZDhCgbDrFy82omDlqqCJt7aKiwlRS/22nyMzPt4RTsvAECUdbXa/4obJZVgaL23GpFBSUobCovXo6emdEfER6bFQxIX52o6mQTiGbMEzIOD8hOzqyYzUSXP4cackPLvJcvzil7/Gjmefg8vl8o/R331vbhATTzIvRbyApFXi0MFcO3VIPSUDBydUCH5IJxCtEttiwWEJplLgY2BwEOs3bMKHH+2ftFZMXjKiF/mL2s5B2vltBySJV0SokfhAtqiv98tvEDIDh1s6SIz87lxOxP6Bkhsp1NXVYcWK1ThT3yA5PnSpD57RMbvoFZti6Z0XsPiVIsj1fpPrtjjQ39CJqSAzpty1S6g+S1Wg3eSEVs/yh7JZ4WFoodTv4rcJjYVCX5PJjOKnn4HVNnXJkHO4YTrXA3vXEBr3HIdtnLUZj9SNd8P4sDgkb/v7Vxion8yAULmmxB7MkuVFvGngKsyDfZKLVqxdjkURfoUyU16QVXoUNxqMUoZVn/4MsnFBm61xACce3y95iUFld0QZZmHaXHDbyTOwuj3+F6mWsz7ViBsN44oMEfHcqAcNu49gOhfqZSCQo22zDGPnucu+9rVRF76YQVF2OvSeaoHb7M/EOj+ox9CVawHeGCNaljQ7vZgKuzq7derazvkBE2qG7VCTP3iqqh599ht/d8BRMetaZSvC4iLQffACLr1fHXD3deGRVHZRdTN5ywobnA7HPT2d3+BOQsLsuVCpNXVCZa6aHniGCbqyfssh+B+VSkPeh6lhKV4soQ5GMEt3CtTacIEJhgrUpWxNZcVnFAY0R0bHunGHICo61kM0X66trDgmyA2JD/8CnYBcUIzbHQKNKrVWRjQ/T03eK/inTlSU0nOZIc7IKVU35tblZkBJN5UCjQKtRPMhoc+nuS6r/FEGfFMcXWUqlCrcbvBesybNobtivpFxmX3VMx8Dp08ftsk4tlAuY9sSjekezbdX/bcDhIvuxNlzPaxM1ubm3Gurqqp8KeMkX5Gbu8rAqpXlNJRD92awmPpxiz818AZtlFTUMG7P2oCfGoyH92MPntvFsKy3SCp8duC5BR97UG7dQlW2XUF/7DEROQWFOayH3QyWL/h/fW5DfqqVB3OCY7my6T63+R8AAAD//4X3fV8AAAAGSURBVAMAIvDmcSa7assAAAAASUVORK5CYII=
// @homepageURL  https://github.com/hasanbeder/YouTubeTempo
// @supportURL   https://github.com/hasanbeder/YouTubeTempo/issues
// @downloadURL  https://raw.githubusercontent.com/hasanbeder/YouTubeTempo/main/YouTubeTempo.user.js
// @updateURL    https://raw.githubusercontent.com/hasanbeder/YouTubeTempo/main/YouTubeTempo.meta.js
// @match        https://www.youtube.com/*
// @match        https://www.youtube-nocookie.com/*
// @grant        GM_addStyle
// @grant        GM_addValueChangeListener
// @grant        GM_deleteValue
// @grant        GM_getValue
// @grant        GM_info
// @grant        GM_listValues
// @grant        GM_removeValueChangeListener
// @grant        GM_setValue
// @grant        unsafeWindow
// @run-at       document-start
// ==/UserScript==

(function () {
  'use strict';

  /* eslint-disable */
  class PlatformContext {
   _storage=null;
   _platform=null;
   get storage() {
    if (!this._storage) {
     throw new Error("Storage adapter not registered. Call registerStorage() first.");
    }
    return this._storage;
   }
   get platform() {
    if (!this._platform) {
     throw new Error("Platform adapter not registered. Call registerPlatform() first.");
    }
    return this._platform;
   }
   registerStorage(adapter) {
    this._storage = adapter;
   }
   registerPlatform(adapter) {
    this._platform = adapter;
   }
   getPlatformAdapter() {
    return this.platform;
   }
  }

  const platformContext = new PlatformContext;

  const SPA_HISTORY_CHANGE_EVENT = "youtubetempo:history-change";

  function isEmbedPlayerPath(pathname) {
   return pathname.startsWith("/embed");
  }

  function isLiveVideoPath(pathname) {
   return pathname === "/live" || pathname.startsWith("/live/");
  }

  function isDrivableFrame(win = window) {
   return win.top === win.self || isEmbedPlayerPath(win.location.pathname);
  }

  const TIMINGS = {
   NOTIFICATION: 3e3,
   READOUT_GLIDE: 520,
   CONTROLS_WATCH: 2e3,
   AMBIENT_TICK: 1e3,
   TURBO_PRESSURE_STEP: 250,
   READOUT_ROLL: 240,
   READOUT_LIMIT: 280,
   SLIDER_TRAIL: 420,
   QUICK_TOOLS_OPEN: 350,
   QUICK_TOOLS_CLOSE: 450,
   TURBO_PROTECTION: 500,
   LONG_PRESS_DELAY: 350,
   AUDIO_THROTTLE: 50,
   CONTROLS_PENDING_LIMIT: 3e4,
   NATIVE_SPEED_MENU_WINDOW: 600,
   MUSIC_RECHECK: 400,
   DOM_PROBE_THROTTLE: 100,
   SILENCE_SKIP_POLL: 25,
   SILENCE_AUDIO_RETRY_BACKOFF: 400,
   TOAST_AUTO_DISMISS: 500,
   TOAST_FADE_OUT: 300,
   BEZEL_REMOVE_DELAY: 500,
   SPEED_BUTTON_RESET: 200,
   LIVE_REWIND_INITIAL_CHECK: 500
  };

  let cachedPolicy = null;

  let policyLookupDone = false;

  function getPolicy() {
   if (policyLookupDone) {
    return cachedPolicy;
   }
   policyLookupDone = true;
   const trustedTypes = globalThis.trustedTypes;
   if (!trustedTypes || typeof trustedTypes.createPolicy !== "function") {
    return null;
   }
   try {
    cachedPolicy = trustedTypes.createPolicy("youtubetempo-html", {
     createHTML: input => input
    });
   } catch {
    try {
     cachedPolicy = trustedTypes.getPolicy?.("youtubetempo-html") ?? null;
    } catch {
     cachedPolicy = null;
    }
   }
   return cachedPolicy;
  }

  function trustedHTML(html) {
   const policy = getPolicy();
   if (!policy) {
    return html;
   }
   try {
    return policy.createHTML(html);
   } catch {
    return "";
   }
  }

  function parseTrustedMarkup(html, mimeType = "image/svg+xml") {
   const parser = new DOMParser;
   return parser.parseFromString(trustedHTML(html), mimeType);
  }

  const SANITIZED_SVG_CACHE = new Map;

  const MAX_SANITIZED_SVG_CACHE_SIZE = 256;

  const MAX_SANITIZED_SVG_CACHE_LENGTH = 8192;

  const SVG_ALLOWED_ELEMENTS = new Set([ "g", "defs", "title", "desc", "text", "tspan", "path", "rect", "circle", "ellipse", "line", "polyline", "polygon" ]);

  const SVG_ALLOWED_ATTRIBUTES = new Set([ "xmlns", "viewBox", "preserveAspectRatio", "width", "height", "x", "y", "x1", "x2", "y1", "y2", "cx", "cy", "r", "rx", "ry", "points", "d", "fill", "fill-opacity", "fill-rule", "stroke", "stroke-width", "stroke-linecap", "stroke-linejoin", "stroke-miterlimit", "stroke-opacity", "stroke-dasharray", "stroke-dashoffset", "opacity", "transform", "font-family", "font-size", "font-weight", "letter-spacing", "text-anchor", "dominant-baseline", "style", "class", "focusable", "aria-hidden" ].map(name => name.toLowerCase()));

  function normalizeCssAttributeValue(value) {
   const stripped = value.replace(/\/\*[\s\S]*?\*\//g, "");
   let normalized = "";
   for (let i = 0; i < stripped.length; i += 1) {
    if (stripped.charCodeAt(i) > 32) {
     normalized += stripped[i];
    }
   }
   return normalized.toLowerCase();
  }

  function sanitizeHTML(html) {
   if (typeof html !== "string") return "";
   if (!html.trim().startsWith("<svg")) {
    const div = document.createElement("div");
    div.textContent = html;
    return div.innerHTML;
   }
   const cacheable = html.length <= MAX_SANITIZED_SVG_CACHE_LENGTH;
   if (cacheable) {
    const cached = SANITIZED_SVG_CACHE.get(html);
    if (cached !== void 0) {
     SANITIZED_SVG_CACHE.delete(html);
     SANITIZED_SVG_CACHE.set(html, cached);
     return cached;
    }
   }
   try {
    const doc = parseTrustedMarkup(html, "image/svg+xml");
    if (doc.querySelector("parsererror")) return "";
    const svg = doc.documentElement;
    if (svg.tagName.toLowerCase() !== "svg") return "";
    const sanitizeNode = (node, isRoot = false) => {
     const name = node.tagName?.toLowerCase();
     if (!isRoot && (!name || !SVG_ALLOWED_ELEMENTS.has(name))) {
      node.remove();
      return;
     }
     if (node.hasAttributes()) {
      const attrs = Array.from(node.attributes);
      for (const attr of attrs) {
       const name2 = attr.name.toLowerCase();
       const isAllowed = SVG_ALLOWED_ATTRIBUTES.has(name2);
       const normalizedVal = normalizeCssAttributeValue(attr.value);
       if (!isAllowed || name2.startsWith("on") || normalizedVal.includes("javascript:") || normalizedVal.includes("data:") || normalizedVal.includes("vbscript:") || name2 === "style" && (normalizedVal.includes("url(") || normalizedVal.includes("expression(") || normalizedVal.includes("@import") || normalizedVal.includes("\\"))) {
        node.removeAttribute(attr.name);
       }
      }
     }
     Array.from(node.children).forEach(child => sanitizeNode(child, false));
    };
    sanitizeNode(svg, true);
    const result = svg.outerHTML;
    if (cacheable) {
     if (SANITIZED_SVG_CACHE.size >= MAX_SANITIZED_SVG_CACHE_SIZE) {
      const firstKey = SANITIZED_SVG_CACHE.keys().next().value;
      if (firstKey !== void 0) {
       SANITIZED_SVG_CACHE.delete(firstKey);
      }
     }
     SANITIZED_SVG_CACHE.set(html, result);
    }
    return result;
   } catch {
    return "";
   }
  }

  function el(tag, attrs, children) {
   const element = document.createElement(tag);
   if (attrs) {
    for (const [key, value] of Object.entries(attrs)) {
     if (value === void 0 || value === null) {
      continue;
     }
     if (key === "className") {
      element.className = value;
     } else if (key === "text") {
      element.textContent = value;
     } else if (key === "html" || key === "innerHTML") {
      element.innerHTML = trustedHTML(sanitizeHTML(value));
     } else if (key === "style" && typeof value === "object") {
      Object.assign(element.style, value);
     } else if (key.startsWith("on") && typeof value === "function") {
      element.addEventListener(key.substring(2).toLowerCase(), value);
     } else if (key.startsWith("data-") || key.startsWith("aria-") || key === "role" || key === "for" || key === "tabindex") {
      element.setAttribute(key, value);
     } else {
      Object.assign(element, {
       [key]: value
      });
     }
    }
   }
   const kids = Array.isArray(children) ? children : children != null ? [ children ] : [];
   for (const child of kids) {
    if (child instanceof Node) {
     element.appendChild(child);
    } else if (child !== null && child !== void 0 && child !== false) {
     element.appendChild(document.createTextNode(String(child)));
    }
   }
   return element;
  }

  let domWaitThrottleMs = TIMINGS.DOM_PROBE_THROTTLE;

  let activeWaitCount = 0;

  const waitActivityListeners = new Set;

  function subscribeDomWaitActivity(listener2) {
   waitActivityListeners.add(listener2);
   return () => {
    waitActivityListeners.delete(listener2);
   };
  }

  function notifyWaitActivity(active) {
   for (const listener2 of [ ...waitActivityListeners ]) {
    try {
     listener2(active);
    } catch {}
   }
  }

  function applyDomWaitThrottleMs(intervalMs) {
   domWaitThrottleMs = typeof intervalMs === "number" && Number.isFinite(intervalMs) && intervalMs >= 0 ? intervalMs : TIMINGS.DOM_PROBE_THROTTLE;
  }

  function waitForElement(selectors, timeout = 1e4, root = document, signal, accept) {
   if (signal?.aborted) {
    return Promise.reject(new DOMException("Aborted", "AbortError"));
   }
   return new Promise((resolve, reject) => {
    const check = () => {
     for (const selector of selectors) {
      if (!accept) {
       const element = root.querySelector(selector);
       if (element) return element;
       continue;
      }
      for (const candidate of root.querySelectorAll(selector)) {
       if (accept(candidate)) return candidate;
      }
     }
     return null;
    };
    const initial = check();
    if (initial) return resolve(initial);
    let timeoutId = null;
    let probeTimer = null;
    let lastProbeAt;
    let settled = false;
    let waitTracked = false;
    const releaseWaitActivity = () => {
     if (!waitTracked) return;
     waitTracked = false;
     activeWaitCount = Math.max(0, activeWaitCount - 1);
     if (activeWaitCount === 0) {
      notifyWaitActivity(false);
     }
    };
    const cleanupWait = () => {
     if (probeTimer !== null) {
      clearTimeout(probeTimer);
      probeTimer = null;
     }
     try {
      observer.disconnect();
     } catch {}
     if (timeoutId !== null) {
      clearTimeout(timeoutId);
      timeoutId = null;
     }
     signal?.removeEventListener("abort", onAbort);
     releaseWaitActivity();
    };
    const evaluateProbe = () => {
     if (settled) return;
     const element = check();
     if (element) {
      settled = true;
      cleanupWait();
      resolve(element);
     }
    };
    const scheduleProbe = () => {
     if (settled) return;
     const now = performance.now();
     const limit = domWaitThrottleMs;
     if (lastProbeAt === void 0 || now - lastProbeAt >= limit) {
      if (probeTimer !== null) {
       clearTimeout(probeTimer);
       probeTimer = null;
      }
      evaluateProbe();
      lastProbeAt = now;
     } else if (probeTimer === null) {
      probeTimer = setTimeout(() => {
       probeTimer = null;
       evaluateProbe();
       lastProbeAt = performance.now();
      }, Math.max(0, limit - (now - lastProbeAt)));
     }
    };
    const observer = new MutationObserver(() => scheduleProbe());
    const onAbort = () => {
     if (settled) return;
     settled = true;
     cleanupWait();
     reject(new DOMException("Aborted", "AbortError"));
    };
    const targetNode = root === document ? document.body || document.documentElement : root;
    if (!targetNode) {
     reject(new Error("Element not found: " + selectors.join(", ")));
     return;
    }
    activeWaitCount += 1;
    waitTracked = true;
    if (activeWaitCount === 1) {
     notifyWaitActivity(true);
    }
    signal?.addEventListener("abort", onAbort, {
     once: true
    });
    try {
     observer.observe(targetNode, {
      childList: true,
      subtree: true
     });
    } catch (error) {
     settled = true;
     cleanupWait();
     reject(error);
     return;
    }
    timeoutId = setTimeout(() => {
     if (settled) return;
     settled = true;
     cleanupWait();
     reject(new Error("Element not found: " + selectors.join(", ")));
    }, timeout);
   });
  }

  const YOUTUBE_CONTRACT = {
   DOM: {
    PLAYER_SELECTORS: [ "#movie_player", ".html5-video-player", "ytd-player", "#ytd-player" ],
    PLAYER_CONTAINER_ID: "movie_player",
    PLAYER_CONTAINER: "#movie_player",
    PLAYER_HTML5_SELECTOR: ".html5-video-player",
    PLAYER_OUTER_CONTAINER: "#player-container",
    VIDEO_IN_PLAYER_SELECTORS: [ "video.html5-main-video", "video" ],
    VIDEO_FALLBACK_SELECTORS: [ "video.html5-main-video", "#movie_player video", ".html5-main-video" ],
    CONTROLS_CLASSIC: ".ytp-chrome-bottom .ytp-right-controls, .ytp-chrome-controls .ytp-right-controls, #movie_player .ytp-right-controls",
    CONTROLS_FALLBACKS: [ ".ytp-right-controls", ".ytp-chrome-bottom", "#movie_player .ytp-chrome-controls .ytp-right-controls", "player-bottom-controls .player-controls-bottom-right", ".player-controls-bottom-right" ],
    PENDING_CONTROLS: [ "#player-controls", "player-bottom-controls" ],
    CHROME_CONTROLS: ".ytp-chrome-bottom, .ytp-chrome-controls",
    TIME_DISPLAY: ".ytp-time-display",
    DURATION_DISPLAY: ".ytp-time-duration, .ytwPlayerTimeDisplayTimeDuration",
    PROGRESS_BAR_CLASSIC: ".ytp-progress-bar-container",
    PROGRESS_BAR_NEW_GEN: "yt-progress-bar, .ytPlayerProgressBarHost",
    PROGRESS_BAR_ALTERNATIVES: [ ".ytp-progress-bar", "yt-progress-bar", ".ytp-progress-bar-container" ],
    PROGRESS_BAR: ".ytp-progress-bar",
    CAPTION_WINDOW_ALTERNATIVES: [ ".ytp-caption-window-container", ".caption-window", ".ytp-caption-window-bottom", ".ytp-caption-window-top", ".ytp-caption-window-rollup" ],
    SETTINGS_MENU: ".ytp-settings-menu",
    SETTINGS_BUTTON: ".ytp-settings-button",
    WATCH_CONTAINER: "#page-manager ytd-watch-flexy, #page-manager ytd-watch-grid",
    WATCH_FLEXY: "ytd-watch-flexy, ytd-watch-grid",
    VISIBLE_WATCH_FLEXY: "ytd-watch-flexy:not([hidden]), ytd-watch-grid:not([hidden])",
    MINIPLAYER: "ytd-miniplayer",
    BUTTON_COMPAT_CLASS: "ytp-button",
    BIG_MODE_CLASS: "ytp-big-mode",
    EMBED: {
     CONTROLS_HOST_ID: "player-controls",
     CONTROLS_HOST_SELECTOR: "#player-controls",
     BOTTOM_CONTROLS: "player-bottom-controls, .player-controls-bottom",
     TIME_DISPLAY_PILL: ".ytwPlayerTimeDisplayPill"
    },
    EXCLUDED_PLAYER_ANCESTORS: "ytd-watch-flexy[hidden], ytd-watch-grid[hidden], ytd-browse[hidden], ytd-miniplayer[hidden], ytd-video-preview, #inline-preview-player, ytd-inline-playback-renderer",
    SHORTS: {
     ROOT: "ytd-shorts",
     REEL_RENDERER: "ytd-reel-video-renderer, ytd-reel-video-renderer-cow",
     ACTIVE_REEL_CONTROLS: "ytd-reel-video-renderer[is-active] #right-controls, ytd-reel-video-renderer[show-player-controls] #right-controls, ytd-reel-video-renderer-cow[is-active] #right-controls, ytd-reel-video-renderer-cow[show-player-controls] #right-controls, ytd-reel-video-renderer-cow #right-controls",
     PLAYERS: "ytd-shorts #shorts-player, ytd-shorts ytd-reel-video-renderer .html5-video-player, ytd-shorts ytd-reel-video-renderer-cow .html5-video-player",
     RIGHT_CONTROLS: "#right-controls",
     NEXT_BUTTON: "ytd-shorts #navigation-button-down button",
     EXPANDED_ENGAGEMENT_PANEL: 'ytd-shorts ytd-engagement-panel-section-list-renderer[visibility="ENGAGEMENT_PANEL_VISIBILITY_EXPANDED"]',
     AUTO_NEXT_SUPPRESSED_ACTIVE_ANCESTORS: '[role="textbox"], [role="searchbox"], [role="combobox"], [role="menu"], [role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"], [role="listbox"], [role="dialog"], [role="alertdialog"], tp-yt-paper-dialog:not([aria-hidden="true"]), .ytp-settings-menu',
     INTERACTIVE_CONTAINERS: [ "ytd-shorts #shorts-player", "ytd-shorts ytd-shorts-player-controls", "ytd-shorts #actions", "ytd-shorts reel-action-bar-view-model", "ytd-shorts .ytReelPlayerOverlayViewModelActionsContainer", "ytd-shorts ytd-reel-player-overlay-renderer #actions", "ytd-shorts ytd-reel-player-overlay-renderer-cow #actions", "ytd-shorts #navigation-button-up", "ytd-shorts #navigation-button-down", "ytd-shorts .navigation-container", "ytd-shorts ytd-engagement-panel-section-list-renderer" ]
    },
    ADS: {
     PLAYER_CLASSES: [ "ad-showing", "ad-interrupting", "playing-ad" ],
     OVERLAY: ".ytp-ad-player-overlay",
     SKIP_BUTTON: ".ytp-ad-skip-button",
     PREVIEW: ".ytp-ad-preview-container",
     SHORTS_AD_ATTRS: '[is-ad], [data-is-ad="true"]'
    },
    LIVE: {
     INDICATOR: ".ytp-live",
     BADGE: '[data-is-live="true"]',
     ONLY_CLASS: "ytp-live-only",
     PROGRESS_CLASS: "ytp-live-progress",
     BADGE_CLASS: "ytp-live-badge",
     BADGE_BUTTON: ".ytp-live-badge",
     SCRUBBER: ".ytp-scrubber-container"
    },
    NATIVE_SPEED_MENU: {
     SETTINGS_MENU: ".ytp-settings-menu",
     SETTINGS_PANEL: ".ytp-panel",
     SPEED_PANEL: '[class*="ytp-variable-speed-panel"], .ytp-speedslider',
     SHORTS_POPUP: "tp-yt-iron-dropdown, ytd-menu-popup-renderer, yt-sheet-view-model, tp-yt-paper-listbox, yt-list-view-model",
     SHORTS_MENU_ITEM: '[role="menuitemradio"], [role="menuitem"], ytd-menu-service-item-renderer, ytd-menu-navigation-item-renderer, yt-list-item-view-model, tp-yt-paper-item',
     EMBED_POPUP: '.ytSpecBottomSheetLayoutHost, ytm-bottom-sheet-renderer, [role="menu"], [role="dialog"]',
     EMBED_MENU_ITEM: '[role="menuitemradio"], [role="menuitem"], [role="option"], [role="button"], yt-list-item-view-model, ytm-menu-item, button'
    },
    TURBO_EXCLUDED_TARGETS: '.ytp-chrome-bottom, .ytp-chrome-top, .ytp-settings-menu, player-bottom-controls, player-top-controls, .player-controls-bottom, yt-progress-bar, .ytPlayerProgressBarHost, ytd-shorts-player-controls, volume-controls, .caption-window, .ytp-caption-window-container, .ytp-ce-element, .ytSpecBottomSheetLayoutHost, ytm-bottom-sheet-renderer, [role="menu"], [role="slider"], [role="dialog"], button, a, input, [role="button"]',
    IGNORED_SHORTCUT_ANCESTORS: '[role="textbox"], [role="searchbox"], [role="combobox"], [role="slider"], [role="menu"], [role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"], [role="listbox"], [role="dialog"], [role="alertdialog"], tp-yt-paper-dialog:not([aria-hidden="true"]), .ytp-settings-menu'
   },
   EVENTS: {
    NAVIGATE_FINISH: "yt-navigate-finish",
    PAGE_DATA_UPDATED: "yt-page-data-updated",
    QUALITY_CHANGE: "onPlaybackQualityChange"
   },
   PLAYER_API: {
    READ_METHODS: [ "getVideoData", "getPlayerResponse", "getPlayerState", "getProgressState", "getPlaybackRate", "getAvailablePlaybackRates", "getAvailableQualityLevels", "getPlaybackQuality" ],
    MUTATOR_METHODS: [ "setPlaybackRate", "setPlaybackQuality", "setPlaybackQualityRange", "setMinimalDvrMode" ]
   },
   HOST_STORAGE: {
    QUALITY_MEMORY_KEY: "yt-player-quality",
    CODEC_CACHE_KEYS: [ "yt-player-headers-readable", "yt-player-bandwidth", "yt-player-quality-levels" ]
   },
   ROUTES: {
    WATCH: "/watch",
    SHORTS: "/shorts",
    LIVE: "/live",
    EMBED: "/embed",
    EMBED_PLAYLIST: "/embed/videoseries"
   }
  };

  function isShortsPage() {
   return location.pathname === YOUTUBE_CONTRACT.ROUTES.SHORTS || location.pathname.startsWith(`${YOUTUBE_CONTRACT.ROUTES.SHORTS}/`);
  }

  const SHORTS_CONTROLS_CLASS = "youtubetempo-shorts-controls";

  function getShortsPlayer(doc = document) {
   const players = doc.querySelectorAll(YOUTUBE_CONTRACT.DOM.SHORTS.PLAYERS);
   const vw = doc.defaultView?.innerWidth || innerWidth;
   const vh = doc.defaultView?.innerHeight || innerHeight;
   let active = null;
   let largestArea = 0;
   for (const player of players) {
    if (player.closest('[hidden], [aria-hidden="true"]') || !player.querySelector("video")) continue;
    const rect = player.getBoundingClientRect();
    const width = Math.max(0, Math.min(rect.right, vw) - Math.max(rect.left, 0));
    const height = Math.max(0, Math.min(rect.bottom, vh) - Math.max(rect.top, 0));
    const area = width * height;
    if (area > largestArea) {
     active = player;
     largestArea = area;
    }
   }
   return active;
  }

  function getShortsNativeControls(player) {
   if (!player) return null;
   const renderer = player.closest(YOUTUBE_CONTRACT.DOM.SHORTS.REEL_RENDERER);
   if (renderer) {
    for (const candidate of renderer.querySelectorAll(YOUTUBE_CONTRACT.DOM.SHORTS.RIGHT_CONTROLS)) {
     if (!candidate.closest('[hidden], [aria-hidden="true"]')) {
      return candidate;
     }
    }
   }
   const shorts = player.closest(YOUTUBE_CONTRACT.DOM.SHORTS.ROOT) ?? document.querySelector(YOUTUBE_CONTRACT.DOM.SHORTS.ROOT);
   if (!shorts) return null;
   const activeInReel = shorts.querySelector(YOUTUBE_CONTRACT.DOM.SHORTS.ACTIVE_REEL_CONTROLS);
   if (activeInReel && !activeInReel.closest('[hidden], [aria-hidden="true"]')) {
    return activeInReel;
   }
   const candidates = shorts.querySelectorAll(YOUTUBE_CONTRACT.DOM.SHORTS.RIGHT_CONTROLS);
   const vw = window.innerWidth || document.documentElement.clientWidth;
   const vh = window.innerHeight || document.documentElement.clientHeight;
   let best = null;
   let bestVisibleArea = 0;
   let bestRawArea = -1;
   for (const candidate of candidates) {
    if (candidate.closest('[hidden], [aria-hidden="true"]')) continue;
    const rect = candidate.getBoundingClientRect();
    const rawArea = Math.max(0, rect.width) * Math.max(0, rect.height);
    const visibleWidth = Math.max(0, Math.min(rect.right, vw) - Math.max(rect.left, 0));
    const visibleHeight = Math.max(0, Math.min(rect.bottom, vh) - Math.max(rect.top, 0));
    const visibleArea = visibleWidth * visibleHeight;
    if (visibleArea > bestVisibleArea || visibleArea === bestVisibleArea && rawArea > bestRawArea) {
     best = candidate;
     bestVisibleArea = visibleArea;
     bestRawArea = rawArea;
    }
   }
   return best;
  }

  function ensureShortsControls() {
   const player = getShortsPlayer();
   if (!player) return null;
   const renderer = player.closest(YOUTUBE_CONTRACT.DOM.SHORTS.REEL_RENDERER);
   const nativeControls = getShortsNativeControls(player);
   const root = nativeControls ?? renderer ?? player;
   let controls = root.querySelector(`.${SHORTS_CONTROLS_CLASS}`) ?? player.querySelector(`.${SHORTS_CONTROLS_CLASS}`);
   if (!controls) {
    controls = document.createElement("div");
    controls.className = SHORTS_CONTROLS_CLASS;
    controls.setAttribute("role", "group");
    controls.setAttribute("aria-label", "YouTubeTempo Shorts");
   }
   const parent = nativeControls ?? player;
   controls.hidden = !nativeControls;
   controls.classList.toggle("youtubetempo-shorts-controls--native", !!nativeControls);
   if (controls.parentElement !== parent || nativeControls && parent.firstElementChild !== controls) {
    parent.prepend(controls);
   }
   return controls;
  }

  const PLAYER_BAR_MARKERS = {
   PROGRESS_CONTAINER: YOUTUBE_CONTRACT.DOM.PROGRESS_BAR_CLASSIC,
   NEW_GEN_PROGRESS_CONTAINER: YOUTUBE_CONTRACT.DOM.PROGRESS_BAR_NEW_GEN
  };

  const LIVE_PLAYER_MARKERS = {
   ONLY: YOUTUBE_CONTRACT.DOM.LIVE.ONLY_CLASS,
   PROGRESS: YOUTUBE_CONTRACT.DOM.LIVE.PROGRESS_CLASS,
   BADGE: YOUTUBE_CONTRACT.DOM.LIVE.BADGE_CLASS,
   BADGE_BUTTON: YOUTUBE_CONTRACT.DOM.LIVE.BADGE_BUTTON,
   SCRUBBER: YOUTUBE_CONTRACT.DOM.LIVE.SCRUBBER
  };

  const SELECTORS = {
   PLAYER_ALTERNATIVES: YOUTUBE_CONTRACT.DOM.PLAYER_SELECTORS,
   VIDEO_ALTERNATIVES: YOUTUBE_CONTRACT.DOM.VIDEO_FALLBACK_SELECTORS,
   CAPTION_WINDOW_ALTERNATIVES: YOUTUBE_CONTRACT.DOM.CAPTION_WINDOW_ALTERNATIVES,
   PROGRESS_BAR_ALTERNATIVES: YOUTUBE_CONTRACT.DOM.PROGRESS_BAR_ALTERNATIVES,
   PLAYER_CONTROLS: YOUTUBE_CONTRACT.DOM.CONTROLS_CLASSIC,
   TIME_DISPLAY: YOUTUBE_CONTRACT.DOM.TIME_DISPLAY,
   DURATION_DISPLAY: YOUTUBE_CONTRACT.DOM.DURATION_DISPLAY,
   LIVE_INDICATOR: YOUTUBE_CONTRACT.DOM.LIVE.INDICATOR,
   LIVE_BADGE: YOUTUBE_CONTRACT.DOM.LIVE.BADGE,
   PROGRESS_BAR: YOUTUBE_CONTRACT.DOM.PROGRESS_BAR,
   PROGRESS_CONTAINER: YOUTUBE_CONTRACT.DOM.PROGRESS_BAR_CLASSIC,
   WATCH_CONTAINER: YOUTUBE_CONTRACT.DOM.WATCH_CONTAINER,
   WATCH_FLEXY: YOUTUBE_CONTRACT.DOM.WATCH_FLEXY,
   FALLBACK_CONTROLS: YOUTUBE_CONTRACT.DOM.CONTROLS_FALLBACKS
  };

  const PENDING_CONTROLS = YOUTUBE_CONTRACT.DOM.PENDING_CONTROLS;

  const SELECTOR_GROUPS = {
   PLAYER: SELECTORS.PLAYER_ALTERNATIVES,
   VIDEO: SELECTORS.VIDEO_ALTERNATIVES,
   CONTROLS: [ SELECTORS.PLAYER_CONTROLS, ...SELECTORS.FALLBACK_CONTROLS ],
   WATCH_PAGE: [ SELECTORS.WATCH_CONTAINER, SELECTORS.WATCH_FLEXY ],
   PROGRESS: SELECTORS.PROGRESS_BAR_ALTERNATIVES,
   CAPTIONS: SELECTORS.CAPTION_WINDOW_ALTERNATIVES
  };

  const CRITICAL_SELECTOR_GROUPS = [ "PLAYER", "VIDEO", "CONTROLS", "WATCH_PAGE" ];

  function findSelectorMatch(selectors, root = document) {
   for (const selector of selectors) {
    const element = root.querySelector(selector);
    if (element) {
     return {
      element,
      selector
     };
    }
   }
   return {
    element: null,
    selector: null
   };
  }

  function querySelectorFirst(selectors, root = document) {
   return findSelectorMatch(selectors, root).element;
  }

  function describeSelectorGroup(groupKey, root = document) {
   const {element, selector} = findSelectorMatch(SELECTOR_GROUPS[groupKey], root);
   return {
    key: groupKey,
    found: !!element,
    isCritical: CRITICAL_SELECTOR_GROUPS.includes(groupKey),
    matchedSelector: selector,
    selectors: SELECTOR_GROUPS[groupKey]
   };
  }

  const EXCLUDED_PLAYER_ANCESTOR_SELECTOR = YOUTUBE_CONTRACT.DOM.EXCLUDED_PLAYER_ANCESTORS;

  function isExcludedPlayerElement(element) {
   return Boolean(element?.closest?.(EXCLUDED_PLAYER_ANCESTOR_SELECTOR));
  }

  function queryVisibleSelectorFirst(selectors, root = document) {
   for (const selector of selectors) {
    for (const candidate of root.querySelectorAll(selector)) {
     if (!isExcludedPlayerElement(candidate)) {
      return candidate;
     }
    }
   }
   return null;
  }

  function getPlayerElement() {
   if (isShortsPage()) return getShortsPlayer();
   for (const s of SELECTOR_GROUPS.PLAYER) {
    for (const candidate of document.querySelectorAll(s)) {
     const el2 = candidate;
     if (typeof el2.getVideoData === "function" && !isExcludedPlayerElement(el2)) {
      return el2;
     }
    }
   }
   return queryVisibleSelectorFirst(SELECTOR_GROUPS.PLAYER);
  }

  const VIDEO_SELECTORS_WITHIN_PLAYER = YOUTUBE_CONTRACT.DOM.VIDEO_IN_PLAYER_SELECTORS;

  function getVideoElement() {
   if (isShortsPage()) return getShortsPlayer()?.querySelector("video") ?? null;
   const player = getPlayerElement();
   if (player) {
    const scoped = querySelectorFirst(VIDEO_SELECTORS_WITHIN_PLAYER, player);
    if (scoped instanceof HTMLVideoElement) {
     return scoped;
    }
   }
   return queryVisibleSelectorFirst(SELECTOR_GROUPS.VIDEO);
  }

  function waitForSelectorGroup(groupKey, timeout = 5e3, root = document, signal) {
   return waitForElement([ ...SELECTOR_GROUPS[groupKey] ], timeout, root, signal, el2 => !isExcludedPlayerElement(el2)).catch(() => signal?.aborted ? null : queryVisibleSelectorFirst(SELECTOR_GROUPS[groupKey], root));
  }

  function getPlayerInjectionTargets() {
   const player = getPlayerElement();
   const video = getVideoElement();
   const controls = isShortsPage() ? (getShortsNativeControls(player) ?? player?.closest(YOUTUBE_CONTRACT.DOM.SHORTS.REEL_RENDERER) ?? player)?.querySelector(`.${SHORTS_CONTROLS_CLASS}`) ?? null : (player ? queryVisibleSelectorFirst(SELECTOR_GROUPS.CONTROLS, player) : null) ?? queryVisibleSelectorFirst(SELECTOR_GROUPS.CONTROLS);
   const pendingEl = !controls ? queryVisibleSelectorFirst(PENDING_CONTROLS) : null;
   const controlsPending = !controls && !!pendingEl;
   const missing = [];
   if (!controls) {
    missing.push("CONTROLS");
   }
   if (!video) {
    missing.push("VIDEO");
   }
   return {
    controls,
    controlsPending,
    missing,
    player,
    ready: missing.length === 0,
    video
   };
  }

  async function waitForPlayerInjectionTargets(timeout = 5e3, signal) {
   const initialTargets = getPlayerInjectionTargets();
   if (initialTargets.ready || signal?.aborted) {
    return initialTargets;
   }
   await Promise.allSettled(initialTargets.missing.map(groupKey => waitForSelectorGroup(groupKey, timeout, document, signal)));
   if (signal?.aborted) {
    throw new DOMException("Aborted", "AbortError");
   }
   return getPlayerInjectionTargets();
  }

  function validateSelectors() {
   return CRITICAL_SELECTOR_GROUPS.map(groupKey => describeSelectorGroup(groupKey));
  }

  function checkSelectorHealth(debugMode = false) {
   const path = typeof location !== "undefined" ? location.pathname : "";
   const skipWatchPage = isShortsPage() || path === YOUTUBE_CONTRACT.ROUTES.EMBED || path.startsWith(`${YOUTUBE_CONTRACT.ROUTES.EMBED}/`);
   const results = validateSelectors().filter(r => !(skipWatchPage && r.key === "WATCH_PAGE"));
   const failures = results.filter(r => !r.found);
   const allOk = failures.length === 0;
   if (debugMode) {
    console.group("[YouTubeTempo] Selector Health Check");
    for (const r of results) {
     console.log(`${r.found ? "✅" : "❌"} ${r.key}${r.matchedSelector ? ` -> ${r.matchedSelector}` : ""}`);
    }
    console.groupEnd();
   } else if (!allOk) {
    console.warn("[YouTubeTempo] ⚠️ Selector failures detected:", failures.map(f => `${f.key} (${f.selectors.join(" | ")})`).join(", "));
    console.warn("[YouTubeTempo] YouTube DOM may have changed. Extension may not work correctly.");
   }
   return allOk;
  }

  function getSelectorReport() {
   const results = validateSelectors();
   const lines = [ "[YouTubeTempo] Selector Status:" ];
   for (const r of results) {
    lines.push(`  ${r.found ? "✅" : "❌"} ${r.key}${r.matchedSelector ? ` -> ${r.matchedSelector}` : ` (${r.selectors.join(" | ")})`}`);
   }
   const failed = results.filter(r => !r.found).length;
   lines.push(`  ─────────────────`);
   lines.push(`  ${results.length - failed}/${results.length} OK`);
   return lines.join("\n");
  }

  function getPlayerInjectionReport() {
   const readiness = getPlayerInjectionTargets();
   const lines = [ "[YouTubeTempo] Player Injection Status:" ];
   for (const groupKey of [ "PLAYER", "CONTROLS", "VIDEO" ]) {
    const result = describeSelectorGroup(groupKey);
    lines.push(`  ${result.found ? "✅" : "❌"} ${result.key}${result.matchedSelector ? ` -> ${result.matchedSelector}` : ` (${result.selectors.join(" | ")})`}`);
   }
   lines.push(`  ─────────────────`);
   lines.push(`  ${readiness.ready ? "READY" : `WAITING: ${readiness.missing.join(", ") || "UNKNOWN"}`}`);
   return lines.join("\n");
  }

  const STORAGE_PREFIX$1 = "youtubetempo-";

  const STORAGE_KEYS = {
   SHORTS_ENABLED: "shorts-enabled",
   SHORTS_AUTO_NEXT: "shorts-auto-next-enabled",
   SHORTS_SEPARATE_SPEED: "shorts-separate-speed-enabled",
   SHORTS_SPEED: "shorts-playback-rate",
   SPEED: "playback-rate",
   STEP: "speed-step",
   MIN: "min-speed",
   MAX: "max-speed",
   TURBO_ENABLED: "turbo-enabled",
   TURBO_SOUNDS: "turbo-sounds-enabled",
   TURBO_SPEED: "turbo-speed",
   REMAINING_TIME: "remaining-time-enabled",
   SC_SLOWER: "shortcut-slower",
   SC_RESET: "shortcut-reset",
   SC_FASTER: "shortcut-faster",
   SC_SMART_REVIEW: "shortcut-smart-review",
   SC_PODCAST: "shortcut-podcast",
   OVERRIDE_SC: "override-youtube-shortcuts",
   SOUNDS_CONTROL: "control-sounds-enabled",
   MONOCHROME: "monochrome-icons-enabled",
   H264: "h264-only-enabled",
   VIDEO_CODEC_MODE: "video-codec-mode",
   PERFORMANCE_MODE: "performance-mode-enabled",
   PERFORMANCE_PREV_CODEC: "performance-prev-codec-mode",
   FIXED_DEFAULT: "fixed-default-speed-enabled",
   FIXED_VAL: "fixed-default-speed-value",
   PODCAST: "podcast-mode-enabled",
   AUTO_PODCAST: "auto-podcast-enabled",
   AUTO_PODCAST_DELAY: "auto-podcast-delay",
   CUMULATIVE_SEEK: "cumulative-seek-enabled",
   SMART_REVIEW: "smart-review-enabled",
   SMART_DURATION: "smart-review-duration",
   SMART_SPEED: "smart-review-speed",
   DEBUG: "debug-mode-enabled",
   SLIDER_MODE: "use-slider-mode",
   SPEED_TRAINER: "speed-trainer-enabled",
   TRAINER_INTERVAL: "speed-trainer-interval",
   TRAINER_STEP: "speed-trainer-step",
   SOFT_SEEK: "soft-seek-enabled",
   SLIDER_WHEEL: "slider-wheel-enabled",
   BUTTON_WHEEL: "button-wheel-enabled",
   SPEED_MAGNET: "speed-magnet-enabled",
   MUSIC_NORMAL_SPEED: "music-normal-speed-enabled",
   SETTINGS_OPACITY: "settings-opacity",
   COMPACT_SETTINGS: "compact-settings-enabled",
   SETTINGS_TOOLBAR: "settings-toolbar-enabled",
   QUICK_TOOLS_HOVER: "quick-tools-hover-enabled",
   REDUCE_MOTION: "reduce-motion-enabled",
   TURBO_EFFECT: "turbo-effect-enabled",
   SPEED_TRAIL: "speed-trail-enabled",
   SILENCE_WAVE: "silence-wave-enabled",
   SEEK_TRAIL: "seek-trail-enabled",
   TURBO_PRESSURE: "turbo-pressure-enabled",
   TIME_SAVED: "time-saved-enabled",
   TIME_SAVED_CHIP: "time-saved-chip-enabled",
   TIME_SAVED_TOTAL: "time-saved-total",
   SILENCE_SKIP: "silence-skip-enabled",
   SILENCE_SKIP_SPEED: "silence-skip-speed",
   SILENCE_SENSITIVITY: "silence-sensitivity",
   SILENCE_MIN_DURATION: "silence-min-duration",
   SC_SILENCE_SKIP: "shortcut-silence-skip",
   VOCAL_CLARITY: "vocal-clarity-enabled",
   VOCAL_CLARITY_STRENGTH: "vocal-clarity-strength",
   SPEED_ADAPTIVE_CLARITY: "audio-speed-adaptive-clarity-enabled",
   AUDIO_MASTER: "audio-features-master-enabled",
   PRESERVE_PITCH: "audio-preserve-pitch",
   AUDIO_MONO: "audio-mono-enabled",
   AUDIO_BALANCE: "audio-balance-value",
   SPATIAL_MODE_LEGACY: "audio-spatial-mode-v2",
   STEREO_WIDTH: "audio-stereo-width-v2",
   STEREO_WIDTH_LEGACY: "audio-stereo-width",
   ORBIT_ENABLED: "audio-orbit-enabled",
   ORBIT_3D_ENABLED: "audio-orbit-3d-enabled",
   ORBIT_SPEED: "audio-orbit-speed",
   REVERB_LEVEL: "audio-reverb-level",
   ROOM_PRESET: "audio-room-preset-v2",
   ROOM_PRESET_LEGACY: "audio-room-preset",
   CROSSFEED_ENABLED: "audio-crossfeed-enabled",
   CROSSFEED_LEVEL: "audio-crossfeed-level",
   VOLUME_BOOST: "volume-boost-multiplier",
   NIGHT_MODE: "audio-night-mode-enabled",
   EQ_PRESET: "audio-eq-preset-v2",
   EQ_STRENGTH: "audio-eq-strength",
   SCALED_REVIEW_DURATION: "scaled-review-duration-enabled",
   EQ_PRESET_LEGACY: "eq-preset",
   SCREENSHOT_MODE: "screenshot-mode",
   QUALITY_OVERRIDE_ACTIVE: "quality-override-active",
   LIVE_REWIND: "live-rewind-enabled",
   ICON_EFFECT_STYLE: "icon-effect-style"
  };

  function storageKey(key) {
   return STORAGE_PREFIX$1 + STORAGE_KEYS[key];
  }

  const DEFAULTS = {
   SPEED_STEP: .05,
   MIN_SPEED: .25,
   MAX_SPEED: 4,
   SILENCE_SKIP_SPEED_MIN: 1.5,
   SILENCE_SKIP_SPEED_MAX: 16,
   TURBO_SPEED: 2,
   TRAINER_INTERVAL: 60,
   TRAINER_STEP: .05,
   SMART_DURATION: 5,
   SMART_SPEED: 1,
   AUTO_PODCAST_DELAY: 15,
   SC_SLOWER: "[",
   SC_RESET: "\\",
   SC_FASTER: "]",
   SC_SMART: "Backspace",
   SC_SILENCE_SKIP: "Alt+K",
   SC_PODCAST: "Alt+P",
   FIXED_START: 1,
   SILENCE_SKIP_SPEED: 2.75,
   SILENCE_SENSITIVITY: .08,
   SILENCE_MIN_DURATION: .5,
   VOCAL_CLARITY: false,
   VOCAL_CLARITY_STRENGTH: 50,
   SPEED_ADAPTIVE_CLARITY: false,
   AUDIO_MASTER: true,
   PRESERVE_PITCH: true,
   AUDIO_MONO: false,
   AUDIO_BALANCE: 0,
   STEREO_WIDTH: 0,
   ORBIT_ENABLED: false,
   ORBIT_3D_ENABLED: false,
   ORBIT_SPEED: .15,
   REVERB_LEVEL: 50,
   ROOM_PRESET: "off",
   CROSSFEED_ENABLED: false,
   CROSSFEED_LEVEL: "natural",
   EQ_STRENGTH: 100,
   VOLUME_BOOST: 1,
   NIGHT_MODE: false,
   LIVE_REWIND: false,
   ICON_EFFECT_STYLE: "lively"
  };

  const DEFAULT_AUDIO_CONFIG = {
   audioMaster: DEFAULTS.AUDIO_MASTER,
   preservePitch: DEFAULTS.PRESERVE_PITCH,
   isVocalClarityEnabled: DEFAULTS.VOCAL_CLARITY,
   vocalClarityStrength: DEFAULTS.VOCAL_CLARITY_STRENGTH,
   isSpeedAdaptiveClarityEnabled: DEFAULTS.SPEED_ADAPTIVE_CLARITY,
   audioMono: DEFAULTS.AUDIO_MONO,
   audioBalance: DEFAULTS.AUDIO_BALANCE,
   stereoWidth: DEFAULTS.STEREO_WIDTH,
   orbitEnabled: DEFAULTS.ORBIT_ENABLED,
   orbit3dEnabled: DEFAULTS.ORBIT_3D_ENABLED,
   orbitSpeed: DEFAULTS.ORBIT_SPEED,
   reverbLevel: DEFAULTS.REVERB_LEVEL,
   roomPreset: DEFAULTS.ROOM_PRESET,
   crossfeedEnabled: DEFAULTS.CROSSFEED_ENABLED,
   crossfeedLevel: DEFAULTS.CROSSFEED_LEVEL,
   eqPreset: "flat",
   eqStrength: DEFAULTS.EQ_STRENGTH,
   volumeBoost: DEFAULTS.VOLUME_BOOST
  };

  const audioConfig = {
   ...DEFAULT_AUDIO_CONFIG
  };

  const DEFAULT_INTERFACE_CONFIG = {
   isShortsEnabled: true,
   isRemainingTimeEnabled: true,
   settingsOpacity: 85,
   isCompactSettingsEnabled: false,
   isSettingsToolbarVisible: false,
   isQuickToolsHoverEnabled: true,
   isReduceMotionEnabled: false,
   isTurboEffectEnabled: true,
   isSpeedTrailEnabled: true,
   isSilenceWaveEnabled: true,
   isSeekTrailEnabled: true,
   isTurboPressureEnabled: true,
   isTimeSavedEnabled: true,
   isTimeSavedChipEnabled: true,
   timeSavedTotal: 0,
   isMonochromeIconsEnabled: false,
   useSliderMode: false,
   isSliderWheelEnabled: true,
   isButtonWheelEnabled: true,
   isNightModeEnabled: DEFAULTS.NIGHT_MODE,
   isControlSoundsEnabled: true,
   iconEffectStyle: DEFAULTS.ICON_EFFECT_STYLE
  };

  const interfaceConfig = {
   ...DEFAULT_INTERFACE_CONFIG
  };

  const DEFAULT_PLAYBACK_CONFIG = {
   isShortsAutoNextEnabled: false,
   isSeparateShortsSpeedEnabled: false,
   speedStep: DEFAULTS.SPEED_STEP,
   minSpeed: DEFAULTS.MIN_SPEED,
   maxSpeed: DEFAULTS.MAX_SPEED,
   isTurboEnabled: true,
   turboSpeed: DEFAULTS.TURBO_SPEED,
   isTurboSoundsEnabled: true,
   isFixedDefaultSpeedEnabled: false,
   fixedDefaultSpeedValue: DEFAULTS.FIXED_START,
   isSpeedMagnetEnabled: true,
   isMusicNormalSpeedEnabled: false,
   isSpeedTrainerEnabled: false,
   speedTrainerInterval: DEFAULTS.TRAINER_INTERVAL,
   speedTrainerStep: DEFAULTS.TRAINER_STEP,
   isSmartReviewEnabled: false,
   smartReviewDuration: DEFAULTS.SMART_DURATION,
   smartReviewSpeed: DEFAULTS.SMART_SPEED,
   isScaledReviewDurationEnabled: false,
   isSoftSeekEnabled: false,
   isCumulativeSeekEnabled: true,
   isLiveRewindEnabled: DEFAULTS.LIVE_REWIND,
   isPodcastModeEnabled: false,
   isAutoPodcastEnabled: false,
   autoPodcastDelay: DEFAULTS.AUTO_PODCAST_DELAY,
   isSilenceSkipEnabled: false,
   silenceSkipSpeed: DEFAULTS.SILENCE_SKIP_SPEED,
   silenceSensitivity: DEFAULTS.SILENCE_SENSITIVITY,
   silenceMinDuration: DEFAULTS.SILENCE_MIN_DURATION
  };

  const playbackConfig = {
   ...DEFAULT_PLAYBACK_CONFIG
  };

  const DEFAULT_SYSTEM_CONFIG = {
   isDebugModeEnabled: false,
   isH264OnlyEnabled: false,
   videoCodecMode: "auto",
   isPerformanceModeEnabled: false,
   screenshotMode: "file",
   shortcutSlower: DEFAULTS.SC_SLOWER,
   shortcutReset: DEFAULTS.SC_RESET,
   shortcutFaster: DEFAULTS.SC_FASTER,
   shortcutSmartReview: DEFAULTS.SC_SMART,
   shortcutSilenceSkip: DEFAULTS.SC_SILENCE_SKIP,
   shortcutPodcast: DEFAULTS.SC_PODCAST,
   overrideYouTubeShortcuts: false
  };

  const systemConfig = {
   ...DEFAULT_SYSTEM_CONFIG
  };

  function resetUserConfig() {
   Object.assign(playbackConfig, DEFAULT_PLAYBACK_CONFIG);
   Object.assign(audioConfig, DEFAULT_AUDIO_CONFIG);
   Object.assign(interfaceConfig, DEFAULT_INTERFACE_CONFIG);
   Object.assign(systemConfig, DEFAULT_SYSTEM_CONFIG);
  }

  function sk(key) {
   return STORAGE_PREFIX$1 + key;
  }

  const CONFIG = {
   defaults: {
    ...DEFAULT_PLAYBACK_CONFIG,
    ...DEFAULT_AUDIO_CONFIG,
    ...DEFAULT_INTERFACE_CONFIG,
    ...DEFAULT_SYSTEM_CONFIG
   },
   STORAGE: {
    PREFIX: STORAGE_PREFIX$1
   },
   selectors: {
    durationDisplay: SELECTORS.DURATION_DISPLAY,
    liveIndicator: SELECTORS.LIVE_INDICATOR
   },
   storageKeys: {
    isShortsEnabled: sk(STORAGE_KEYS.SHORTS_ENABLED),
    isShortsAutoNextEnabled: sk(STORAGE_KEYS.SHORTS_AUTO_NEXT),
    isSeparateShortsSpeedEnabled: sk(STORAGE_KEYS.SHORTS_SEPARATE_SPEED),
    shortsSpeed: sk(STORAGE_KEYS.SHORTS_SPEED),
    speed: sk(STORAGE_KEYS.SPEED),
    speedStep: sk(STORAGE_KEYS.STEP),
    minSpeed: sk(STORAGE_KEYS.MIN),
    maxSpeed: sk(STORAGE_KEYS.MAX),
    isTurboEnabled: sk(STORAGE_KEYS.TURBO_ENABLED),
    isTurboSoundsEnabled: sk(STORAGE_KEYS.TURBO_SOUNDS),
    turboSpeed: sk(STORAGE_KEYS.TURBO_SPEED),
    isRemainingTimeEnabled: sk(STORAGE_KEYS.REMAINING_TIME),
    settingsOpacity: sk(STORAGE_KEYS.SETTINGS_OPACITY),
    isCompactSettingsEnabled: sk(STORAGE_KEYS.COMPACT_SETTINGS),
    isSettingsToolbarVisible: sk(STORAGE_KEYS.SETTINGS_TOOLBAR),
    isQuickToolsHoverEnabled: sk(STORAGE_KEYS.QUICK_TOOLS_HOVER),
    isReduceMotionEnabled: sk(STORAGE_KEYS.REDUCE_MOTION),
    isTurboEffectEnabled: sk(STORAGE_KEYS.TURBO_EFFECT),
    isSpeedTrailEnabled: sk(STORAGE_KEYS.SPEED_TRAIL),
    isSilenceWaveEnabled: sk(STORAGE_KEYS.SILENCE_WAVE),
    isSeekTrailEnabled: sk(STORAGE_KEYS.SEEK_TRAIL),
    isTurboPressureEnabled: sk(STORAGE_KEYS.TURBO_PRESSURE),
    isTimeSavedEnabled: sk(STORAGE_KEYS.TIME_SAVED),
    isTimeSavedChipEnabled: sk(STORAGE_KEYS.TIME_SAVED_CHIP),
    timeSavedTotal: sk(STORAGE_KEYS.TIME_SAVED_TOTAL),
    shortcutSlower: sk(STORAGE_KEYS.SC_SLOWER),
    shortcutReset: sk(STORAGE_KEYS.SC_RESET),
    shortcutFaster: sk(STORAGE_KEYS.SC_FASTER),
    shortcutSmartReview: sk(STORAGE_KEYS.SC_SMART_REVIEW),
    shortcutPodcast: sk(STORAGE_KEYS.SC_PODCAST),
    overrideYouTubeShortcuts: sk(STORAGE_KEYS.OVERRIDE_SC),
    isControlSoundsEnabled: sk(STORAGE_KEYS.SOUNDS_CONTROL),
    isMonochromeIconsEnabled: sk(STORAGE_KEYS.MONOCHROME),
    iconEffectStyle: sk(STORAGE_KEYS.ICON_EFFECT_STYLE),
    isH264OnlyEnabled: sk(STORAGE_KEYS.H264),
    videoCodecMode: sk(STORAGE_KEYS.VIDEO_CODEC_MODE),
    isPerformanceModeEnabled: sk(STORAGE_KEYS.PERFORMANCE_MODE),
    PERFORMANCE_PREV_CODEC: sk(STORAGE_KEYS.PERFORMANCE_PREV_CODEC),
    isFixedDefaultSpeedEnabled: sk(STORAGE_KEYS.FIXED_DEFAULT),
    fixedDefaultSpeedValue: sk(STORAGE_KEYS.FIXED_VAL),
    isPodcastModeEnabled: sk(STORAGE_KEYS.PODCAST),
    isAutoPodcastEnabled: sk(STORAGE_KEYS.AUTO_PODCAST),
    autoPodcastDelay: sk(STORAGE_KEYS.AUTO_PODCAST_DELAY),
    isCumulativeSeekEnabled: sk(STORAGE_KEYS.CUMULATIVE_SEEK),
    isSmartReviewEnabled: sk(STORAGE_KEYS.SMART_REVIEW),
    smartReviewDuration: sk(STORAGE_KEYS.SMART_DURATION),
    smartReviewSpeed: sk(STORAGE_KEYS.SMART_SPEED),
    isScaledReviewDurationEnabled: sk(STORAGE_KEYS.SCALED_REVIEW_DURATION),
    isDebugModeEnabled: sk(STORAGE_KEYS.DEBUG),
    useSliderMode: sk(STORAGE_KEYS.SLIDER_MODE),
    isSpeedTrainerEnabled: sk(STORAGE_KEYS.SPEED_TRAINER),
    speedTrainerInterval: sk(STORAGE_KEYS.TRAINER_INTERVAL),
    speedTrainerStep: sk(STORAGE_KEYS.TRAINER_STEP),
    isSoftSeekEnabled: sk(STORAGE_KEYS.SOFT_SEEK),
    isSliderWheelEnabled: sk(STORAGE_KEYS.SLIDER_WHEEL),
    isButtonWheelEnabled: sk(STORAGE_KEYS.BUTTON_WHEEL),
    isSpeedMagnetEnabled: sk(STORAGE_KEYS.SPEED_MAGNET),
    isMusicNormalSpeedEnabled: sk(STORAGE_KEYS.MUSIC_NORMAL_SPEED),
    isSilenceSkipEnabled: sk(STORAGE_KEYS.SILENCE_SKIP),
    silenceSkipSpeed: sk(STORAGE_KEYS.SILENCE_SKIP_SPEED),
    silenceSensitivity: sk(STORAGE_KEYS.SILENCE_SENSITIVITY),
    silenceMinDuration: sk(STORAGE_KEYS.SILENCE_MIN_DURATION),
    shortcutSilenceSkip: sk(STORAGE_KEYS.SC_SILENCE_SKIP),
    isVocalClarityEnabled: sk(STORAGE_KEYS.VOCAL_CLARITY),
    vocalClarityStrength: sk(STORAGE_KEYS.VOCAL_CLARITY_STRENGTH),
    isSpeedAdaptiveClarityEnabled: sk(STORAGE_KEYS.SPEED_ADAPTIVE_CLARITY),
    audioMaster: sk(STORAGE_KEYS.AUDIO_MASTER),
    preservePitch: sk(STORAGE_KEYS.PRESERVE_PITCH),
    audioMono: sk(STORAGE_KEYS.AUDIO_MONO),
    audioBalance: sk(STORAGE_KEYS.AUDIO_BALANCE),
    stereoWidth: sk(STORAGE_KEYS.STEREO_WIDTH),
    orbitEnabled: sk(STORAGE_KEYS.ORBIT_ENABLED),
    orbit3dEnabled: sk(STORAGE_KEYS.ORBIT_3D_ENABLED),
    orbitSpeed: sk(STORAGE_KEYS.ORBIT_SPEED),
    reverbLevel: sk(STORAGE_KEYS.REVERB_LEVEL),
    roomPreset: sk(STORAGE_KEYS.ROOM_PRESET),
    crossfeedEnabled: sk(STORAGE_KEYS.CROSSFEED_ENABLED),
    crossfeedLevel: sk(STORAGE_KEYS.CROSSFEED_LEVEL),
    eqPreset: sk(STORAGE_KEYS.EQ_PRESET),
    eqStrength: sk(STORAGE_KEYS.EQ_STRENGTH),
    volumeBoost: sk(STORAGE_KEYS.VOLUME_BOOST),
    isNightModeEnabled: sk(STORAGE_KEYS.NIGHT_MODE),
    screenshotMode: sk(STORAGE_KEYS.SCREENSHOT_MODE),
    QUALITY_OVERRIDE_ACTIVE: sk(STORAGE_KEYS.QUALITY_OVERRIDE_ACTIVE),
    isLiveRewindEnabled: sk(STORAGE_KEYS.LIVE_REWIND)
   },
   ui: {
    elementWaitTimeout: 1e4,
    debounceRate: 250
   }
  };

  const DEFAULT_USER_CONFIG = {
   ...DEFAULT_PLAYBACK_CONFIG,
   ...DEFAULT_AUDIO_CONFIG,
   ...DEFAULT_INTERFACE_CONFIG,
   ...DEFAULT_SYSTEM_CONFIG
  };

  const SLICES = [ playbackConfig, audioConfig, interfaceConfig, systemConfig ];

  const SLICE_BY_KEY = (() => {
   const map = new Map;
   for (const slice of SLICES) {
    for (const key of Object.keys(slice)) {
     map.set(key, slice);
    }
   }
   return map;
  })();

  const USER_CONFIG_FIELD_KEYS = Array.from(SLICE_BY_KEY.keys());

  function readConfigField(key) {
   return SLICE_BY_KEY.get(key)?.[key];
  }

  function writeConfigField(key, value) {
   const slice = SLICE_BY_KEY.get(key);
   if (slice) {
    slice[key] = value;
   }
  }

  function classifyErrorSeverity(error) {
   if (error instanceof TypeError) return "medium";
   if (error instanceof ReferenceError) return "high";
   if (error instanceof SyntaxError) return "critical";
   if (error instanceof DOMException) return "medium";
   if (error instanceof Error) {
    if (error.message.includes("network") || error.message.includes("fetch")) return "medium";
    if (error.message.includes("quota") || error.message.includes("storage")) return "high";
   }
   return "low";
  }

  function classifyErrorCategory(error) {
   if (error instanceof DOMException) return "dom";
   if (error instanceof TypeError) {
    const msg = error.message.toLowerCase();
    if (msg.includes("storage")) return "storage";
    if (msg.includes("audio")) return "audio";
    if (msg.includes("video")) return "video";
    if (msg.includes("network") || msg.includes("fetch")) return "network";
   }
   if (error instanceof Error) {
    const msg = error.message.toLowerCase();
    if (msg.includes("playback")) return "playback";
    if (msg.includes("audio")) return "audio";
    if (msg.includes("video")) return "video";
    if (msg.includes("storage")) return "storage";
    if (msg.includes("init")) return "initialization";
   }
   return "unknown";
  }

  function getUserErrorMessage(error, category) {
   const messages = {
    storage: "Failed to save settings. Please try again.",
    dom: "UI error occurred. Please refresh the page.",
    playback: "Playback error occurred. The video may need to be reloaded.",
    network: "Network error. Please check your connection.",
    audio: "Audio processing error occurred.",
    video: "Video processing error occurred.",
    initialization: "Failed to initialize. Please refresh the page.",
    unknown: "An unexpected error occurred."
   };
   if (error instanceof Error && error.message) {
    return `${messages[category]} (${error.message})`;
   }
   return messages[category];
  }

  function logHandledError(error, ctx, severity, category) {
   const prefix = `[YouTubeTempo:${severity}:${category}]`;
   const message = `${prefix} Error in ${ctx.location}`;
   if (severity === "critical") {
    console.error(message, error, ctx.metadata);
   } else if (severity === "high") {
    console.error(message, error);
   } else if (severity === "medium") {
    console.warn(message, error);
   } else {
    console.log(message, error);
   }
  }

  function attemptErrorRecovery(error, ctx, options, logRecoveryError) {
   const maxRetries = options.maxRetries ?? 3;
   const retryDelay = options.retryDelay ?? 1e3;
   const attemptRecovery = attempt => {
    if (attempt > maxRetries) {
     options.onFinalFailure?.(error);
     return;
    }
    setTimeout(() => {
     try {
      const recoveryFn = getRecoveryFunction(ctx);
      if (recoveryFn) {
       recoveryFn();
       options.onSuccess?.();
      }
     } catch (recoveryError) {
      logRecoveryError(recoveryError, {
       ...ctx,
       location: `${ctx.location}:recovery:${attempt}`
      });
      attemptRecovery(attempt + 1);
     }
    }, retryDelay * attempt);
   };
   attemptRecovery(1);
  }

  function getRecoveryFunction(ctx) {
   switch (ctx.category) {
   case "storage":
    return () => {};

   case "dom":
    return () => {
     for (const id of [ "youtubetempo-settings-surface", "youtubetempo-overlay-surface" ]) {
      document.getElementById(id)?.remove();
     }
    };

   default:
    return null;
   }
  }

  class ErrorHandler {
   static _notifier=null;
   static errorCounts=new Map;
   static lastErrors=new Map;
   static MAX_ERRORS_PER_CONTEXT=5;
   static THROTTLE_WINDOW=6e4;
   static handle(error, context, recoveryOptions) {
    const ctx = typeof context === "string" ? {
     location: context
    } : context;
    const severity = ctx.severity ?? classifyErrorSeverity(error);
    const category = ctx.category ?? classifyErrorCategory(error);
    const errorKey = `${ctx.location}:${category}`;
    if (this.shouldThrottle(errorKey)) {
     return;
    }
    logHandledError(error, ctx, severity, category);
    if (severity === "high" || severity === "critical") {
     this.showNotification(getUserErrorMessage(error, category), severity === "critical" ? "error" : "warning");
    }
    const recovery = recoveryOptions ?? ctx.recovery;
    if (recovery?.autoRecover) {
     attemptErrorRecovery(error, {
      ...ctx,
      category,
      severity
     }, recovery, (recoveryError, recoveryCtx) => {
      logHandledError(recoveryError, recoveryCtx, "medium", "unknown");
     });
    }
   }
   static shouldThrottle(errorKey) {
    const now = Date.now();
    const count = this.errorCounts.get(errorKey) ?? 0;
    const lastTime2 = this.lastErrors.get(errorKey) ?? 0;
    if (now - lastTime2 > this.THROTTLE_WINDOW) {
     this.errorCounts.delete(errorKey);
     this.lastErrors.delete(errorKey);
     this.errorCounts.set(errorKey, 1);
     this.lastErrors.set(errorKey, now);
     return false;
    }
    this.errorCounts.set(errorKey, count + 1);
    return count >= this.MAX_ERRORS_PER_CONTEXT;
   }
   static showNotification(message, type, duration) {
    ErrorHandler._notifier?.(message, type, duration);
    if (type === "error") {
     console.error(`[YouTubeTempo] ${message}`);
    }
   }
   static wrapAsync(fn, context) {
    return async (...args) => {
     try {
      return await fn(...args);
     } catch (error) {
      ErrorHandler.handle(error, context);
      return void 0;
     }
    };
   }
   static safe(fn, context, fallback) {
    return (...args) => {
     try {
      return fn(...args);
     } catch (error) {
      ErrorHandler.handle(error, context);
      return fallback;
     }
    };
   }
   static clearThrottleState() {
    this.errorCounts.clear();
    this.lastErrors.clear();
   }
  }

  const SETTINGS_ACTIVE_TAB_STORAGE_KEY = "youtubetempo-active-tab";

  const SETTINGS_GROUP_STATE_IDS = [ "audio_eq", "audio_spatial", "advanced", "effects", "interface", "review", "shortcuts", "shorts", "time_saved", "auto_speed", "speed_basic", "speed_behavior", "turbo", "video_ads", "volume_control" ];

  function getSettingsGroupStateStorageKey(id) {
   return `youtubetempo-group-state-${id}`;
  }

  function getSettingsSubgroupStateStorageKey(id) {
   return `youtubetempo-subgroup-state-${id}`;
  }

  const RETIRED_GROUP_STATE_IDS = [ "audio_balance", "audio_vocal", "live_stream", "silence_skipper", "trainer", "video_tools" ];

  const SETTINGS_GROUP_STATE_STORAGE_KEYS = [ ...SETTINGS_GROUP_STATE_IDS, ...RETIRED_GROUP_STATE_IDS ].map(id => getSettingsGroupStateStorageKey(id));

  const SETTINGS_UI_STORAGE_KEYS = [ SETTINGS_ACTIVE_TAB_STORAGE_KEY, ...SETTINGS_GROUP_STATE_STORAGE_KEYS ];

  function resolveVideoCodecMode(mode, legacyH264Enabled) {
   if (mode === "block_av1" || mode === "h264" || mode === "auto") {
    if (mode === "auto" && legacyH264Enabled === true) {
     return "h264";
    }
    return mode;
   }
   return legacyH264Enabled === true ? "h264" : "auto";
  }

  function resolveEffectiveCodecMode(mode, legacyH264Enabled, performanceModeEnabled) {
   const resolved = resolveVideoCodecMode(mode, legacyH264Enabled);
   if (performanceModeEnabled === true && resolved === "auto") {
    return "block_av1";
   }
   return resolved;
  }

  const CODEC_CACHE_KEYS = YOUTUBE_CONTRACT.HOST_STORAGE.CODEC_CACHE_KEYS;

  function isAv1Codec(normalizedType) {
   return normalizedType.includes("av01") || normalizedType.includes("av1") || normalizedType.includes("av99");
  }

  function isHighFramerateMime(type) {
   if (!type || typeof type !== "string") return false;
   const match = type.match(/framerate\s*=\s*(\d+(?:\.\d+)?)/i);
   if (!match) return false;
   const fps = parseFloat(match[1]);
   return Number.isFinite(fps) && fps > 30;
  }

  function isHighFramerateConfig(config) {
   const fps = config?.video?.framerate;
   return typeof fps === "number" && Number.isFinite(fps) && fps > 30;
  }

  function isBlockedCodec(type, mode = "h264") {
   if (mode === "auto" || !type || typeof type !== "string") return false;
   const normalized = type.toLowerCase();
   if (isAv1Codec(normalized)) {
    return true;
   }
   if (mode === "block_av1") {
    return false;
   }
   return normalized.includes("vp8") || normalized.includes("vp9") || normalized.includes("vp09") || !normalized.startsWith("audio/") && normalized.includes("webm");
  }

  function installCodecFilter(target, warn = () => {}, shouldFilter = () => true, bridge, modeOrGetter = "h264", blockHighFpsOrGetter = false) {
   const restorers = [];
   const activeMode = () => typeof modeOrGetter === "function" ? modeOrGetter() : modeOrGetter;
   const shouldBlockHighFps = () => typeof blockHighFpsOrGetter === "function" ? blockHighFpsOrGetter() : blockHighFpsOrGetter;
   const toPage = fn => bridge ? bridge.exportFunction(fn, target) : fn;
   const safeProxy = (originalFn, blockReturnValue) => toPage(function(type) {
    try {
     if (shouldFilter() && (isBlockedCodec(type, activeMode()) || shouldBlockHighFps() && isHighFramerateMime(type))) {
      return blockReturnValue;
     }
    } catch (error) {
     warn("Codec check failed", error);
    }
    return originalFn.call(this, type);
   });
   try {
    const mediaPrototype = target.HTMLMediaElement?.prototype;
    if (mediaPrototype?.canPlayType) {
     const original = mediaPrototype.canPlayType;
     mediaPrototype.canPlayType = safeProxy(original, "");
     restorers.push(() => {
      mediaPrototype.canPlayType = original;
     });
    }
    const mediaSource = target.MediaSource;
    if (mediaSource?.isTypeSupported) {
     const original = mediaSource.isTypeSupported;
     mediaSource.isTypeSupported = safeProxy(original, false);
     restorers.push(() => {
      mediaSource.isTypeSupported = original;
     });
    }
    const capabilities = target.navigator?.mediaCapabilities;
    if (capabilities?.decodingInfo) {
     const original = capabilities.decodingInfo;
     capabilities.decodingInfo = toPage(function(config) {
      try {
       const contentType = config?.video?.contentType;
       if (shouldFilter() && (contentType && (isBlockedCodec(contentType, activeMode()) || shouldBlockHighFps() && isHighFramerateMime(contentType)) || shouldBlockHighFps() && isHighFramerateConfig(config))) {
        const unsupported = {
         supported: false,
         smooth: false,
         powerEfficient: false
        };
        return bridge ? target.Promise.resolve(bridge.cloneInto(unsupported, target)) : Promise.resolve(unsupported);
       }
      } catch (error) {
       warn("DecodingInfo check failed", error);
      }
      return original.call(this, config);
     });
     restorers.push(() => {
      capabilities.decodingInfo = original;
     });
    }
   } catch (error) {
    for (let i = restorers.length - 1; i >= 0; i -= 1) {
     try {
      restorers[i]?.();
     } catch {}
    }
    throw error;
   }
   return () => restorers.forEach(restore => restore());
  }

  class Logger {
   static prefix="[YouTubeTempo]";
   static shouldLog(level) {
    if (level >= 2) return true;
    return systemConfig.isDebugModeEnabled;
   }
   static debug(message, ...args) {
    if (this.shouldLog(0)) {
     console.log(`${this.prefix} [DEBUG] ${message}`, ...args);
    }
   }
   static info(message, ...args) {
    if (this.shouldLog(1)) {
     console.info(`${this.prefix} ${message}`, ...args);
    }
   }
   static warn(message, ...args) {
    if (this.shouldLog(2)) {
     console.warn(`${this.prefix} [WARN] ${message}`, ...args);
    }
   }
   static error(message, ...args) {
    console.error(`${this.prefix} [ERROR] ${message}`, ...args);
   }
   static log(message, ...args) {
    this.info(message, ...args);
   }
  }

  const YT_QUALITY_KEY = YOUTUBE_CONTRACT.HOST_STORAGE.QUALITY_MEMORY_KEY;

  function removeLocalStorageKeys(keys) {
   const removed = [];
   try {
    for (const key of keys) {
     if (localStorage.getItem(key) !== null) {
      localStorage.removeItem(key);
      removed.push(key);
     }
    }
   } catch {}
   return removed;
  }

  const HostStorageService = {
   readYouTubeQualityMemory() {
    try {
     return localStorage.getItem(YT_QUALITY_KEY);
    } catch {
     return null;
    }
   },
   writeYouTubeQualityMemory(rawValue) {
    try {
     localStorage.setItem(YT_QUALITY_KEY, rawValue);
    } catch {}
   },
   clearYouTubeQualityMemory(reason) {
    const removed = this.removeKeys([ YT_QUALITY_KEY ]);
    if (removed.length > 0) {
     Logger.info(reason ?? "[Quality] Cleared YouTube quality memory");
    }
   },
   clearCodecCache() {
    this.removeKeys(CODEC_CACHE_KEYS);
   },
   removeKeys(keys) {
    return removeLocalStorageKeys(keys);
   },
   removePrefixedKeys(prefix) {
    const keysToRemove = [];
    try {
     for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(prefix)) {
       keysToRemove.push(key);
      }
     }
    } catch {
     return [];
    }
    return this.removeKeys(keysToRemove);
   }
  };

  function isPageEnabled() {
   return !isShortsPage() || interfaceConfig.isShortsEnabled;
  }

  let provider = null;

  function registerPlayerApiProvider(next) {
   provider = next;
  }

  function getPlayerApiProvider() {
   return provider;
  }

  function getLiveHeadLag() {
   const player = playerElement();
   if (typeof player?.getProgressState !== "function") {
    return snapshot()?.liveHeadLag ?? null;
   }
   try {
    const progress = player.getProgressState();
    const end = progress?.seekableEnd;
    const current = progress?.current;
    return typeof end === "number" && typeof current === "number" && Number.isFinite(end) && Number.isFinite(current) ? Math.max(0, end - current) : null;
   } catch {
    return null;
   }
  }

  function hasDirectPlayerAccess() {
   const player = playerElement();
   return typeof player?.getVideoData === "function";
  }

  function snapshot() {
   if (!isPageEnabled()) return null;
   return provider?.readSnapshot() ?? null;
  }

  function playerElement() {
   if (!isPageEnabled()) return null;
   const strict = getPlayer();
   if (strict) return strict;
   if (isShortsPage()) return null;
   const moviePlayer = document.getElementById(YOUTUBE_CONTRACT.DOM.PLAYER_CONTAINER_ID);
   return moviePlayer?.closest?.(YOUTUBE_CONTRACT.DOM.EXCLUDED_PLAYER_ANCESTORS) ? null : moviePlayer;
  }

  function callMutator(method, args) {
   if (!isPageEnabled() || !provider) {
    return false;
   }
   provider.call(method, args);
   return true;
  }

  function getVideoData$1() {
   const player = playerElement();
   if (typeof player?.getVideoData === "function") {
    try {
     const data = player.getVideoData();
     return {
      videoId: data?.video_id ?? null,
      title: data?.title ?? null,
      author: data?.author ?? null,
      isLive: data?.isLive ?? false,
      isPlayable: data?.isPlayable ?? true
     };
    } catch {}
   }
   const bridged = snapshot()?.videoData;
   if (bridged) {
    return bridged;
   }
   return {
    videoId: null,
    title: null,
    author: null,
    isLive: (() => {
     const element = player;
     return element?.matches?.(YOUTUBE_CONTRACT.DOM.LIVE.INDICATOR) === true || !!element?.querySelector?.(YOUTUBE_CONTRACT.DOM.LIVE.BADGE);
    })(),
    isPlayable: true
   };
  }

  function getPlayerResponse() {
   const player = playerElement();
   if (typeof player?.getPlayerResponse === "function") {
    try {
     return player.getPlayerResponse() ?? null;
    } catch {
     return null;
    }
   }
   return snapshot()?.playerResponse ?? null;
  }

  function getPlaybackQuality() {
   const player = playerElement();
   if (typeof player?.getPlaybackQuality === "function") {
    try {
     return player.getPlaybackQuality();
    } catch {
     return null;
    }
   }
   return snapshot()?.playbackQuality ?? null;
  }

  function setMinimalDvrMode(enabled) {
   return callMutator("setMinimalDvrMode", [ enabled ]);
  }

  function setPlaybackQualityRange(min, max) {
   const player = playerElement();
   if (typeof player?.setPlaybackQualityRange === "function") {
    try {
     player.setPlaybackQualityRange(min, max);
     return true;
    } catch {
     return false;
    }
   }
   return callMutator("setPlaybackQualityRange", max === void 0 ? [ min ] : [ min, max ]);
  }

  const PLAYER_SELECTORS = YOUTUBE_CONTRACT.DOM.PLAYER_SELECTORS;

  function isWithinHiddenWatchPage$1(element) {
   return isExcludedPlayerElement(element);
  }

  function getPlayer() {
   if (isShortsPage()) return getShortsPlayer();
   for (const selector of PLAYER_SELECTORS) {
    for (const candidate of document.querySelectorAll(selector)) {
     const player = candidate;
     if (typeof player.getVideoData === "function" && !isWithinHiddenWatchPage$1(player)) {
      return player;
     }
    }
   }
   const moviePlayer = document.getElementById(YOUTUBE_CONTRACT.DOM.PLAYER_CONTAINER_ID);
   if (moviePlayer && !isWithinHiddenWatchPage$1(moviePlayer)) {
    return moviePlayer;
   }
   for (const video of document.querySelectorAll("video")) {
    const player = video.closest(YOUTUBE_CONTRACT.DOM.PLAYER_CONTAINER);
    if (player && !isWithinHiddenWatchPage$1(player)) {
     return player;
    }
   }
   return null;
  }

  function getVideoData() {
   return getVideoData$1();
  }

  function isAdPlaying() {
   const player = getPlayer();
   if (player) {
    for (const className of YOUTUBE_CONTRACT.DOM.ADS.PLAYER_CLASSES) {
     if (player.classList.contains(className)) {
      return true;
     }
    }
   }
   const adOverlay = document.querySelector(YOUTUBE_CONTRACT.DOM.ADS.OVERLAY);
   if (adOverlay && !isWithinHiddenWatchPage$1(adOverlay)) {
    return true;
   }
   const adSkip = document.querySelector(YOUTUBE_CONTRACT.DOM.ADS.SKIP_BUTTON);
   if (adSkip && !isWithinHiddenWatchPage$1(adSkip)) {
    return true;
   }
   const adPreview = (player ?? document).querySelector(YOUTUBE_CONTRACT.DOM.ADS.PREVIEW);
   if (adPreview && !isWithinHiddenWatchPage$1(adPreview) && adPreview.getBoundingClientRect().width > 0) {
    return true;
   }
   return false;
  }

  function isEmbed() {
   const path = window.location.pathname;
   return path === YOUTUBE_CONTRACT.ROUTES.EMBED || path.startsWith(`${YOUTUBE_CONTRACT.ROUTES.EMBED}/`);
  }

  function getWatchKey() {
   const queryId = new URLSearchParams(location.search).get("v");
   if (queryId) {
    return queryId;
   }
   const path = location.pathname;
   const isMiniplayer = typeof document !== "undefined" && Boolean(document.querySelector(YOUTUBE_CONTRACT.DOM.MINIPLAYER));
   if (path === YOUTUBE_CONTRACT.ROUTES.EMBED || path.startsWith(`${YOUTUBE_CONTRACT.ROUTES.EMBED}/`) || path !== YOUTUBE_CONTRACT.ROUTES.WATCH && !path.startsWith(`${YOUTUBE_CONTRACT.ROUTES.SHORTS}/`) && !path.startsWith(`${YOUTUBE_CONTRACT.ROUTES.LIVE}/`) && isMiniplayer) {
    return getVideoData()?.videoId || path;
   }
   return path;
  }

  const state = {
   currentVideoElement: null,
   settingsWrapperElement: null,
   speedIndicatorElement: null,
   speedTextNode: null,
   remainingTimeElement: null,
   settingsMenuElement: null,
   isSettingsUIVisible: false,
   activePlayerControls: null,
   playerContainer: null,
   cleanupFunctions: [],
   liveWarningShown: false,
   isTurboActive: false,
   seekOsdElement: null,
   resetButtonElement: null,
   turboOverlayElement: null,
   globalListenersAttached: false,
   lastSpeedBeforeReset: null,
   sliderElement: null,
   magnetVirtualSpeed: null,
   lastSoundTime: 0,
   lastSoundType: null,
   isUIInjecting: false,
   isSeeking: false,
   lastRenderedSpeed: null,
   isSpeedChangeTransient: false,
   isTrainerSpeedActive: false,
   isMusicSpeedActive: false,
   lastDisplayedSpeed: null,
   settingsInnerElement: null,
   isSmartReviewActive: false
  };

  const PlaybackRateInterceptor = {
   isInstalled: false,
   installedElement: null,
   originalDescriptor: null,
   userPreferredSpeed: 1,
   isInternalChange: false,
   turboProtectionActive: false,
   install(videoElement) {
    if (this.isInstalled && this.installedElement === videoElement) return;
    const previouslyInstalled = this.installedElement;
    if (this.isInstalled && previouslyInstalled) {
     this.uninstall(previouslyInstalled);
    }
    this.originalDescriptor = Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, "playbackRate") ?? null;
    if (!this.originalDescriptor) {
     console.warn("YouTubeTempo: Could not get playbackRate descriptor");
     return;
    }
    try {
     Object.defineProperty(videoElement, "playbackRate", {
      get() {
       return PlaybackRateInterceptor.originalDescriptor.get.call(this);
      },
      set(value) {
       if (PlaybackRateInterceptor.isInternalChange) {
        PlaybackRateInterceptor.originalDescriptor.set.call(this, value);
        return;
       }
       if (state.isTurboActive && playbackConfig.isTurboEnabled) {
        return;
       }
       if (PlaybackRateInterceptor.turboProtectionActive) {
        return;
       }
       PlaybackRateInterceptor.userPreferredSpeed = value;
       PlaybackRateInterceptor.originalDescriptor.set.call(this, value);
      },
      configurable: true,
      enumerable: true
     });
    } catch (error) {
     Logger.warn("YouTubeTempo: could not patch playbackRate; using direct fallback", error);
     this.isInstalled = false;
     this.installedElement = null;
     this.originalDescriptor = null;
     return;
    }
    this.isInstalled = true;
    this.installedElement = videoElement;
    Logger.info("PlaybackRate interceptor installed");
   },
   uninstall(videoElement) {
    if (!this.isInstalled || !this.originalDescriptor) return;
    const target = this.installedElement ?? videoElement;
    try {
     if (target) {
      let deleted = false;
      try {
       deleted = delete target.playbackRate;
      } catch {
       deleted = false;
      }
      if (!deleted) {
       Object.defineProperty(target, "playbackRate", this.originalDescriptor);
      }
     }
    } catch (error) {
     Logger.warn("YouTubeTempo: could not restore playbackRate descriptor", error);
    } finally {
     this.isInstalled = false;
     this.installedElement = null;
    }
   },
   setSpeedDirect(videoElement, speed, options = {}) {
    this.isInternalChange = true;
    try {
     this.originalDescriptor.set.call(videoElement, speed);
    } finally {
     this.isInternalChange = false;
    }
    if (!state.isTurboActive && !options.isOverrideWrite) {
     this.userPreferredSpeed = speed;
    }
   }
  };

  class DisposalScope {
   teardowns=new Set;
   timeouts=new Set;
   intervals=new Set;
   disposed=false;
   get isDisposed() {
    return this.disposed;
   }
   add(teardown) {
    if (this.disposed) {
     teardown();
     return;
    }
    this.teardowns.add(teardown);
   }
   setTimeout(handler, delay) {
    const id = setTimeout(() => {
     this.timeouts.delete(id);
     handler();
    }, delay);
    if (this.disposed) {
     clearTimeout(id);
     return id;
    }
    this.timeouts.add(id);
    return id;
   }
   setInterval(handler, delay) {
    const id = setInterval(handler, delay);
    if (this.disposed) {
     clearInterval(id);
     return id;
    }
    this.intervals.add(id);
    return id;
   }
   clearTimeout(id) {
    if (id === null) return;
    clearTimeout(id);
    this.timeouts.delete(id);
   }
   clearInterval(id) {
    if (id === null) return;
    clearInterval(id);
    this.intervals.delete(id);
   }
   on(target, type, listener2, options) {
    target.addEventListener(type, listener2, options);
    this.add(() => target.removeEventListener(type, listener2, options));
   }
   off(target, type, listener2, options) {
    target.removeEventListener(type, listener2, options);
   }
   dispose() {
    if (this.disposed) return;
    this.disposed = true;
    for (const id of this.timeouts) clearTimeout(id);
    for (const id of this.intervals) clearInterval(id);
    this.timeouts.clear();
    this.intervals.clear();
    for (const teardown of this.teardowns) {
     try {
      teardown();
     } catch (error) {
      console.warn("[DisposalScope] Teardown failed:", error);
     }
    }
    this.teardowns.clear();
   }
  }

  const FADE_SECONDS = .012;

  const SETTLED_MS = 80;

  const CHAIN_SETTLED_MS = 100;

  const CHAIN_LATENCY_SECONDS = .024;

  const settleTimers = new WeakMap;

  const activeSettleTimers = new Set;

  function clearSettleTimer(engine) {
   const timer = settleTimers.get(engine);
   if (timer !== void 0) {
    clearTimeout(timer);
    settleTimers.delete(engine);
    activeSettleTimers.delete(timer);
   }
  }

  function scheduleSettleTimer(engine, onSettle, delayMs = SETTLED_MS) {
   clearSettleTimer(engine);
   const timer = setTimeout(() => {
    activeSettleTimers.delete(timer);
    if (settleTimers.get(engine) === timer) {
     settleTimers.delete(engine);
    }
    onSettle();
   }, delayMs);
   settleTimers.set(engine, timer);
   activeSettleTimers.add(timer);
  }

  function clearBypassSwitch() {
   for (const timer of activeSettleTimers) {
    clearTimeout(timer);
   }
   activeSettleTimers.clear();
  }

  function isBypassCrossfading(engine) {
   return settleTimers.has(engine);
  }

  function ensureBypassGain(engine, context) {
   if (!engine.bypassGain) {
    engine.bypassGain = context.createGain();
    engine.bypassGain.gain.value = 0;
    engine.bypassGain.connect(context.destination);
   }
   return engine.bypassGain;
  }

  function disconnectQuietly(source2, target) {
   if (!target) return;
   try {
    source2.disconnect(target);
   } catch {}
  }

  function detachChain(engine, source2) {
   disconnectQuietly(source2, engine.monoSplitter);
   disconnectQuietly(source2, engine.pathStereo);
  }

  function crossfadeToBypass(engine) {
   const {context, source: source2} = engine;
   if (!context || !source2) return;
   clearSettleTimer(engine);
   const bypass = ensureBypassGain(engine, context);
   const time = context.currentTime;
   bypass.gain.cancelScheduledValues(time);
   engine.outputGain?.gain.cancelScheduledValues(time);
   source2.connect(bypass);
   if (context.state === "suspended") {
    bypass.gain.setValueAtTime(1, time);
    engine.outputGain?.gain.setValueAtTime(0, time);
    detachChain(engine, source2);
    return;
   }
   bypass.gain.setTargetAtTime(1, time, FADE_SECONDS);
   engine.outputGain?.gain.setTargetAtTime(0, time, FADE_SECONDS);
   scheduleSettleTimer(engine, () => {
    if (engine.source === source2) detachChain(engine, source2);
   });
  }

  function crossfadeToChain(engine) {
   const {context, source: source2} = engine;
   if (!context || !source2) return;
   clearSettleTimer(engine);
   const bypass = ensureBypassGain(engine, context);
   const time = context.currentTime;
   if (engine.monoSplitter) source2.connect(engine.monoSplitter);
   if (engine.pathStereo) source2.connect(engine.pathStereo);
   bypass.gain.cancelScheduledValues(time);
   engine.outputGain?.gain.cancelScheduledValues(time);
   if (context.state === "suspended") {
    bypass.gain.setValueAtTime(0, time);
    engine.outputGain?.gain.setValueAtTime(1, time);
    disconnectQuietly(source2, bypass);
    return;
   }
   bypass.gain.setTargetAtTime(0, time + CHAIN_LATENCY_SECONDS, FADE_SECONDS);
   engine.outputGain?.gain.setTargetAtTime(1, time + CHAIN_LATENCY_SECONDS, FADE_SECONDS);
   scheduleSettleTimer(engine, () => {
    if (engine.source === source2) disconnectQuietly(source2, bypass);
   }, CHAIN_SETTLED_MS);
  }

  const AudioContextManager = {
   sharedContext: null,
   soundContext: null,
   soundSuspendTimer: null,
   soundSessionToken: 0,
   soundSuspendInFlight: false,
   unlockScope: null,
   getContext(resume = true) {
    let createdNew = false;
    if (!this.sharedContext || this.sharedContext.state === "closed") {
     const Ctor = window.AudioContext || window.webkitAudioContext;
     if (!Ctor) {
      throw new Error("Web Audio API is not available: neither AudioContext nor webkitAudioContext found on window");
     }
     this.unlockScope?.dispose();
     this.unlockScope = null;
     this.sharedContext = new Ctor;
     createdNew = true;
     if (systemConfig.isDebugModeEnabled) {
      Logger.info("Created shared AudioContext");
     }
    }
    if (resume) {
     this.resume();
    } else if (createdNew) {
     this.suspend();
    }
    return this.sharedContext;
   },
   getSoundContext() {
    this.cancelSoundContextSuspend();
    if (!this.soundContext || this.soundContext.state === "closed") {
     const Ctor = window.AudioContext || window.webkitAudioContext;
     if (!Ctor) {
      throw new Error("Web Audio API is not available: neither AudioContext nor webkitAudioContext found on window");
     }
     this.soundContext = new Ctor;
    }
    return this.soundContext;
   },
   cancelSoundContextSuspend() {
    if (this.soundSuspendTimer !== null) {
     clearTimeout(this.soundSuspendTimer);
     this.soundSuspendTimer = null;
    }
   },
   beginSoundSession() {
    this.cancelSoundContextSuspend();
    this.soundSessionToken += 1;
    return this.soundSessionToken;
   },
   isSoundSuspendInFlight() {
    return this.soundSuspendInFlight;
   },
   markSoundResumed() {
    this.soundSuspendInFlight = false;
   },
   suspendSoundContext(expectedToken) {
    this.cancelSoundContextSuspend();
    if (expectedToken !== void 0 && expectedToken !== this.soundSessionToken) {
     return;
    }
    const context = this.soundContext;
    if (!context || context.state === "closed") return;
    this.soundSuspendInFlight = true;
    try {
     void Promise.resolve(context.suspend()).finally(() => {
      if (expectedToken !== void 0 && expectedToken !== this.soundSessionToken) {
       this.soundSuspendInFlight = false;
       this.resumeSoundContext(this.soundSessionToken);
       return;
      }
      this.soundSuspendInFlight = false;
     }).catch(() => {
      this.soundSuspendInFlight = false;
     });
    } catch {
     this.soundSuspendInFlight = false;
    }
   },
   resumeSoundContext(expectedToken) {
    this.cancelSoundContextSuspend();
    if (expectedToken !== void 0 && expectedToken !== this.soundSessionToken) {
     return;
    }
    const context = this.soundContext;
    if (!context || context.state === "closed") return;
    try {
     void Promise.resolve(context.resume()).catch(() => void 0);
    } catch {}
   },
   scheduleSoundContextSuspend(delayMs = 350, expectedToken) {
    this.cancelSoundContextSuspend();
    if (!this.soundContext || this.soundContext.state === "closed") return;
    const token = expectedToken ?? this.soundSessionToken;
    this.soundSuspendTimer = setTimeout(() => {
     this.soundSuspendTimer = null;
     this.suspendSoundContext(token);
    }, delayMs);
   },
   armUnlockListeners(context) {
    if (context.state !== "suspended" || this.unlockScope) return;
    const scope = new DisposalScope;
    this.unlockScope = scope;
    const retryResume = () => this.resume();
    for (const type of [ "pointerdown", "keydown", "click" ]) {
     scope.on(document, type, retryResume, {
      capture: true,
      passive: true
     });
    }
    if (typeof context.addEventListener === "function") {
     scope.on(context, "statechange", () => {
      if (context.state === "running" || context.state === "closed") {
       scope.dispose();
       if (this.unlockScope === scope) this.unlockScope = null;
      }
     });
    }
   },
   suspend() {
    this.unlockScope?.dispose();
    this.unlockScope = null;
    const context = this.sharedContext;
    if (!context || context.state === "closed") return;
    try {
     void Promise.resolve(context.suspend()).catch(e => {
      console.warn("YouTubeTempo: Failed to suspend AudioContext:", e);
     });
    } catch (e) {
     console.warn("YouTubeTempo: Failed to suspend AudioContext:", e);
    }
   },
   resume() {
    const context = this.sharedContext;
    if (!context || context.state === "closed") return;
    try {
     void Promise.resolve(context.resume()).catch(e => {
      console.warn("YouTubeTempo: Failed to resume AudioContext:", e);
     });
    } catch (e) {
     console.warn("YouTubeTempo: Failed to resume AudioContext:", e);
    }
    this.armUnlockListeners(context);
   },
   cleanup() {
    clearBypassSwitch();
    this.soundSessionToken += 1;
    this.soundSuspendInFlight = false;
    this.cancelSoundContextSuspend();
    this.unlockScope?.dispose();
    this.unlockScope = null;
    for (const ctx of [ this.sharedContext, this.soundContext ]) {
     if (ctx && ctx.state !== "closed") {
      try {
       void Promise.resolve(ctx.close()).catch(_e => {
        console.warn("YouTubeTempo: Failed to close AudioContext:", _e);
       });
      } catch (_e) {
       console.warn("YouTubeTempo: Failed to close AudioContext:", _e);
      }
     }
    }
    if (this.sharedContext && systemConfig.isDebugModeEnabled) {
     Logger.info("Closed shared AudioContext");
    }
    this.sharedContext = null;
    this.soundContext = null;
   }
  };

  const DEFAULT_AUDIO_CAPABILITY_PROFILE = {
   vocalClarity: {
    mode: "enabled"
   },
   eq: {
    mode: "enabled"
   },
   spatialWidth: {
    mode: "enabled"
   },
   crossfeed: {
    mode: "enabled"
   },
   orbit: {
    mode: "enabled"
   },
   orbit3d: {
    mode: "hrtf"
   },
   reverb: {
    mode: "full"
   }
  };

  const DEFAULT_SILENCE_ANALYSIS_DIRECTIVE = {
   mode: "enabled",
   skipPollMs: TIMINGS.SILENCE_SKIP_POLL,
   activePollMs: 50,
   idlePollMs: 250,
   podcastIdlePollMs: 300,
   waveformAnalysis: true
  };

  const CROSSFEED_SHAPES = {
   subtle: {
    cutoffHz: 700,
    delaySec: 28e-5,
    level: .32,
    makeup: .89
   },
   natural: {
    cutoffHz: 1100,
    delaySec: 35e-5,
    level: .45,
    makeup: .84
   },
   speaker: {
    cutoffHz: 1600,
    delaySec: 45e-5,
    level: .58,
    makeup: .78
   }
  };

  function resolveCrossfeedLevel() {
   const stored = audioConfig.crossfeedLevel;
   return Object.prototype.hasOwnProperty.call(CROSSFEED_SHAPES, stored) ? stored : DEFAULTS.CROSSFEED_LEVEL;
  }

  function getCrossfeedMakeup() {
   return CROSSFEED_SHAPES[resolveCrossfeedLevel()].makeup;
  }

  const crossfeedBranches = new WeakMap;

  function createEarBranch(context, shape) {
   const filter = context.createBiquadFilter();
   filter.type = "lowpass";
   filter.frequency.value = shape.cutoffHz;
   filter.Q.value = .5;
   const delay = context.createDelay(.01);
   delay.delayTime.value = shape.delaySec;
   filter.connect(delay);
   return {
    filter,
    delay
   };
  }

  function ensureCrossfeedNodes(engine) {
   if (engine._crossfeedCreated || !engine.context || !engine.panner || !engine.limiter) {
    return;
   }
   const context = engine.context;
   const shape = CROSSFEED_SHAPES[resolveCrossfeedLevel()];
   const fromLeft = createEarBranch(context, shape);
   const fromRight = createEarBranch(context, shape);
   const merger = context.createChannelMerger(2);
   engine.crossfeedSplitter = context.createChannelSplitter(2);
   engine.crossfeedGain = context.createGain();
   engine.crossfeedGain.gain.value = 0;
   engine.crossfeedSplitter.connect(fromLeft.filter, 0);
   engine.crossfeedSplitter.connect(fromRight.filter, 1);
   fromLeft.delay.connect(merger, 0, 1);
   fromRight.delay.connect(merger, 0, 0);
   merger.connect(engine.crossfeedGain);
   engine.crossfeedGain.connect(engine.limiter);
   crossfeedBranches.set(engine.crossfeedSplitter, {
    fromLeft,
    fromRight
   });
   engine._crossfeedCreated = true;
  }

  function isCrossfeedEffective(profile = DEFAULT_AUDIO_CAPABILITY_PROFILE) {
   const is3dOrbitActive = !!audioConfig.orbitEnabled && !!audioConfig.orbit3dEnabled && profile.orbit.mode !== "disabled" && profile.orbit3d.mode === "hrtf";
   return !!audioConfig.crossfeedEnabled && !audioConfig.audioMono && !is3dOrbitActive && profile.crossfeed.mode !== "disabled";
  }

  function updateCrossfeed(engine, time, profile = engine.capabilityProfile ?? DEFAULT_AUDIO_CAPABILITY_PROFILE) {
   const isEnabled = isCrossfeedEffective(profile);
   if (isEnabled && !engine._crossfeedCreated) {
    ensureCrossfeedNodes(engine);
   }
   if (!engine.crossfeedSplitter || !engine.crossfeedGain) {
    return;
   }
   if (isEnabled !== engine._crossfeedConnected) {
    if (isEnabled) {
     engine.panner.connect(engine.crossfeedSplitter);
    } else {
     engine.panner.disconnect(engine.crossfeedSplitter);
    }
    engine._crossfeedConnected = isEnabled;
   }
   const shape = CROSSFEED_SHAPES[resolveCrossfeedLevel()];
   const branches = crossfeedBranches.get(engine.crossfeedSplitter);
   if (branches && isEnabled) {
    for (const branch of [ branches.fromLeft, branches.fromRight ]) {
     if (typeof branch.filter.frequency.setTargetAtTime === "function") {
      branch.filter.frequency.setTargetAtTime(shape.cutoffHz, time, .05);
     } else {
      branch.filter.frequency.value = shape.cutoffHz;
     }
     if (typeof branch.delay.delayTime.setTargetAtTime === "function") {
      branch.delay.delayTime.setTargetAtTime(shape.delaySec, time, .05);
     } else {
      branch.delay.delayTime.value = shape.delaySec;
     }
    }
   }
   engine.crossfeedGain.gain.setTargetAtTime(isEnabled ? shape.level : 0, time, .05);
  }

  const EQ_PRESETS = [ {
   id: "flat",
   label: "Flat",
   gains: [ 0, 0, 0, 0, 0, 0, 0, 0, 0, 0 ],
   preAmp: 0
  }, {
   id: "speech",
   label: "Speech",
   gains: [ 0, 0, 0, 0, 0, 0, 0, 0, 0, 0 ],
   preAmp: 0
  }, {
   id: "bass_boost",
   label: "Bass Boost",
   gains: [ 6, 6, 4, 2, 0, 0, 0, 0, 0, 0 ],
   preAmp: -2
  }, {
   id: "ultra_bass",
   label: "Ultra Bass",
   gains: [ 11, 10, 7, -2, -2, 0, 0, 0, 2, 3 ],
   preAmp: -7
  }, {
   id: "treble_boost",
   label: "Treble Boost",
   gains: [ 0, 0, 0, 0, 0, 2, 5, 8, 10, 12 ],
   preAmp: -7
  }, {
   id: "electronic",
   label: "Electronic",
   gains: [ 6, 4, 0, -2, -3, 0, 2, 4, 6, 8 ],
   preAmp: -1
  }, {
   id: "rock",
   label: "Rock",
   gains: [ 5, 4, -2, -4, -2, 0, 3, 5, 7, 7 ],
   preAmp: -1
  }, {
   id: "classical",
   label: "Classical",
   gains: [ 5, 4, 3, 1, -2, -2, 0, 2, 4, 5 ],
   preAmp: -1
  }, {
   id: "vocal",
   label: "Vocal",
   gains: [ -4, -3, -1, 0, 1, 3, 5, 4, 1, -2 ],
   preAmp: -3
  }, {
   id: "soft",
   label: "Soft",
   gains: [ 2, 1, 0, 0, 0, 0, -2, -4, -6, -8 ],
   preAmp: 0
  }, {
   id: "night",
   label: "Night",
   gains: [ -8, -5, 0, 2, 3, 3, 2, 0, -4, -8 ],
   preAmp: -1.5
  }, {
   id: "podcast",
   label: "Podcast",
   gains: [ -6, -3, 1, 3, 3, 4, 3, 1, -1, -3 ],
   preAmp: -3
  }, {
   id: "cinema",
   label: "Cinema",
   gains: [ 7, 5, 2, 0, -1, 2, 3, 2, 3, 4 ],
   preAmp: -1.5
  } ];

  const DEFAULT_EQ_PRESET_ID = "flat";

  const EQ_PRESETS_BY_ID = new Map(EQ_PRESETS.map(preset => [ preset.id, preset ]));

  const DEFAULT_EQ_PRESET = EQ_PRESETS_BY_ID.get(DEFAULT_EQ_PRESET_ID);

  function getEqPreset(id) {
   return EQ_PRESETS_BY_ID.get(id) ?? DEFAULT_EQ_PRESET;
  }

  const EQ_FREQUENCIES = [ 31, 62, 125, 250, 500, 1e3, 2e3, 4e3, 8e3, 16e3 ];

  const EQ_TOP_SHELF_HZ = 11e3;

  const EQ_PRESET_STRENGTH_KEY_PREFIX = "youtubetempo-eq-preset-strength-";

  function getEqPresetStrengthStorageKey(presetId) {
   return `${EQ_PRESET_STRENGTH_KEY_PREFIX}${presetId}`;
  }

  const ROOM_PRESET_IDS = [ "studio", "room", "hall", "stadium" ];

  const ALL_ROOM_PRESET_IDS = [ "off", ...ROOM_PRESET_IDS ];

  const CROSSFEED_LEVEL_IDS = [ "subtle", "natural", "speaker" ];

  function roomPresetIsActive(room) {
   return ROOM_PRESET_IDS.includes(room);
  }

  const SIDE_HIGHPASS_HZ = 140;

  const SIDE_PRESENCE_HZ = 2200;

  const SIDE_PRESENCE_DB = 2;

  const ORBIT_DEPTH = .85;

  const DECORR_HIGHPASS_HZ = 180;

  const DECORR_ALLPASS_FREQS_HZ = [ 320, 950, 2600 ];

  const WIDTH_SIDE_BASE = .55;

  const WIDTH_DECORR_BASE = .35;

  const hrtfOrbitRigs = new WeakMap;

  const widthTapConnected = new WeakMap;

  const decorrGains = new WeakMap;

  const spatialDetachTimers = new WeakMap;

  const hrtfSwapTimers = new WeakMap;

  const startedOrbitLfos = new WeakSet;

  const disconnectedOrbitLfos = new WeakSet;

  const HRTF_SWAP_DELAY_MS = 85;

  function clearHrtfSwapTimer(engine) {
   const timerId = hrtfSwapTimers.get(engine);
   if (timerId !== void 0) {
    clearTimeout(timerId);
    hrtfSwapTimers.delete(engine);
   }
  }

  function clearWidthDetachTimer(engine) {
   const timerId = spatialDetachTimers.get(engine);
   if (timerId !== void 0) {
    clearTimeout(timerId);
    spatialDetachTimers.delete(engine);
   }
  }

  function clearSpatialDetachTimer(engine) {
   clearHrtfSwapTimer(engine);
   clearWidthDetachTimer(engine);
  }

  function resolveWidthScale() {
   const raw = Number(audioConfig.stereoWidth ?? DEFAULTS.STEREO_WIDTH);
   const pct = Number.isFinite(raw) ? Math.max(0, Math.min(200, raw)) : DEFAULTS.STEREO_WIDTH;
   return pct / 100;
  }

  function resolveOrbitSpeed() {
   const raw = Number(audioConfig.orbitSpeed);
   return Number.isFinite(raw) && raw > 0 ? Math.max(.05, Math.min(.5, raw)) : DEFAULTS.ORBIT_SPEED;
  }

  function needsSpatialAudio(profile = DEFAULT_AUDIO_CAPABILITY_PROFILE) {
   const isMono = !!audioConfig.audioMono;
   const widthActive = resolveWidthScale() > 0 && !isMono && profile.spatialWidth.mode !== "disabled";
   const orbitActive = !!audioConfig.orbitEnabled && !isMono && profile.orbit.mode !== "disabled";
   return widthActive || orbitActive;
  }

  function getPostEqNode(engine) {
   return engine.eqBands?.[engine.eqBands.length - 1] ?? engine.makeupGain;
  }

  function ensureSpatialNodes(engine) {
   if (engine._spatialNodesCreated || !engine.context || !engine.makeupGain) {
    return;
   }
   const context = engine.context;
   const sideSum = context.createGain();
   const sideInvert = context.createGain();
   const sideFilter = context.createBiquadFilter();
   const sidePresence = context.createBiquadFilter();
   const sideNegate = context.createGain();
   const midSum = context.createGain();
   const decorrHpf = context.createBiquadFilter();
   const decorrAllPass = DECORR_ALLPASS_FREQS_HZ.map(hz => {
    const ap = context.createBiquadFilter();
    ap.type = "allpass";
    ap.frequency.value = hz;
    ap.Q.value = .7;
    return ap;
   });
   const decorrGain = context.createGain();
   engine.widthSplitter = context.createChannelSplitter(2);
   engine.widthDelay = context.createDelay(.1);
   engine.widthGain = context.createGain();
   engine.widthMerger = context.createChannelMerger(2);
   sideSum.gain.value = .5;
   sideInvert.gain.value = -1;
   sideFilter.type = "highpass";
   sideFilter.frequency.value = SIDE_HIGHPASS_HZ;
   sideFilter.Q.value = .7;
   sidePresence.type = "highshelf";
   sidePresence.frequency.value = SIDE_PRESENCE_HZ;
   sidePresence.gain.value = SIDE_PRESENCE_DB;
   sideNegate.gain.value = -1;
   midSum.gain.value = .5;
   decorrHpf.type = "highpass";
   decorrHpf.frequency.value = DECORR_HIGHPASS_HZ;
   decorrHpf.Q.value = .7;
   decorrGain.gain.value = 0;
   engine.widthDelay.delayTime.value = 0;
   engine.widthGain.gain.value = 0;
   engine.widthSplitter.connect(sideSum, 0);
   engine.widthSplitter.connect(sideInvert, 1);
   sideInvert.connect(sideSum);
   sideSum.connect(sideFilter);
   sideFilter.connect(sidePresence);
   sidePresence.connect(engine.widthDelay);
   engine.widthDelay.connect(engine.widthGain);
   engine.widthGain.connect(engine.widthMerger, 0, 0);
   engine.widthGain.connect(sideNegate);
   sideNegate.connect(engine.widthMerger, 0, 1);
   engine.widthSplitter.connect(midSum, 0);
   engine.widthSplitter.connect(midSum, 1);
   let decorrNode = midSum;
   decorrNode.connect(decorrHpf);
   decorrNode = decorrHpf;
   for (const ap of decorrAllPass) {
    decorrNode.connect(ap);
    decorrNode = ap;
   }
   decorrNode.connect(decorrGain);
   decorrGain.connect(engine.widthMerger, 0, 0);
   decorrGain.connect(sideNegate);
   decorrGains.set(engine.widthSplitter, decorrGain);
   getPostEqNode(engine).connect(engine.widthSplitter);
   widthTapConnected.set(engine.widthSplitter, true);
   engine.widthMerger.connect(engine.panner || engine.limiter);
   engine._spatialNodesCreated = true;
   if (systemConfig.isDebugModeEnabled) {
    Logger.info("[VocalClarity] Spatial nodes created (lazy)");
   }
  }

  const ORBIT_3D_PAN_SHARE = .5;

  const orbitPanGains = new WeakMap;

  function connectOrbitPan(engine, orbitGain, is3d, time) {
   if (!engine.context || !engine.panner || !("pan" in engine.panner)) {
    return;
   }
   const pan = engine.panner.pan;
   pan.cancelScheduledValues(time);
   pan.setTargetAtTime(0, time, .05);
   let panGain = orbitPanGains.get(engine.panner);
   if (!panGain) {
    panGain = engine.context.createGain();
    panGain.connect(pan);
    orbitPanGains.set(engine.panner, panGain);
   }
   orbitGain.connect(panGain);
   panGain.gain.setTargetAtTime(is3d ? ORBIT_3D_PAN_SHARE : 1, time, .1);
  }

  function createCosineOscillator(context, initialFrequency) {
   const osc = context.createOscillator();
   osc.frequency.value = initialFrequency;
   if (typeof context.createPeriodicWave === "function" && typeof osc.setPeriodicWave === "function") {
    const cosWave = context.createPeriodicWave(new Float32Array([ 0, 1 ]), new Float32Array([ 0, 0 ]));
    osc.setPeriodicWave(cosWave);
   } else {
    osc.type = "sine";
   }
   return osc;
  }

  function stopAndDisconnectCosLFO(rig, time) {
   if (!rig.cosLFO) {
    return;
   }
   try {
    if (time !== void 0) {
     rig.cosLFO.stop(time + .05);
    } else {
     rig.cosLFO.stop();
    }
   } catch {}
   try {
    rig.cosLFO.disconnect();
   } catch {}
   rig.cosLFO = null;
  }

  function cleanupHrtfOrbitRig(engine) {
   clearHrtfSwapTimer(engine);
   if (!engine.panner) {
    return;
   }
   const rig = hrtfOrbitRigs.get(engine.panner);
   if (!rig) {
    return;
   }
   stopAndDisconnectCosLFO(rig);
   for (const step of [ () => rig.hrtfPanner.disconnect(), () => rig.zGain.disconnect(), () => {
    if (rig.hrtfPanner.positionX) {
     engine.orbitGain?.disconnect(rig.hrtfPanner.positionX);
    }
   }, () => engine.panner?.disconnect(rig.hrtfPanner) ]) {
    try {
     step();
    } catch {}
   }
   rig.engaged = false;
   rig.lfoAttached = null;
   hrtfOrbitRigs.delete(engine.panner);
  }

  function stopOrbit(engine, time) {
   clearHrtfSwapTimer(engine);
   if (!engine.isOrbitActive) {
    return;
   }
   updateHrtfOrbitRig(engine, time, false, DEFAULTS.ORBIT_SPEED, 0);
   for (const step of [ () => engine.orbitLFO?.stop(time + .1), () => {
    if (engine.orbitLFO) {
     disconnectedOrbitLfos.add(engine.orbitLFO);
     engine.orbitLFO.disconnect();
    }
   }, () => engine.orbitGain?.disconnect() ]) {
    try {
     step();
    } catch {}
   }
   engine.isOrbitActive = false;
   if (engine.panner && "pan" in engine.panner) {
    const pan = engine.panner;
    pan.pan.cancelScheduledValues(time);
    pan.pan.setValueAtTime(getVocalClarityParamTargets(engine.capabilityProfile).panValue, time + .05);
   }
  }

  function updateHrtfOrbitRig(engine, time, isActive3d, speed, depth) {
   if (!engine.context || !engine.panner || !engine.limiter || !engine.orbitLFO || !engine.orbitGain) {
    return;
   }
   const canCreatePanner = typeof engine.context.createPanner === "function";
   if (!canCreatePanner) {
    return;
   }
   let rig = hrtfOrbitRigs.get(engine.panner);
   if (isActive3d && !rig) {
    const hrtfPanner = engine.context.createPanner();
    hrtfPanner.panningModel = "HRTF";
    hrtfPanner.distanceModel = "inverse";
    hrtfPanner.refDistance = 1;
    hrtfPanner.maxDistance = 10;
    hrtfPanner.rolloffFactor = 1;
    if (hrtfPanner.positionY) {
     hrtfPanner.positionY.value = .15;
    }
    const zGain = engine.context.createGain();
    if (hrtfPanner.positionZ) {
     zGain.connect(hrtfPanner.positionZ);
    }
    rig = {
     hrtfPanner,
     cosLFO: null,
     zGain,
     lfoAttached: null,
     engaged: false
    };
    hrtfOrbitRigs.set(engine.panner, rig);
   }
   if (!rig) {
    return;
   }
   if (isActive3d) {
    if (rig.lfoAttached !== engine.orbitLFO) {
     stopAndDisconnectCosLFO(rig, time);
     const cosLFO = createCosineOscillator(engine.context, .1);
     cosLFO.connect(rig.zGain);
     cosLFO.start(time);
     rig.cosLFO = cosLFO;
     try {
      if (rig.hrtfPanner.positionX) {
       engine.orbitGain.connect(rig.hrtfPanner.positionX);
      }
      rig.lfoAttached = engine.orbitLFO;
     } catch {}
    }
    if (rig.cosLFO) {
     rig.cosLFO.frequency.cancelScheduledValues?.(time);
     rig.cosLFO.frequency.setValueAtTime?.(speed, time + .05);
    }
    if (typeof rig.zGain.gain.setTargetAtTime === "function") {
     rig.zGain.gain.setTargetAtTime(depth * 1.4, time, .05);
    } else {
     rig.zGain.gain.value = depth * 1.4;
    }
    if (!rig.engaged) {
     try {
      engine.panner.disconnect(engine.limiter);
     } catch {}
     engine.panner.connect(rig.hrtfPanner);
     rig.hrtfPanner.connect(engine.limiter);
     rig.engaged = true;
    }
   } else if (rig.engaged) {
    stopAndDisconnectCosLFO(rig, time);
    try {
     if (rig.hrtfPanner.positionX) {
      engine.orbitGain.disconnect(rig.hrtfPanner.positionX);
     }
    } catch {}
    try {
     engine.panner.disconnect(rig.hrtfPanner);
     rig.hrtfPanner.disconnect();
     rig.zGain.disconnect();
    } catch {}
    engine.panner.connect(engine.limiter);
    rig.engaged = false;
    rig.lfoAttached = null;
    hrtfOrbitRigs.delete(engine.panner);
   }
  }

  function updateSpatialAudio(engine, time, profile = engine.capabilityProfile ?? DEFAULT_AUDIO_CAPABILITY_PROFILE) {
   const widthAllowed = profile.spatialWidth.mode !== "disabled";
   const widthScale = resolveWidthScale();
   const isMono = !!audioConfig.audioMono;
   const widthActive = widthScale > 0 && !isMono && widthAllowed;
   if (widthActive && !engine._spatialNodesCreated) {
    ensureSpatialNodes(engine);
   }
   if (engine.widthDelay && engine.widthGain) {
    const targetSide = widthActive ? Number((WIDTH_SIDE_BASE * widthScale).toFixed(4)) : 0;
    const targetDecorr = widthActive ? Number((WIDTH_DECORR_BASE * widthScale).toFixed(4)) : 0;
    engine.widthDelay.delayTime.setTargetAtTime(0, time, .1);
    engine.widthGain.gain.setTargetAtTime(targetSide, time, .1);
    const decorrGain = engine.widthSplitter ? decorrGains.get(engine.widthSplitter) : void 0;
    decorrGain?.gain.setTargetAtTime(targetDecorr, time, .1);
    const splitter = engine.widthSplitter;
    if (splitter) {
     const isConnected = widthTapConnected.get(splitter) ?? false;
     if (targetSide > 0 || targetDecorr > 0) {
      clearWidthDetachTimer(engine);
      if (!isConnected) {
       try {
        getPostEqNode(engine).connect(splitter);
        widthTapConnected.set(splitter, true);
       } catch {}
      }
     } else if (isConnected) {
      const detach = () => {
       if (engine.widthSplitter !== splitter) return;
       try {
        getPostEqNode(engine).disconnect(splitter);
       } catch {}
       widthTapConnected.set(splitter, false);
      };
      clearWidthDetachTimer(engine);
      if (engine.context?.state === "suspended") {
       detach();
      } else {
       spatialDetachTimers.set(engine, setTimeout(() => {
        spatialDetachTimers.delete(engine);
        detach();
       }, 500));
      }
     }
    }
   }
   const isOrbitEnabled = !!audioConfig.orbitEnabled && !isMono && profile.orbit.mode !== "disabled";
   if (isOrbitEnabled && !engine.orbitLFO && engine.context) {
    engine.orbitLFO = engine.context.createOscillator();
    engine.orbitLFO.type = "sine";
    engine.orbitLFO.frequency.value = .1;
    engine.orbitGain = engine.context.createGain();
    engine.orbitGain.gain.value = 1;
    engine.orbitLFO.connect(engine.orbitGain);
   }
   if (!(engine.orbitLFO && engine.orbitGain && engine.context)) {
    return;
   }
   const wasActive = engine.isOrbitActive;
   const is3dEnabled = !!audioConfig.orbit3dEnabled && profile.orbit3d.mode === "hrtf";
   const currentRig = engine.panner ? hrtfOrbitRigs.get(engine.panner) : void 0;
   const isTransitioningTo3d = isOrbitEnabled && wasActive && is3dEnabled && !currentRig?.engaged;
   const isTransitioningFrom3d = isOrbitEnabled && wasActive && !is3dEnabled && Boolean(currentRig?.engaged);
   const needsHrtfStartSwap = isOrbitEnabled && !wasActive && is3dEnabled;
   const hadPendingHrtfSwap = hrtfSwapTimers.has(engine);
   if (hadPendingHrtfSwap) {
    clearHrtfSwapTimer(engine);
   }
   const isToggling = wasActive !== isOrbitEnabled || isTransitioningTo3d || isTransitioningFrom3d || hadPendingHrtfSwap;
   const restoreMakeup = getVocalClarityParamTargets(profile).finalMakeup;
   if (isToggling) {
    try {
     engine.makeupGain?.gain.cancelScheduledValues(time);
     engine.makeupGain?.gain.setTargetAtTime(0, time, .015);
    } catch {}
   }
   const rawSpeed = resolveOrbitSpeed();
   const speed = profile.orbit.mode === "reduced" ? Math.min(rawSpeed, profile.orbit.maxSpeedHz) : rawSpeed;
   const depth = ORBIT_DEPTH;
   if (isOrbitEnabled) {
    const startMainLfo = lfoTime => {
     const replaceAndStart = () => {
      const prevFreq = engine.orbitLFO?.frequency?.value ?? .1;
      try {
       engine.orbitLFO?.disconnect();
      } catch {}
      const replacement = engine.context.createOscillator();
      replacement.type = "sine";
      replacement.frequency.value = prevFreq;
      replacement.connect(engine.orbitGain);
      replacement.start(lfoTime);
      startedOrbitLfos.add(replacement);
      engine.orbitLFO = replacement;
     };
     if (!engine.orbitLFO || disconnectedOrbitLfos.has(engine.orbitLFO)) {
      replaceAndStart();
      return;
     }
     try {
      engine.orbitLFO.start(lfoTime);
      startedOrbitLfos.add(engine.orbitLFO);
     } catch {
      replaceAndStart();
     }
    };
    const sync3dOrbitState = swapTime => {
     if (is3dEnabled && wasActive && !currentRig?.engaged && engine.context && engine.orbitGain) {
      try {
       engine.orbitLFO?.stop(swapTime);
      } catch {}
      try {
       engine.orbitLFO?.disconnect();
      } catch {}
      const freshLfo = engine.context.createOscillator();
      freshLfo.type = "sine";
      freshLfo.frequency.value = speed;
      freshLfo.connect(engine.orbitGain);
      freshLfo.start(swapTime);
      startedOrbitLfos.add(freshLfo);
      engine.orbitLFO = freshLfo;
     }
     updateHrtfOrbitRig(engine, swapTime, is3dEnabled, speed, depth);
    };
    const needsDeferredHrtfSwap = engine.context.state === "running" && (isTransitioningTo3d || isTransitioningFrom3d || needsHrtfStartSwap);
    if (!engine.isOrbitActive || !startedOrbitLfos.has(engine.orbitLFO)) {
     if (!needsDeferredHrtfSwap) {
      startMainLfo(time);
     }
     engine.isOrbitActive = true;
    }
    connectOrbitPan(engine, engine.orbitGain, is3dEnabled, time);
    engine.orbitLFO.frequency.cancelScheduledValues(time);
    engine.orbitLFO.frequency.setValueAtTime(speed, time + .05);
    engine.orbitGain.gain.cancelScheduledValues(time);
    engine.orbitGain.gain.setValueAtTime(depth, time + .05);
    if (needsDeferredHrtfSwap) {
     const expectedCtx = engine.context;
     const expectedPanner = engine.panner;
     hrtfSwapTimers.set(engine, setTimeout(() => {
      hrtfSwapTimers.delete(engine);
      if (engine.context !== expectedCtx || engine.panner !== expectedPanner || !engine.isOrbitActive || expectedCtx.state === "closed") {
       return;
      }
      const activeProfile = profile ?? engine.capabilityProfile ?? DEFAULT_AUDIO_CAPABILITY_PROFILE;
      const liveIs3d = !!audioConfig.orbitEnabled && !audioConfig.audioMono && activeProfile.orbit.mode !== "disabled" && !!audioConfig.orbit3dEnabled && activeProfile.orbit3d.mode === "hrtf";
      const liveRawSpeed = resolveOrbitSpeed();
      const liveSpeed = activeProfile.orbit.mode === "reduced" ? Math.min(liveRawSpeed, activeProfile.orbit.maxSpeedHz) : liveRawSpeed;
      const swapTime = Math.max(expectedCtx.currentTime, time);
      if (needsHrtfStartSwap) {
       engine.orbitLFO?.frequency.cancelScheduledValues(swapTime);
       engine.orbitLFO?.frequency.setValueAtTime(liveSpeed, swapTime);
       startMainLfo(swapTime);
      } else if (liveIs3d && wasActive && engine.orbitGain && !(engine.panner && hrtfOrbitRigs.get(engine.panner)?.engaged)) {
       try {
        engine.orbitLFO?.stop(swapTime);
       } catch {}
       try {
        engine.orbitLFO?.disconnect();
       } catch {}
       const freshLfo = expectedCtx.createOscillator();
       freshLfo.type = "sine";
       freshLfo.frequency.value = liveSpeed;
       freshLfo.connect(engine.orbitGain);
       freshLfo.start(swapTime);
       startedOrbitLfos.add(freshLfo);
       engine.orbitLFO = freshLfo;
      }
      updateHrtfOrbitRig(engine, swapTime, liveIs3d, liveSpeed, depth);
     }, HRTF_SWAP_DELAY_MS));
    } else {
     sync3dOrbitState(time);
    }
   } else if (engine.isOrbitActive) {
    stopOrbit(engine, time);
   }
   if (isToggling) {
    try {
     if (engine.makeupGain) {
      engine.makeupGain.gain.setTargetAtTime(restoreMakeup, time + .15, .05);
      orbitMakeupRestoreTimes.set(engine.makeupGain.gain, time + .15);
     }
    } catch {}
   }
  }

  const DEFER_WRITE_MS = 34;

  const CLOSE_LEAD_SECONDS = .02;

  const CLOSE_TIME_CONSTANT = .0025;

  const HOLD_LEAD_SECONDS = .014;

  const HOLD_ZERO_TIME_CONSTANT = .001;

  const HOLD_AFTER_WRITE_SECONDS = .044;

  const REOPEN_TIME_CONSTANT = .006;

  const FAILSAFE_REOPEN_SECONDS = .11;

  let pending = null;

  function isUnityRate(rate) {
   return Math.abs(rate - 1) <= .001;
  }

  function getPendingRateForVideo(video) {
   if (!video || !pending || pending.video !== video) {
    return null;
   }
   return pending.targetRate;
  }

  function resolveActiveGate(engine) {
   const ctx = engine.context;
   if (!ctx || ctx.state !== "running" || !engine.source) {
    return null;
   }
   if (engine.enabled && engine.rateGateGain) {
    return engine.rateGateGain;
   }
   if (!engine.enabled && engine.bypassGain && !isBypassCrossfading(engine)) {
    return engine.bypassGain;
   }
   return null;
  }

  function restoreGate(gate, engine) {
   const ctx = engine.context;
   if (!ctx || ctx.state === "closed" || !gate.gain) {
    return;
   }
   if (gate === engine.bypassGain && (engine.enabled || isBypassCrossfading(engine))) {
    return;
   }
   const time = ctx.currentTime;
   if (ctx.state === "suspended") {
    gate.gain.cancelScheduledValues?.(time);
    gate.gain.setValueAtTime?.(1, time);
    return;
   }
   if (typeof gate.gain.setTargetAtTime === "function") {
    const reopenAt = time + HOLD_LEAD_SECONDS;
    gate.gain.cancelScheduledValues?.(reopenAt);
    gate.gain.setTargetAtTime(1, reopenAt, REOPEN_TIME_CONSTANT);
   } else {
    gate.gain.cancelScheduledValues?.(time);
    gate.gain.setValueAtTime?.(1, time);
   }
  }

  function cancelPendingRateTransition(engine, flushPending = false) {
   if (!pending) return;
   if (engine !== void 0 && pending.engine !== engine) {
    return;
   }
   const record = pending;
   pending = null;
   if (record.timer !== null) {
    clearTimeout(record.timer);
    record.timer = null;
   }
   if (flushPending) {
    record.commitWrite();
   }
   restoreGate(record.gate, record.engine);
  }

  function scheduleSmoothRateWrite(engine, video, targetRate, commitWrite) {
   if (pending && pending.video !== video) {
    cancelPendingRateTransition(pending.engine, false);
   }
   const gate = resolveActiveGate(engine);
   const canGate = gate !== null && typeof gate.gain?.setTargetAtTime === "function" && typeof gate.gain?.cancelScheduledValues === "function" && !video.paused && !video.ended && video.readyState >= 2;
   const actualRate = video.playbackRate;
   const activePending = pending && pending.video === video ? pending : null;
   const crossingUnity = isUnityRate(actualRate) !== isUnityRate(targetRate);
   if (!canGate || !crossingUnity && !activePending) {
    if (activePending) {
     cancelPendingRateTransition(activePending.engine, false);
    }
    commitWrite();
    return;
   }
   if (activePending && Math.abs(actualRate - targetRate) <= .001) {
    pending = null;
    if (activePending.timer !== null) {
     clearTimeout(activePending.timer);
     activePending.timer = null;
    }
    restoreGate(gate, engine);
    return;
   }
   if (pending && pending.timer !== null) {
    clearTimeout(pending.timer);
    pending.timer = null;
   }
   const ctx = engine.context;
   if (!ctx) {
    commitWrite();
    return;
   }
   const startAt = ctx.currentTime + CLOSE_LEAD_SECONDS;
   gate.gain.cancelScheduledValues(startAt);
   gate.gain.setTargetAtTime(0, startAt, CLOSE_TIME_CONSTANT);
   gate.gain.setTargetAtTime(1, startAt + FAILSAFE_REOPEN_SECONDS, REOPEN_TIME_CONSTANT);
   const record = {
    video,
    targetRate,
    commitWrite,
    gate,
    engine,
    timer: null
   };
   pending = record;
   record.timer = setTimeout(() => {
    if (pending !== record) return;
    pending = null;
    record.timer = null;
    if (!state.currentVideoElement || state.currentVideoElement === video) {
     record.commitWrite();
    }
    const c = record.engine.context;
    const gateOwnsBypass = record.gate === record.engine.bypassGain && (record.engine.enabled || isBypassCrossfading(record.engine));
    if (c && c.state !== "closed" && !gateOwnsBypass) {
     const holdAt = c.currentTime + HOLD_LEAD_SECONDS;
     record.gate.gain.cancelScheduledValues(holdAt);
     record.gate.gain.setTargetAtTime(0, holdAt, HOLD_ZERO_TIME_CONSTANT);
     record.gate.gain.setTargetAtTime(1, holdAt + HOLD_AFTER_WRITE_SECONDS, REOPEN_TIME_CONSTANT);
    }
   }, DEFER_WRITE_MS);
  }

  const SEND_HIGHPASS_HZ = 280;

  const SEND_VOCAL_DIP_HZ = 1400;

  const SEND_VOCAL_DIP_Q = .8;

  const SEND_VOCAL_DIP_DB = -3;

  const SEND_LOWPASS_HZ = 6500;

  const ROOM_SHAPES = {
   studio: {
    duration: .55,
    decay: 2.3,
    preDelay: .006,
    damping: .65,
    wetTrim: 1.65
   },
   room: {
    duration: 1.05,
    decay: 2.3,
    preDelay: .014,
    damping: .65,
    wetTrim: 1.3
   },
   hall: {
    duration: 1.9,
    decay: 2,
    preDelay: .026,
    damping: .55,
    wetTrim: 1
   },
   stadium: {
    duration: 3,
    decay: 1.55,
    preDelay: .048,
    damping: .72,
    wetTrim: 1.15
   }
  };

  const WET_SIDE_BOOST = 1.15;

  function computeReverbGain(rawLevel) {
   const num = Number(rawLevel);
   const pct = Number.isFinite(num) ? Math.max(0, Math.min(100, num)) : DEFAULTS.REVERB_LEVEL;
   const norm = pct / 100;
   return norm <= 0 ? 0 : Number((Math.pow(norm, 1.4) * .85).toFixed(4));
  }

  const EARLY_REFLECTION_TAPS_S = [ .007, .013, .019, .028, .039, .051 ];

  const reverbSideBoostGain = new WeakMap;

  const reverbDetachTimers = new WeakMap;

  function clearReverbDetachTimer(engine) {
   const timerId = reverbDetachTimers.get(engine);
   if (timerId !== void 0) {
    clearTimeout(timerId);
    reverbDetachTimers.delete(engine);
   }
  }

  const contextImpulseCache = new WeakMap;

  const MAX_IMPULSES_PER_CONTEXT = 4;

  function clearContextImpulseCache(context) {
   const map = contextImpulseCache.get(context);
   if (map) {
    map.clear();
    contextImpulseCache.delete(context);
   }
  }

  function resolveActiveRoom() {
   const stored = audioConfig.roomPreset;
   return typeof stored === "string" && roomPresetIsActive(stored) ? stored : null;
  }

  function createImpulseResponse(engine, duration, decay, reverse, damping = 0) {
   const context = engine.context;
   const sampleRate = context.sampleRate;
   const cacheKey = `${sampleRate}:${duration}:${decay}:${reverse ? 1 : 0}:${damping}`;
   let perContextMap = contextImpulseCache.get(context);
   const cachedForContext = perContextMap?.get(cacheKey);
   if (perContextMap && cachedForContext) {
    perContextMap.delete(cacheKey);
    perContextMap.set(cacheKey, cachedForContext);
    engine._cachedImpulse = cachedForContext;
    engine._cachedImpulseDuration = duration;
    engine._cachedImpulseDecay = decay;
    engine._cachedImpulseReverse = reverse;
    engine._cachedImpulseDamping = damping;
    return cachedForContext;
   }
   const length = Math.floor(sampleRate * duration);
   const impulse = context.createBuffer(2, length, sampleRate);
   const left = impulse.getChannelData(0);
   const right = impulse.getChannelData(1);
   let lowLeft = 0;
   let lowRight = 0;
   for (let i = 0; i < length; i++) {
    const n = reverse ? length - i : i;
    const envelope = Math.pow(1 - n / length, decay);
    const openness = 1 - damping * n / length;
    const dampingMakeup = damping > 0 ? Math.min(1.45, 1 / Math.sqrt(Math.max(.45, openness))) : 1;
    lowLeft += openness * (Math.random() * 2 - 1 - lowLeft);
    lowRight += openness * (Math.random() * 2 - 1 - lowRight);
    left[i] = Math.max(-1, Math.min(1, lowLeft * envelope * dampingMakeup));
    right[i] = Math.max(-1, Math.min(1, lowRight * envelope * dampingMakeup));
   }
   if (!reverse && damping > 0) {
    EARLY_REFLECTION_TAPS_S.forEach((tapSec, idx) => {
     const centerSample = Math.floor(tapSec * sampleRate);
     const spreadSamples = Math.min(36, Math.floor(7e-4 * sampleRate));
     const signL = idx % 2 === 0 ? 1 : -1;
     const signR = -signL;
     const tapGain = .38 * Math.pow(.84, idx);
     for (let k = -spreadSamples; k <= spreadSamples; k++) {
      const posL = centerSample + k;
      const posR = centerSample + k + (idx % 2 === 0 ? 11 : -11);
      const win = .5 * (1 + Math.cos(Math.PI * k / spreadSamples));
      if (posL > 1 && posL < length - 1) {
       left[posL] = Math.max(-1, Math.min(1, left[posL] + signL * tapGain * win));
      }
      if (posR > 1 && posR < length - 1) {
       right[posR] = Math.max(-1, Math.min(1, right[posR] + signR * tapGain * win));
      }
     }
    });
   }
   if (!perContextMap) {
    perContextMap = new Map;
    contextImpulseCache.set(context, perContextMap);
   }
   if (perContextMap.size >= MAX_IMPULSES_PER_CONTEXT) {
    const oldestKey = perContextMap.keys().next().value;
    if (oldestKey !== void 0) {
     perContextMap.delete(oldestKey);
    }
   }
   perContextMap.set(cacheKey, impulse);
   engine._cachedImpulse = impulse;
   engine._cachedImpulseDuration = duration;
   engine._cachedImpulseDecay = decay;
   engine._cachedImpulseReverse = reverse;
   engine._cachedImpulseDamping = damping;
   return impulse;
  }

  function applyRoom(engine, room, maxDurationSec) {
   const {duration: baseDuration, decay, preDelay, damping} = ROOM_SHAPES[room];
   const duration = maxDurationSec !== void 0 ? Math.min(baseDuration, maxDurationSec) : baseDuration;
   engine.convolver.buffer = createImpulseResponse(engine, duration, decay, false, damping);
   engine.reverbPreDelay.delayTime.value = preDelay;
   engine._reverbRoom = room;
   engine._reverbAppliedKey = `${room}:${duration}`;
  }

  function ensureReverbNodes(engine, maxDurationSec, sideEnhancerAllowed = true) {
   if (engine._reverbCreated || !engine.context || !engine.panner || !engine.limiter) {
    return;
   }
   const context = engine.context;
   engine.reverbSend = context.createBiquadFilter();
   engine.reverbSend.type = "highpass";
   engine.reverbSend.frequency.value = SEND_HIGHPASS_HZ;
   engine.reverbSend.Q.value = .7;
   const sendVocalDip = context.createBiquadFilter();
   sendVocalDip.type = "peaking";
   sendVocalDip.frequency.value = SEND_VOCAL_DIP_HZ;
   sendVocalDip.Q.value = SEND_VOCAL_DIP_Q;
   sendVocalDip.gain.value = SEND_VOCAL_DIP_DB;
   const sendLowpass = context.createBiquadFilter();
   sendLowpass.type = "lowpass";
   sendLowpass.frequency.value = SEND_LOWPASS_HZ;
   sendLowpass.Q.value = .7;
   engine.reverbPreDelay = context.createDelay(.1);
   engine.convolver = context.createConvolver();
   applyRoom(engine, resolveActiveRoom() ?? "hall", maxDurationSec);
   engine.reverbGain = context.createGain();
   engine.reverbGain.gain.value = 0;
   getPostEqNode(engine).connect(engine.reverbSend);
   engine.reverbSend.connect(sendVocalDip);
   sendVocalDip.connect(sendLowpass);
   sendLowpass.connect(engine.reverbPreDelay);
   engine.reverbPreDelay.connect(engine.convolver);
   engine.convolver.connect(engine.reverbGain);
   if (typeof context.createChannelSplitter === "function" && typeof context.createChannelMerger === "function") {
    const wetSplitter = context.createChannelSplitter(2);
    const wetSideSum = context.createGain();
    const wetSideInv = context.createGain();
    const wetSideOut = context.createGain();
    const wetSideNeg = context.createGain();
    const wetMerger = context.createChannelMerger(2);
    wetSideSum.gain.value = .5;
    wetSideInv.gain.value = -1;
    wetSideOut.gain.value = sideEnhancerAllowed ? WET_SIDE_BOOST : 0;
    wetSideNeg.gain.value = -1;
    if (sideEnhancerAllowed) {
     engine.convolver.connect(wetSplitter);
    }
    wetSplitter.connect(wetSideSum, 0);
    wetSplitter.connect(wetSideInv, 1);
    wetSideInv.connect(wetSideSum);
    wetSideSum.connect(wetSideOut);
    wetSideOut.connect(wetMerger, 0, 0);
    wetSideOut.connect(wetSideNeg);
    wetSideNeg.connect(wetMerger, 0, 1);
    wetMerger.connect(engine.reverbGain);
    reverbSideBoostGain.set(engine.reverbGain, {
     gain: wetSideOut,
     splitter: wetSplitter,
     connected: sideEnhancerAllowed
    });
   }
   engine.reverbGain.connect(engine.limiter);
   engine._reverbSendConnected = true;
   engine._reverbCreated = true;
   if (systemConfig.isDebugModeEnabled) {
    Logger.info("[VocalClarity] Reverb nodes created (lazy)");
   }
  }

  function setReverbSend(engine, isActive) {
   const send = engine.reverbSend;
   if (isActive === engine._reverbSendConnected) {
    return;
   }
   const tap = getPostEqNode(engine);
   if (isActive) {
    tap.connect(send);
   } else {
    tap.disconnect(send);
   }
   engine._reverbSendConnected = isActive;
  }

  function updateReverb(engine, time, profile = engine.capabilityProfile ?? DEFAULT_AUDIO_CAPABILITY_PROFILE) {
   const reverbCap = profile.reverb;
   const activeRoom = resolveActiveRoom();
   const hasReverb = reverbCap.mode !== "disabled" && activeRoom !== null;
   const maxDurationSec = reverbCap.mode === "degraded" ? reverbCap.maxDurationSec : void 0;
   const sideEnhancerAllowed = reverbCap.mode === "full" || reverbCap.mode === "degraded" && reverbCap.sideEnhancer;
   if (hasReverb && !engine._reverbCreated) {
    ensureReverbNodes(engine, maxDurationSec, sideEnhancerAllowed);
   }
   if (!engine.reverbGain) {
    return;
   }
   const rawTargetGain = computeReverbGain(audioConfig.reverbLevel);
   const targetGain = activeRoom ? Number((rawTargetGain * ROOM_SHAPES[activeRoom].wetTrim).toFixed(4)) : rawTargetGain;
   const isActive = hasReverb && rawTargetGain > 0;
   setReverbSend(engine, isActive);
   const sideEnhancer = reverbSideBoostGain.get(engine.reverbGain);
   if (sideEnhancer) {
    const enhancerActive = isActive && sideEnhancerAllowed && !audioConfig.audioMono;
    const targetSideBoost = enhancerActive ? WET_SIDE_BOOST : 0;
    if (typeof sideEnhancer.gain.gain.setTargetAtTime === "function") {
     sideEnhancer.gain.gain.setTargetAtTime(targetSideBoost, time, .1);
    } else {
     sideEnhancer.gain.gain.value = targetSideBoost;
    }
    const convolver = engine.convolver;
    if (convolver) {
     if (enhancerActive) {
      clearReverbDetachTimer(engine);
      if (!sideEnhancer.connected) {
       try {
        convolver.connect(sideEnhancer.splitter);
        sideEnhancer.connected = true;
       } catch {}
      }
     } else if (sideEnhancer.connected) {
      const detachEnhancer = () => {
       if (engine.convolver !== convolver) return;
       try {
        convolver.disconnect(sideEnhancer.splitter);
       } catch {}
       sideEnhancer.connected = false;
      };
      clearReverbDetachTimer(engine);
      if (engine.context?.state === "suspended") {
       detachEnhancer();
      } else {
       reverbDetachTimers.set(engine, setTimeout(() => {
        reverbDetachTimers.delete(engine);
        detachEnhancer();
       }, 500));
      }
     }
    }
   }
   if (isActive && activeRoom !== null) {
    const effectiveDuration = maxDurationSec !== void 0 ? Math.min(ROOM_SHAPES[activeRoom].duration, maxDurationSec) : ROOM_SHAPES[activeRoom].duration;
    const appliedKey = `${activeRoom}:${effectiveDuration}`;
    if (activeRoom !== engine._reverbRoom || engine._reverbAppliedKey != null && engine._reverbAppliedKey !== appliedKey) {
     engine.reverbGain.gain.setValueAtTime(0, time);
     applyRoom(engine, activeRoom, maxDurationSec);
    }
   }
   engine.reverbGain.gain.setTargetAtTime(isActive ? targetGain : 0, time, .2);
  }

  const VOLUME_BOOST_DETACH_MS = 350;

  const volumeBoostDetachTimers = new WeakMap;

  function clearVolumeBoostDetachTimer(engine) {
   const timerId = volumeBoostDetachTimers.get(engine);
   if (timerId !== void 0) {
    clearTimeout(timerId);
    volumeBoostDetachTimers.delete(engine);
   }
  }

  function setVolumeBoostRouting(engine, limiter, volumeBoostGain, output, routeIn) {
   try {
    limiter.disconnect();
    volumeBoostGain.disconnect();
   } catch {}
   if (routeIn) {
    limiter.connect(volumeBoostGain);
    volumeBoostGain.connect(output);
   } else {
    limiter.connect(output);
   }
   engine.isVolumeBoostActive = routeIn;
  }

  function resetVocalClarityEffectNodes(engine) {
   engine._spatialNodesCreated = false;
   engine._reverbCreated = false;
   engine._reverbSendConnected = false;
   engine._reverbRoom = null;
   engine._reverbAppliedKey = null;
   engine._crossfeedCreated = false;
   engine._crossfeedConnected = false;
   engine.widthSplitter = null;
   engine.widthDelay = null;
   engine.widthGain = null;
   engine.widthMerger = null;
   engine.reverbSend = null;
   engine.reverbPreDelay = null;
   engine.convolver = null;
   engine.reverbGain = null;
   engine.crossfeedSplitter = null;
   engine.crossfeedGain = null;
  }

  function updateVolumeBoost(engine, time) {
   if (!engine.volumeBoostGain || !engine.limiter || !engine.context) {
    return;
   }
   const boost = resolveVolumeBoost();
   const shouldBeActive = boost !== 1;
   const output = engine.outputGain ?? engine.context.destination;
   if (shouldBeActive) {
    clearVolumeBoostDetachTimer(engine);
    if (!engine.isVolumeBoostActive) {
     try {
      engine.volumeBoostGain.gain.cancelScheduledValues?.(time);
      engine.volumeBoostGain.gain.setValueAtTime?.(1, time);
      setVolumeBoostRouting(engine, engine.limiter, engine.volumeBoostGain, output, true);
     } catch (_e) {
      Logger.warn("Volume boost rewire failed:", _e);
     }
    }
    engine.volumeBoostGain.gain.setTargetAtTime(boost, time, .05);
    return;
   }
   engine.volumeBoostGain.gain.setTargetAtTime(1, time, .05);
   if (!engine.isVolumeBoostActive) {
    return;
   }
   clearVolumeBoostDetachTimer(engine);
   const limiterNode = engine.limiter;
   const boostNode = engine.volumeBoostGain;
   if (engine.context.state === "running") {
    volumeBoostDetachTimers.set(engine, setTimeout(() => {
     volumeBoostDetachTimers.delete(engine);
     if (engine.limiter !== limiterNode || engine.volumeBoostGain !== boostNode || !engine.isVolumeBoostActive || resolveVolumeBoost() !== 1) {
      return;
     }
     try {
      const liveOutput = engine.outputGain ?? engine.context?.destination;
      if (liveOutput) {
       setVolumeBoostRouting(engine, limiterNode, boostNode, liveOutput, false);
      }
     } catch (_e) {
      Logger.warn("Volume boost detach failed:", _e);
     }
    }, VOLUME_BOOST_DETACH_MS));
    return;
   }
   try {
    setVolumeBoostRouting(engine, limiterNode, boostNode, output, false);
   } catch (_e) {
    Logger.warn("Volume boost rewire failed:", _e);
   }
  }

  function cleanupVocalClarity(engine) {
   if (!engine.context) {
    return;
   }
   const {source: source2, context} = engine;
   clearSettleTimer(engine);
   cancelPendingRateTransition(engine);
   clearSpatialDetachTimer(engine);
   clearReverbDetachTimer(engine);
   clearVolumeBoostDetachTimer(engine);
   cleanupHrtfOrbitRig(engine);
   clearContextImpulseCache(context);
   for (const step of [ () => engine.orbitLFO?.stop?.(), () => engine.orbitLFO?.disconnect?.(), () => engine.orbitGain?.disconnect?.(), () => source2?.disconnect?.(), () => engine.rateGateGain?.disconnect?.(), () => engine.outputGain?.disconnect?.(), () => engine.bypassGain?.disconnect?.() ]) {
    try {
     step();
    } catch {}
   }
   engine.context = null;
   engine.source = null;
   engine.filters = [];
   engine.monoNode = null;
   engine.monoSplitter = null;
   engine.monoSummingJunction = null;
   engine.chainStartNode = null;
   engine.compressor = null;
   engine.limiter = null;
   engine.panner = null;
   engine.makeupGain = null;
   engine.volumeBoostGain = null;
   engine.isVolumeBoostActive = false;
   engine.outputGain = null;
   engine.bypassGain = null;
   engine.rateGateGain = null;
   engine.pathStereo = null;
   engine.pathMono = null;
   engine.orbitLFO = null;
   engine.orbitGain = null;
   engine.eqBands = null;
   engine.enabled = false;
   engine._lastMonoState = null;
   resetVocalClarityEffectNodes(engine);
   engine.isOrbitActive = false;
   engine._cachedImpulse = null;
   engine._cachedImpulseDuration = 0;
   engine._cachedImpulseDecay = 0;
   engine._cachedImpulseReverse = false;
   engine._cachedImpulseDamping = 0;
   if (source2 && context.state !== "closed") {
    try {
     source2.connect(context.destination);
    } catch (err) {
     Logger.warn("Vocal clarity teardown could not keep the element audible:", err);
    }
   }
  }

  const VOCAL_MUD_CUT_DB = -3;

  const VOCAL_DE_ESSER_DB = -2;

  const vocalChainRoutedState = new WeakMap;

  const eqChainRoutedState = new WeakMap;

  const monoSummingRoutedState = new WeakMap;

  function createVocalFilters(context) {
   const highPass = context.createBiquadFilter();
   highPass.type = "highpass";
   highPass.frequency.value = 120;
   highPass.Q.value = .7;
   const mudCut = context.createBiquadFilter();
   mudCut.type = "peaking";
   mudCut.frequency.value = 450;
   mudCut.Q.value = 1;
   mudCut.gain.value = VOCAL_MUD_CUT_DB;
   const presence = context.createBiquadFilter();
   presence.type = "peaking";
   presence.frequency.value = 3500;
   presence.Q.value = .8;
   const deEsser = context.createBiquadFilter();
   deEsser.type = "highshelf";
   deEsser.frequency.value = 8e3;
   deEsser.gain.value = VOCAL_DE_ESSER_DB;
   return {
    highPass,
    mudCut,
    presence,
    deEsser
   };
  }

  function createLimiter(context) {
   const limiter = context.createDynamicsCompressor();
   limiter.threshold.value = -1;
   limiter.knee.value = 0;
   limiter.ratio.value = 20;
   limiter.attack.value = .005;
   limiter.release.value = .1;
   return limiter;
  }

  function createCompressor(context) {
   const compressor = context.createDynamicsCompressor();
   compressor.threshold.value = -24;
   compressor.knee.value = 30;
   compressor.ratio.value = 5;
   compressor.attack.value = .015;
   compressor.release.value = .25;
   return compressor;
  }

  function createPanner(context) {
   if (context.createStereoPanner) {
    const panner = context.createStereoPanner();
    panner.pan.value = 0;
    return panner;
   }
   return context.createGain();
  }

  function createEqBands(context) {
   return EQ_FREQUENCIES.map((frequency, index) => {
    const filter = context.createBiquadFilter();
    const isTop = index === EQ_FREQUENCIES.length - 1;
    filter.type = isTop ? "highshelf" : "peaking";
    filter.frequency.value = isTop ? EQ_TOP_SHELF_HZ : frequency;
    filter.Q.value = 1.4;
    filter.gain.value = 0;
    return filter;
   });
  }

  function reuseActiveVocalClarityGraph(engine, videoElement) {
   if (!engine.context || engine.context.state === "closed" || !engine.source || engine.source.mediaElement !== videoElement || Boolean(engine.source.context) && engine.source.context !== engine.context) {
    return false;
   }
   if (!engine.enabled) {
    try {
     cancelPendingRateTransition(engine, true);
     crossfadeToChain(engine);
     Logger.info("Audio Reconnected from Bypass");
    } catch {}
   }
   engine.enabled = true;
   return true;
  }

  const mediaElementSources = new WeakMap;

  const mediaElementSourceListeners = new Set;

  function notifyMediaElementSourceListeners(videoElement) {
   for (const listener2 of [ ...mediaElementSourceListeners ]) {
    try {
     listener2(videoElement);
    } catch {}
   }
  }

  function hasMediaElementSource(videoElement, context) {
   const cached = mediaElementSources.get(videoElement);
   if (!cached) {
    return false;
   }
   return !context || cached.context === context;
  }

  function onMediaElementSourceCreated(listener2) {
   mediaElementSourceListeners.add(listener2);
   return () => {
    mediaElementSourceListeners.delete(listener2);
   };
  }

  function ensureMediaElementSource(engine, videoElement) {
   if (!engine.context) {
    return false;
   }
   const cached = mediaElementSources.get(videoElement);
   if (cached && cached.context === engine.context) {
    if (engine.source && engine.source !== cached.source) {
     try {
      engine.source.disconnect();
     } catch (_error) {
      console.warn("YouTubeTempo: Failed to disconnect old source:", _error);
     }
    }
    if (engine.source !== cached.source) {
     engine.source = cached.source;
    }
    notifyMediaElementSourceListeners(videoElement);
    return true;
   }
   const needsNewSource = !engine.source || engine.source.mediaElement !== videoElement || engine.source.context !== engine.context;
   if (!needsNewSource) {
    return true;
   }
   if (engine.source) {
    try {
     engine.source.disconnect();
    } catch (_error) {
     console.warn("YouTubeTempo: Failed to disconnect old source:", _error);
    }
   }
   try {
    engine.source = engine.context.createMediaElementSource(videoElement);
    mediaElementSources.set(videoElement, {
     source: engine.source,
     context: engine.context
    });
    notifyMediaElementSourceListeners(videoElement);
   } catch (error) {
    console.error("YouTubeTempo: CRITICAL - Failed to create MediaElementSource", error);
    engine.source = null;
    engine.enabled = false;
    return false;
   }
   if (systemConfig.isDebugModeEnabled) {
    Logger.info("Created new MediaElementSource");
   }
   return true;
  }

  function buildVocalClarityGraph(engine) {
   const context = engine.context;
   const source2 = engine.source;
   const {highPass, mudCut, presence, deEsser} = createVocalFilters(context);
   clearSpatialDetachTimer(engine);
   clearReverbDetachTimer(engine);
   clearVolumeBoostDetachTimer(engine);
   cleanupHrtfOrbitRig(engine);
   resetVocalClarityEffectNodes(engine);
   for (const step of [ () => engine.orbitLFO?.stop(), () => engine.orbitLFO?.disconnect(), () => engine.orbitGain?.disconnect() ]) {
    try {
     step();
    } catch {}
   }
   engine.orbitLFO = null;
   engine.orbitGain = null;
   engine.isOrbitActive = false;
   source2.disconnect();
   clearSettleTimer(engine);
   for (const node of [ engine.bypassGain, engine.rateGateGain, engine.outputGain ]) {
    try {
     node?.disconnect();
    } catch {}
   }
   engine.bypassGain = null;
   engine.rateGateGain = context.createGain();
   engine.rateGateGain.gain.value = 1;
   engine.outputGain = context.createGain();
   engine.outputGain.connect(context.destination);
   engine.compressor = createCompressor(context);
   engine.makeupGain = context.createGain();
   engine.makeupGain.gain.value = 1;
   engine.panner = createPanner(context);
   engine.limiter = createLimiter(context);
   engine.pathStereo = context.createGain();
   engine.pathStereo.channelCount = 2;
   engine.pathStereo.gain.value = 1;
   engine.monoSplitter = context.createChannelSplitter(2);
   engine.monoSummingJunction = context.createGain();
   engine.pathMono = context.createGain();
   engine.pathMono.gain.value = 0;
   source2.connect(engine.monoSplitter);
   engine.monoSplitter.connect(engine.monoSummingJunction, 0, 0);
   engine.monoSplitter.connect(engine.monoSummingJunction, 1, 0);
   engine.monoSummingJunction.connect(engine.pathMono);
   source2.connect(engine.pathStereo);
   engine.pathStereo.connect(engine.rateGateGain);
   engine.pathMono.connect(engine.rateGateGain);
   engine.rateGateGain.connect(highPass);
   highPass.connect(mudCut);
   mudCut.connect(presence);
   presence.connect(deEsser);
   deEsser.connect(engine.compressor);
   engine.compressor.connect(engine.makeupGain);
   vocalChainRoutedState.set(engine.makeupGain, true);
   monoSummingRoutedState.set(engine.monoSummingJunction, true);
   engine.eqBands = createEqBands(context);
   let previousNode = engine.makeupGain;
   engine.eqBands.forEach(band => {
    previousNode.connect(band);
    previousNode = band;
   });
   eqChainRoutedState.set(engine.makeupGain, true);
   previousNode.connect(engine.panner);
   engine.panner.connect(engine.limiter);
   const boost = resolveVolumeBoost();
   engine.volumeBoostGain = context.createGain();
   engine.volumeBoostGain.gain.value = boost;
   if (boost === 1) {
    engine.limiter.connect(engine.outputGain);
    engine.isVolumeBoostActive = false;
   } else {
    engine.limiter.connect(engine.volumeBoostGain);
    engine.volumeBoostGain.connect(engine.outputGain);
    engine.isVolumeBoostActive = true;
   }
   engine.filters = [ presence, highPass, mudCut, deEsser ];
   engine.chainStartNode = highPass;
  }

  const orbitMakeupRestoreTimes = new WeakMap;

  const SPEED_ADAPTIVE_START_RATE = 1.25;

  const SPEED_ADAPTIVE_FULL_RATE = 3;

  let trackedPlaybackRate = 1;

  function setTrackedAudioPlaybackRate(rate) {
   trackedPlaybackRate = Number.isFinite(rate) && rate > 0 ? rate : 1;
  }

  function getTrackedAudioPlaybackRate() {
   return trackedPlaybackRate;
  }

  function resolveSpeedAdaptiveFactor(rate, profile = DEFAULT_AUDIO_CAPABILITY_PROFILE) {
   if (!audioConfig.isSpeedAdaptiveClarityEnabled || profile.vocalClarity.mode !== "enabled") {
    return 0;
   }
   const effectiveRate = trackedPlaybackRate;
   if (!Number.isFinite(effectiveRate) || effectiveRate <= SPEED_ADAPTIVE_START_RATE) {
    return 0;
   }
   return Math.max(0, Math.min(1, (effectiveRate - SPEED_ADAPTIVE_START_RATE) / (SPEED_ADAPTIVE_FULL_RATE - SPEED_ADAPTIVE_START_RATE)));
  }

  function clampPanValue(balance) {
   const panValue = balance / 100;
   return Math.max(-1, Math.min(1, panValue));
  }

  function resolveVolumeBoost() {
   const raw = Number(audioConfig.volumeBoost);
   return Number.isFinite(raw) ? Math.max(1, Math.min(4, raw)) : 1;
  }

  function getVocalClarityParamTargets(profile = DEFAULT_AUDIO_CAPABILITY_PROFILE, playbackRate) {
   const rawStrength = Number(audioConfig.vocalClarityStrength ?? 50);
   const strength = (Number.isFinite(rawStrength) ? Math.max(0, Math.min(150, rawStrength)) : 50) / 100;
   const presetId = audioConfig.eqPreset || DEFAULT_EQ_PRESET_ID;
   const isEQEnabled = (!!audioConfig.isVocalClarityEnabled || presetId === "speech") && profile.vocalClarity.mode === "enabled";
   const isGraphicEqAllowed = profile.eq.mode === "enabled";
   const adaptive = resolveSpeedAdaptiveFactor(playbackRate, profile);
   const balance = Number(audioConfig.audioBalance) || 0;
   const presetData = getEqPreset(presetId);
   const rawEqStrength = audioConfig.eqStrength ?? 100;
   const eqScale = Math.max(0, Math.min(200, typeof rawEqStrength === "number" && Number.isFinite(rawEqStrength) ? rawEqStrength : 100)) / 100;
   const eqGains = isGraphicEqAllowed ? eqScale === 1 ? presetData.gains : presetData.gains.map(gain => gain * eqScale) : presetData.gains.map(() => 0);
   const eqPreAmpLinear = isGraphicEqAllowed ? Math.pow(10, (presetData.preAmp || 0) * eqScale / 20) : 1;
   const baseBoostDb = isEQEnabled ? strength * 10 : 0;
   const baseCutFreq = isEQEnabled ? 120 + strength * 80 : 10;
   const baseMudCutDb = isEQEnabled ? VOCAL_MUD_CUT_DB : 0;
   const baseDeEsserDb = isEQEnabled ? VOCAL_DE_ESSER_DB : 0;
   const baseThresh = isEQEnabled ? -20 - strength * 12 : 0;
   const baseRatio = isEQEnabled ? 3 + strength * 4 : 1;
   const baseMakeup = isEQEnabled ? 1 + strength * .35 : 1;
   const adaptiveCutFreq = 90 + adaptive * 70;
   let boostDb = baseBoostDb;
   let cutFreq = baseCutFreq;
   let mudCutDb = baseMudCutDb;
   let deEsserDb = baseDeEsserDb;
   const vocalClarityMakeup = baseMakeup;
   let compThresh = baseThresh;
   let compRatio = baseRatio;
   if (adaptive > 0) {
    if (isEQEnabled) {
     boostDb = Math.min(12, baseBoostDb + adaptive * 2.5);
     cutFreq = Math.max(baseCutFreq, adaptiveCutFreq);
     mudCutDb = baseMudCutDb - adaptive * 1.5;
     deEsserDb = Math.max(-6, baseDeEsserDb - adaptive * 2.5);
     compThresh = Math.min(baseThresh, -22 - adaptive * 6);
     compRatio = Math.max(baseRatio, 3 + adaptive * 2);
    } else {
     boostDb = adaptive * 4.5;
     cutFreq = adaptiveCutFreq;
     mudCutDb = -3 * adaptive;
     deEsserDb = -5 * adaptive;
    }
   }
   const crossfeedMakeup = isCrossfeedEffective(profile) ? getCrossfeedMakeup() : 1;
   const totalMakeup = vocalClarityMakeup * eqPreAmpLinear * crossfeedMakeup;
   const isNightMode = profile.vocalClarity.mode === "enabled" && isGraphicEqAllowed && presetId === "night";
   return {
    strength,
    isMono: !!audioConfig.audioMono,
    isNightMode,
    balance,
    eqGains,
    boostDb,
    cutFreq,
    mudCutDb,
    deEsserDb,
    finalThresh: isNightMode ? -30 : compThresh,
    finalRatio: isNightMode ? 8 : compRatio,
    finalMakeup: isNightMode ? totalMakeup * 1.15 : totalMakeup,
    panValue: audioConfig.audioMono ? 0 : clampPanValue(balance),
    speedAdaptiveFactor: adaptive
   };
  }

  function applyRoutingTargets(engine, time, targets) {
   if (!(engine.pathStereo && engine.pathMono)) {
    return;
   }
   if (engine.monoSummingJunction) {
    const wasMonoRouted = monoSummingRoutedState.get(engine.monoSummingJunction) ?? true;
    if (targets.isMono !== wasMonoRouted) {
     try {
      if (targets.isMono) {
       engine.monoSummingJunction.connect(engine.pathMono);
      } else {
       engine.monoSummingJunction.disconnect();
      }
      monoSummingRoutedState.set(engine.monoSummingJunction, targets.isMono);
     } catch {}
    }
   }
   if (targets.isMono) {
    engine.pathStereo.gain.setTargetAtTime(0, time, .05);
    engine.pathMono.gain.setTargetAtTime(.5, time, .05);
    return;
   }
   engine.pathStereo.gain.setTargetAtTime(1, time, .05);
   engine.pathMono.gain.setTargetAtTime(0, time, .05);
  }

  function applyFilterAndDynamicsTargets(engine, time, targets) {
   engine.filters[0]?.gain.setTargetAtTime(targets.boostDb, time, .1);
   engine.filters[1]?.frequency.setTargetAtTime(targets.cutFreq, time, .1);
   engine.filters[2]?.gain.setTargetAtTime(targets.mudCutDb, time, .1);
   engine.filters[3]?.gain.setTargetAtTime(targets.deEsserDb, time, .1);
   if (engine.compressor) {
    engine.compressor.threshold.setTargetAtTime(targets.finalThresh, time, .1);
    engine.compressor.ratio.setTargetAtTime(targets.finalRatio, time, .1);
    if (targets.isNightMode) {
     engine.compressor.attack.setTargetAtTime(.003, time, .1);
     engine.compressor.release.setTargetAtTime(.8, time, .1);
    } else {
     engine.compressor.attack.setTargetAtTime(.015, time, .1);
     engine.compressor.release.setTargetAtTime(.25, time, .1);
    }
   }
   if (engine.pathStereo && engine.pathMono && engine.chainStartNode && engine.compressor && engine.makeupGain) {
    const vocalAllowed = (engine.capabilityProfile?.vocalClarity.mode ?? "enabled") === "enabled";
    const isSpeechPreset = (audioConfig.eqPreset || DEFAULT_EQ_PRESET_ID) === "speech";
    const needsVocalChain = (!!audioConfig.isVocalClarityEnabled || isSpeechPreset) && vocalAllowed || targets.isNightMode || (targets.speedAdaptiveFactor ?? 0) > 0;
    const wasRouted = vocalChainRoutedState.get(engine.makeupGain) ?? true;
    if (needsVocalChain !== wasRouted) {
     try {
      const preChainNode = engine.rateGateGain;
      if (preChainNode) {
       preChainNode.disconnect();
      } else {
       engine.pathStereo.disconnect();
       engine.pathMono.disconnect();
      }
      engine.compressor.disconnect();
      if (needsVocalChain) {
       if (preChainNode) {
        preChainNode.connect(engine.chainStartNode);
       } else {
        engine.pathStereo.connect(engine.chainStartNode);
        engine.pathMono.connect(engine.chainStartNode);
       }
       engine.compressor.connect(engine.makeupGain);
      } else if (preChainNode) {
       preChainNode.connect(engine.makeupGain);
      } else {
       engine.pathStereo.connect(engine.makeupGain);
       engine.pathMono.connect(engine.makeupGain);
      }
      vocalChainRoutedState.set(engine.makeupGain, needsVocalChain);
     } catch {}
    }
   }
   const makeup = engine.makeupGain?.gain;
   if (makeup) {
    const restoreTime = orbitMakeupRestoreTimes.get(makeup);
    if (restoreTime !== void 0 && restoreTime > time) {
     makeup.cancelScheduledValues(restoreTime);
     makeup.setTargetAtTime(targets.finalMakeup, restoreTime, .05);
    } else {
     orbitMakeupRestoreTimes.delete(makeup);
     makeup.setTargetAtTime(targets.finalMakeup, time, .1);
    }
   }
  }

  function applyEqAndBalanceTargets(engine, time, targets) {
   if (engine.eqBands) {
    engine.eqBands.forEach((band, index) => {
     if (targets.eqGains[index] !== void 0) {
      band.gain.setTargetAtTime(targets.eqGains[index], time, .1);
     }
    });
    if (engine.makeupGain && engine.eqBands.length > 1) {
     const needsEqChain = targets.eqGains.some(gain => Math.abs(gain) > .001);
     const wasEqRouted = eqChainRoutedState.get(engine.makeupGain) ?? true;
     if (needsEqChain !== wasEqRouted) {
      const firstBand = engine.eqBands[0];
      const penultimateBand = engine.eqBands[engine.eqBands.length - 2];
      const lastBand = engine.eqBands[engine.eqBands.length - 1];
      if (firstBand && penultimateBand && lastBand) {
       try {
        engine.makeupGain.disconnect();
        penultimateBand.disconnect();
        if (needsEqChain) {
         engine.makeupGain.connect(firstBand);
         penultimateBand.connect(lastBand);
        } else {
         engine.makeupGain.connect(lastBand);
        }
        eqChainRoutedState.set(engine.makeupGain, needsEqChain);
       } catch {}
      }
     }
    }
   }
   const orbitAllowed = (engine.capabilityProfile?.orbit.mode ?? "enabled") !== "disabled";
   if (!engine.panner || engine.isOrbitActive || !!audioConfig.orbitEnabled && !audioConfig.audioMono && orbitAllowed || !("pan" in engine.panner)) {
    return;
   }
   engine.panner.pan.cancelScheduledValues?.(time);
   engine.panner.pan.setTargetAtTime(targets.panValue, time, .1);
  }

  function getActiveAudioSubsystems(playbackRate) {
   if (!audioConfig.audioMaster || !isPageEnabled()) {
    return {
     vocalClarity: false,
     eq: false,
     spatialWidth: false,
     crossfeed: false,
     orbit: false,
     orbit3d: false,
     reverb: false
    };
   }
   const roomPreset = audioConfig.roomPreset || "off";
   const rawReverb = Number(audioConfig.reverbLevel);
   const reverbLevel = Number.isNaN(rawReverb) ? DEFAULTS.REVERB_LEVEL : rawReverb;
   const eqStrength = Number(audioConfig.eqStrength ?? 100);
   const presetId = audioConfig.eqPreset || DEFAULT_EQ_PRESET_ID;
   const isSpeechPreset = presetId === "speech";
   const nightMode = presetId === "night";
   const isMono = !!audioConfig.audioMono;
   return {
    vocalClarity: !!audioConfig.isVocalClarityEnabled || isSpeechPreset || nightMode || resolveSpeedAdaptiveFactor() > 0,
    eq: presetId !== DEFAULT_EQ_PRESET_ID && !isSpeechPreset && eqStrength !== 0 || nightMode,
    spatialWidth: resolveWidthScale() > 0 && !isMono,
    crossfeed: isCrossfeedEffective(),
    orbit: !!audioConfig.orbitEnabled && !isMono,
    orbit3d: !!audioConfig.orbitEnabled && !!audioConfig.orbit3dEnabled && !isMono,
    reverb: roomPresetIsActive(roomPreset) && reverbLevel > 0
   };
  }

  function audioSettingsChangeSound(profile = DEFAULT_AUDIO_CAPABILITY_PROFILE, playbackRate) {
   const eqStrength = Number(audioConfig.eqStrength ?? 100);
   const presetId = audioConfig.eqPreset || DEFAULT_EQ_PRESET_ID;
   const isSpeechPreset = presetId === "speech";
   const roomPreset = audioConfig.roomPreset || "off";
   const rawReverb = Number(audioConfig.reverbLevel);
   const reverbLevel = Number.isNaN(rawReverb) ? DEFAULTS.REVERB_LEVEL : rawReverb;
   const isGraphicEqAllowed = profile.eq.mode === "enabled";
   const isMono = !!audioConfig.audioMono;
   const spatialWidthActive = resolveWidthScale() > 0 && !isMono && profile.spatialWidth.mode !== "disabled";
   const reverbActive = roomPresetIsActive(roomPreset) && reverbLevel > 0 && profile.reverb.mode !== "disabled";
   const nightModeActive = profile.vocalClarity.mode === "enabled" && isGraphicEqAllowed && presetId === "night";
   return (!!audioConfig.isVocalClarityEnabled || isSpeechPreset) && profile.vocalClarity.mode === "enabled" || resolveSpeedAdaptiveFactor(playbackRate, profile) > 0 || isGraphicEqAllowed && presetId !== DEFAULT_EQ_PRESET_ID && !isSpeechPreset && eqStrength !== 0 || resolveVolumeBoost() !== 1 || (Number(audioConfig.audioBalance) || 0) !== 0 || isMono || spatialWidthActive || reverbActive || !!audioConfig.orbitEnabled && !isMono && profile.orbit.mode !== "disabled" || isCrossfeedEffective(profile) || nightModeActive;
  }

  const vocalClarityStateListeners = new Set;

  let pendingAutoplayUnlockCleanup = null;

  let deferredSpeedStateTimer = null;

  function clearDeferredSpeedStateTimer() {
   if (deferredSpeedStateTimer !== null) {
    clearTimeout(deferredSpeedStateTimer);
    deferredSpeedStateTimer = null;
   }
  }

  function clearPendingAutoplayUnlock() {
   pendingAutoplayUnlockCleanup?.();
   pendingAutoplayUnlockCleanup = null;
  }

  function notifyVocalClarityStateListeners() {
   const subsystems = getActiveAudioSubsystems();
   for (const listener2 of [ ...vocalClarityStateListeners ]) {
    try {
     listener2(subsystems);
    } catch {}
   }
  }

  const VocalClarity = {
   enabled: false,
   capabilityProfile: DEFAULT_AUDIO_CAPABILITY_PROFILE,
   context: null,
   source: null,
   filters: [],
   compressor: null,
   limiter: null,
   makeupGain: null,
   volumeBoostGain: null,
   isVolumeBoostActive: false,
   outputGain: null,
   bypassGain: null,
   rateGateGain: null,
   panner: null,
   monoNode: null,
   chainStartNode: null,
   _lastMonoState: null,
   pathStereo: null,
   pathMono: null,
   monoSplitter: null,
   monoSummingJunction: null,
   eqBands: null,
   widthSplitter: null,
   widthDelay: null,
   widthGain: null,
   widthMerger: null,
   _spatialNodesCreated: false,
   orbitLFO: null,
   orbitGain: null,
   isOrbitActive: false,
   reverbSend: null,
   reverbPreDelay: null,
   convolver: null,
   reverbGain: null,
   _reverbCreated: false,
   _reverbSendConnected: false,
   _reverbRoom: null,
   _reverbAppliedKey: null,
   crossfeedSplitter: null,
   crossfeedGain: null,
   _crossfeedCreated: false,
   _crossfeedConnected: false,
   _cachedImpulse: null,
   _cachedImpulseDuration: 0,
   _cachedImpulseDecay: 0,
   _cachedImpulseReverse: false,
   _cachedImpulseDamping: 0,
   _needsSpatialAudio() {
    return needsSpatialAudio(this.capabilityProfile);
   },
   _ensureSpatialNodes() {
    ensureSpatialNodes(this);
   },
   _ensureReverbNodes() {
    ensureReverbNodes(this);
   },
   onStateChange(listener2) {
    vocalClarityStateListeners.add(listener2);
    return () => {
     vocalClarityStateListeners.delete(listener2);
    };
   },
   getActiveSubsystems() {
    return getActiveAudioSubsystems();
   },
   applyCapabilityProfile(profile) {
    this.capabilityProfile = profile;
    this.checkState();
   },
   checkState() {
    if (!isPageEnabled() || !audioConfig.audioMaster || !audioSettingsChangeSound(this.capabilityProfile)) {
     this.disable();
     notifyVocalClarityStateListeners();
     return;
    }
    if (!this.enabled) {
     this.enable();
     if (!this.enabled) {
      notifyVocalClarityStateListeners();
     }
     return;
    }
    this.updateAudioParams();
   },
   toggle(_forceState = null) {
    this.checkState();
   },
   enable() {
    if (!isPageEnabled()) return;
    const videoElement = state.currentVideoElement;
    if (!videoElement) return;
    clearPendingAutoplayUnlock();
    if (reuseActiveVocalClarityGraph(this, videoElement)) {
     this.updateAudioParams();
     return;
    }
    try {
     this.context = AudioContextManager.getContext(!videoElement.paused);
     if (!videoElement.paused && this.context.state === "suspended" && !this.source && !hasMediaElementSource(videoElement, this.context) && typeof this.context.addEventListener === "function") {
      const ctx = this.context;
      AudioContextManager.armUnlockListeners(ctx);
      const onStateChange = () => {
       if (ctx.state === "running") {
        clearPendingAutoplayUnlock();
        this.checkState();
       } else if (ctx.state === "closed") {
        clearPendingAutoplayUnlock();
       }
      };
      ctx.addEventListener("statechange", onStateChange);
      pendingAutoplayUnlockCleanup = () => ctx.removeEventListener("statechange", onStateChange);
      return;
     }
     if (!ensureMediaElementSource(this, videoElement)) {
      this.context = null;
      return;
     }
     buildVocalClarityGraph(this);
     this.enabled = true;
     this.updateAudioParams();
     Logger.info("Audio Engine Active");
    } catch (_e) {
     console.error("YouTubeTempo: Audio Engine Init Failed", _e);
     this.cleanup();
     ErrorHandler.showNotification("Audio Error. Features disabled.", "error");
    }
   },
   disable() {
    if (!this.enabled || !this.source || !this.context) {
     return;
    }
    try {
     cancelPendingRateTransition(this, true);
     if (this.isOrbitActive) {
      stopOrbit(this, this.context.currentTime);
     }
     crossfadeToBypass(this);
     this.enabled = false;
     Logger.info("Audio Engine Bypassed (audio master off, or nothing to process)");
    } catch (err) {
     console.warn("YouTubeTempo: Failed to bypass audio engine:", err);
    }
   },
   updateAudioParams() {
    if (!this.enabled || !audioSettingsChangeSound(this.capabilityProfile)) {
     this.checkState();
     return;
    }
    if (!this.context) return;
    if (state.currentVideoElement && !state.currentVideoElement.paused) {
     AudioContextManager.resume();
    }
    const time = this.context.currentTime;
    const targets = getVocalClarityParamTargets(this.capabilityProfile);
    try {
     applyRoutingTargets(this, time, targets);
    } catch (err) {
     console.warn("YouTubeTempo: Routing error:", err);
    }
    const runStage = (stage, fn) => {
     try {
      fn();
     } catch (err) {
      Logger.debug(`[VocalClarity] Failed to update ${stage}:`, err);
     }
    };
    runStage("filter/dynamics", () => applyFilterAndDynamicsTargets(this, time, targets));
    runStage("eq/balance", () => applyEqAndBalanceTargets(this, time, targets));
    runStage("spatial audio", () => this._updateSpatialAudio(time));
    runStage("reverb", () => this._updateReverb(time));
    runStage("crossfeed", () => updateCrossfeed(this, time, this.capabilityProfile));
    this._updateVolumeBoost(time);
    if (systemConfig.isDebugModeEnabled) {
     Logger.info(`Audio Update | Mono: ${targets.isMono} | Bal: ${targets.balance} | Str: ${targets.strength}`);
    }
    notifyVocalClarityStateListeners();
   },
   _updateSpatialAudio(time) {
    updateSpatialAudio(this, time);
   },
   _updateReverb(time) {
    updateReverb(this, time);
   },
   _updateVolumeBoost(time) {
    updateVolumeBoost(this, time);
   },
   updateStrength() {
    this.updateAudioParams();
   },
   handlePlaybackRateChange(speed) {
    setTrackedAudioPlaybackRate(speed);
    clearDeferredSpeedStateTimer();
    if (!audioConfig.isSpeedAdaptiveClarityEnabled || !audioConfig.audioMaster) {
     return;
    }
    const willActivateOrBypass = !this.enabled && audioSettingsChangeSound(this.capabilityProfile) || this.enabled && !audioSettingsChangeSound(this.capabilityProfile);
    if (willActivateOrBypass && getPendingRateForVideo(state.currentVideoElement) !== null) {
     deferredSpeedStateTimer = setTimeout(() => {
      deferredSpeedStateTimer = null;
      this.checkState();
     }, 90);
     return;
    }
    this.checkState();
   },
   suspendContext() {
    cancelPendingRateTransition(this, true);
    AudioContextManager.suspend();
   },
   resumeContext() {
    AudioContextManager.resume();
   },
   createImpulseResponse(duration, decay, reverse) {
    return createImpulseResponse(this, duration, decay, reverse);
   },
   cleanup() {
    clearPendingAutoplayUnlock();
    clearDeferredSpeedStateTimer();
    setTrackedAudioPlaybackRate(1);
    cleanupVocalClarity(this);
    notifyVocalClarityStateListeners();
   }
  };

  function setVideoPlaybackRate(video, rate) {
   video.playbackRate = rate;
  }

  const EPSILON = 1e-4;

  const EFFECTIVELY_SAME = .001;

  function isSameSpeed(a, b) {
   return Math.abs(a - b) < EFFECTIVELY_SAME;
  }

  function round2(value) {
   return Math.round(value * 100) / 100;
  }

  function clampSpeed(value, bounds) {
   const {min, max} = bounds;
   if (!Number.isFinite(value)) return min;
   const upper = Math.max(min, max);
   return Math.min(upper, Math.max(min, value));
  }

  function normalizeSpeed(value, bounds) {
   return round2(clampSpeed(value, bounds));
  }

  function resolveSpeedChange(input) {
   const {baseSpeed: baseSpeed2, delta, isMagnetEnabled, bounds} = input;
   let effectiveBase = baseSpeed2;
   let magnetVirtualSpeed = input.magnetVirtualSpeed;
   if (magnetVirtualSpeed !== null) {
    const magneticDiff = magnetVirtualSpeed - effectiveBase;
    const isWithinOneStep = Math.abs(magneticDiff) <= Math.abs(delta) + EPSILON;
    const continuesSnapDirection = isWithinOneStep && (delta > 0 && magneticDiff >= -EPSILON || delta < 0 && magneticDiff <= EPSILON);
    if (continuesSnapDirection) {
     const isEffectivelySame = Math.abs(magneticDiff) < EFFECTIVELY_SAME;
     effectiveBase = magnetVirtualSpeed;
     magnetVirtualSpeed = null;
     if (!isEffectivelySame) {
      return {
       speed: normalizeSpeed(effectiveBase, bounds),
       magnetVirtualSpeed: null,
       revealed: true,
       snapped: false
      };
     }
    } else {
     magnetVirtualSpeed = null;
    }
   }
   let targetSpeed = round2(effectiveBase + delta);
   let snapped = false;
   if (isMagnetEnabled) {
    const withinBounds = targetSpeed <= bounds.max && targetSpeed >= bounds.min;
    if (withinBounds) {
     if (delta > 0) {
      const crossedBoundary = Math.ceil(effectiveBase);
      if (effectiveBase < crossedBoundary && targetSpeed >= crossedBoundary) {
       magnetVirtualSpeed = targetSpeed;
       targetSpeed = crossedBoundary;
       snapped = true;
      }
     } else if (delta < 0) {
      const crossedBoundary = Math.floor(effectiveBase);
      if (effectiveBase > crossedBoundary && targetSpeed <= crossedBoundary) {
       magnetVirtualSpeed = targetSpeed;
       targetSpeed = crossedBoundary;
       snapped = true;
      }
     }
    }
   }
   return {
    speed: normalizeSpeed(targetSpeed, bounds),
    magnetVirtualSpeed,
    revealed: false,
    snapped
   };
  }

  const SPEED_OVERRIDE_SOURCES = {
   SILENCE_SKIP: "silence-skip",
   SMART_REVIEW: "smart-review",
   TURBO: "turbo"
  };

  const SPEED_OVERRIDE_PRIORITIES = {
   SILENCE_SKIP: 10,
   SMART_REVIEW: 20,
   TURBO: 30
  };

  function resolveEffectiveSpeed(input) {
   const {baseSpeed: baseSpeed2, overrides: overrides2, bounds} = input;
   let active = null;
   for (const request of overrides2) {
    if (!active || request.priority > active.priority || request.priority === active.priority && request.requestedAt > active.requestedAt) {
     active = request;
    }
   }
   const isTurbo = active?.source === SPEED_OVERRIDE_SOURCES.TURBO;
   const isSilenceSkip = active?.source === SPEED_OVERRIDE_SOURCES.SILENCE_SKIP;
   const requested = active ? isSilenceSkip ? Math.max(active.speed, baseSpeed2) : active.speed : baseSpeed2;
   return {
    speed: clampSpeed(requested, isTurbo || isSilenceSkip ? {
     min: bounds.min,
     max: isTurbo ? 16 : DEFAULTS.SILENCE_SKIP_SPEED_MAX
    } : bounds),
    activeOverride: active
   };
  }

  let baseSpeed = null;

  let lastRequestedAt = 0;

  const overrides = new Map;

  let listener = null;

  const publishObservers = new Set;

  let lastResolution = {
   speed: 1,
   activeOverride: null
  };

  let advertRateActive = false;

  function registerSpeedAuthorityListener(speedListener) {
   listener = speedListener;
  }

  function subscribeSpeedAuthority(observer) {
   publishObservers.add(observer);
   return () => {
    publishObservers.delete(observer);
   };
  }

  function hasBaseSpeed() {
   return baseSpeed !== null;
  }

  function setBaseSpeed(speed) {
   baseSpeed = speed;
   publish();
  }

  function readElementRate() {
   const video = state.currentVideoElement;
   return getPendingRateForVideo(video) ?? video?.playbackRate;
  }

  function requestSpeedOverride(source2, speed, priority) {
   if (!lastResolution.activeOverride && !isAdPlaying() && !advertRateActive) {
    const elementRate = readElementRate();
    if (elementRate !== void 0) {
     baseSpeed = elementRate;
    }
   }
   adoptBaseIfUnset();
   const requestedAt = Math.max(Date.now(), lastRequestedAt + 1);
   lastRequestedAt = requestedAt;
   overrides.set(source2, {
    source: source2,
    speed,
    priority,
    requestedAt
   });
   publish();
  }

  function releaseSpeedOverride(source2) {
   if (overrides.delete(source2)) {
    publish();
   }
  }

  function clearSpeedOverrides() {
   advertRateActive = false;
   if (overrides.size > 0) {
    overrides.clear();
    publish();
   }
  }

  function getEffectiveSpeed() {
   return lastResolution.speed;
  }

  function getUserSpeed() {
   const elementRate = getPendingRateForVideo(state.currentVideoElement) ?? state.currentVideoElement?.playbackRate;
   if (lastResolution.activeOverride || isAdPlaying() || advertRateActive) {
    return baseSpeed ?? elementRate ?? 1;
   }
   return elementRate ?? baseSpeed ?? 1;
  }

  function reassertEffectiveSpeed() {
   publish();
  }

  function getActiveOverrideSource() {
   return lastResolution.activeOverride?.source ?? null;
  }

  function adoptBaseIfUnset() {
   if (baseSpeed === null) {
    baseSpeed = readElementRate() ?? 1;
   }
  }

  function speedBounds() {
   return {
    min: playbackConfig.minSpeed,
    max: playbackConfig.maxSpeed
   };
  }

  function notifyPublishObservers(speed, activeOverrideSource) {
   for (const observer of [ ...publishObservers ]) {
    try {
     observer(speed, activeOverrideSource);
    } catch {}
   }
  }

  function notifyExternalPlaybackRate(rate) {
   if (Number.isFinite(rate) && rate > 0 && !isAdPlaying()) {
    notifyPublishObservers(rate, lastResolution.activeOverride?.source ?? null);
   }
  }

  function publish() {
   const effectiveBase = baseSpeed ?? readElementRate() ?? 1;
   lastResolution = resolveEffectiveSpeed({
    baseSpeed: effectiveBase,
    overrides: [ ...overrides.values() ],
    bounds: speedBounds()
   });
   const video = state.currentVideoElement;
   const adPlaying = isAdPlaying();
   advertRateActive = adPlaying;
   if (video && isPageEnabled() && !adPlaying) {
    const currentEffectiveRate = getPendingRateForVideo(video) ?? video.playbackRate;
    if (Math.abs(currentEffectiveRate - lastResolution.speed) > .001) {
     flushAmbientPlayback();
    }
    writeToVideo(video, lastResolution.speed);
   }
   listener?.(lastResolution.speed, lastResolution.activeOverride?.source ?? null);
   notifyPublishObservers(adPlaying ? 1 : lastResolution.speed, adPlaying ? null : lastResolution.activeOverride?.source ?? null);
  }

  function playAdvertAtNormalRate(video) {
   cancelPendingRateTransition(VocalClarity);
   advertRateActive = true;
   notifyPublishObservers(1, null);
   if (Math.abs(video.playbackRate - 1) <= .001) return;
   flushAmbientPlayback();
   if (PlaybackRateInterceptor.originalDescriptor) {
    PlaybackRateInterceptor.setSpeedDirect(video, 1, {
     isOverrideWrite: true
    });
   } else {
    setVideoPlaybackRate(video, 1);
   }
  }

  function writeToVideo(video, speed) {
   scheduleSmoothRateWrite(VocalClarity, video, speed, () => {
    writeToVideoImmediate(video, speed);
   });
  }

  function writeToVideoImmediate(video, speed) {
   if (PlaybackRateInterceptor.originalDescriptor) {
    PlaybackRateInterceptor.setSpeedDirect(video, speed, {
     isOverrideWrite: lastResolution.activeOverride !== null
    });
   } else {
    setVideoPlaybackRate(video, speed);
   }
  }

  let _core = null;

  function registerCoreBridge(callbacks) {
   _core = callbacks;
  }

  function getCoreBridge() {
   if (!_core) {
    throw new Error("Core bridge not registered. Call registerCoreBridge() during initialization.");
   }
   return _core;
  }

  function tryGetCoreBridge() {
   return _core;
  }

  function buildHelpFeatures() {
   return [ {
    tab: "Speed Control",
    items: [ {
     name: "Basic",
     desc: "Choose how much each slower/faster click changes the speed, and set your minimum and maximum speeds. Reset toggles between 1x (or your Fixed Start Speed when enabled) and your previous speed. Adverts play at YouTube's speed and your speed returns automatically afterwards. In settings, sliders can be reset via their Reset button or a double-click and numeric fields via their Reset button; both tune with arrow keys or the +/- spinner buttons. The speed display, slider and Speed Trail smoothly follow a multi-stop colour scale anchored at 1x coral (sky blue, violet and rose below 1x; amber, lime, emerald green and teal as speed climbs above 1x)."
    }, {
     name: "Behavior",
     desc: "Start videos at a chosen speed, or play music at 1x while keeping your preferred speed for other videos. Music detection uses YouTube's category, so some lessons and reactions may count as music too. Speed Magnet makes it easier to land on whole speeds such as 1x and 2x."
    }, {
     name: "Turbo Mode",
     desc: "Hold Space or press on the video to speed up, then let go to return to your speed. It may go past Max Speed, up to 16x; above 4x some browsers mute the sound, which suits skimming by eye. Turbo Sounds, the Turbo Screen Effect and Turbo Pressure each have their own switch."
    }, {
     name: "Auto Speed",
     desc: "Combines Smart Silence Speed (Silence Skipper) and Speed Trainer to adjust playback rate automatically. Smart Silence Speed temporarily speeds up quiet gaps; it does not jump ahead or seek past video. A conservative speech-aware guard looks for voice-like sound and waits around it before speeding up. This is not speech recognition: it cannot guarantee that every quiet word is protected, and may leave noise or music unskipped. If too little video is loaded ahead in the buffer, it backs off to your chosen speed. It also backs off if the browser delays audio checks, including in a background tab, and waits for reliable checks to resume. Your manual speed is kept, not overwritten. Skip Speed is a fixed temporary target from 1.5–16×, independent of Max Speed, with a 2.75× default. It never slows an already faster chosen speed. Above 4×, its tooltip warns that the beginning of speech may be rushed or missed. Under Advanced, Min Silence (s) sets how long a gap must stay quiet in video time; raise it to leave shorter pauses alone. An extra brief real-time wait protects natural speech pauses even when you choose a short value. Sensitivity sets how much sound can count as quiet: higher values accept louder gaps, lower values are more cautious. The speech guard still takes priority. Skip Wave only changes the speed display while skipping. Speed Trainer builds up your listening pace gradually with Trainer Interval and Trainer Step, applying steps to your current session without overwriting your saved start speed."
    } ]
   }, {
    tab: "Audio",
    items: [ {
     name: "Volume & Balance",
     desc: "Enable Audio Features is the master bypass for all audio processing. Volume Boost makes quiet videos louder, up to 400%; high values can cause distortion, so start low and raise it carefully, especially with headphones. If sound plays in only one ear, Mono sends the same level-matched mix to both ears (and automatically pauses Stereo Width, Crossfeed, and 8D Orbit). Balance moves the sound towards the left or right ear. Preserve Pitch (on by default) keeps original voice pitch when changing speed; turn it off for smooth, stutter-free slow playback (< 1.00×) with natural pitch shift and zero audio-engine overhead."
    }, {
     name: "Equalizer",
     desc: "Shape the sound with Speech (voice clarity & leveling; cannot recover words missing from the recording), Bass, Ultra Bass, Treble, Electronic, Rock, Classical, Vocal, Soft, Night, Podcast and Cinema presets in a 4×3 grid. Click the active preset again to turn EQ off (Flat). The Strength slider stays in place (disabled when off so the grid never shifts), adjusting Speech intensity (0%–150%) or graphic EQ intensity (0%–200%) per preset. Speed-Adaptive Clarity (also available on the quick-tools toolbar, with live Standby status at 1.25× or below and Active status above 1.25×) automatically sharpens fast speech and softens high-speed metallic harshness above 1.25× while staying completely idle at 1.00×; Reset Equalizer turns EQ and Speed-Adaptive Clarity off and restores default strengths."
    }, {
     name: "Spatial Audio Effects",
     desc: "Organized into three compact sub-tabs (Stage, Room, Motion) with active indicator dots and two controls per tab so switching tabs or enabling options never shifts controls underneath. Stage provides Stereo Width (0%–200%; 0% is off, blending Mid/Side widening and comb-free All-Pass stereoization for both stereo and mono tracks) plus single-row Headphone Crossfeed (Off, Subtle, Natural, Speaker; automatically pauses in Force Mono or 3D HRTF). Room adds acoustic spaces (Studio, Room, Hall or Stadium — click an active tile again to turn off) with voice-friendly Abbey Road room shaping built in and an Ambience Level slider. Motion controls 8D Orbit (Off, 2D stereo pan, or 3D binaural HRTF) and Orbit Speed. Reset Spatial Audio restores all spatial defaults."
    } ]
   }, {
    tab: "Tools",
    items: [ {
     name: "Playback",
     desc: "Cumulative Seeking adds repeated seek key presses into one larger move; Seek Trail shows that move. Soft Seek smooths small moves. Podcast Mode hides the video and minimizes streaming to 144p to save laptop battery and reduce desktop CPU, GPU & power usage, displaying a clean audio-focus card over the video preview thumbnail with a direct Exit Podcast Mode control (also toggleable from quick tools, settings, and Alt+P). Background Saver enables Podcast Mode automatically after your chosen Delay (s) while a regular video continues playing in a hidden tab, and automatically restores the video feed and quality the moment you return to the tab. Podcast Mode and Background Saver are for regular videos, not Shorts."
    }, {
     name: "Shorts & Live",
     desc: "Enable on Shorts shows a compact control dock below the native top controls and applies your playback/audio preferences. Turn it off to remove the dock, stop YouTubeTempo effects and shortcuts, and restore native playback without erasing your preferences. Re-enable it from a regular video. Auto-next is off by default; use its dock button or this settings group to turn it on. It clicks YouTube’s native Next button only after the active Short actually ends, never early. Looping is temporarily disabled and restored when Auto-next is turned off or the player changes. Ads, hidden tabs and inactive videos cannot advance; a missing or disabled Next button is left alone. Separate Shorts Speed stores an independent speed for Shorts so changing speed on Shorts does not alter your normal video speed. Live Rewind tries to enable rewind and seeking on live streams where YouTube hides those controls; only the part of the stream still available from YouTube can be replayed. Even when DVR is switched off, Live Rewind lets you rewind as far as your browser has buffered. While rewound, the player badge shows how many seconds behind live you are (-XXs); click it to jump Back to live. Catching up to the live edge above 1x automatically brakes speed back to 1.00x to prevent stalling."
    }, {
     name: "Smart Review",
     desc: "Replay something you missed: rewind and briefly listen more slowly, then return to your normal pace. Set the review duration and speed; Scale by Speed adjusts the rewind amount to your listening speed."
    }, {
     name: "Time Saved",
     desc: "Shows how much real-world time you save compared with watching at 1x, including Turbo and silence skips. Rewinding does not subtract from your total: if you re-watch a section above 1x, the time you save on that replay counts too. Watching below 1x reduces the total (down to zero). View totals for this video and all time, show the live badge in the player, or reset the counter."
    } ]
   }, {
    tab: "System",
    items: [ {
     name: "Interface",
     desc: "Choose speed buttons or a slider (double-click the player slider to reset/toggle speed), a monochrome look, compact settings and window opacity. Player speed, remaining time and time saved readouts stay on one line and follow YouTube’s player font size; hovering or interacting with YouTubeTempo controls keeps the control bar and cursor visible, opening YouTubeTempo settings dismisses an open YouTube settings menu, and each settings tab remembers its open card independently. Show Shortcut Icons (off by default) reveals the quick-action shortcut icons bar inside the settings window; Quick Tools on Hover opens the same bar when resting the pointer on the speed display: Cinema Mode, Screenshot, Speed-Adaptive Clarity, Podcast Mode, Live Rewind and Smart Silence Speed. Screenshot Mode saves the current frame to a file or copies it to the clipboard (your browser may ask for clipboard permission). Cinema Mode dims the page outside the player; click outside the player or use the same button to leave it. Choose whether remaining time and time saved appear in the player. Control Sounds can be turned off separately."
    }, {
     name: "Effects",
     desc: "Reduce Motion tones down movement, and Control Effects changes the visual feedback (including the hover light sweep) across player controls, the speed readout, settings controls, tooltips, modals, and toasts. Speed Trail draws a colour-coded strip above the progress bar for sections watched away from your default speed (and stays colour-coded even in Monochrome Style): jumping back or ahead leaves the strip untouched, and re-watching a section updates it with your latest speed. Effects for a single feature, such as the Turbo screen effect or Skip Wave, are in that feature's own settings."
    }, {
     name: "Keyboard",
     desc: "Choose keys for speed changes, Smart Review, Silence Skipper and Podcast Mode, and decide whether they replace YouTube shortcuts. Use Wheel on Slider and Wheel on Speed Text to change playback speed with the mouse wheel over the slider or speed readout. The Shortcuts section of this guide lists the currently registered keys."
    }, {
     name: "Advanced",
     desc: "High-Speed Performance Mode (across Watch, Embed, and Shorts) switches Auto codec to No AV1 (disabling Auto while on and restoring your previous codec when turned off), caps 60fps video streams to 30fps on load, and disables ambient lighting and heavy animations at 2.0x+ (reloads at your current timestamp on Watch, Embed (/embed/<id>), and Live VOD; timestamp is not preserved on Shorts). Video Codec controls which video formats YouTube may pick (page reload required): Auto allows AV1, VP9 and H.264; No AV1 blocks AV1 even at 1440p/4K while keeping hardware-friendly 4K VP9; H.264 forces H.264/AVC1 (blocks AV1, VP8 and VP9) up to 1080p for minimal CPU load. Developer Mode enables detailed diagnostic logging and extra console troubleshooting commands (debugYTT(), yttSelectors(), yttInjection(), yttGovernance()) after reload; yttDiagnose() works even when Developer Mode is off. Factory Reset restores saved settings to their defaults; use it only when you want to start over."
    } ]
   } ];
  }

  let cachedHelpFeatures = null;

  const en = {
   UI: {
    CLOSE: "Close",
    AUTO_NEXT: "auto next",
    PODCAST_MODE_ON: "Podcast Mode: ON (Video Hidden + 144p)",
    PODCAST_MODE_OFF: "Podcast Mode: OFF",
    PODCAST_BADGE_TITLE: "Podcast Mode",
    PODCAST_BADGE_STATUS: "Audio-Only · 144p",
    PODCAST_SAVINGS_DESC: "Video stream minimized to 144p — saves laptop battery and reduces desktop CPU, GPU & power usage.",
    PODCAST_EXIT_BTN: "Exit Podcast Mode",
    PODCAST_EXIT_TOOLTIP: "Return to normal video playback and quality",
    TOOLTIP_SLOWER: "Slow Down",
    TOOLTIP_RESET: "Reset Speed",
    TOOLTIP_RETURN: "Return to {speed}x",
    TOOLTIP_SLIDER_DOUBLE_CLICK: "Double-click: {action}",
    PLAYBACK_SPEED: "Playback Speed",
    TOOLTIP_FASTER: "Speed Up",
    TOOLTIP_TIME_SAVED: "Real-world time saved on this video by watching above 1x. All time: {total}",
    TOOLTIP_SPEED_SETTINGS: "Speed Settings",
    TOOLTIP_SPEED_DURING_AD: "Advert: it plays at YouTube's speed, and yours comes back after it. Speed Settings",
    TOOLTIP_STEP_TO: "{action} to {speed}x",
    TOOLTIP_MAX_REACHED: "Already at the highest speed",
    TOOLTIP_MIN_REACHED: "Already at the lowest speed",
    TOOLTIP_BACK_TO_LIVE: "Back to live"
   },
   SETTINGS: {
    TITLE: "YouTubeTempo",
    FX: {
     TITLE: "Control Effects",
     LIVELY: "Lively",
     LIVELY_HINT: "Color fill and light sweep on hover, with icon motion",
     CALM: "Calm",
     CALM_HINT: "Color fill only, with no sweep or movement",
     OFF: "Off",
     OFF_HINT: "Instant, with no animation. Lightest on low-end PCs"
    },
    LINKS: {
     SUPPORT: "Help / Info",
     REPO: "GitHub Repo",
     AUTHOR: "Developer on X"
    },
    SECTIONS: {
     INTERFACE: "Interface",
     EFFECTS: "Effects",
     TIME_SAVED: "Time Saved",
     SPEED_CONTROL: "Speed Control",
     FEATURES: "Tools",
     SYSTEM: "System",
     SPEED_BASIC: "Basic",
     SPEED_BEHAVIOR: "Behavior",
     TURBO: "Turbo Mode",
     REVIEW: "Smart Review",
     AUTO_SPEED: "Auto Speed",
     PLAYBACK: "Playback",
     AUDIO: "Audio",
     VOLUME_AND_BALANCE: "Volume & Balance",
     EQUALIZER: "Equalizer",
     SPATIAL_AUDIO: "Spatial Audio Effects",
     SHORTS_AND_LIVE: "Shorts & Live",
     SHORTCUTS: "Keyboard",
     ADVANCED: "Advanced"
    },
    TAB_LABELS: {
     SPEED: "Speed",
     AUDIO: "Audio",
     TOOLS: "Tools",
     SYSTEM: "System"
    },
    TOOLBAR: {
     STATE: "{tool}: {state}",
     ON: "On",
     OFF: "Off",
     CINEMA_MODE: "Cinema Mode",
     SCREENSHOT: "Screenshot",
     SPEED_ADAPTIVE_CLARITY: "Speed-Adaptive Clarity",
     SPEED_ADAPTIVE_CLARITY_HINT: "Speed-Adaptive Clarity (active above 1.25×)",
     SPEED_ADAPTIVE_CLARITY_STANDBY: "Speed-Adaptive Clarity — Standby (starts above 1.25×)",
     SPEED_ADAPTIVE_CLARITY_ENGINE_OFF: "Speed-Adaptive Clarity — Standby (Audio Engine off)",
     SPEED_ADAPTIVE_CLARITY_ACTIVE: "Speed-Adaptive Clarity — Active ({speed})",
     SPEED_ADAPTIVE_TOAST_STANDBY: "Speed-Adaptive Clarity: On (activates above 1.25×)",
     SPEED_ADAPTIVE_TOAST_ENGINE_OFF: "Speed-Adaptive Clarity: On (enable Audio Engine to apply)",
     PODCAST_MODE: "Podcast Mode",
     LIVE_REWIND: "Live Rewind",
     SILENCE_SKIP: "Smart Silence Speed"
    },
    BADGES: {
     WATCH_ONLY: "Watch only"
    },
    LABELS: {
     SC_PODCAST: "Podcast Mode",
     ENABLE_SHORTS: "Enable on Shorts",
     SHORTS_AUTO_NEXT: "Auto-next",
     SHORTS_SEPARATE_SPEED: "Separate Shorts Speed",
     USE_SLIDER: "Use Slider",
     SPEED_CONTROLS: "Speed Controls",
     SPEED_CONTROLS_BUTTONS: "Buttons",
     SPEED_CONTROLS_SLIDER: "Slider",
     WHEEL_SLIDER: "Wheel on Slider",
     WHEEL_TEXT: "Wheel on Speed Text",
     MONOCHROME: "Monochrome Style",
     SOUNDS_CONTROL: "Control Sounds",
     SPEED_STEP: "Speed Step",
     MIN_SPEED: "Min Speed",
     MAX_SPEED: "Max Speed",
     FIXED_START: "Fixed Start Speed",
     START_SPEED: "Start Speed",
     SPEED_TRAINER: "Enable Trainer",
     TRAINER_INTERVAL: "Trainer Interval (s)",
     TRAINER_STEP: "Trainer Step",
     ENABLE_TURBO: "Enable Turbo",
     TURBO_SPEED: "Turbo Speed",
     ENABLE_REVIEW: "Enable Smart Review",
     REVIEW_DURATION: "Duration (s)",
     REVIEW_SPEED: "Review Speed",
     REVIEW_SCALE: "Scale by Speed",
     SHOW_REMAINING: "Show Remaining Time",
     CUMULATIVE_SEEK: "Cumulative Seeking",
     SOFT_SEEK: "Soft Seek",
     PODCAST_MODE: "Podcast Mode",
     SILENCE_SKIPPER: "Silence Skipper",
     ENABLE_SILENCE_SKIP: "Smart Silence Speed",
     SILENCE_SKIP_SPEED: "Skip Speed",
     SILENCE_SENSITIVITY: "Sensitivity",
     SILENCE_MIN_DURATION: "Min Silence (s)",
     SC_SILENCE_SKIP: "Silence Skip",
     TURBO_SOUNDS: "Turbo Sounds",
     TURBO_EFFECT: "Turbo Screen Effect",
     TURBO_PRESSURE: "Turbo Pressure",
     SILENCE_WAVE: "Skip Wave",
     SEEK_TRAIL: "Seek Trail",
     SPEED_TRAIL: "Speed Trail on the Timeline",
     TIME_SAVED: "Count Time Saved",
     TIME_SAVED_CHIP: "Show Time Saved",
     TIME_SAVED_VIDEO: "This Video",
     TIME_SAVED_TOTAL: "All Time",
     TIME_SAVED_RESET: "Reset Time Saved",
     SETTINGS_OPACITY: "Window Opacity",
     COMPACT_SETTINGS: "Compact Settings",
     SETTINGS_TOOLBAR: "Show Shortcut Icons",
     QUICK_TOOLS: "Quick Tools on Hover",
     REDUCE_MOTION: "Reduce Motion",
     BG_SAVER: "Background Saver",
     BG_DELAY: "Delay (s)",
     SPEED_MAGNET: "Speed Magnet",
     MUSIC_NORMAL_SPEED: "Music at Normal Speed",
     SC_SLOWER: "Slower",
     SC_RESET: "Reset",
     SC_FASTER: "Faster",
     SC_REVIEW: "Review",
     SC_OVERRIDE: "Override YouTube",
     FORCE_H264: "Force H.264",
     VIDEO_CODEC: "Video Codec",
     VIDEO_CODEC_MODES: {
      AUTO: "Auto",
      BLOCK_AV1: "No AV1",
      H264: "H.264"
     },
     PERFORMANCE_MODE: "High-Speed Performance Mode",
     DEV_MODE: "Developer Mode",
     VOCAL_CLARITY_STRENGTH: "Strength",
     SPEED_ADAPTIVE_CLARITY: "Speed-Adaptive Clarity",
     ENABLE_AUDIO_MASTER: "Enable Audio Features",
     PRESERVE_PITCH: "Preserve Pitch",
     AUDIO_MONO: "Force Mono (Fix 1-Ear Audio)",
     AUDIO_BALANCE: "Balance",
     SPATIAL_SUBTABS_ARIA: "Spatial audio categories",
     SPATIAL_SUBTABS: {
      STAGE: "Stage",
      ROOM: "Room",
      MOTION: "Motion"
     },
     REVERB_LEVEL: "Ambience Level",
     STEREO_WIDTH: "Stereo Width",
     ORBIT_MODE: "8D Orbit",
     ORBIT_MODES: {
      OFF: "Off",
      STEREO_2D: "2D",
      BINAURAL_3D: "3D"
     },
     ORBIT_SPEED: "Orbit Speed (Hz)",
     ROOM: "Room Ambience",
     ROOM_PRESETS: {
      STUDIO: "Studio",
      ROOM: "Room",
      HALL: "Hall",
      STADIUM: "Stadium"
     },
     CROSSFEED: "Headphone Crossfeed",
     CROSSFEED_LEVELS: {
      OFF: "Off",
      SUBTLE: "Subtle",
      NATURAL: "Natural",
      SPEAKER: "Speaker"
     },
     SPATIAL_RESET: "Reset Spatial Audio",
     EQ_STRENGTH: "EQ Strength (%)",
     EQ_RESET: "Reset Equalizer",
     FACTORY_RESET: "Factory Reset",
     VOLUME_BOOST: "Volume Boost",
     LIVE_REWIND: "Live Rewind",
     SCREENSHOT_MODE: "Screenshot Mode",
     SCREENSHOT_FILE: "File",
     SCREENSHOT_COPY: "Copy",
     EQ: {
      SPEECH: "Speech",
      BASS: "Bass",
      ULTRA_BASS: "Ultra Bass",
      TREBLE: "Treble",
      ELECTRONIC: "Electronic",
      ROCK: "Rock",
      CLASSICAL: "Classical",
      VOCAL: "Vocal",
      SOFT: "Soft",
      NIGHT: "Night",
      PODCAST: "Podcast",
      CINEMA: "Cinema"
     }
    },
    DESCRIPTIONS: {
     SC_PODCAST: "Toggle Podcast Mode on normal videos (default: Alt+P).",
     ENABLE_SHORTS: "Show YouTubeTempo on Shorts and apply your playback/audio preferences. When off, Shorts keeps native playback with no YouTubeTempo effects or shortcuts. Re-enable from a regular video.",
     SHORTS_AUTO_NEXT: "On Shorts only: click YouTube’s Next button after the active video finishes. Off by default. While on, looping is temporarily disabled; turning this off restores it. Hidden tabs and ads do not advance.",
     SHORTS_SEPARATE_SPEED: "Remember an independent playback speed for Shorts instead of sharing your regular video speed.",
     USE_SLIDER: "Slider instead of buttons. Double-click to reset. (Disabled on embed players)",
     SPEED_CONTROLS: "Choose buttons or a slider for Watch speed controls. Double-click slider to reset. (Disabled on embed players)",
     WHEEL_SLIDER: "Change speed by scrolling on the slider.",
     WHEEL_TEXT: "Change speed by scrolling on the text indicator.",
     MONOCHROME: "Removes every colour, on the player and in these settings.",
     SOUNDS_CONTROL: "Sound feedback for speed changes.",
     SPEED_STEP: "Amount per click/step.",
     MIN_SPEED: "Minimum speed limit.",
     MAX_SPEED: "Maximum speed limit.",
     FIXED_START: "Start all videos at a fixed speed.",
     START_SPEED: "Speed to use when Fixed Start is enabled.",
     SPEED_TRAINER: "Auto-increase speed over time (Cruise Control).",
     TURBO_SOUNDS: "Play a short sound when Turbo starts and ends.",
     TURBO_EFFECT: "Light streaks rush across the video while Turbo is held.",
     TURBO_PRESSURE: "The longer Turbo is held, the faster the beam runs and the hotter the badge glows.",
     SILENCE_WAVE: "A small sound wave moves inside the speed readout during a skip.",
     SEEK_TRAIL: "A streak of light leaves the seek badge toward where the video is going.",
     SPEED_TRAIL: "A coloured strip above the timeline marks the parts you watched away from the default speed. Rewinding and re-watching updates the strip with your latest playback speed.",
     TIME_SAVED: "Counts the real-world time you save by watching faster than 1x, including Turbo, silence skips and re-watched sections.",
     TIME_SAVED_VIDEO: "Real-world time saved on this video above 1x (rewinding does not subtract).",
     TIME_SAVED_TOTAL: "Total real-world time saved across all videos.",
     TIME_SAVED_RESET: "Reset both This Video and All Time saved counters to zero.",
     TIME_SAVED_CHIP: "Shows the real-world time saved on this video beside the player time, with or without Show Remaining Time.",
     NEEDS_TIME_SAVED: "Turn on Count Time Saved first.",
     NEEDS_CUMULATIVE_SEEK: "Turn on Cumulative Seeking first.",
     MOTION_OVERRIDDEN: "Reduce Motion is on, so this stays off for now.",
     SETTINGS_OPACITY: "How solid the settings window is, from 5% to fully solid at 100%.",
     COMPACT_SETTINGS: "Tighter rows and cards, so more fits on screen.",
     SETTINGS_TOOLBAR: "Display the quick-action shortcut icons bar inside the settings window.",
     QUICK_TOOLS: "Rest the pointer on the speed readout to get the tool icons without a click.",
     REDUCE_MOTION: "Stills the sweeps, the Turbo effects and every other decorative movement. Colours and states stay.",
     TRAINER_INTERVAL: "Seconds between speed increases.",
     TRAINER_STEP: "Amount to increase speed by.",
     ENABLE_TURBO: "Hold Space to temporarily speed up.",
     TURBO_SPEED: "Speed when holding Space, up to 16x, past Max Speed too. Browsers mute the sound above 4x, so higher is for skimming by eye.",
     ENABLE_REVIEW: "Rewind and slow down to review.",
     REVIEW_DURATION: "Seconds to rewind.",
     REVIEW_SPEED: "Max speed during review.",
     REVIEW_SCALE: "ON: real-time seconds. OFF: video seconds.",
     SHOW_REMAINING: "Display adjusted remaining time.",
     CUMULATIVE_SEEK: "Accumulate seeks with arrow keys.",
     SOFT_SEEK: "Fade audio during speed seeking.",
     PODCAST_MODE: "Drops video to 144p and hides playback behind a clean audio card — saves laptop battery and cuts desktop CPU, GPU & power draw.",
     BG_SAVER: "Automatically switches playing videos to 144p Podcast Mode after Delay (s) while the tab is hidden, then restores video as soon as you return.",
     BG_DELAY: "Seconds the tab must stay hidden while playing before Background Saver activates.",
     FACTORY_RESET_CONFIRM: "Reset all YouTubeTempo settings, custom shortcuts, and saved totals back to their defaults? The page will reload.",
     SPEED_MAGNET: "Snaps to whole numbers (1.0, 2.0) when crossed. Acts as a smart pause.",
     MUSIC_NORMAL_SPEED: "Videos in YouTube's Music category start at 1.00x, and a speed you pick in one is not saved, so the next video starts where you left off. The category also holds some lessons and reactions: change the speed and that video keeps it.",
     SC_SLOWER: "Key to decrease speed.",
     SC_RESET: "Key to reset/toggle speed.",
     SC_FASTER: "Key to increase speed.",
     SC_REVIEW: "Key to trigger Smart Review.",
     SC_OVERRIDE: "Prevent default YouTube actions.",
     FORCE_H264: "Low CPU mode. Limits to 1080p. Reload required.",
     VIDEO_CODEC: "Choose which video codecs YouTube can serve (reload required). Auto allows all codecs; No AV1 blocks AV1 while keeping 1440p/4K VP9; H.264 blocks AV1, VP8 and VP9 up to 1080p for older GPUs.",
     PERFORMANCE_MODE: "Reduces CPU and GPU load at high speeds: blocks AV1, caps 60fps streams to 30fps on load, and disables heavy ambient effects at 2.0x and above (applies to Watch, Embed, and Shorts; reloads at current timestamp on Watch, Embed (/embed/<id>), and Live VOD — timestamp is not preserved on Shorts).",
     CODEC_TOOLTIPS: {
      AUTO: "Auto: Let YouTube pick AV1, VP9 or H.264 normally (4K supported).",
      AUTO_DISABLED_BY_PERF: "Auto is locked while High-Speed Performance Mode is on (AV1 stays blocked; turn off Performance Mode to restore Auto).",
      BLOCK_AV1: "No AV1 (4K VP9): Blocks heavy AV1 streams while keeping 1440p/4K VP9 hardware decode.",
      H264: "H.264 Only (Max 1080p): Blocks AV1, VP8 and VP9 for lightest CPU/GPU decoding."
     },
     DEV_MODE: "Enables detailed diagnostic logging and additional YouTubeTempo troubleshooting commands in the browser console (debugYTT, yttSelectors, yttInjection, yttGovernance). yttDiagnose() is always available. Reload required.",
     ENABLE_SILENCE_SKIP: "Automatically speed up silent portions of videos by listening to the audio.",
     SILENCE_SKIP_SPEED: "Fixed speed during quiet sections (1.5–16×), independent of Max Speed. Default: {speed}×. Skipping stops if the buffer is insufficient.",
     SILENCE_SKIP_HIGH_SPEED_WARNING: "Warning: Above 4×, the beginning of speech may be rushed or missed. Lower the skip speed if this happens; up to 16× remains available independently of Max Speed.",
     SILENCE_SENSITIVITY: "Audio Threshold: Lower = stricter (needs near silence). Higher = tolerates background noise. Once a recording shows a clear gap between its quiet and its loud parts, a steady room hum also counts as silence, while audio that is equally loud throughout is never skipped.",
     SILENCE_MIN_DURATION: "Reaction Time: Minimum silence duration required to trigger skip. Lower = faster reaction. A 0.35s real-time wait protects natural speech pauses even when you choose a short value.",
     SC_SILENCE_SKIP: "Keyboard shortcut to toggle Silence Skip on/off (default: Alt+K).",
     AUDIO_MASTER: "Master switch for all audio enhancement (EQ, Vocal Clarity, Volume Boost, Balance, Spatial).",
     AUDIO_MONO: "Mixes stereo channels into centered mono with level matching (pauses Stereo Width, Crossfeed, and 8D Orbit).",
     AUDIO_BALANCE: "Adjust Left/Right volume balance.",
     ROOM_AMBIENCE: "Add voice-friendly acoustic room depth cleanly suited for both speech and music. Click an active room again to turn ambience off.",
     REVERB_LEVEL: "Adjust the intensity of the room ambience (0% - 100%).",
     STEREO_WIDTH: "Widen stereo soundstage and add natural stereo space to mono tracks (0% = off, 200% = ultra-wide; sub-bass stays centered). Bypassed in Force Mono.",
     ORBIT_MODE: "Rotate sound around you in 2D stereo or 3D binaural (HRTF) space (paused in Force Mono).",
     ORBIT_TOOLTIPS: {
      OFF: "No auto-pan rotation",
      STEREO_2D: "2D Stereo: Smooth left-right stereo sweep",
      BINAURAL_3D: "3D Binaural (HRTF): Circular rotation around your head"
     },
     ORBIT_SPEED: "Rotation rate of the 8D Orbit (0.05 - 0.50 Hz).",
     CROSSFEED: "Lets each ear hear a little of the other channel, like speakers do. Automatically pauses in Force Mono or 3D Orbit.",
     CROSSFEED_TOOLTIPS: {
      OFF: "No opposite-ear crossfeed blending",
      SUBTLE: "Gentle low-frequency blend (-10 dB @ 700 Hz)",
      NATURAL: "Balanced head-shadow stage (-7 dB @ 1.1 kHz)",
      SPEAKER: "Nearfield speaker virtualization (-4.7 dB @ 1.6 kHz)"
     },
     SPATIAL_RESET: "Restore stereo width, headphone crossfeed, room ambience, and 8D orbit settings to their defaults.",
     EQ_STRENGTH: "Scale the intensity of the active equalizer preset (0% - 200%). Each preset remembers its own strength.",
     EQ_RESET: "Turn off the active equalizer or speech preset, Speed-Adaptive Clarity, and restore all preset strengths to their defaults.",
     VOCAL_STRENGTH_DESC: "Adjust effect intensity (%).",
     PRESERVE_PITCH: "Keep original voice pitch when changing speed. Turn off for smooth, stutter-free slow playback (< 1.00×) with natural pitch shift.",
     SPEED_ADAPTIVE_CLARITY: "Automatically clarifies fast speech and softens high-speed harshness above 1.25× (idle at 1.00×).",
     VOLUME_BOOST_DESC: "Increase volume for low-audio videos (100% - 400%).",
     LIVE_REWIND: "Rewind live streams that have it switched off, as far back as your browser has buffered.",
     SCREENSHOT_MODE: "Save screenshot to file or copy to clipboard.",
     EQ_ULTRA_BASS: "Sub-Bass / Club: deep sub-bass punch with clean mids and crisp highs",
     EQ_NIGHT: "Night Mode: Auto-Normalize volume + Vocals (Extreme Clarity)",
     EQ_TOOLTIPS: {
      SPEECH: "Enhance voice clarity and even out quiet speech (Click again to turn off)",
      BASS: "Enhanced low frequencies for deeper sound",
      TREBLE: "Enhanced high frequencies for clarity",
      ELECTRONIC: "Optimized for electronic music and EDM",
      ROCK: "Punchy mids and highs for rock music",
      CLASSICAL: "Balanced for orchestral and acoustic music",
      VOCAL: "Enhanced mid-range for voice clarity",
      SOFT: "Gentle boost for relaxed listening",
      PODCAST: "Warm, clear speech for talks and podcasts",
      CINEMA: "Deep lows and clear dialogue for films"
     },
     ROOM_TOOLTIPS: {
      STUDIO: "Close and punchy, a treated booth",
      ROOM: "A small furnished room",
      HALL: "A large hall with a long tail",
      STADIUM: "A huge open space with a late echo"
     }
    },
    TOGGLE_RELOAD: {
     DEV_MODE_ENABLE_TITLE: "Enable Developer Mode?",
     DEV_MODE_ENABLE_DESC: "Enables detailed diagnostic logging and additional YouTubeTempo troubleshooting commands in the browser console (debugYTT, yttSelectors, yttInjection, yttGovernance). yttDiagnose() is always available. Reload required.",
     DEV_MODE_DISABLE_TITLE: "Disable Developer Mode?",
     DEV_MODE_DISABLE_DESC: "Disables verbose diagnostic logging and hides Developer Mode console commands. yttDiagnose() remains available. Reload required."
    },
    CODEC_CONFIRM: {
     APPLY_RELOAD: "Apply & Reload",
     AUTO_TITLE: "Use Auto Video Codecs?",
     AUTO_MESSAGE: "Allows YouTube to choose AV1, VP9, and H.264 automatically (4K enabled). Page reload required.",
     BLOCK_AV1_TITLE: "Block AV1 Codecs (Keep 4K VP9)?",
     BLOCK_AV1_MESSAGE: "Blocks AV1 streams while keeping 1440p/4K VP9 and H.264 playback. Reduces CPU load on devices without AV1 hardware decode. Page reload required.",
     H264_TITLE: "Force H.264 Codec?",
     H264_MESSAGE: "Blocks AV1, VP8, and VP9 streams and limits playback to 1080p H.264 for lowest CPU load. Page reload required."
    },
    PERF_CONFIRM: {
     APPLY_RELOAD: "Apply & Reload",
     ENABLE_TITLE: "Enable High-Speed Performance Mode?",
     ENABLE_MESSAGE: "Switches Auto codec to No AV1, caps 60fps video streams to 30fps on load, and disables ambient lighting and heavy animations at 2.0x+ (on Watch, Embed, and Shorts). Reloads the page at the current timestamp on Watch, Embed (/embed/<id>), and Live VOD; timestamp is NOT preserved on Shorts.",
     DISABLE_TITLE: "Disable High-Speed Performance Mode?",
     DISABLE_MESSAGE: "Restores 60fps video streams, full visual effects, and your previous codec selection. Reloads the page at the current timestamp on Watch, Embed (/embed/<id>), and Live VOD; timestamp is NOT preserved on Shorts."
    }
   },
   NOTIFICATIONS: {
    LIVE_REWIND_BUFFER_ONLY: "This stream has rewinding off. You can go back only as far as the buffer reaches.",
    RESET: "reset.",
    SPEED_MIN: "Speed {old}x → {new}x (new minimum)",
    SPEED_MAX: "Speed {old}x → {new}x (new maximum)",
    TURBO_WARN: "Current speed ({old}x) exceeds turbo speed ({new}x)",
    MUSIC_SPEED: "Music at Normal Speed: 1.00x",
    LIVE_BRAKE: "📉 Caught up with the live stream: speed back to 1.00x",
    TURBO_LIVE_EDGE: "Turbo needs something ahead: rewind the live stream first",
    LIVE_SYNC: "🔴 Live Synced",
    SCREENSHOT_SAVED: "Screenshot saved!",
    SCREENSHOT_COPIED: "Screenshot copied to clipboard!",
    SCREENSHOT_NOT_READY: "Video frame is not ready yet.",
    SCREENSHOT_FAILED: "Failed to capture screenshot.",
    SCREENSHOT_PROTECTED: "Cannot capture screenshot for protected video.",
    PLAYER_CONTROLS_MISSING: "YouTube controls are unavailable. Speed shortcuts still work while YouTubeTempo waits to reattach the UI.",
    SILENCE_SPEED_PRESERVED: "Current speed ({speed}x) exceeds skip speed, speed preserved",
    SPEED_BOUNDS_INVERTED: "Speed limits adjusted to match: {min}x – {max}x",
    START_SPEED_CLAMPED: "Start speed adjusted {old}x → {new}x to stay inside the current speed limits",
    TRAINER_CEILING: "Speed Trainer reached your maximum speed ({speed}x)",
    SPEED_UNSTABLE: "Speed control unstable. Pausing enforcement.",
    PODCAST_QUALITY_UNAVAILABLE: "Podcast Mode: Quality control unavailable",
    PODCAST_NOT_ON_SHORTS: "Podcast Mode works on regular videos, not on Shorts",
    BG_SAVER_RESTORED: "Background Saver: Video feed restored"
   },
   HELP: {
    HEADER: "Help",
    HEADER_VERSION: "v{version}",
    INTRO: "Speed controls, audio enhancement and everyday playback tools for YouTube. Start with the bar below, then jump to any part of this guide.",
    NAV_LABEL: "Help sections",
    NAV_OVERVIEW: "Overview",
    NAV_DIAGNOSTICS: "Diagnostics",
    NAV_SHORTCUTS: "Shortcuts",
    DIAGNOSTICS: {
     TITLE: "Console Diagnostics",
     INTRO: "Run these commands in DevTools (F12 → Console) when troubleshooting or reporting a bug.",
     COMMANDS: [ {
      command: "yttDiagnose()",
      availability: "Always available",
      description: "Inspects YouTube DOM compatibility and active player injection state."
     }, {
      command: "debugYTT()",
      availability: "Developer Mode",
      description: "Prints the sanitized runtime state summary and current user configuration."
     }, {
      command: "yttSelectors()",
      availability: "Developer Mode",
      description: "Shows health checks for critical YouTube DOM selectors."
     }, {
      command: "yttInjection()",
      availability: "Developer Mode",
      description: "Shows player container, video element, and UI injection readiness."
     }, {
      command: "yttGovernance()",
      availability: "Developer Mode",
      description: "Shows runtime governance budgets, pressure level, and policies."
     } ]
    },
    OVERVIEW: {
     TITLE: "Your controls",
     SLOWER: "Slower",
     RESET: "Reset",
     FASTER: "Faster",
     READOUT: "Speed and settings",
     SCALE_SLOW: "Slower",
     SCALE_FAST: "Faster",
     HOLD_TITLE: "Hold to rush",
     HOLD_DESC: "Hold Space or press on the video for Turbo. Let go to return to your speed.",
     WHEEL_TITLE: "Scroll to tune",
     WHEEL_DESC: "Roll the wheel over the speed controls to change the speed one step at a time.",
     MENU_TITLE: "Open everything",
     MENU_DESC: "Click the speed readout for these settings, or rest the pointer on it for the quick tools."
    },
    EMPTY: "Nothing to show here yet.",
    get FEATURES() {
     if (!cachedHelpFeatures) {
      cachedHelpFeatures = buildHelpFeatures();
     }
     return cachedHelpFeatures;
    }
   },
   SHORTCUTS: {
    CATEGORIES: {
     SPEED_CONTROL: "Speed Control",
     NAVIGATION: "Navigation",
     AUDIO: "Audio",
     PLAYBACK: "Playback"
    },
    NAMES: {
     SPEED_SLOWER: "Decrease Speed",
     SPEED_RESET: "Reset Speed",
     SPEED_FASTER: "Increase Speed",
     SMART_REVIEW: "Smart Review",
     SILENCE_SKIP: "Toggle Silence Skip",
     PODCAST_TOGGLE: "Toggle Podcast Mode",
     SEEK_BACKWARD: "Seek Backward (Cumulative)",
     SEEK_FORWARD: "Seek Forward (Cumulative)"
    },
    DESCRIPTIONS: {
     SPEED_SLOWER: "Slow down video playback",
     SPEED_RESET: "Reset to normal speed (1x)",
     SPEED_FASTER: "Speed up video playback",
     SMART_REVIEW: "Quickly review recent content",
     SILENCE_SKIP: "Enable/disable automatic silence skipping",
     PODCAST_TOGGLE: "Toggle audio-focused playback (normal videos)",
     SEEK_BACKWARD: "Seek backward with accumulation",
     SEEK_FORWARD: "Seek forward with accumulation"
    }
   },
   CONFIRM: "Confirm",
   CANCEL: "Cancel"
  };

  function getLocale() {
   return en;
  }

  function t(path, params) {
   const keys = path.split(".");
   let result = en;
   for (const key of keys) {
    if (result && typeof result === "object" && key in result) {
     result = result[key];
    } else {
     return path;
    }
   }
   if (typeof result !== "string") {
    return path;
   }
   if (params) {
    return result.replace(/\{(\w+)\}/g, (_, key) => key in params ? String(params[key]) : `{${key}}`);
   }
   return result;
  }

  function formatDurationTime(totalSeconds) {
   const safeSeconds = Number.isFinite(totalSeconds) && totalSeconds > 0 ? totalSeconds : 0;
   const hours = Math.floor(safeSeconds / 3600);
   const minutes = Math.floor(safeSeconds % 3600 / 60);
   const seconds = Math.floor(safeSeconds % 60);
   return hours > 0 ? `${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}` : `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }

  function getDeepActiveElement() {
   let active = document.activeElement;
   while (active?.shadowRoot?.activeElement) {
    active = active.shadowRoot.activeElement;
   }
   return active;
  }

  function resolveEventTarget(event) {
   const path = typeof event.composedPath === "function" ? event.composedPath() : [];
   for (const node of path) {
    if (node instanceof HTMLElement) {
     return node;
    }
   }
   const target = event.target;
   if (target instanceof HTMLElement) {
    return target;
   }
   if (target instanceof Node && target.parentElement instanceof HTMLElement) {
    return target.parentElement;
   }
   return null;
  }

  function trapFocusInContainer(event, container) {
   if (event.key !== "Tab") return;
   const focusable = Array.from(container.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter(element => element.tabIndex >= 0 && !element.matches(":disabled") && !element.closest("[hidden], [inert]"));
   if (focusable.length === 0) return;
   const first = focusable[0];
   const last = focusable[focusable.length - 1];
   const active = getDeepActiveElement();
   const isFocusInside = active !== null && focusable.includes(active);
   if (event.shiftKey) {
    if (active === first || !isFocusInside) {
     last.focus();
     event.preventDefault();
    }
    return;
   }
   if (active === last || !isFocusInside) {
    first.focus();
    event.preventDefault();
   }
  }

  const playerBaseStyles = "body.youtubetempo-turbo-enabled .ytp-speedmaster-overlay{display:none!important}.youtubetempo-settings-wrapper{float:left;position:relative;height:100%;display:flex;flex:0 0 auto;align-items:center}#movie_player,#player-controls{container-type:inline-size;container-name:ytt-player}.youtubetempo-button,.youtubetempo-speed-indicator{font-family:inherit;color:inherit}.youtubetempo-bezel{position:absolute;top:50%;left:50%;border-radius:50%;pointer-events:none;z-index:var(--ytt-z-player-base);display:flex;align-items:center;justify-content:center;animation:youtubetempo-bezel-fade var(--ytt-duration-ambient) var(--ytt-ease-linear) forwards}.youtubetempo-bezel svg{color:var(--ytt-text-primary, #fff)}@keyframes youtubetempo-bezel-fade{0%{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(1.5)}}";

  const shortsStyles = "#shorts-player{container-type:inline-size;container-name:ytt-player}ytd-shorts-player-controls:has(>#right-controls>.youtubetempo-shorts-controls){container:ytt-shorts-controls / inline-size;height:auto;padding-inline:0;column-gap:0}ytd-shorts-player-controls:has(>#right-controls>.youtubetempo-shorts-controls) #left-controls{gap:0;align-self:flex-start}ytd-shorts #right-controls:has(>.youtubetempo-shorts-controls){flex-wrap:nowrap;align-items:center;justify-content:flex-end;min-width:0;max-width:100%;height:48px;min-height:48px}.youtubetempo-shorts-controls{box-sizing:border-box;display:flex;flex-direction:row;flex:0 0 auto;align-items:center;align-self:center;gap:4px;min-width:0;max-width:100%;height:34px;margin-inline:8px 6px;padding-inline:0;overflow-x:visible;overflow-y:visible;pointer-events:auto;background:transparent;color:var(--ytt-text-primary, #fff);line-height:1}.youtubetempo-shorts-controls[hidden],html.ytt-turbo-active .youtubetempo-shorts-controls{display:none!important}ytd-shorts-player-controls:has(volume-controls:hover,.ytdVolumeControlsVolumeControlsContainerExpanded) .youtubetempo-shorts-controls{display:none}ytd-shorts-player-controls:has(>#right-controls>.youtubetempo-shorts-controls) volume-controls :is(.ytdVolumeControlsSliderContainer:not(.ytdVolumeControlsSliderContainerExpanded),.ytdVolumeControlsBackgroundScrim:not(.ytdVolumeControlsBackgroundScrimExpanded)){transition-duration:0s;padding-inline-end:0}.youtubetempo-shorts-controls .ytp-button.ytp-button.youtubetempo-button{flex:0 0 34px;width:34px!important;height:34px!important;min-height:34px;margin:0;padding:0}.youtubetempo-shorts-controls .ytp-button.ytp-button.youtubetempo-button svg{width:24px!important;height:24px!important}.youtubetempo-shorts-controls .youtubetempo-shorts-auto-next{flex:0 0 34px;width:34px!important;height:34px!important;min-height:34px;margin:0;padding:0}.youtubetempo-shorts-controls .youtubetempo-shorts-auto-next svg{width:24px!important;height:24px!important}.youtubetempo-shorts-controls .ytt-toolbar-btn.youtubetempo-shorts-auto-next{--ytt-chip-bg: rgb(var(--ytt-hue-green));--ytt-chip-fg: var(--ytt-c-on-selected);--ytt-chip-ring: rgb(var(--ytt-hue-green) / .3);border-color:transparent;background:transparent;color:var(--ytt-ink-1)}.youtubetempo-shorts-controls .ytt-toolbar-btn.youtubetempo-shorts-auto-next.ytt-toolbar-btn--on{border-color:rgb(var(--ytt-hue-green));background:rgb(var(--ytt-hue-green));color:var(--ytt-c-on-selected)}@media (hover: hover){.youtubetempo-shorts-controls .ytt-toolbar-btn.youtubetempo-shorts-auto-next:hover{border-color:transparent;background-color:var(--ytt-chip-bg);color:var(--ytt-chip-fg)}}.youtubetempo-shorts-controls .ytt-toolbar-btn.youtubetempo-shorts-auto-next:hover:not(:focus-visible){outline-width:0!important}.youtubetempo-shorts-controls .youtubetempo-shorts-auto-next:after{display:none}.youtubetempo-shorts-controls .youtubetempo-reset{display:flex!important}.youtubetempo-shorts-controls .youtubetempo-settings-wrapper{flex:0 0 auto;width:auto;height:34px;margin:0}.youtubetempo-shorts-controls .youtubetempo-speed-indicator{position:relative;isolation:isolate;display:flex;align-items:center;justify-content:center;width:max-content;min-width:0;height:34px;margin:0;padding:0 .55em;border:2px solid transparent;border-radius:var(--ytt-r-pill);font-size:var(--ytt-t-2);font-weight:600;cursor:pointer;background:var(--ytt-fill-1)}@media (hover: hover){.youtubetempo-shorts-controls .youtubetempo-speed-indicator:hover{background:var(--ytt-fill-3)}}.youtubetempo-shorts-controls .youtubetempo-speed-indicator[aria-expanded=true]{background:var(--ytt-fill-3)}.youtubetempo-shorts-controls .youtubetempo-speed-indicator.skipping{background:rgb(var(--ytt-hue-amber) / .2)}.youtubetempo-shorts-controls .youtubetempo-speed-indicator:focus-visible{outline:2px solid var(--ytt-primary);outline-offset:-3px}.youtubetempo-shorts-controls .youtubetempo-speed-text{rotate:none}.youtubetempo-shorts-auto-glyph{display:inline-flex;align-items:center;justify-content:center;transform:rotate(90deg)}.youtubetempo-shorts-controls .youtubetempo-shorts-auto-next:focus-visible{outline:2px solid var(--ytt-primary);outline-offset:-3px}@container ytt-shorts-controls (max-width: 449px){.youtubetempo-shorts-controls{gap:2px;margin-inline:4px 2px;height:28px}.youtubetempo-shorts-controls .ytp-button.ytp-button.youtubetempo-button,.youtubetempo-shorts-controls .youtubetempo-shorts-auto-next{flex:0 0 28px;width:28px!important;height:28px!important;min-height:28px}.youtubetempo-shorts-controls .ytp-button.ytp-button.youtubetempo-button svg,.youtubetempo-shorts-controls .youtubetempo-shorts-auto-next svg{width:20px!important;height:20px!important}.youtubetempo-shorts-controls .youtubetempo-settings-wrapper{height:28px}.youtubetempo-shorts-controls .youtubetempo-speed-indicator{height:28px;padding:0 .45em;font-size:var(--ytt-t-1)}}@container ytt-shorts-controls (max-width: 420px){.youtubetempo-shorts-controls{gap:0px;margin-inline:2px 0;height:26px}.youtubetempo-shorts-controls .ytp-button.ytp-button.youtubetempo-button,.youtubetempo-shorts-controls .youtubetempo-shorts-auto-next{flex:0 0 26px;width:26px!important;height:26px!important;min-height:26px}.youtubetempo-shorts-controls .ytp-button.ytp-button.youtubetempo-button svg,.youtubetempo-shorts-controls .youtubetempo-shorts-auto-next svg{width:18px!important;height:18px!important}.youtubetempo-shorts-controls .youtubetempo-settings-wrapper{height:26px}.youtubetempo-shorts-controls .youtubetempo-speed-indicator{height:26px;padding:0 .4em;font-size:11.5px}}@media (max-width: 400px){.youtubetempo-shorts-controls .youtubetempo-speed-indicator{width:auto;min-width:4.2em}}@media (max-width: 360px),(max-height: 480px){ytd-shorts-player-controls:has(>#right-controls>.youtubetempo-shorts-controls){flex-wrap:wrap}ytd-shorts #right-controls:has(>.youtubetempo-shorts-controls){flex-wrap:wrap;height:auto;max-width:100%}}html.ytt-shorts-settings-open ytd-shorts-player-controls .youtubetempo-shorts-controls:not([hidden]),html.ytt-shorts-quick-tools-open ytd-shorts-player-controls .youtubetempo-shorts-controls:not([hidden]){display:flex!important}:is(html.ytt-shorts-settings-open,html.ytt-shorts-quick-tools-open) ytd-shorts-player-controls:has(volume-controls:hover,.ytdVolumeControlsVolumeControlsContainerExpanded) .youtubetempo-shorts-controls:not([hidden]){display:flex!important;justify-content:flex-end;flex-basis:0!important;width:0!important;margin-inline:0!important;overflow:visible!important}:is(html.ytt-shorts-settings-open,html.ytt-shorts-quick-tools-open) ytd-shorts-player-controls:has(volume-controls:hover,.ytdVolumeControlsVolumeControlsContainerExpanded) .youtubetempo-shorts-controls>:is(.youtubetempo-button,.youtubetempo-shorts-auto-next),:is(html.ytt-shorts-settings-open,html.ytt-shorts-quick-tools-open) ytd-shorts-player-controls:has(volume-controls:hover,.ytdVolumeControlsVolumeControlsContainerExpanded) .youtubetempo-shorts-controls>.youtubetempo-settings-wrapper>.youtubetempo-speed-indicator{visibility:hidden;pointer-events:none}html.ytt-shorts-settings-open ytd-shorts :has(>ytd-shorts-player-controls),html.ytt-shorts-settings-open ytd-reel-video-renderer :has(>ytd-shorts-player-controls),html.ytt-shorts-settings-open ytd-reel-video-renderer-cow :has(>ytd-shorts-player-controls),html.ytt-shorts-quick-tools-open ytd-shorts :has(>ytd-shorts-player-controls),html.ytt-shorts-quick-tools-open ytd-reel-video-renderer :has(>ytd-shorts-player-controls),html.ytt-shorts-quick-tools-open ytd-reel-video-renderer-cow :has(>ytd-shorts-player-controls){z-index:var(--ytt-z-floating-control)!important}";

  const playerButtonStyles = ".youtubetempo-button{float:left;cursor:pointer;opacity:.9;width:36px;height:36px;margin:0 2px;display:flex;align-items:center;justify-content:center;border-radius:50%;position:relative;outline:none!important}.youtubetempo-button:focus-visible{outline:2px solid var(--ytt-primary)!important;outline-offset:2px;box-shadow:0 0 0 4px rgb(var(--ytt-hue-brand) / .2),0 4px 12px #0003}.youtubetempo-button.youtubetempo-monochrome svg{color:inherit!important;opacity:1!important}";

  const playerIndicatorStyles = ".youtubetempo-monochrome.youtubetempo-slider{--progress: 0%;background:linear-gradient(to right,rgba(255,255,255,.6) 0%,rgba(255,255,255,.6) var(--progress),transparent var(--progress),transparent 100%),linear-gradient(to right,#888,#fff,#888)!important}.youtubetempo-monochrome.youtubetempo-slider::-webkit-slider-thumb{background:#fff!important}.youtubetempo-monochrome.youtubetempo-slider::-moz-range-thumb{background:#fff!important}.youtubetempo-speed-indicator.youtubetempo-monochrome{color:var(--ytt-text-primary, #fff)!important}.youtubetempo-speed-indicator{float:left;cursor:pointer;user-select:none;outline:none!important}.youtubetempo-speed-indicator:focus-visible{outline:2px solid var(--ytt-primary)!important;outline-offset:2px;box-shadow:0 0 0 4px rgb(var(--ytt-hue-brand) / .2)}.youtubetempo-remaining-time{user-select:none}#movie_player .ytp-left-controls .ytp-time-display:has(.youtubetempo-remaining-time,.youtubetempo-saved-time){padding-inline:6px!important;min-width:0!important;flex:0 1 auto!important;overflow:visible!important}#movie_player .ytp-time-display .ytp-time-wrapper:has(.youtubetempo-remaining-time,.youtubetempo-saved-time){display:inline-flex!important;align-items:center!important;flex-wrap:nowrap!important;white-space:nowrap!important;overflow:visible!important}#movie_player .ytp-time-display .ytp-time-contents:has(.youtubetempo-remaining-time,.youtubetempo-saved-time){display:inline-flex!important;flex-wrap:nowrap!important;align-items:center!important;white-space:nowrap!important;line-height:1!important;overflow:visible!important}@container ytt-player (min-width: 401px) and (max-width: 960px){#movie_player .ytp-right-controls .ytp-button.ytp-button.youtubetempo-button{flex:0 0 auto!important;width:28px!important;height:28px!important;margin:0 1px!important}#movie_player .ytp-right-controls .ytp-button.ytp-button.youtubetempo-button svg{width:18px!important;height:18px!important}#movie_player .ytp-right-controls .youtubetempo-speed-indicator{flex:0 0 auto!important;width:auto!important;min-width:4.5em!important;height:clamp(24px,2em,30px)!important;margin:0 4px 0 2px!important;padding:0 .48em}}@container ytt-player (min-width: 401px) and (max-width: 820px){#movie_player .ytp-right-controls .ytp-button.ytp-button.youtubetempo-button{flex:0 0 auto!important;width:24px!important;height:24px!important;margin:0!important}#movie_player .ytp-right-controls .ytp-button.ytp-button.youtubetempo-button svg{width:16px!important;height:16px!important}#movie_player .ytp-right-controls .youtubetempo-speed-indicator{flex:0 0 auto!important;width:auto!important;min-width:4.3em!important;height:clamp(22px,1.95em,28px)!important;margin:0 2px 0 1px!important;padding:0 .42em}}#player-controls .youtubetempo-speed-indicator:not(:hover):not(:focus-visible):not([aria-expanded=true]){background-color:#0000006b;border-color:transparent;box-shadow:inset 0 0 0 1px #ffffff2e}@container ytt-player (max-width: 640px){#movie_player .youtubetempo-saved-time,#player-controls .ytwPlayerTimeDisplayPill .youtubetempo-saved-time{display:none!important}}@media (max-width: 640px){#movie_player .youtubetempo-saved-time,#player-controls .ytwPlayerTimeDisplayPill .youtubetempo-saved-time{display:none!important}}@container ytt-player (max-width: 520px){:not(.youtubetempo-shorts-controls)>.youtubetempo-reset{display:none!important}}@media (max-width: 520px){:not(.youtubetempo-shorts-controls)>.youtubetempo-reset{display:none!important}}@container ytt-player (max-width: 460px){#movie_player .youtubetempo-remaining-time,#player-controls .youtubetempo-remaining-time{display:none!important}}@media (max-width: 460px){#movie_player .youtubetempo-remaining-time,#player-controls .youtubetempo-remaining-time{display:none!important}}@container ytt-player (min-width: 401px) and (max-width: 720px){#player-controls .ytp-button.ytp-button.youtubetempo-button{flex:0 0 auto!important;width:28px!important;height:28px!important;margin:0 1px!important}#player-controls .ytp-button.ytp-button.youtubetempo-button svg{width:18px!important;height:18px!important}#player-controls .youtubetempo-speed-indicator{flex:0 0 auto!important;width:auto!important;min-width:4.4em!important;height:clamp(24px,2em,30px)!important;margin:0 3px 0 1px!important;padding:0 .45em}}#player-controls player-time-display.ytwPlayerTimeDisplayHost:has(.youtubetempo-remaining-time,.youtubetempo-saved-time){overflow:visible!important;width:auto!important;max-width:none!important;flex-shrink:0!important}#player-controls .ytwPlayerTimeDisplayPill:has(.youtubetempo-remaining-time,.youtubetempo-saved-time){display:inline-flex!important;align-items:center!important;flex-wrap:nowrap!important;white-space:nowrap!important;gap:2px;width:auto!important;max-width:none!important}yt-progress-bar .youtubetempo-speed-trail,.ytPlayerProgressBarHost .youtubetempo-speed-trail{bottom:calc(50% + 8px);left:0;width:100%;height:3px}.youtubetempo-speed-indicator.skipping{border-color:var(--ytt-accent-orange)!important}";

  const playerSettingsControlStyles = ".youtubetempo-settings-range{-webkit-appearance:none;appearance:none;height:4px;background:#fff3;border-radius:var(--ytt-r-line);outline:none;flex-shrink:0;cursor:pointer}.youtubetempo-settings-range::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:12px;height:12px;background:#fff;border-radius:50%;cursor:pointer;transition:transform var(--ytt-duration-instant) var(--ytt-ease-standard);box-shadow:0 1px 3px #0000004d}.youtubetempo-settings-range::-moz-range-thumb{width:12px;height:12px;background:#fff;border:none;border-radius:50%;cursor:pointer;transition:transform var(--ytt-duration-instant) var(--ytt-ease-standard);box-shadow:0 1px 3px #0000004d}.youtubetempo-settings-range:hover::-webkit-slider-thumb{transform:scale(1.15);background:var(--ytt-primary);box-shadow:0 2px 6px #0000004d}.youtubetempo-settings-range:hover::-moz-range-thumb{transform:scale(1.15);background:var(--ytt-primary);box-shadow:0 2px 6px #0000004d}.youtubetempo-settings-range:focus-visible{outline:2px solid var(--ytt-primary);outline-offset:4px}.youtubetempo-icon-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}.youtubetempo-grid-item{display:flex;align-items:center;justify-content:center;cursor:pointer;font-family:inherit;text-align:center;font-size:var(--ytt-t-0);flex:1}.youtubetempo-grid-item:focus-visible{outline:2px solid var(--ytt-primary);outline-offset:2px}.youtubetempo-grid-item.active{background:rgb(var(--ytt-hue-brand) / .2);border-color:var(--ytt-accent, #ff7066);color:#fff;box-shadow:0 4px 12px rgb(var(--ytt-hue-brand) / .3)}.youtubetempo-grid-item svg{width:20px;height:20px;opacity:.8;flex-shrink:0;transition:opacity var(--ytt-duration-base) var(--ytt-ease-standard)}.youtubetempo-grid-item:hover svg,.youtubetempo-grid-item.active svg{opacity:1}.youtubetempo-grid-item-label{text-align:center;letter-spacing:.3px}";

  const settingsMenuShellStyles = ".youtubetempo-settings-menu{display:none!important;position:absolute;bottom:calc(100% + 16px);left:50%;transform:translate(-50%);padding:0;color:var(--ytt-text-primary, #fff);font-size:var(--ytt-t-2);z-index:var(--ytt-z-top)!important;width:350px;max-width:min(350px,calc(100vw - 24px));border:none;max-height:calc(100vh - 100px);flex-direction:column;container-type:inline-size;container-name:ytt-settings-menu;animation:youtubetempo-slide-up var(--ytt-duration-panel) var(--ytt-ease-decelerate) forwards;overflow:visible}.youtubetempo-settings-scroll-container{overflow-y:auto;flex:1;min-height:0;scroll-behavior:smooth;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.2) transparent}.youtubetempo-settings-scroll-container::-webkit-scrollbar{width:6px;background:transparent}.youtubetempo-settings-scroll-container::-webkit-scrollbar-track{background:transparent;margin:var(--ytt-s-1) 0}@supports selector(::-webkit-scrollbar){.youtubetempo-settings-scroll-container::-webkit-scrollbar-thumb{background:#ffffff4d;border-radius:var(--ytt-r-inner);border:2px solid transparent;background-clip:content-box;opacity:0;transition:opacity var(--ytt-duration-slow) var(--ytt-ease-standard)}.youtubetempo-settings-scroll-container:hover::-webkit-scrollbar-thumb,.youtubetempo-settings-scroll-container:focus-within::-webkit-scrollbar-thumb{opacity:1}}.youtubetempo-settings-scroll-container::-webkit-scrollbar-thumb:hover{background:#ffffff4d;background-clip:content-box}.youtubetempo-settings-title{grid-template-columns:auto 1fr auto;border-bottom:1px solid var(--ytt-border-light)}.youtubetempo-settings-link-icon{cursor:pointer}@keyframes youtubetempo-slide-up{0%{opacity:0;transform:scale(calc(1 - .14 * var(--ytt-fx-motion)))}to{opacity:1;transform:scale(1)}}@container ytt-player (max-width: 480px){.youtubetempo-settings-menu{width:calc(100cqw - 24px);max-width:350px;border-radius:var(--ytt-r-2)}}@container ytt-shorts-controls (max-width: 480px){.youtubetempo-settings-menu{width:calc(100cqw - 24px);max-width:350px;border-radius:var(--ytt-r-2)}}@media (max-height: 420px){.youtubetempo-settings-menu{max-height:calc(100vh - 32px)}}";

  const settingsTabStyles = ".ytt-tabs-container,.ytt-tab-content-area{display:flex;flex-direction:column;flex:1;min-height:0;overflow:hidden}.ytt-tab-panel{display:none}.ytt-tab-panel.active{display:flex;flex-direction:column;flex:1;min-height:0;overflow:hidden}.ytt-tab-list{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));align-items:stretch;border-top:1px solid var(--ytt-border-light, rgba(255, 255, 255, .08));flex-shrink:0}.youtubetempo-settings-menu[data-layout=shorts] .ytt-tab-list{border-top:none;border-bottom:1px solid var(--ytt-line, var(--ytt-border-light, rgba(255, 255, 255, .08)))}.ytt-tab-btn{min-width:0;display:flex;align-items:center;justify-content:center;border:none;cursor:pointer;font-family:inherit}.ytt-tab-btn:focus-visible{outline:2px solid var(--ytt-accent, #ff7066);outline-offset:-2px}.ytt-tab-icon{display:inline-flex;align-items:center;justify-content:center}.ytt-tab-icon svg{fill:currentColor}.ytt-tab-label{white-space:nowrap}";

  const settingsSidebarStyles = '.ytt-toolbar{display:flex;flex-direction:row;align-items:center;justify-content:center;flex-shrink:0;border-top:1px solid var(--ytt-border-light, rgba(255, 255, 255, .08))}.ytt-toolbar[hidden]{display:none!important}.youtubetempo-settings-menu[data-layout=shorts] .ytt-toolbar{border-top:none;border-bottom:1px solid var(--ytt-line, var(--ytt-border-light, rgba(255, 255, 255, .08)))}.ytt-toolbar-items{display:flex;flex-direction:row;align-items:center}.ytt-toolbar-btn--on:after{content:"";position:absolute;border-radius:50%;pointer-events:none}';

  const settingsControlStyles = '.youtubetempo-settings-menu [hidden]{display:none!important}.youtubetempo-settings-row{display:flex;justify-content:space-between;align-items:center;position:relative;cursor:default;transition:background-color var(--ytt-duration-base) var(--ytt-ease-standard)}.youtubetempo-settings-label{display:flex;align-items:center;flex-wrap:wrap;gap:6px;font-weight:400}.youtubetempo-settings-menu[data-layout=shorts] .youtubetempo-settings-row[data-watch-only=true]{opacity:.62}.youtubetempo-settings-menu[data-layout=shorts] .youtubetempo-settings-row[data-watch-only=true] .youtubetempo-settings-label:after{content:attr(data-watch-only-label);display:inline-flex;align-items:center;padding:1px 6px;border-radius:var(--ytt-r-pill, 999px);font-size:10px;font-weight:600;letter-spacing:.02em;line-height:1.4;color:var(--ytt-ink-2);background:var(--ytt-fill-2);border:1px solid var(--ytt-line);white-space:nowrap}.youtubetempo-settings-input-wrapper{display:flex;align-items:center;position:relative}.youtubetempo-spinner-btn{border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;user-select:none}.youtubetempo-spinner-btn:focus-visible{outline:2px solid var(--ytt-accent, #ff7066);outline-offset:1px;color:var(--ytt-text-primary, #fff)}.youtubetempo-settings-input{outline:none;transition:background-color var(--ytt-duration-base) var(--ytt-ease-standard),border-color var(--ytt-duration-base) var(--ytt-ease-standard),border-bottom-color var(--ytt-duration-base) var(--ytt-ease-standard),box-shadow var(--ytt-duration-base) var(--ytt-ease-standard);font-family:YouTube Noto,Roboto,Arial,Helvetica,sans-serif;-webkit-appearance:textfield;-moz-appearance:textfield;appearance:textfield}.youtubetempo-label-block{display:block}.youtubetempo-badge{font-weight:700;font-size:var(--ytt-t-0);letter-spacing:.5px}.youtubetempo-settings-input::-webkit-inner-spin-button,.youtubetempo-settings-input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}.youtubetempo-settings-input:hover{border-color:#fff3}.youtubetempo-settings-input:focus-visible{border-color:var(--ytt-primary);border-bottom-color:var(--ytt-primary)}.youtubetempo-settings-reset-btn{display:inline-flex;align-items:center;justify-content:center;background:none;border:none;font-family:inherit;margin:0;opacity:0;padding:var(--ytt-s-1);cursor:pointer;color:var(--ytt-text-muted, #717171);flex-shrink:0}.youtubetempo-settings-reset-btn svg{display:block;width:16px;height:16px}@media (hover: none){.youtubetempo-settings-reset-btn{opacity:.4}}.youtubetempo-settings-row:hover .youtubetempo-settings-reset-btn,.youtubetempo-settings-row:focus-within .youtubetempo-settings-reset-btn{opacity:.6}.youtubetempo-settings-reset-btn:hover{opacity:1;color:var(--ytt-primary)}.youtubetempo-settings-row:focus-within .youtubetempo-settings-reset-btn:focus-visible{opacity:1;outline:2px solid var(--ytt-primary);outline-offset:1px;border-radius:var(--ytt-r-inner)}.youtubetempo-toggle-switch{position:relative;display:inline-block;flex-shrink:0;cursor:pointer;margin-left:var(--ytt-s-3)}.youtubetempo-toggle-switch input{position:absolute;opacity:0;width:0;height:0}.youtubetempo-toggle-switch input:focus-visible+.youtubetempo-toggle-slider{outline:2px solid var(--ytt-primary);outline-offset:2px}.youtubetempo-toggle-slider{position:absolute;cursor:pointer;inset:0}.youtubetempo-toggle-slider:before{position:absolute;content:"";top:50%;transform:translateY(-50%);opacity:1;z-index:var(--ytt-z-control);border-radius:50%}';

  const settingsGroupStyles = ".youtubetempo-settings-group-header{display:flex;justify-content:space-between;align-items:center;cursor:pointer;transition:background-color var(--ytt-duration-base) var(--ytt-ease-standard),border-color var(--ytt-duration-base) var(--ytt-ease-standard),box-shadow var(--ytt-duration-base) var(--ytt-ease-standard),color var(--ytt-duration-base) var(--ytt-ease-standard),transform var(--ytt-duration-base) var(--ytt-ease-standard);text-align:left;color:var(--ytt-text-primary, #fff);font-family:inherit;overflow:hidden}.youtubetempo-settings-group-header[aria-expanded=true]{color:#fff}.youtubetempo-settings-group-content{max-height:800px;overflow:hidden;transition:max-height var(--ytt-duration-panel) var(--ytt-ease-standard);background:#0003;margin:0 var(--ytt-s-2) var(--ytt-s-1);border-radius:0 0 var(--ytt-r-1) var(--ytt-r-1);gap:0;padding:0;border:1px solid rgba(255,255,255,.05);border-top:none;background-clip:padding-box}.youtubetempo-group-collapsed .youtubetempo-settings-group-content{max-height:0;overflow:hidden;padding-bottom:0;border:none}.youtubetempo-group-collapsed .youtubetempo-group-header-arrow{transform:rotate(-90deg)}.youtubetempo-settings-subgroup{margin:6px 6px 2px;padding:0}.youtubetempo-settings-subgroup-header{display:flex;align-items:center;gap:6px;min-height:28px;height:28px;font-size:var(--ytt-t-1);font-weight:500;color:var(--ytt-text-secondary, #aaa);text-transform:none;letter-spacing:normal;border-bottom:1px solid rgba(255,255,255,.06);margin-bottom:2px}.youtubetempo-settings-subgroup-collapsible{margin:var(--ytt-s-1) 6px;padding:0;border-radius:var(--ytt-r-inner);background:#0000001a;overflow:hidden}.youtubetempo-subgroup-header{display:flex;justify-content:space-between;align-items:center;cursor:pointer;color:var(--ytt-text-secondary, #aaa);transition:background-color var(--ytt-duration-base) var(--ytt-ease-standard),color var(--ytt-duration-base) var(--ytt-ease-standard);border:none;width:100%;text-align:left;font-family:inherit}.youtubetempo-subgroup-header:hover{color:var(--ytt-text-primary, #fff)}.youtubetempo-subgroup-content{max-height:500px;overflow:hidden;transition:max-height var(--ytt-duration-slow) var(--ytt-ease-standard)}.youtubetempo-subgroup-collapsed .youtubetempo-subgroup-content{max-height:0}.youtubetempo-subgroup-collapsed .youtubetempo-subgroup-header-arrow{transform:rotate(-90deg)}";

  const settingsAccessibilityStyles = ".youtubetempo-sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}";

  const overlayModalStyles = ".youtubetempo-modal-overlay{position:fixed;top:0;left:0;width:100%;height:100%;background:var(--ytt-bg-overlay);z-index:var(--ytt-z-modal);display:flex;justify-content:center;align-items:center;animation:youtubetempo-fade-in calc(var(--ytt-duration-base) * var(--ytt-fx-speed, 1)) var(--ytt-ease-standard);pointer-events:auto}.youtubetempo-modal-content{width:var(--ytt-modal-width, 500px);max-width:90%;max-height:var(--ytt-modal-max-height, 90vh);color:var(--ytt-text-primary, #fff);display:flex;flex-direction:column;overflow:hidden}.youtubetempo-modal-header{border-bottom:1px solid var(--ytt-border, #3f3f3f);display:flex;justify-content:space-between;align-items:center;background:transparent}.youtubetempo-modal-close{background:none;border:none;cursor:pointer;line-height:1}.youtubetempo-modal-body{scroll-behavior:smooth;overflow-y:auto;overflow-wrap:anywhere;line-height:1.55}.youtubetempo-modal-body p{margin:0}.youtubetempo-modal-footer{border-top:1px solid var(--ytt-border, #3f3f3f);display:flex;align-items:center;justify-content:flex-end}.youtubetempo-btn{display:inline-flex;align-items:center;justify-content:center;border:1px solid transparent;cursor:pointer;font-family:inherit}.youtubetempo-btn-secondary{color:var(--ytt-ink-1, #fff)}";

  const overlayHelpStyles = ".youtubetempo-help-modal{height:85vh;max-width:94%}.youtubetempo-help-modal .youtubetempo-modal-body{flex:1;min-height:0;overflow:hidden;padding:0}.youtubetempo-help-layout{display:grid;grid-template-columns:204px minmax(0,1fr);height:100%;min-height:0;min-width:0}.youtubetempo-help-sidebar{display:grid;grid-template-rows:minmax(0,1fr) auto;min-height:0;min-width:0;border-right:1px solid var(--ytt-line)}.youtubetempo-help-footer{display:flex;flex-direction:row;align-items:center;justify-content:space-between;gap:var(--ytt-s-2);margin:var(--ytt-s-2);padding:8px 10px;border:1px solid var(--ytt-line);border-radius:var(--ytt-r-2);background:var(--ytt-fill-1);max-height:25vh;overflow:auto}.youtubetempo-help-custom-modal .youtubetempo-help-footer{margin:var(--ytt-s-3) 0 0}.youtubetempo-help-footer .youtubetempo-help-links{flex-wrap:nowrap;gap:var(--ytt-s-1)}.youtubetempo-help-footer .youtubetempo-help-links:empty{display:none}.youtubetempo-help-nav{display:flex;flex-direction:column;gap:2px;min-height:0;min-width:0;overflow-y:auto;padding:var(--ytt-s-3) var(--ytt-s-2)}.youtubetempo-help-nav-btn{display:flex;flex:0 0 auto;align-items:center;gap:10px;width:100%;min-height:36px;padding:0 10px;border:none;border-radius:var(--ytt-r-1);background:transparent;color:var(--ytt-ink-2);cursor:pointer;font-family:inherit;font-size:var(--ytt-t-2);font-weight:500;text-align:left;transition:background-color var(--ytt-duration-fast) var(--ytt-ease-standard),color var(--ytt-duration-fast) var(--ytt-ease-standard)}.youtubetempo-help-nav-btn svg{display:block;width:18px;height:18px;fill:rgb(var(--ytt-tone-rgb))}.youtubetempo-help-nav-btn:hover{background:rgb(var(--ytt-tone-rgb) / .1);color:var(--ytt-ink-1)}.youtubetempo-help-nav-btn[aria-current=true]{background:rgb(var(--ytt-tone-rgb) / .18);color:var(--ytt-ink-1)}.youtubetempo-help-nav-btn:focus-visible{outline:var(--ytt-focus-ring);outline-offset:-2px}.youtubetempo-help-main{min-height:0;min-width:0;overflow-y:auto;padding:var(--ytt-s-4) 24px 24px;scroll-behavior:smooth}.youtubetempo-help-intro{margin:0 0 24px;color:var(--ytt-ink-2);font-size:var(--ytt-t-3);line-height:1.5}.youtubetempo-help-section{margin-bottom:32px;scroll-margin-top:var(--ytt-s-4)}.youtubetempo-help-section:last-child{margin-bottom:0}.youtubetempo-help-heading{margin:0 0 var(--ytt-s-3);color:var(--ytt-ink-1);font-size:var(--ytt-t-4);font-weight:600}.youtubetempo-help-chip{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:var(--ytt-r-1);background:var(--ytt-tone-bg-hover);color:rgb(var(--ytt-tone-rgb))}.youtubetempo-help-chip svg{width:18px;height:18px}.youtubetempo-help-bar,.youtubetempo-help-cards,.youtubetempo-help-shortcuts{overflow:hidden;border-radius:var(--ytt-r-2);background:var(--ytt-fill-1);box-shadow:inset 0 0 0 1px var(--ytt-line)}.youtubetempo-help-bar{display:grid;grid-template-columns:repeat(4,1fr);padding:var(--ytt-s-4) var(--ytt-s-2)}.youtubetempo-help-bar-part{display:flex;flex-direction:column;align-items:center;gap:var(--ytt-s-2)}.youtubetempo-help-bar .youtubetempo-help-chip{border-radius:50%}.youtubetempo-help-bar-label{color:var(--ytt-ink-2);font-size:var(--ytt-t-1)}.youtubetempo-help-readout{display:inline-flex;align-items:center;height:32px;padding:0 var(--ytt-s-2);white-space:nowrap;border-radius:var(--ytt-r-3);background:var(--ytt-fill-1);color:rgb(var(--ytt-hue-brand));font-size:var(--ytt-t-3);font-weight:600;font-variant-numeric:tabular-nums}.youtubetempo-help-scale{margin:var(--ytt-s-3) 0}.youtubetempo-help-scale-bar{display:block;height:5px;border-radius:var(--ytt-r-line);background:linear-gradient(to right,#7ab6ff,#a694ff 22%,#e07eb8 39%,rgb(var(--ytt-hue-brand)) 50%,#ffc457,#8be85b,#5ee28b 89%,#38e0b8)}.youtubetempo-help-scale-labels{display:flex;justify-content:space-between;margin-top:6px;color:var(--ytt-ink-3);font-size:var(--ytt-t-1)}.youtubetempo-help-gestures{display:grid;grid-template-columns:repeat(3,1fr);gap:var(--ytt-s-2)}.youtubetempo-help-gesture{display:flex;flex-direction:column;gap:var(--ytt-s-1);padding:var(--ytt-s-3);border-radius:var(--ytt-r-2);box-shadow:inset 0 0 0 1px var(--ytt-line);color:var(--ytt-ink-2);font-size:var(--ytt-t-1);line-height:1.45}.youtubetempo-help-gesture .youtubetempo-help-chip{margin-bottom:var(--ytt-s-1)}.youtubetempo-help-gesture strong,.youtubetempo-help-card-text strong{color:var(--ytt-ink-1);font-size:var(--ytt-t-2);font-weight:600}.youtubetempo-help-card{display:flex;align-items:flex-start;gap:var(--ytt-s-3);padding:var(--ytt-s-3);box-shadow:inset 0 -1px 0 var(--ytt-line)}.youtubetempo-help-card:last-child{box-shadow:none}.youtubetempo-help-card-text{display:flex;flex-direction:column;gap:2px;min-width:0;color:var(--ytt-ink-2);font-size:var(--ytt-t-2);line-height:1.45}.youtubetempo-help-shortcut-group{margin-bottom:var(--ytt-s-4)}.youtubetempo-help-shortcut-group:last-child{margin-bottom:0}.youtubetempo-help-shortcut-group h4{margin:0 0 var(--ytt-s-2);color:var(--ytt-ink-3);font-size:var(--ytt-t-1);font-weight:600}.youtubetempo-help-shortcut{display:flex;align-items:center;justify-content:space-between;gap:var(--ytt-s-3);min-height:44px;padding:0 var(--ytt-s-3);box-shadow:inset 0 -1px 0 var(--ytt-line);color:var(--ytt-ink-1);font-size:var(--ytt-t-2)}.youtubetempo-help-shortcut:last-child{box-shadow:none}.youtubetempo-help-keys{flex:0 0 auto;display:inline-flex;gap:var(--ytt-s-1)}.youtubetempo-help-key{min-width:12px;padding:var(--ytt-s-1) var(--ytt-s-2);border-radius:var(--ytt-r-inner);background:var(--ytt-fill-2);box-shadow:inset 0 -1px 0 var(--ytt-line-strong);color:var(--ytt-ink-1);font-family:inherit;font-size:var(--ytt-t-1);font-weight:600;line-height:1;text-align:center}@media (max-width: 720px){.youtubetempo-help-layout{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr)}.youtubetempo-help-sidebar{max-height:35vh;border-right:none;border-bottom:1px solid var(--ytt-line)}.youtubetempo-help-nav{flex-direction:row;overflow-x:auto;padding-block:var(--ytt-s-1)}.youtubetempo-help-footer{flex-direction:row;flex-wrap:wrap;align-items:center;padding-block:var(--ytt-s-1)}.youtubetempo-help-nav-btn{flex:0 0 auto;width:auto}.youtubetempo-help-nav-btn:first-child{margin-left:auto}.youtubetempo-help-nav-btn:last-child{margin-right:auto}.youtubetempo-help-gestures{grid-template-columns:1fr}}@media (max-width: 480px),(max-height: 380px){.youtubetempo-help-modal,.youtubetempo-help-custom-modal{width:min(880px,calc(100vw - 8px));height:calc(100vh - 8px);max-width:min(880px,calc(100vw - 8px));max-height:calc(100vh - 8px)}.youtubetempo-help-layout{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr)}.youtubetempo-help-sidebar{max-height:34px;border-right:none;border-bottom:1px solid var(--ytt-line)}.youtubetempo-help-nav{flex-direction:row;overflow-x:auto;padding:3px 6px;gap:4px}.youtubetempo-help-nav-btn{flex:0 0 auto;width:auto;min-height:26px;padding:0 8px;gap:5px;font-size:11px}.youtubetempo-help-nav-btn svg{width:13px;height:13px}.youtubetempo-help-footer{display:none}.youtubetempo-help-main{padding:8px 10px 12px}.youtubetempo-help-intro{margin:0 0 10px;font-size:11.5px;line-height:1.4}.youtubetempo-help-section{margin-bottom:16px}.youtubetempo-help-heading{margin:0 0 6px;font-size:13px}.youtubetempo-help-bar{grid-template-columns:repeat(4,1fr);padding:8px 4px;gap:4px}.youtubetempo-help-chip{width:24px;height:24px}.youtubetempo-help-chip svg{width:14px;height:14px}.youtubetempo-help-readout{height:24px;font-size:11px;padding:0 6px}.youtubetempo-help-bar-label{font-size:10px;text-align:center}.youtubetempo-help-gestures{grid-template-columns:1fr}.youtubetempo-help-card{padding:8px;gap:8px}.youtubetempo-help-card-text{font-size:11.5px}.youtubetempo-help-shortcut{min-height:32px;padding:0 8px;font-size:11.5px}}@media (max-width: 360px),(max-height: 220px){.youtubetempo-help-sidebar{max-height:28px}.youtubetempo-help-nav-btn{min-height:22px;padding:0 6px;font-size:10.5px}.youtubetempo-help-nav-btn svg{display:none}.youtubetempo-help-bar{grid-template-columns:repeat(2,1fr)}}";

  const overlayFeedbackStyles = ".youtubetempo-toast-container{position:fixed;z-index:var(--ytt-z-toast);display:flex;flex-direction:column;pointer-events:none}.youtubetempo-toast{color:var(--ytt-text-primary, #fff);display:flex;align-items:center;pointer-events:auto}.youtubetempo-toast-close{margin-left:auto;cursor:pointer}.youtubetempo-toast-progress{position:absolute;bottom:0;left:0}@keyframes youtubetempo-toast-fade-out{to{opacity:0;transform:translateY(calc(-8px * var(--ytt-fx-motion, 1)))}}";

  const overlayPodcastStyles = '.youtubetempo-podcast-stage{box-sizing:border-box;position:absolute;inset:0;z-index:var(--ytt-z-podcast-overlay);display:none;align-items:center;justify-content:center;padding:24px 20px 68px;pointer-events:none;overflow:hidden}.youtubetempo-podcast-stage.is-active{display:flex}.youtubetempo-podcast-backdrop{position:absolute;inset:0;background:radial-gradient(circle at 50% 35%,#1e293beb,#0a0c12fa);pointer-events:none}.youtubetempo-podcast-backdrop-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(.46);pointer-events:none}.youtubetempo-podcast-backdrop-scrim{position:absolute;inset:0;background:radial-gradient(circle at center,#0a0c1233,#0a0c12b8);pointer-events:none}.youtubetempo-podcast-card{box-sizing:border-box;position:relative;z-index:var(--ytt-z-raised);display:flex;flex-direction:column;align-items:center;gap:10px;max-width:min(380px,100%);padding:20px 24px;border-radius:var(--ytt-r-3, 16px);border:none;background:var(--ytt-c-surface, rgba(24, 27, 33, .97));color:var(--ytt-ink-1, #fff);font-family:var(--ytt-c-font, "YouTube Noto", Roboto, Arial, Helvetica, sans-serif);text-align:center;box-shadow:var(--ytt-shadow-surface);pointer-events:auto}.youtubetempo-podcast-card-header{display:inline-flex;align-items:center;gap:12px;text-align:left}.youtubetempo-podcast-card-heading{display:flex;flex-direction:column;gap:2px}.youtubetempo-podcast-card-badge{display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:50%;background:rgb(var(--ytt-hue-amber, 255 196 87) / .16);color:rgb(var(--ytt-hue-amber, 255 196 87));border:1px solid rgb(var(--ytt-hue-amber, 255 196 87) / .35);flex-shrink:0}.youtubetempo-podcast-card-badge svg{width:20px;height:20px;fill:currentColor}.youtubetempo-podcast-card-title{font-size:var(--ytt-t-3, 14px);font-weight:700;letter-spacing:.01em;color:var(--ytt-ink-1, #fff)}.youtubetempo-podcast-card-status{font-size:var(--ytt-t-1, 12px);font-weight:600;color:rgb(var(--ytt-hue-amber, 255 196 87))}.youtubetempo-podcast-card-meta{margin:0;max-width:320px;font-size:var(--ytt-t-1, 12px);font-weight:500;color:var(--ytt-ink-2, rgba(255, 255, 255, .72));display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.youtubetempo-podcast-card-savings{margin:0;max-width:330px;font-size:var(--ytt-t-1, 12px);line-height:1.45;color:var(--ytt-ink-3, rgba(255, 255, 255, .5))}.youtubetempo-podcast-toggle-btn{margin-top:2px;display:inline-flex;align-items:center;gap:8px;padding:7px 14px;border-radius:999px;border:1px solid var(--ytt-line-strong, rgba(255, 255, 255, .22));background:var(--ytt-fill-2, rgba(255, 255, 255, .1));color:var(--ytt-ink-1, #fff);font-family:inherit;font-size:var(--ytt-t-1, 12px);font-weight:600;cursor:pointer;white-space:nowrap;transition:background var(--ytt-duration-fast) var(--ytt-ease-standard)}.youtubetempo-podcast-toggle-btn:hover{background:var(--ytt-fill-3, rgba(255, 255, 255, .16))}.youtubetempo-podcast-toggle-btn:focus-visible{outline:var(--ytt-focus-ring);outline-offset:2px}.youtubetempo-podcast-toggle-icon{display:inline-flex;width:15px;height:15px}.youtubetempo-podcast-toggle-icon svg{width:100%;height:100%;fill:currentColor}.youtubetempo-podcast-shortcut{padding:1px 6px;border-radius:5px;border:1px solid var(--ytt-line, rgba(255, 255, 255, .1));background:var(--ytt-fill-1, rgba(255, 255, 255, .06));font-family:inherit;font-size:var(--ytt-t-0, 11px);font-weight:600;color:var(--ytt-ink-2, rgba(255, 255, 255, .72))}@media (max-height: 300px),(max-width: 480px){.youtubetempo-podcast-stage{padding:10px 12px 48px}.youtubetempo-podcast-card{gap:6px;max-width:min(320px,100%);padding:10px 14px;border-radius:var(--ytt-r-2, 12px)}.youtubetempo-podcast-card-header{gap:8px}.youtubetempo-podcast-card-badge{width:30px;height:30px}.youtubetempo-podcast-card-badge svg{width:16px;height:16px}.youtubetempo-podcast-card-title{font-size:var(--ytt-t-2, 13px)}.youtubetempo-podcast-card-status{font-size:var(--ytt-t-0, 11px)}.youtubetempo-podcast-card-meta{font-size:var(--ytt-t-0, 11px);-webkit-line-clamp:1}.youtubetempo-podcast-toggle-btn{padding:5px 11px;font-size:var(--ytt-t-0, 11px)}}@media (max-height: 280px){.youtubetempo-podcast-card-savings{display:none}}@container ytt-player (max-width: 480px){.youtubetempo-podcast-stage{padding:10px 12px 48px}.youtubetempo-podcast-card{gap:6px;max-width:min(320px,100%);padding:10px 14px;border-radius:var(--ytt-r-2, 12px)}.youtubetempo-podcast-card-header{gap:8px}.youtubetempo-podcast-card-badge{width:30px;height:30px}.youtubetempo-podcast-card-badge svg{width:16px;height:16px}.youtubetempo-podcast-card-title{font-size:var(--ytt-t-2, 13px)}.youtubetempo-podcast-card-status{font-size:var(--ytt-t-0, 11px)}.youtubetempo-podcast-card-meta{font-size:var(--ytt-t-0, 11px);-webkit-line-clamp:1}.youtubetempo-podcast-toggle-btn{padding:5px 11px;font-size:var(--ytt-t-0, 11px)}.youtubetempo-podcast-card-savings{display:none}}@media (max-height: 220px){.youtubetempo-podcast-stage{padding:6px 8px 40px}.youtubetempo-podcast-card{gap:4px;padding:8px 12px}.youtubetempo-podcast-card-meta{display:none}}';

  const interactionAnimationStyles = "@keyframes ytt-stagger-in{0%{opacity:0}to{opacity:1}}.ytt-tab-panel.active .youtubetempo-settings-group-header,.ytt-tab-panel.active .youtubetempo-settings-row{animation:var(--ytt-fx-entrance, ytt-stagger-in) calc(var(--ytt-duration-slow) * var(--ytt-fx-speed, 1)) var(--ytt-ease-decelerate) backwards}.ytt-tab-panel.active>*:nth-child(1){animation-delay:20ms}.ytt-tab-panel.active>*:nth-child(2){animation-delay:40ms}.ytt-tab-panel.active>*:nth-child(3){animation-delay:60ms}.ytt-tab-panel.active>*:nth-child(4){animation-delay:80ms}.youtubetempo-collapse-inner>*:nth-child(1){animation-delay:30ms}.youtubetempo-collapse-inner>*:nth-child(2){animation-delay:55ms}.youtubetempo-collapse-inner>*:nth-child(3){animation-delay:80ms}.youtubetempo-collapse-inner>*:nth-child(4){animation-delay:105ms}.youtubetempo-collapse-inner>*:nth-child(5){animation-delay:.13s}.youtubetempo-collapse-inner>*:nth-child(6){animation-delay:.15s}.youtubetempo-collapse-inner>*:nth-child(7){animation-delay:.17s}.youtubetempo-collapse-inner>*:nth-child(8){animation-delay:.19s}@media (prefers-reduced-motion: reduce){.ytt-toolbar-btn:before,.ytt-toolbar-btn svg,.ytt-tab-btn:after,.youtubetempo-settings-group,.youtubetempo-settings-brand .youtubetempo-version,.youtubetempo-settings-link-icon svg,.youtubetempo-help-nav-btn,.youtubetempo-help-card,.youtubetempo-collapse-inner,.youtubetempo-collapse-inner>*,.youtubetempo-settings-menu,.youtubetempo-toast,.youtubetempo-toast.youtubetempo-toast-closing,.youtubetempo-toast-action,.youtubetempo-toast-close,.youtubetempo-modal-overlay,.youtubetempo-modal-content,.youtubetempo-modal-close,.youtubetempo-settings-reset-btn,.youtubetempo-spinner-btn,.youtubetempo-spinner-btn svg,.ytt-segmented-opt,.ytt-tab-btn,.ytt-subtab-btn,.ytt-toolbar-btn,.youtubetempo-btn,.ytt-speed-preset-btn,.youtubetempo-danger-zone-btn,.youtubetempo-spatial-reset-btn,.youtubetempo-quick-tools,.ytt-tab-indicator,.ytt-tab-panel.active,.ytt-tab-btn.active .ytt-tab-icon,.youtubetempo-grid-item,.youtubetempo-grid-item svg,.youtubetempo-settings-row,.youtubetempo-settings-input,.youtubetempo-settings-group-header,.youtubetempo-settings-group-content,.youtubetempo-group-header-arrow,.youtubetempo-subgroup-header,.youtubetempo-subgroup-header-arrow,.youtubetempo-subgroup-content,.youtubetempo-settings-link-icon,.youtubetempo-toggle-slider,.youtubetempo-toggle-slider:before,input[type=range].youtubetempo-settings-range,.youtubetempo-tooltip,.ytt-tab-panel.active .youtubetempo-settings-group-header,.ytt-tab-panel.active .youtubetempo-settings-row{animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}.youtubetempo-settings-range::-moz-range-thumb,input[type=range].youtubetempo-settings-range::-moz-range-thumb{animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}.youtubetempo-settings-scroll-container::-webkit-scrollbar-thumb,.youtubetempo-settings-range::-webkit-slider-thumb,input[type=range].youtubetempo-settings-range::-webkit-slider-thumb{animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}";

  const interactionAnimationsGlobalStyles = ".youtubetempo-seek-osd.visible{opacity:1}@media (prefers-reduced-motion: reduce){.youtubetempo-button:before,.ytp-button.ytp-button.youtubetempo-button:before,.ytp-button.ytp-button.youtubetempo-button,.ytp-button.ytp-button.youtubetempo-button svg,.ytt-toolbar-btn:before,.ytt-toolbar-btn svg,.ytt-toolbar-btn,.youtubetempo-button,.youtubetempo-speed-indicator,.youtubetempo-speed-fx:before,.youtubetempo-speed-text,.youtubetempo-speed-digits,.youtubetempo-seek-osd,.youtubetempo-bezel,.youtubetempo-bezel:after,.youtubetempo-turbo-overlay,.youtubetempo-warp,.youtubetempo-warp:before,.youtubetempo-warp:after,.youtubetempo-badge-beam:before,.youtubetempo-badge-chevron,.youtubetempo-speed-wave i,.youtubetempo-turbo-pressure,.youtubetempo-turbo-pressure .youtubetempo-badge-glyph,.youtubetempo-reset svg,.ytt-reset-arc-left,.ytt-reset-arc-right,.ytt-reset-dot,.ytt-glyph-a,.ytt-glyph-b,.ytt-cinema-backdrop,.youtubetempo-podcast-toggle-btn{animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}.youtubetempo-slider::-moz-range-thumb{animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}.youtubetempo-slider::-webkit-slider-thumb{animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}";

  const interactionPlayerControlsStyles = ".youtubetempo-turbo-overlay{position:absolute;top:18px;pointer-events:none;z-index:var(--ytt-z-top)}.youtubetempo-slider-container{display:flex;align-items:center;height:100%;padding:0 var(--ytt-s-1);margin-right:2px}.youtubetempo-slider-wrapper{position:relative;width:80px;height:36px;display:flex;align-items:center}.youtubetempo-slider{-webkit-appearance:none;appearance:none;width:100%;--progress: 0%;outline:none;cursor:pointer;margin:0}.youtubetempo-slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;border-radius:50%;cursor:pointer}.youtubetempo-slider::-webkit-slider-thumb:hover{transform:scale(1.2)}.youtubetempo-slider::-moz-range-thumb{border-radius:50%;cursor:pointer}";

  const interactionSettingsEnhancementsStyles = '.youtubetempo-tooltip{position:fixed;pointer-events:none;z-index:var(--ytt-z-top);opacity:0;overflow:visible;transform-origin:var(--ytt-tooltip-arrow-x, 50%) 100%;transform:scale(calc(1 - .04 * var(--ytt-fx-motion, 1)));transition:transform calc(var(--ytt-duration-fast) * var(--ytt-fx-speed, 1)) var(--ytt-ease-standard),opacity calc(var(--ytt-duration-fast) * var(--ytt-fx-speed, 1)) var(--ytt-ease-standard);white-space:normal;overflow-wrap:anywhere;box-sizing:border-box;max-width:min(240px,calc(100vw - 20px))}.youtubetempo-tooltip[data-placement=bottom]{transform-origin:var(--ytt-tooltip-arrow-x, 50%) 0%}.youtubetempo-tooltip:empty{display:none!important;opacity:0!important}.youtubetempo-tooltip.visible{opacity:1;transform:scale(1)}.youtubetempo-tooltip:before,.youtubetempo-tooltip:after{content:"";position:absolute;left:var(--ytt-tooltip-arrow-x, 50%);width:0;height:0;transform:translate(-50%);pointer-events:none}.youtubetempo-tooltip:before{bottom:-7px;border-left:7px solid transparent;border-right:7px solid transparent;border-top:7px solid var(--ytt-tooltip-border, rgba(255, 255, 255, .16))}.youtubetempo-tooltip:after{bottom:-6px;border-left:6px solid transparent;border-right:6px solid transparent;border-top:6px solid var(--ytt-tooltip-bg, var(--ytt-c-surface, rgba(24, 27, 33, .97)))}.youtubetempo-tooltip[data-placement=bottom]:before{top:-7px;bottom:auto;border-top:none;border-bottom:7px solid var(--ytt-tooltip-border, rgba(255, 255, 255, .16))}.youtubetempo-tooltip[data-placement=bottom]:after{top:-6px;bottom:auto;border-top:none;border-bottom:6px solid var(--ytt-tooltip-bg, var(--ytt-c-surface, rgba(24, 27, 33, .97)))}.youtubetempo-grid-icon-wrapper{display:flex;align-items:center;justify-content:center}.youtubetempo-grid-icon-wrapper svg{width:20px;height:20px;fill:currentColor;opacity:.9}.ytt-segmented-control{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);border-radius:var(--ytt-r-1)}.ytt-segmented-opt{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:center;cursor:pointer;user-select:none;appearance:none;-webkit-appearance:none;border:none;font-family:inherit;line-height:inherit}.ytt-segmented-opt:hover:not(:disabled){color:var(--ytt-text-primary, #fff)}.ytt-segmented-opt.is-disabled,.ytt-segmented-opt:disabled{opacity:.42;cursor:not-allowed;pointer-events:auto}.ytt-segmented-opt:focus-visible{outline:2px solid var(--ytt-accent, #ff7066);outline-offset:1px}.ytt-segmented-opt.active{font-weight:600}.youtubetempo-group-title{display:inline-flex;align-items:center;gap:var(--ytt-s-2)}.youtubetempo-group-title svg{width:20px;height:20px;flex-shrink:0;vertical-align:middle;shape-rendering:geometricPrecision;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.youtubetempo-settings-row label{font-size:var(--ytt-t-3);line-height:18px}input[type=range].youtubetempo-settings-range{-webkit-appearance:none;appearance:none;--progress: 0%;outline:none;transition:opacity var(--ytt-duration-base) var(--ytt-ease-standard)}input[type=range].youtubetempo-settings-range:hover{opacity:1}input[type=range].youtubetempo-settings-range::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;border-radius:50%;cursor:pointer;position:relative}input[type=range].youtubetempo-settings-range::-moz-range-thumb{border-radius:50%;cursor:pointer}.youtubetempo-reset-container{display:flex;justify-content:center}.youtubetempo-danger-zone-btn{width:100%;cursor:pointer;transition:background-color var(--ytt-duration-base) var(--ytt-ease-standard),border-color var(--ytt-duration-base) var(--ytt-ease-standard),box-shadow var(--ytt-duration-base) var(--ytt-ease-standard),transform var(--ytt-duration-base) var(--ytt-ease-standard);display:flex;align-items:center;justify-content:center;gap:var(--ytt-s-2)}.youtubetempo-danger-zone-btn:hover{border-color:var(--ytt-error)}.youtubetempo-danger-zone-btn:active{transform:scale(.98)}';

  const interactionCinemaModeStyles = "#masthead-container,ytd-masthead,#secondary,#related,#comments,ytd-comments,#below,#info-contents,#meta-contents,#guide-content,ytd-mini-guide-renderer,#chip-bar,ytd-feed-filter-chip-bar-renderer{transition:opacity var(--ytt-duration-panel) var(--ytt-ease-standard)}body.ytt-cinema-mode{background:#000!important;cursor:pointer}body.ytt-cinema-mode #masthead-container,body.ytt-cinema-mode ytd-masthead{opacity:0!important;pointer-events:none!important}body.ytt-cinema-mode #secondary,body.ytt-cinema-mode #related{opacity:0!important;pointer-events:none!important}body.ytt-cinema-mode #comments,body.ytt-cinema-mode ytd-comments{opacity:0!important;pointer-events:none!important}body.ytt-cinema-mode #below,body.ytt-cinema-mode #info-contents,body.ytt-cinema-mode #meta-contents{opacity:0!important;pointer-events:none!important}body.ytt-cinema-mode #guide,body.ytt-cinema-mode #guide-content,body.ytt-cinema-mode ytd-mini-guide-renderer,body.ytt-cinema-mode tp-yt-app-drawer{opacity:0!important;pointer-events:none!important}body.ytt-cinema-mode #chip-bar,body.ytt-cinema-mode ytd-feed-filter-chip-bar-renderer{opacity:0!important;pointer-events:none!important}body.ytt-cinema-mode #cinematics,body.ytt-cinema-mode #cinematics-container{display:none!important}body.ytt-cinema-mode #player-container,body.ytt-cinema-mode #movie_player,body.ytt-cinema-mode .html5-video-player{opacity:1!important;filter:none!important;cursor:default!important}body.ytt-cinema-mode ytd-app,body.ytt-cinema-mode ytd-page-manager,body.ytt-cinema-mode #content,body.ytt-cinema-mode ytd-watch-flexy,body.ytt-cinema-mode ytd-watch-grid,body.ytt-cinema-mode ytd-shorts,body.ytt-cinema-mode #shorts-container,body.ytt-cinema-mode #shorts-inner-container,body.ytt-cinema-mode ytd-reel-video-renderer,body.ytt-cinema-mode ytd-reel-video-renderer-cow{background:#000!important}body.ytt-cinema-mode #shorts-player,body.ytt-cinema-mode ytd-shorts #actions,body.ytt-cinema-mode ytd-shorts reel-action-bar-view-model,body.ytt-cinema-mode ytd-shorts .ytReelPlayerOverlayViewModelActionsContainer,body.ytt-cinema-mode ytd-shorts ytd-reel-player-overlay-renderer #actions,body.ytt-cinema-mode ytd-shorts ytd-reel-player-overlay-renderer-cow #actions,body.ytt-cinema-mode ytd-shorts .navigation-container,body.ytt-cinema-mode ytd-shorts #navigation-button-down{opacity:1!important;filter:none!important;cursor:default!important}body.ytt-cinema-mode ytd-shorts #navigation-button-up{filter:none!important;cursor:default!important}body.ytt-cinema-mode ytd-shorts #comments,body.ytt-cinema-mode ytd-shorts ytd-comments{opacity:1!important;pointer-events:auto!important}body.ytt-cinema-mode ytd-shorts ytd-engagement-panel-section-list-renderer[visibility=ENGAGEMENT_PANEL_VISIBILITY_EXPANDED]{background-color:#0f0f0f!important;color:#f1f1f1!important;border:1px solid rgba(255,255,255,.14)!important;border-radius:12px!important;opacity:1!important;pointer-events:auto!important;cursor:default!important}body.ytt-cinema-mode ytd-shorts[dark] .ytSpecButtonShapeNextFilled.ytSpecButtonShapeNextMono,html[dark] body.ytt-cinema-mode ytd-shorts .ytSpecButtonShapeNextFilled.ytSpecButtonShapeNextMono{color:#0f0f0f!important}";

  const fxSharedStyles = '[data-tone=brand]{--ytt-tone-rgb: var(--ytt-hue-brand)}[data-tone=amber]{--ytt-tone-rgb: var(--ytt-hue-amber)}[data-tone=red]{--ytt-tone-rgb: var(--ytt-hue-red)}[data-tone=blue]{--ytt-tone-rgb: var(--ytt-hue-blue)}[data-tone=cyan]{--ytt-tone-rgb: var(--ytt-hue-cyan)}[data-tone=green]{--ytt-tone-rgb: var(--ytt-hue-green)}[data-tone=violet]{--ytt-tone-rgb: var(--ytt-hue-violet)}[data-tone=pink]{--ytt-tone-rgb: var(--ytt-hue-pink)}[data-tone]{--ytt-tone-bg: rgb(var(--ytt-tone-rgb) / .14);--ytt-tone-bg-hover: rgb(var(--ytt-tone-rgb) / .16);--ytt-tone-bg-active: rgb(var(--ytt-tone-rgb) / .2);--ytt-tone-border: rgb(var(--ytt-tone-rgb) / .5)}.ytt-toolbar-btn{position:relative;isolation:isolate;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;padding:0;border:2px solid var(--ytt-line-strong);border-radius:50%;background:var(--ytt-fill-1);box-shadow:none;cursor:pointer;opacity:1;outline:2px solid transparent;outline-offset:2px;transition:color calc(var(--ytt-duration-panel) * var(--ytt-fx-speed)) var(--ytt-ease-standard),background-color calc(var(--ytt-duration-panel) * var(--ytt-fx-speed)) var(--ytt-ease-standard),border-color calc(var(--ytt-duration-panel) * var(--ytt-fx-speed)) var(--ytt-ease-standard),outline-color calc(var(--ytt-duration-deliberate) * var(--ytt-fx-speed)) var(--ytt-ease-decelerate)}.ytt-toolbar-btn:before{content:"";position:absolute;inset:0;z-index:var(--ytt-z-behind);border-radius:inherit;background:linear-gradient(115deg,transparent 38%,rgba(255,255,255,calc(.55 * var(--ytt-fx-shine))) 50%,transparent 62%) 0% 0 / 250% 100% no-repeat;opacity:0;transform:none;pointer-events:none;transition:opacity calc(var(--ytt-duration-panel) * var(--ytt-fx-speed)) var(--ytt-ease-decelerate),transform calc(var(--ytt-duration-deliberate) * var(--ytt-fx-speed)) var(--ytt-ease-decelerate)}.ytt-toolbar-btn svg{fill:currentColor;transition:transform calc(var(--ytt-duration-deliberate) * var(--ytt-fx-speed)) var(--ytt-ease-decelerate),scale calc(var(--ytt-duration-base) * var(--ytt-fx-speed)) cubic-bezier(.34,1.8,.64,1)}@media (hover: hover){.ytt-toolbar-btn:hover{background-color:var(--ytt-chip-bg);color:var(--ytt-chip-fg);border-color:transparent;box-shadow:none;outline-color:var(--ytt-chip-ring);outline-width:calc(2px * var(--ytt-fx-motion))}.ytt-toolbar-btn:hover:before{opacity:1;transform:none;background-position:100% 0;transition:opacity calc(var(--ytt-duration-panel) * var(--ytt-fx-speed)) var(--ytt-ease-decelerate),transform calc(var(--ytt-duration-deliberate) * var(--ytt-fx-speed)) var(--ytt-ease-decelerate),background-position calc(var(--ytt-duration-ambient) * 1.8 * var(--ytt-fx-speed)) var(--ytt-ease-decelerate) var(--ytt-duration-instant)}.ytt-toolbar-btn:hover svg{transform:scale(calc(1 + .12 * var(--ytt-fx-motion)))}}.ytt-toolbar-btn:active{filter:brightness(.78);transform:none;transition-duration:var(--ytt-duration-instant)}.ytt-toolbar-btn:active svg{scale:calc(1 - .18 * var(--ytt-fx-motion));transition-duration:var(--ytt-duration-instant)}.ytt-toolbar-btn:focus-visible{outline:var(--ytt-focus-ring);outline-offset:3px}@keyframes youtubetempo-fade-in{0%{opacity:0}to{opacity:1}}.youtubetempo-speed-unit{position:relative;display:inline-flex;align-items:center;justify-content:center;margin-left:.14em;opacity:.72;line-height:1}.youtubetempo-speed-unit-glyph{display:block;width:.58em;height:.58em;overflow:visible}';

  const fxSystemStyles = ':root{--ytt-fx-motion: 1;--ytt-fx-shine: 1;--ytt-fx-speed: 1;--ytt-fx-entrance: ytt-stagger-in;--ytt-fx-reveal: ytt-row-reveal;--ytt-yt-time-font-size: 13px;--ytt-c-on-selected: #15191f;--ytt-hue-brand: 255 112 102;--ytt-hue-amber: 255 196 87;--ytt-accent-orange: rgb(var(--ytt-hue-amber, 255 196 87));--ytt-hue-red: 255 138 128;--ytt-hue-blue: 122 182 255;--ytt-hue-cyan: 94 221 230;--ytt-hue-green: 94 226 139;--ytt-hue-violet: 182 164 255;--ytt-hue-pink: 255 153 200;--ytt-tone-rgb: var(--ytt-hue-brand);--ytt-shadow-surface: 0 16px 36px -14px rgba(0, 0, 0, .7), 0 0 0 1px var(--ytt-line);--ytt-focus-ring: 2px solid var(--ytt-ink-1);--ytt-tone-bg: rgb(var(--ytt-tone-rgb) / .14);--ytt-tone-bg-hover: rgb(var(--ytt-tone-rgb) / .16);--ytt-tone-bg-active: rgb(var(--ytt-tone-rgb) / .2);--ytt-tone-border: rgb(var(--ytt-tone-rgb) / .5);--ytt-modal-width: 500px;--ytt-modal-max-height: 90vh;--ytt-s-1: 4px;--ytt-s-2: 8px;--ytt-s-3: 12px;--ytt-s-4: 16px;--ytt-r-line: 2px;--ytt-r-inner: 6px;--ytt-r-1: 8px;--ytt-r-2: 12px;--ytt-r-3: 16px;--ytt-r-pill: 999px;--ytt-h-control: 32px;--ytt-h-row: 48px;--ytt-t-0: 11px;--ytt-t-1: 12px;--ytt-t-2: 13px;--ytt-t-3: 14px;--ytt-t-4: 16px;--ytt-t-5: 20px;--ytt-t-6: 24px;--ytt-fill-1: rgba(255, 255, 255, .06);--ytt-fill-2: rgba(255, 255, 255, .1);--ytt-fill-3: rgba(255, 255, 255, .16);--ytt-ink-1: #fff;--ytt-ink-2: rgba(255, 255, 255, .72);--ytt-ink-3: rgba(255, 255, 255, .5);--ytt-line: rgba(255, 255, 255, .1);--ytt-line-strong: rgba(255, 255, 255, .22);--ytt-c-surface: rgba(24, 27, 33, .97);--ytt-panel-alpha: .85;--ytt-chevron: 0;--ytt-menu-origin: 50% 100%;--ytt-tooltip-arrow-x: 50%;--ytt-tab-index: 0;--ytt-c-panel: rgba(0, 0, 0, var(--ytt-panel-alpha));--ytt-c-track: rgba(255, 255, 255, .2);--ytt-c-font: "YouTube Noto", Roboto, Arial, Helvetica, sans-serif;--ytt-c-readout: "YouTube Marquee", Roboto, Arial, Helvetica, sans-serif;--ytt-d-card-gap: var(--ytt-s-2);--ytt-d-scroll: var(--ytt-s-3);--ytt-d-bar: var(--ytt-s-2);--ytt-d-tab: 6px;--ytt-d-tile: var(--ytt-h-control);--ytt-d-grid: 64px;--ytt-d-title: 53px}:root.youtubetempo-compact-ui{--ytt-h-row: 38px;--ytt-d-card-gap: var(--ytt-s-1);--ytt-d-scroll: var(--ytt-s-2);--ytt-d-bar: var(--ytt-s-1);--ytt-d-tab: 2px;--ytt-d-tile: 28px;--ytt-d-grid: 52px;--ytt-d-title: 45px}:root.youtubetempo-reduce-motion .youtubetempo-badge-beam:before{background:currentColor;animation-name:none}:root.youtubetempo-reduce-motion .youtubetempo-badge-chevron{animation-name:none}:root.youtubetempo-reduce-motion .youtubetempo-speed-wave{display:none}:root.youtubetempo-mono-ui{--ytt-hue-brand: 241 241 241;--ytt-hue-amber: 241 241 241;--ytt-hue-red: 241 241 241;--ytt-hue-blue: 241 241 241;--ytt-hue-cyan: 241 241 241;--ytt-hue-green: 241 241 241;--ytt-hue-violet: 241 241 241;--ytt-hue-pink: 241 241 241}.youtubetempo-seek-osd,.youtubetempo-turbo-overlay{backdrop-filter:none;-webkit-backdrop-filter:none}.ytp-button.ytp-button.youtubetempo-button{--ytt-chip-bg: rgba(255, 255, 255, .15);--ytt-chip-border: rgba(255, 255, 255, .28);--ytt-chip-fg: var(--ytt-ink-1);--ytt-chip-ring: rgba(255, 255, 255, .16);position:relative;isolation:isolate;box-sizing:border-box;display:inline-flex;flex:0 0 auto;align-items:center;align-self:center;justify-content:center;float:none;width:34px!important;height:34px!important;margin:0 2px;padding:0;border:1px solid transparent;border-radius:50%;overflow:hidden!important;background:transparent;box-shadow:none;color:var(--ytt-ink-1);opacity:1;outline:2px solid transparent;outline-offset:-3px!important;vertical-align:middle;transition:color calc(var(--ytt-duration-panel) * var(--ytt-fx-speed)) var(--ytt-ease-standard),background-color calc(var(--ytt-duration-panel) * var(--ytt-fx-speed)) var(--ytt-ease-standard),border-color calc(var(--ytt-duration-panel) * var(--ytt-fx-speed)) var(--ytt-ease-standard),outline-color calc(var(--ytt-duration-deliberate) * var(--ytt-fx-speed)) var(--ytt-ease-decelerate)}.ytp-button.ytp-button.youtubetempo-button:before{content:"";position:absolute;inset:0!important;z-index:var(--ytt-z-raised);width:auto!important;height:auto!important;border-radius:50%!important;background-color:transparent!important;background-image:linear-gradient(115deg,transparent 38%,rgba(255,255,255,calc(.55 * var(--ytt-fx-shine))) 50%,transparent 62%);background-position:0% 0;background-size:250% 100%;background-repeat:no-repeat;opacity:0;transform:none!important;pointer-events:none;transition:opacity calc(var(--ytt-duration-panel) * var(--ytt-fx-speed)) var(--ytt-ease-decelerate),transform calc(var(--ytt-duration-deliberate) * var(--ytt-fx-speed)) var(--ytt-ease-decelerate)}.ytp-button.ytp-button.youtubetempo-button svg{box-sizing:content-box;width:24px!important;height:24px!important;padding:0!important;fill:currentColor;filter:none!important;transition:transform calc(var(--ytt-duration-deliberate) * var(--ytt-fx-speed)) var(--ytt-ease-decelerate),scale calc(var(--ytt-duration-base) * var(--ytt-fx-speed)) cubic-bezier(.34,1.8,.64,1)}@media (hover: hover){.ytp-button.ytp-button.youtubetempo-button:hover{background-color:var(--ytt-chip-bg);border-color:var(--ytt-chip-border);color:var(--ytt-chip-fg);box-shadow:none;outline-color:var(--ytt-chip-ring);outline-width:calc(2px * var(--ytt-fx-motion))}.ytp-button.ytp-button.youtubetempo-button:hover:not(:focus-visible){outline-width:0!important}.ytp-button.ytp-button.youtubetempo-button:hover:before{opacity:1;transform:none!important;background-position:100% 0;transition:opacity calc(var(--ytt-duration-panel) * var(--ytt-fx-speed)) var(--ytt-ease-decelerate),transform calc(var(--ytt-duration-deliberate) * var(--ytt-fx-speed)) var(--ytt-ease-decelerate),background-position calc(var(--ytt-duration-ambient) * 1.8 * var(--ytt-fx-speed)) var(--ytt-ease-decelerate) var(--ytt-duration-instant)!important}.ytp-button.ytp-button.youtubetempo-button:hover svg{transform:scale(calc(1 + .06 * var(--ytt-fx-motion)))}}.ytp-button.ytp-button.youtubetempo-button:active{transform:none;transition-duration:var(--ytt-duration-instant)}.ytp-button.ytp-button.youtubetempo-button.youtubetempo-button-active{transform:none!important}.ytp-chrome-bottom:has(.youtubetempo-speed-indicator[aria-expanded=true]),.ytp-chrome-bottom:has(#youtubetempo-settings-surface:hover),.ytp-chrome-bottom:has(.youtubetempo-button:hover),.ytp-chrome-bottom:has(.youtubetempo-speed-indicator:hover),.ytp-chrome-bottom:has(.youtubetempo-slider-container:hover),.ytp-chrome-bottom:has(.youtubetempo-remaining-time:hover),.ytp-chrome-bottom:has(.youtubetempo-saved-time:hover),#movie_player:has(.youtubetempo-speed-indicator[aria-expanded=true],#youtubetempo-settings-surface:hover,.youtubetempo-button:hover,.youtubetempo-speed-indicator:hover,.youtubetempo-slider-container:hover,.youtubetempo-remaining-time:hover,.youtubetempo-saved-time:hover) .ytp-gradient-bottom,#player-controls:has(.youtubetempo-speed-indicator[aria-expanded=true],#youtubetempo-settings-surface:hover,.youtubetempo-button:hover,.youtubetempo-speed-indicator:hover,.youtubetempo-remaining-time:hover,.youtubetempo-saved-time:hover) :is(player-bottom-controls,.player-controls-bottom){opacity:1!important}.html5-video-player.ytp-autohide:has(.youtubetempo-speed-indicator[aria-expanded=true],#youtubetempo-settings-surface:hover,.youtubetempo-button:hover,.youtubetempo-speed-indicator:hover,.youtubetempo-slider-container:hover,.youtubetempo-remaining-time:hover,.youtubetempo-saved-time:hover){cursor:default!important}.ytp-chrome-bottom:has(.youtubetempo-speed-indicator[aria-expanded=true]),html.ytt-quick-tools-open .ytp-chrome-bottom{z-index:var(--ytt-z-floating-control)!important}#player-controls .player-controls-bottom-right:has(.youtubetempo-speed-indicator[aria-expanded=true]),#player-controls .player-controls-bottom-right:has(#youtubetempo-settings-surface:hover),#player-controls .player-controls-bottom-right:has(.youtubetempo-button:hover),#player-controls .player-controls-bottom-right:has(.youtubetempo-speed-indicator:hover),html.ytt-quick-tools-open #player-controls .player-controls-bottom-right{z-index:var(--ytt-z-floating-control)!important;opacity:1!important}.youtubetempo-speed-text{transition:transform calc(var(--ytt-duration-deliberate) * var(--ytt-fx-speed)) var(--ytt-ease-decelerate),scale calc(var(--ytt-duration-base) * var(--ytt-fx-speed)) cubic-bezier(.34,1.8,.64,1)}.ytp-button.ytp-button.youtubetempo-button:active,.ytp-button.ytp-button.youtubetempo-button.youtubetempo-button-active,.youtubetempo-speed-indicator:active{filter:brightness(.78)}.ytp-button.ytp-button.youtubetempo-button:active svg,.ytp-button.ytp-button.youtubetempo-button.youtubetempo-button-active svg,.youtubetempo-speed-indicator:active .youtubetempo-speed-text{scale:calc(1 - .18 * var(--ytt-fx-motion));transition-duration:var(--ytt-duration-instant)}.ytp-button.ytp-button.youtubetempo-button:focus-visible{outline:var(--ytt-focus-ring);outline-offset:3px}.ytp-button.ytp-button.youtubetempo-slower{--ytt-chip-bg: rgb(var(--ytt-hue-red) / .18);--ytt-chip-border: rgb(var(--ytt-hue-red) / .38);--ytt-chip-fg: var(--ytt-ink-1);--ytt-chip-ring: rgb(var(--ytt-hue-red) / .28)}.ytp-button.ytp-button.youtubetempo-reset{--ytt-chip-bg: rgb(var(--ytt-hue-brand) / .18);--ytt-chip-border: rgb(var(--ytt-hue-brand) / .38);--ytt-chip-fg: var(--ytt-ink-1);--ytt-chip-ring: rgb(var(--ytt-hue-brand) / .28)}.ytp-button.ytp-button.youtubetempo-faster{--ytt-chip-bg: rgb(var(--ytt-hue-green) / .18);--ytt-chip-border: rgb(var(--ytt-hue-green) / .38);--ytt-chip-fg: var(--ytt-ink-1);--ytt-chip-ring: rgb(var(--ytt-hue-green) / .28)}.ytp-button.ytp-button.youtubetempo-button.youtubetempo-monochrome{--ytt-chip-bg: rgba(255, 255, 255, .15);--ytt-chip-border: rgba(255, 255, 255, .28);--ytt-chip-fg: var(--ytt-ink-1);--ytt-chip-ring: rgba(255, 255, 255, .16)}.ytp-button.ytp-button.youtubetempo-button.youtubetempo-monochrome:is(:active,.youtubetempo-button-active){background-color:var(--ytt-chip-bg)!important;color:var(--ytt-chip-fg)}.ytt-glyph-a,.ytt-glyph-b{transition:transform calc(var(--ytt-duration-base) * var(--ytt-fx-speed)) var(--ytt-ease-decelerate),fill calc(var(--ytt-duration-panel) * var(--ytt-fx-speed)) var(--ytt-ease-standard)}@media (hover: hover){.youtubetempo-faster:hover .ytt-glyph-a{transform:translate(calc(14px * var(--ytt-fx-motion)))}.youtubetempo-faster:hover .ytt-glyph-b{transform:translate(calc(36px * var(--ytt-fx-motion)));fill:rgb(var(--ytt-hue-green))}.youtubetempo-slower:hover .ytt-glyph-a{transform:translate(calc(-36px * var(--ytt-fx-motion)));fill:rgb(var(--ytt-hue-red))}.youtubetempo-slower:hover .ytt-glyph-b{transform:translate(calc(-14px * var(--ytt-fx-motion)))}}.ytt-reset-arc-left,.ytt-reset-arc-right{fill:rgb(var(--ytt-hue-brand));opacity:.92;transition:opacity calc(var(--ytt-duration-base) * var(--ytt-fx-speed)) var(--ytt-ease-standard)}.ytt-reset-indicator{fill:rgb(var(--ytt-hue-green));opacity:1}.ytt-reset-dot{fill:var(--ytt-ink-1);opacity:1;transform-origin:480px -480px;transform:scale(1);transition:opacity calc(var(--ytt-duration-base) * var(--ytt-fx-speed)) var(--ytt-ease-standard),transform calc(var(--ytt-duration-base) * var(--ytt-fx-speed)) var(--ytt-ease-decelerate)}.youtubetempo-reset.youtubetempo-reset-active .ytt-reset-dot{opacity:0;transform:scale(.35)}@media (hover: hover){.youtubetempo-reset.youtubetempo-reset-active:hover .ytt-reset-dot{opacity:.44;transform:scale(.62)}}.youtubetempo-monochrome.youtubetempo-reset .ytt-reset-arc-left,.youtubetempo-monochrome.youtubetempo-reset .ytt-reset-arc-right{opacity:.72}.youtubetempo-monochrome.youtubetempo-reset.youtubetempo-reset-active .ytt-reset-arc-left,.youtubetempo-monochrome.youtubetempo-reset.youtubetempo-reset-active .ytt-reset-arc-right{opacity:.42}.youtubetempo-speed-indicator{position:relative;display:inline-flex;flex:0 0 auto;align-items:center;justify-content:center;box-sizing:border-box;width:auto;min-width:4.8em;height:clamp(24px,2.05em,34px);margin:0 6px 0 2px;padding:0 .55em;border:2px solid transparent;border-radius:var(--ytt-r-pill);background:var(--ytt-fill-1);box-shadow:none;isolation:isolate;font-family:var(--ytt-c-readout);font-size:clamp(11.5px,var(--ytt-yt-time-font-size, 13px),16px);font-weight:600;letter-spacing:.01em;line-height:1;font-variant-numeric:tabular-nums;white-space:nowrap;transition:background-color calc(var(--ytt-duration-base) * var(--ytt-fx-speed)) var(--ytt-ease-standard),transform calc(var(--ytt-duration-fast) * var(--ytt-fx-speed)) var(--ytt-ease-standard)}.youtubetempo-speed-fx{position:absolute;inset:0;z-index:var(--ytt-z-behind);overflow:hidden;border-radius:var(--ytt-r-pill)}.youtubetempo-speed-fx:before{content:"";position:absolute;inset:0;z-index:var(--ytt-z-raised);border-radius:inherit;background-image:linear-gradient(115deg,transparent 38%,rgba(255,255,255,calc(.55 * var(--ytt-fx-shine))) 50%,transparent 62%);background-position:0% 0;background-size:250% 100%;background-repeat:no-repeat;opacity:0;pointer-events:none;transition:opacity calc(var(--ytt-duration-panel) * var(--ytt-fx-speed)) var(--ytt-ease-decelerate)}@media (hover: hover){.youtubetempo-speed-indicator:hover .youtubetempo-speed-fx:before{opacity:1;background-position:100% 0;transition:opacity calc(var(--ytt-duration-panel) * var(--ytt-fx-speed)) var(--ytt-ease-decelerate),background-position calc(var(--ytt-duration-ambient) * 1.8 * var(--ytt-fx-speed)) var(--ytt-ease-decelerate) calc(var(--ytt-duration-instant) * var(--ytt-fx-speed))}}.youtubetempo-speed-sheen{position:absolute;inset:0;background:linear-gradient(90deg,transparent 10%,currentColor 50%,transparent 90%);opacity:0;pointer-events:none}.youtubetempo-speed-frame-on .youtubetempo-speed-fx:after{content:"";position:absolute;inset:0;background:currentColor;opacity:.18}.youtubetempo-speed-indicator.skipping .youtubetempo-speed-fx:after{content:none}.youtubetempo-speed-beam{position:absolute;inset:-2px;display:none;overflow:hidden;box-sizing:border-box;padding:2px;border-radius:var(--ytt-r-pill);pointer-events:none;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}.youtubetempo-speed-beam i{position:absolute;top:50%;left:50%;width:120px;height:120px;margin:-60px 0 0 -60px;background:conic-gradient(transparent 0 var(--ytt-beam-arc-start),currentColor 88%,#fff 97%,transparent 100%);opacity:0}.youtubetempo-badge-beam{position:absolute;inset:-2px;overflow:hidden;box-sizing:border-box;padding:2px;border-radius:var(--ytt-r-pill);pointer-events:none;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}.youtubetempo-badge-beam:before{--ytt-beam-arc-start: 60%;content:"";position:absolute;top:50%;left:50%;width:320px;height:320px;margin:-160px 0 0 -160px;background:conic-gradient(transparent 0 var(--ytt-beam-arc-start),currentColor 88%,#fff 97%,transparent 100%);animation:ytt-beam-turn calc(var(--ytt-duration-ambient) * 4 * var(--ytt-fx-speed)) steps(72) infinite}.youtubetempo-saved-time{display:inline-flex;flex:0 0 auto;align-items:center;align-self:center;height:1.5em;margin-left:.35em;padding:0 .48em;border-radius:var(--ytt-r-pill);background:rgb(var(--ytt-hue-green) / .16);color:rgb(var(--ytt-hue-green));font-family:inherit;font-size:.92em;font-weight:600;line-height:1;font-variant-numeric:tabular-nums;white-space:nowrap}.youtubetempo-speed-trail{position:absolute;bottom:100%;left:0;width:100%;height:3px;border-radius:var(--ytt-r-line);image-rendering:pixelated;opacity:.9;pointer-events:none}.youtubetempo-speed-wave{position:absolute;inset:4px 0;display:none;align-items:center;justify-content:center;gap:7px;opacity:.35}.youtubetempo-wave-on.skipping .youtubetempo-speed-wave{display:flex}.youtubetempo-speed-wave i{width:3px;height:100%;border-radius:var(--ytt-r-line);background:currentColor;transform:scaleY(.25);animation:ytt-wave-bar calc(var(--ytt-duration-ambient) * var(--ytt-fx-speed)) ease-in-out infinite alternate}.youtubetempo-speed-wave i:nth-child(2n){animation-delay:calc(var(--ytt-duration-ambient) * -.5 * var(--ytt-fx-speed))}.youtubetempo-speed-wave i:nth-child(3n){animation-delay:calc(var(--ytt-duration-ambient) * -.8 * var(--ytt-fx-speed))}@keyframes ytt-wave-bar{to{transform:scaleY(1)}}@keyframes ytt-beam-turn{to{transform:rotate(360deg)}}.youtubetempo-speed-digits{display:inline-block;line-height:1.2;text-box:trim-both cap alphabetic}.youtubetempo-remaining-time{display:inline-flex;flex:0 0 auto;align-items:center;align-self:center;height:1.5em;margin-left:.45em;padding:0 .48em;border-radius:var(--ytt-r-pill);background:rgb(var(--ytt-hue-amber) / .16);color:rgb(var(--ytt-hue-amber));font-family:inherit;font-size:.92em;font-weight:600;line-height:1;font-variant-numeric:tabular-nums;white-space:nowrap}.youtubetempo-remaining-time:empty{display:none}.youtubetempo-remaining-time.youtubetempo-live-chip{gap:var(--ytt-s-1);padding-left:var(--ytt-s-1);background:rgb(var(--ytt-hue-red) / .16);color:rgb(var(--ytt-hue-red));cursor:pointer}.youtubetempo-live-glyph{display:inline-flex}.youtubetempo-live-glyph svg{display:block;width:1.15em;height:1.15em;fill:currentColor}.youtubetempo-slider-trail{position:absolute;top:50%;height:4px;margin-top:-2px;border-radius:var(--ytt-r-line);opacity:0;pointer-events:none}.youtubetempo-slider{height:4px;border-radius:var(--ytt-r-line);opacity:1;background:linear-gradient(to right,var(--thumb-color, #fff) 0%,var(--thumb-color, #fff) var(--progress),var(--ytt-c-track) var(--progress),var(--ytt-c-track) 100%)}.youtubetempo-slider::-webkit-slider-thumb{width:14px;height:14px;border:none;background:var(--thumb-color, #fff);box-shadow:0 1px 3px #00000080;transition:transform calc(var(--ytt-duration-fast) * var(--ytt-fx-speed)) var(--ytt-ease-standard)}.youtubetempo-slider:hover::-webkit-slider-thumb{transform:scale(calc(1 + .15 * var(--ytt-fx-motion)))}.youtubetempo-slider::-moz-range-thumb{width:14px;height:14px;border:none;background:var(--thumb-color, #fff);box-shadow:0 1px 3px #00000080;transition:transform calc(var(--ytt-duration-fast) * var(--ytt-fx-speed)) var(--ytt-ease-standard)}.youtubetempo-bezel{box-sizing:border-box;width:88px;height:88px;margin-top:-44px;margin-left:-44px;border:2px solid var(--ytt-line-strong);background:var(--ytt-c-surface)}.youtubetempo-bezel:after{content:"";position:absolute;inset:-2px;border:2px solid var(--ytt-ink-1);border-radius:50%;opacity:0;animation:ytt-bezel-ring calc(var(--ytt-duration-ambient) * var(--ytt-fx-speed)) var(--ytt-ease-decelerate)}.youtubetempo-bezel svg{width:40px;height:40px}@keyframes ytt-bezel-ring{0%{opacity:.8;transform:scale(1)}to{opacity:0;transform:scale(1.5)}}.youtubetempo-speed-text{display:inline-flex;align-items:center;justify-content:center;overflow:hidden;padding-block:3px;line-height:1.2;text-align:center;white-space:nowrap;font-variant-numeric:tabular-nums;text-shadow:0 0 1px rgba(0,0,0,.9),0 0 3px rgba(0,0,0,.75)}.youtubetempo-speed-text .youtubetempo-speed-unit{transform:translateY(.04em)}.youtubetempo-speed-indicator:hover,.youtubetempo-speed-indicator[aria-expanded=true]{background:var(--ytt-fill-3)}.youtubetempo-speed-indicator:active{transform:none;transition-duration:var(--ytt-duration-instant)}.youtubetempo-speed-indicator.skipping{background:rgb(var(--ytt-hue-amber) / .2)!important}html.youtubetempo-perf-high-speed #cinematics,html.youtubetempo-perf-high-speed ytd-watch-flexy #cinematics,html.youtubetempo-perf-high-speed ytd-watch-grid #cinematics,html.youtubetempo-perf-high-speed #cinematics-container,html.youtubetempo-perf-high-speed ytd-shorts #cinematics,html.youtubetempo-perf-high-speed ytd-reel-video-renderer #cinematics,html.youtubetempo-perf-high-speed ytd-reel-video-renderer-cow #cinematics{display:none!important}html.youtubetempo-perf-high-speed .youtubetempo-badge-beam,html.youtubetempo-perf-high-speed .youtubetempo-speed-wave,html.youtubetempo-perf-high-speed .youtubetempo-speed-beam{display:none!important}';

  const fxSettingsStyles = '.youtubetempo-settings-menu,.youtubetempo-toast,.youtubetempo-modal-content{backdrop-filter:none;-webkit-backdrop-filter:none}.youtubetempo-grid-item svg,.youtubetempo-spinner-btn svg{transition:transform calc(var(--ytt-duration-deliberate) * var(--ytt-fx-speed)) var(--ytt-ease-decelerate),scale calc(var(--ytt-duration-base) * var(--ytt-fx-speed)) cubic-bezier(.34,1.8,.64,1)}.youtubetempo-grid-item:active,.ytt-segmented-opt:active,.ytt-tab-btn:active,.youtubetempo-spinner-btn:active,.youtubetempo-spatial-reset-btn:active{filter:brightness(.78)}.youtubetempo-grid-item:active svg,.youtubetempo-spinner-btn:active svg{scale:calc(1 - .18 * var(--ytt-fx-motion));transition-duration:var(--ytt-duration-instant)}.youtubetempo-settings-stat{color:var(--ytt-ink-2);font-size:var(--ytt-t-2);font-variant-numeric:tabular-nums}.youtubetempo-settings-menu{--ytt-ink-1: #eee;--ytt-text-primary: #eee;line-height:18px;text-shadow:0 1px 2px rgb(0 0 0 / calc((1 - var(--ytt-panel-alpha)) * 1.1))}.youtubetempo-settings-menu,.youtubetempo-modal-content{--ytt-accent: rgb(var(--ytt-tone-rgb));--ytt-accent-muted: var(--ytt-tone-bg-hover)}.youtubetempo-settings-menu{transform-origin:var(--ytt-menu-origin);border-radius:var(--ytt-r-2);background:var(--ytt-c-panel);box-shadow:var(--ytt-shadow-surface);font-family:var(--ytt-c-font);will-change:auto;animation-duration:calc(var(--ytt-duration-slow) * var(--ytt-fx-speed))}.youtubetempo-settings-title{display:flex;flex:0 0 auto;align-items:center;gap:var(--ytt-s-2);box-sizing:border-box;min-height:var(--ytt-d-title);height:var(--ytt-d-title);padding:var(--ytt-s-2) var(--ytt-s-3);border-bottom-color:var(--ytt-line);background:transparent;letter-spacing:normal}.youtubetempo-settings-brand{display:flex;flex:1 1 auto;align-items:center;flex-wrap:nowrap;gap:6px;min-width:0}.youtubetempo-logo-container,.youtubetempo-modal-logo{flex:0 0 auto;display:flex;align-items:center;width:184px;max-width:100%;height:32px}.youtubetempo-settings-brand .youtubetempo-logo-container{flex:0 1 184px;min-width:0;width:184px}.youtubetempo-modal-logo.youtubetempo-settings-brand{width:auto;height:auto}.youtubetempo-logo-container svg,.youtubetempo-modal-logo svg{display:block;width:100%;height:100%;overflow:visible}.youtubetempo-settings-scroll-container{padding:var(--ytt-d-scroll)}.youtubetempo-settings-group{margin:0 0 var(--ytt-d-card-gap);overflow:hidden;border-radius:var(--ytt-r-2);background:var(--ytt-fill-1);box-shadow:inset 0 0 0 1px var(--ytt-line);transition:background-color calc(var(--ytt-duration-panel) * var(--ytt-fx-speed)) var(--ytt-ease-standard),box-shadow calc(var(--ytt-duration-panel) * var(--ytt-fx-speed)) var(--ytt-ease-standard)}.youtubetempo-settings-group:last-child{margin-bottom:0}.youtubetempo-settings-group:not(.youtubetempo-group-collapsed){background:#ffffff0e;box-shadow:inset 0 0 0 1px #ffffff29}.youtubetempo-master-card{padding:0 var(--ytt-s-3)}.youtubetempo-master-card .youtubetempo-settings-row{min-height:var(--ytt-h-row);height:var(--ytt-h-row)}.youtubetempo-master-card .youtubetempo-settings-label{flex-wrap:nowrap;gap:0;font-size:var(--ytt-t-3);font-weight:500}.youtubetempo-section-divider{height:1px;margin:var(--ytt-s-1) 0;background:var(--ytt-line)}.youtubetempo-section-off{opacity:.45}.youtubetempo-group-icon{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;width:var(--ytt-d-tile);height:var(--ytt-d-tile);margin-right:var(--ytt-s-3);border-radius:var(--ytt-r-1);background:var(--ytt-tone-bg-hover);color:rgb(var(--ytt-tone-rgb))}.youtubetempo-group-icon svg{display:block;width:24px;height:24px;fill:currentColor}.youtubetempo-settings-group-header .youtubetempo-group-title{flex:1 1 auto;min-width:0}.youtubetempo-settings-group-header{width:100%;margin:0;padding:0 var(--ytt-s-3);min-height:var(--ytt-h-row);height:var(--ytt-h-row);border:none;border-radius:0;background:transparent;background-clip:border-box;font-size:var(--ytt-t-3);font-weight:500;letter-spacing:normal}.youtubetempo-settings-group-header:hover{border-color:transparent;background:var(--ytt-fill-1);background-clip:border-box;transform:none;box-shadow:none}.youtubetempo-settings-group-header[aria-expanded=true]{margin:0;border-color:transparent;border-radius:0;background:transparent;background-clip:border-box;box-shadow:inset 0 -1px 0 var(--ytt-line)}.youtubetempo-group-header-arrow{display:inline-flex;color:var(--ytt-ink-3);opacity:1;transition:color calc(var(--ytt-duration-base) * var(--ytt-fx-speed)) var(--ytt-ease-standard),transform calc(var(--ytt-duration-panel) * var(--ytt-fx-speed)) var(--ytt-ease-overshoot)}.youtubetempo-settings-group-header:hover .youtubetempo-group-header-arrow,.youtubetempo-settings-group-header[aria-expanded=true] .youtubetempo-group-header-arrow{color:rgb(var(--ytt-tone-rgb))}.youtubetempo-group-header-arrow svg{display:block;width:20px;height:20px}.youtubetempo-settings-group-content,.youtubetempo-subgroup-content{display:grid;grid-template-rows:1fr;max-height:none;margin:0;padding:0;border:none;border-radius:0;background:transparent;transition:grid-template-rows calc(var(--ytt-duration-panel) * var(--ytt-fx-speed)) var(--ytt-ease-decelerate)}.youtubetempo-group-collapsed .youtubetempo-settings-group-content,.youtubetempo-subgroup-collapsed .youtubetempo-subgroup-content{grid-template-rows:0fr;max-height:none;border:none}.youtubetempo-collapse-inner{min-width:0;min-height:0;overflow:hidden;padding:0 var(--ytt-s-3);transition:opacity calc(var(--ytt-duration-base) * var(--ytt-fx-speed)) var(--ytt-ease-standard),visibility 0s}.youtubetempo-collapse-inner:before,.youtubetempo-collapse-inner:after{content:"";display:block;height:var(--ytt-s-1)}.youtubetempo-group-collapsed .youtubetempo-collapse-inner,.youtubetempo-subgroup-collapsed .youtubetempo-collapse-inner{opacity:0;visibility:hidden;transition:opacity calc(var(--ytt-duration-fast) * var(--ytt-fx-speed)) var(--ytt-ease-standard),visibility 0s linear calc(var(--ytt-duration-panel) * var(--ytt-fx-speed))}.ytt-tab-panel.active .youtubetempo-settings-group:not(.youtubetempo-group-collapsed) .youtubetempo-collapse-inner>*{animation:var(--ytt-fx-reveal) calc(var(--ytt-duration-slow) * var(--ytt-fx-speed)) var(--ytt-ease-decelerate) backwards}.youtubetempo-motion-overridden,.youtubetempo-settings-row.youtubetempo-row-disabled{opacity:.45;pointer-events:none}.ytt-tab-panel.active .youtubetempo-settings-group:not(.youtubetempo-group-collapsed) .youtubetempo-settings-row{animation:var(--ytt-fx-reveal) calc(var(--ytt-duration-slow) * var(--ytt-fx-speed)) var(--ytt-ease-decelerate) backwards}@keyframes ytt-row-reveal{0%{opacity:0;transform:scale(calc(1 - .02 * var(--ytt-fx-motion)))}to{opacity:1;transform:scale(1)}}.youtubetempo-settings-row{gap:var(--ytt-s-2);padding:0;min-height:var(--ytt-h-row);margin:0;border-radius:0}.youtubetempo-settings-row:hover{background:transparent}.youtubetempo-settings-block{padding:var(--ytt-s-2) 0;margin:0}.youtubetempo-settings-subgroup,.youtubetempo-settings-subgroup-collapsible{margin:var(--ytt-s-1) 0;border-radius:var(--ytt-r-1);background:var(--ytt-fill-1)}.youtubetempo-settings-subgroup-header{padding:3px var(--ytt-s-2);border-bottom-color:var(--ytt-line)}.youtubetempo-subgroup-header{min-height:var(--ytt-h-control);padding:0 var(--ytt-s-2);border-radius:var(--ytt-r-1);background:transparent;font-size:var(--ytt-t-1);font-weight:600;letter-spacing:normal;text-transform:none}.youtubetempo-subgroup-header:hover{background:var(--ytt-fill-1)}.youtubetempo-subgroup-header-arrow{display:inline-flex;font-size:0;opacity:1;transition:transform calc(var(--ytt-duration-panel) * var(--ytt-fx-speed)) var(--ytt-ease-overshoot)}.youtubetempo-subgroup-header-arrow svg{display:block;width:18px;height:18px}.ytt-toolbar{gap:var(--ytt-s-2);padding:var(--ytt-d-bar) var(--ytt-s-3);border-color:var(--ytt-line);background:transparent}.ytt-toolbar-items{gap:var(--ytt-s-2)}.ytt-toolbar-btn{--ytt-chip-bg: rgb(var(--ytt-tone-rgb));--ytt-chip-fg: var(--ytt-c-on-selected);--ytt-chip-ring: rgb(var(--ytt-tone-rgb) / .3);width:34px;height:34px;border-color:rgb(var(--ytt-tone-rgb) / .32);color:rgb(var(--ytt-tone-rgb))}.ytt-toolbar-btn svg{width:24px;height:24px}.ytt-toolbar-btn--on{background:rgb(var(--ytt-tone-rgb));color:var(--ytt-c-on-selected);border-color:rgb(var(--ytt-tone-rgb))}.ytt-toolbar-btn--on:after{top:-3px;right:-3px;width:10px;height:10px;background:rgb(var(--ytt-hue-green));box-shadow:0 0 0 2px #000000d9}.ytt-toolbar-btn--on.ytt-toolbar-btn--standby{background:var(--ytt-tone-bg-active);color:rgb(var(--ytt-tone-rgb));border-color:var(--ytt-tone-border)}.ytt-toolbar-btn--on.ytt-toolbar-btn--standby:after{background:rgb(var(--ytt-tone-rgb));box-shadow:inset 0 0 0 2px #000000d9,0 0 0 2px #000000d9}.ytt-toolbar-btn[aria-pressed=false],.ytt-toolbar-btn:not([aria-pressed]):not(.ytt-toolbar-btn--on){border-color:var(--ytt-line-strong);background:transparent;color:var(--ytt-ink-3)}@media (hover: hover){.ytt-toolbar-btn[aria-pressed=false]:hover,.ytt-toolbar-btn:not([aria-pressed]):not(.ytt-toolbar-btn--on):hover{border-color:var(--ytt-tone-border);background-color:var(--ytt-tone-bg-hover);color:rgb(var(--ytt-tone-rgb))}}.ytt-toolbar-btn:not([aria-pressed]):not(.ytt-toolbar-btn--on):focus-visible{border-color:var(--ytt-tone-border);background-color:var(--ytt-tone-bg-hover);color:rgb(var(--ytt-tone-rgb))}.youtubetempo-quick-tools{position:absolute;bottom:calc(100% + 16px);z-index:var(--ytt-z-top);display:none;max-width:calc(100vw - 24px);border-radius:var(--ytt-r-2);background:var(--ytt-c-panel);backdrop-filter:none;-webkit-backdrop-filter:none;box-shadow:var(--ytt-shadow-surface);pointer-events:auto;animation:ytt-quick-in calc(var(--ytt-duration-base) * var(--ytt-fx-speed)) var(--ytt-ease-decelerate)}.youtubetempo-quick-tools .ytt-toolbar{padding:var(--ytt-s-2);border:none}@keyframes ytt-quick-in{0%{opacity:0}}.ytt-tab-list{position:relative;gap:2px;box-sizing:border-box;min-height:var(--ytt-d-title);height:var(--ytt-d-title);padding:var(--ytt-d-bar) var(--ytt-s-3);border-color:var(--ytt-line);background:transparent}.ytt-tab-btn{position:relative;gap:3px;padding:0 2px;border-radius:var(--ytt-r-2);background:transparent;color:var(--ytt-ink-3);transition:background-color calc(var(--ytt-duration-base) * var(--ytt-fx-speed)) var(--ytt-ease-standard),color calc(var(--ytt-duration-base) * var(--ytt-fx-speed)) var(--ytt-ease-standard),transform calc(var(--ytt-duration-fast) * var(--ytt-fx-speed)) var(--ytt-ease-standard)}.ytt-tab-icon{color:inherit;transition:color calc(var(--ytt-duration-base) * var(--ytt-fx-speed)) var(--ytt-ease-standard)}.ytt-tab-btn.active .ytt-tab-icon,.ytt-tab-btn:hover .ytt-tab-icon{color:rgb(var(--ytt-tone-rgb))}.ytt-tab-btn:hover{background:rgb(var(--ytt-tone-rgb) / .12);color:var(--ytt-ink-1)}.ytt-tab-btn:active{transform:scale(.96)}.ytt-tab-panel.active{animation:ytt-tab-in calc(var(--ytt-duration-panel) * var(--ytt-fx-speed)) var(--ytt-ease-decelerate)}.ytt-tab-btn.active .ytt-tab-icon{animation:ytt-tab-icon-in calc(var(--ytt-duration-slow) * var(--ytt-fx-speed)) var(--ytt-ease-overshoot)}@keyframes ytt-tab-in{0%{opacity:0;transform:scale(calc(1 - .015 * var(--ytt-fx-motion)))}}@keyframes ytt-tab-icon-in{0%{transform:scale(calc(1 - .2 * var(--ytt-fx-motion)))}}.ytt-tab-btn.active{background:transparent;color:var(--ytt-ink-1);box-shadow:none}.ytt-tab-indicator{position:absolute;top:var(--ytt-d-bar);bottom:var(--ytt-d-bar);left:var(--ytt-s-3);width:calc((100% - 2 * var(--ytt-s-3) - 6px) / 4);border-radius:var(--ytt-r-2);background:var(--ytt-tone-bg-active);box-shadow:inset 0 0 0 1px rgb(var(--ytt-tone-rgb) / .4);transform:translate(calc(var(--ytt-tab-index) * (100% + 2px)));pointer-events:none;transition:transform calc(var(--ytt-duration-panel) * var(--ytt-fx-speed)) var(--ytt-ease-decelerate)}.ytt-tab-btn{z-index:var(--ytt-z-raised);flex-direction:row;gap:6px}.ytt-tab-icon svg{width:20px;height:20px}.ytt-tab-label{font-size:var(--ytt-t-1);font-weight:500;line-height:16px}.ytt-segmented-control{gap:var(--ytt-s-1);padding:0;border:none;background:transparent}.ytt-segmented-opt{min-height:var(--ytt-h-control);padding:0 4px;border-radius:var(--ytt-r-1);background:var(--ytt-fill-1);color:var(--ytt-ink-1);font-size:var(--ytt-t-1);font-weight:500;transition:background-color calc(var(--ytt-duration-base) * var(--ytt-fx-speed)) var(--ytt-ease-standard),transform calc(var(--ytt-duration-fast) * var(--ytt-fx-speed)) var(--ytt-ease-standard)}.ytt-segmented-opt:hover{background:var(--ytt-fill-2)}.ytt-segmented-opt:active{transform:scale(.96)}.ytt-segmented-opt.active{background:rgb(var(--ytt-tone-rgb));color:var(--ytt-c-on-selected);box-shadow:none}.youtubetempo-grid-item{flex-direction:column;gap:var(--ytt-s-1);min-width:0;min-height:var(--ytt-d-grid);padding:var(--ytt-s-1);border:none;border-radius:var(--ytt-r-1);background:var(--ytt-fill-1);color:var(--ytt-ink-1);box-shadow:none;transition:background-color calc(var(--ytt-duration-base) * var(--ytt-fx-speed)) var(--ytt-ease-standard),transform calc(var(--ytt-duration-fast) * var(--ytt-fx-speed)) var(--ytt-ease-standard)}.youtubetempo-grid-icon-wrapper{color:rgb(var(--ytt-tone-rgb))}.youtubetempo-grid-item:hover{border-color:transparent;background:var(--ytt-tone-bg);color:var(--ytt-ink-1);transform:none;box-shadow:none}.youtubetempo-grid-item:active{transform:scale(.96)}.youtubetempo-grid-item.active,.youtubetempo-grid-item.active:hover{border-color:transparent;background:rgb(var(--ytt-tone-rgb));color:var(--ytt-c-on-selected);box-shadow:none}.youtubetempo-grid-item.active .youtubetempo-grid-icon-wrapper{color:var(--ytt-c-on-selected)}.youtubetempo-grid-icon-wrapper{margin:0}.youtubetempo-icon-grid{gap:var(--ytt-s-1);margin:0;padding:var(--ytt-s-2) 0}.youtubetempo-settings-block .youtubetempo-icon-grid{padding:0}.ytt-subtab-bar{display:flex;align-items:center;gap:3px;padding:3px;margin:var(--ytt-s-1) 0;border-radius:var(--ytt-r-1);background:var(--ytt-fill-1)}.ytt-subtab-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;flex:1 1 0;min-width:0;min-height:26px;padding:0 var(--ytt-s-2);border:none;border-radius:calc(var(--ytt-r-1) - 2px);background:transparent;color:var(--ytt-ink-2);font-family:inherit;font-size:var(--ytt-t-1);font-weight:500;cursor:pointer;transition:background-color calc(var(--ytt-duration-base) * var(--ytt-fx-speed)) var(--ytt-ease-standard),color calc(var(--ytt-duration-base) * var(--ytt-fx-speed)) var(--ytt-ease-standard),transform calc(var(--ytt-duration-fast) * var(--ytt-fx-speed)) var(--ytt-ease-standard)}.ytt-subtab-btn:hover{background:var(--ytt-fill-2);color:var(--ytt-ink-1)}.ytt-subtab-btn:active{transform:scale(.97)}.ytt-subtab-btn.active{background:rgb(var(--ytt-tone-rgb));color:var(--ytt-c-on-selected)}.ytt-subtab-btn:focus-visible{outline:var(--ytt-focus-ring);outline-offset:1px}.ytt-subtab-dot{display:none;width:5px;height:5px;border-radius:50%;background:rgb(var(--ytt-tone-rgb));flex-shrink:0}.ytt-subtab-btn[data-has-active=true] .ytt-subtab-dot{display:inline-block}.ytt-subtab-btn.active[data-has-active=true] .ytt-subtab-dot{background:var(--ytt-c-on-selected)}.ytt-subtab-pane{display:flex;flex-direction:column}.youtubetempo-room-row{display:flex;flex-direction:column;gap:var(--ytt-s-1);padding-top:var(--ytt-s-1)}.youtubetempo-spatial-reset-row{display:flex;padding:var(--ytt-s-2) 0 var(--ytt-s-1)}.youtubetempo-spatial-reset-btn{display:inline-flex;align-items:center;justify-content:center;gap:var(--ytt-s-2);width:100%;min-height:36px;padding:0 var(--ytt-s-3);border:none;border-radius:var(--ytt-r-1);background:var(--ytt-fill-1);color:var(--ytt-ink-2);font-family:inherit;font-size:var(--ytt-t-2);font-weight:500;cursor:pointer;transition:background-color calc(var(--ytt-duration-base) * var(--ytt-fx-speed)) var(--ytt-ease-standard),color calc(var(--ytt-duration-base) * var(--ytt-fx-speed)) var(--ytt-ease-standard),transform calc(var(--ytt-duration-fast) * var(--ytt-fx-speed)) var(--ytt-ease-standard)}.youtubetempo-spatial-reset-btn:hover{background:var(--ytt-tone-bg);color:var(--ytt-ink-1)}.youtubetempo-spatial-reset-btn:active{transform:scale(.98)}.youtubetempo-spatial-reset-btn:focus-visible{outline:2px solid var(--ytt-accent, #f1f1f1);outline-offset:2px}.youtubetempo-spatial-reset-icon{display:inline-flex;align-items:center;justify-content:center}.youtubetempo-spatial-reset-icon svg{width:16px;height:16px;fill:currentColor}.youtubetempo-grid-item-label{line-height:16px;overflow:hidden;max-width:100%;font-size:var(--ytt-t-1);font-weight:500;text-overflow:ellipsis;white-space:nowrap}.youtubetempo-settings-input-wrapper{flex:0 0 auto;margin-left:0;gap:0}.youtubetempo-spinner-btn{width:var(--ytt-h-control);height:var(--ytt-h-control);border-radius:0;background:var(--ytt-fill-1);color:var(--ytt-ink-1);font-size:var(--ytt-t-4);font-weight:400;transition:background-color calc(var(--ytt-duration-fast) * var(--ytt-fx-speed)) var(--ytt-ease-standard),color calc(var(--ytt-duration-fast) * var(--ytt-fx-speed)) var(--ytt-ease-standard)}.youtubetempo-spinner-btn--dec{border-radius:var(--ytt-r-1) 0 0 var(--ytt-r-1);color:var(--ytt-ink-2)}.youtubetempo-spinner-btn--inc{border-radius:0 var(--ytt-r-1) var(--ytt-r-1) 0;color:var(--ytt-ink-2)}.youtubetempo-spinner-btn:hover{background:var(--ytt-tone-bg-active);color:rgb(var(--ytt-tone-rgb))}.youtubetempo-spinner-btn:active{background:var(--ytt-fill-2);transform:none}.youtubetempo-settings-reset-btn{margin-right:var(--ytt-s-1);border-radius:50%;transition:color calc(var(--ytt-duration-base) * var(--ytt-fx-speed)) var(--ytt-ease-standard),opacity calc(var(--ytt-duration-base) * var(--ytt-fx-speed)) var(--ytt-ease-standard),transform calc(var(--ytt-duration-slow) * var(--ytt-fx-speed)) var(--ytt-ease-decelerate)}.youtubetempo-settings-reset-btn:hover{transform:rotate(calc(-35deg * var(--ytt-fx-motion)))}.youtubetempo-settings-link-icon{position:relative;isolation:isolate;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;flex:0 0 var(--ytt-h-control);width:var(--ytt-h-control);height:var(--ytt-h-control);padding:0;border:1px solid transparent;border-radius:50%;background:transparent;box-shadow:none;color:var(--ytt-ink-2);text-decoration:none;overflow:hidden;transition:color calc(var(--ytt-duration-fast) * var(--ytt-fx-speed)) var(--ytt-ease-standard),background-color calc(var(--ytt-duration-fast) * var(--ytt-fx-speed)) var(--ytt-ease-standard),border-color calc(var(--ytt-duration-fast) * var(--ytt-fx-speed)) var(--ytt-ease-standard)}.youtubetempo-settings-link-icon svg{display:block;flex:none;width:18px;height:18px;fill:currentColor;transform-origin:center;transition:transform calc(var(--ytt-duration-fast) * var(--ytt-fx-speed)) var(--ytt-ease-standard)}.youtubetempo-settings-link-icon:hover{border-color:var(--ytt-line-strong);background-color:var(--ytt-fill-2);color:var(--ytt-ink-1);transform:none}.youtubetempo-settings-link-icon[data-tone]:hover{border-color:rgb(var(--ytt-tone-rgb) / .35);background-color:var(--ytt-tone-bg-hover);color:rgb(var(--ytt-tone-rgb))}.youtubetempo-settings-link-icon:hover svg,.youtubetempo-settings-link-icon:focus-visible svg{transform:scale(calc(1 + .06 * var(--ytt-fx-motion)))}.youtubetempo-settings-link-icon:active{background-color:var(--ytt-fill-3);transform:none}.youtubetempo-settings-link-icon[data-tone]:active{background-color:var(--ytt-tone-bg-active)}.youtubetempo-settings-link-icon:active svg{transform:scale(calc(1 - .08 * var(--ytt-fx-motion)))}.youtubetempo-settings-link-icon:focus-visible{outline:var(--ytt-focus-ring);outline-offset:2px}.youtubetempo-toggle-switch{width:40px;height:24px}.youtubetempo-toggle-slider{border:none;border-radius:var(--ytt-r-2);background-color:#0000004d;box-shadow:inset 0 0 0 1px var(--ytt-line-strong);transition:background-color calc(var(--ytt-duration-instant) * var(--ytt-fx-speed)) var(--ytt-ease-standard)}.youtubetempo-toggle-slider:before{width:20px;height:20px;left:2px;background-color:#ffffffd9;box-shadow:none;transition:background-color calc(var(--ytt-duration-instant) * var(--ytt-fx-speed)) var(--ytt-ease-standard),transform calc(var(--ytt-duration-instant) * var(--ytt-fx-speed)) var(--ytt-ease-standard)}.youtubetempo-toggle-switch:hover .youtubetempo-toggle-slider{box-shadow:inset 0 0 0 1px var(--ytt-ink-3)}input:checked+.youtubetempo-toggle-slider,input:checked+.youtubetempo-toggle-slider:hover{border:none;background-color:rgb(var(--ytt-tone-rgb));box-shadow:none}input:checked+.youtubetempo-toggle-slider:before{transform:translate(16px,-50%);background-color:var(--ytt-c-on-selected);box-shadow:none}input[type=range].youtubetempo-settings-range{height:4px;border-radius:var(--ytt-r-line);opacity:1;background:linear-gradient(to right,rgb(var(--ytt-tone-rgb)) 0%,rgb(var(--ytt-tone-rgb)) var(--progress),var(--ytt-c-track) var(--progress),var(--ytt-c-track) 100%)}.youtubetempo-bipolar input[type=range].youtubetempo-settings-range{background:linear-gradient(to right,var(--ytt-c-track) 0%,var(--ytt-c-track) min(50%,var(--progress)),rgb(var(--ytt-tone-rgb)) min(50%,var(--progress)),rgb(var(--ytt-tone-rgb)) max(50%,var(--progress)),var(--ytt-c-track) max(50%,var(--progress)),var(--ytt-c-track) 100%)}.youtubetempo-settings-range{width:68px!important;margin:0}input[type=range].youtubetempo-settings-range::-webkit-slider-thumb{top:0;width:14px;height:14px;border:none;background:rgb(var(--ytt-tone-rgb));box-shadow:0 1px 3px #00000080;transition:transform calc(var(--ytt-duration-fast) * var(--ytt-fx-speed)) var(--ytt-ease-standard)}input[type=range].youtubetempo-settings-range:hover::-webkit-slider-thumb{transform:scale(calc(1 + .15 * var(--ytt-fx-motion)))}input[type=range].youtubetempo-settings-range::-moz-range-thumb{width:14px;height:14px;border:none;background:rgb(var(--ytt-tone-rgb));box-shadow:0 1px 3px #00000080;transition:transform calc(var(--ytt-duration-fast) * var(--ytt-fx-speed)) var(--ytt-ease-standard)}.youtubetempo-settings-input{box-sizing:border-box;width:56px;height:var(--ytt-h-control);padding:0 var(--ytt-s-1);border:none;border-radius:var(--ytt-r-1);background:var(--ytt-fill-1);color:var(--ytt-ink-1);font-size:var(--ytt-t-2);font-variant-numeric:tabular-nums;text-align:center}.youtubetempo-settings-input[type=text]:not([inputmode=decimal]){width:96px;text-align:center}.youtubetempo-spinner-btn--dec+.youtubetempo-settings-input{border-radius:0}.youtubetempo-settings-range+.youtubetempo-settings-input{width:48px;margin-left:var(--ytt-s-1)}.youtubetempo-settings-input:hover{background:var(--ytt-fill-2)}.youtubetempo-settings-input:focus-visible{background:#0000004d;box-shadow:inset 0 0 0 1px rgb(var(--ytt-tone-rgb))}.youtubetempo-settings-label{flex:1 1 auto;min-width:0;overflow:hidden;color:var(--ytt-ink-1);font-size:var(--ytt-t-3);text-overflow:ellipsis;white-space:nowrap}.youtubetempo-settings-row:has(.ytt-segmented-control[data-options="4"]){flex-wrap:wrap;row-gap:var(--ytt-s-1);padding-block:var(--ytt-s-2);height:auto}.youtubetempo-settings-row .ytt-segmented-control{flex:0 0 auto!important;width:184px;margin-left:0!important}.youtubetempo-settings-row .ytt-segmented-control[data-options="4"]{width:100%}.youtubetempo-settings-row .ytt-segmented-control[data-options="2"]{width:124px}.youtubetempo-label-block{margin-bottom:var(--ytt-s-2)}.youtubetempo-reset-container{margin:0;padding:var(--ytt-s-2) 0;border:none}.youtubetempo-danger-zone-btn{min-height:36px;padding:0 var(--ytt-s-3);border:none;border-radius:var(--ytt-r-1);background:rgb(var(--ytt-hue-red) / .14);color:rgb(var(--ytt-hue-red));font-size:var(--ytt-t-2);font-weight:500;letter-spacing:normal}.youtubetempo-danger-zone-icon{display:inline-flex;align-items:center;justify-content:center}.youtubetempo-danger-zone-btn svg{display:block;width:16px;height:16px;fill:currentColor}.youtubetempo-danger-zone-btn:hover{border:none;background:rgb(var(--ytt-hue-red) / .24);box-shadow:none}.youtubetempo-version,.youtubetempo-help-version{display:inline-flex;flex:0 0 auto;align-items:center;box-sizing:border-box;min-height:26px;padding:0;border:none;border-radius:0;color:var(--ytt-ink-3);background:none;font-size:var(--ytt-t-1);font-weight:500;line-height:1;white-space:nowrap;font-variant-numeric:tabular-nums}.youtubetempo-help-footer .youtubetempo-help-version{min-height:26px;padding:0 10px;border:1px solid var(--ytt-line);border-radius:var(--ytt-r-pill);background:#ffffff0d;color:var(--ytt-ink-2);font-weight:600;letter-spacing:.02em}.youtubetempo-settings-links,.youtubetempo-help-links{display:flex;flex:0 0 auto;align-items:center;gap:var(--ytt-s-1)}.youtubetempo-settings-links{margin-left:auto}.youtubetempo-settings-brand{display:inline-grid;grid-template-columns:minmax(0,184px);flex:0 1 auto;position:relative;gap:0}.youtubetempo-settings-brand .youtubetempo-logo-container{width:100%;height:32px}.youtubetempo-settings-brand .youtubetempo-version-slot{position:absolute;inset-inline-start:calc(100% + 2px);top:58%;transform:translateY(-50%);display:inline-flex;align-items:center;width:max-content;z-index:var(--ytt-z-raised);overflow:hidden;pointer-events:none}.youtubetempo-settings-brand .youtubetempo-version{display:inline-flex;align-items:center;min-height:0;margin:0;padding:0;border-radius:0;background:none;line-height:1;opacity:0;transform:translate(-100%);transition:transform calc(var(--ytt-duration-base) * var(--ytt-fx-speed)) var(--ytt-ease-standard),opacity calc(var(--ytt-duration-base) * var(--ytt-fx-speed)) var(--ytt-ease-standard)}.youtubetempo-settings-brand:has(.youtubetempo-logo-container:is(:hover,:focus-visible)) .youtubetempo-version{opacity:1;transform:translate(0)}.youtubetempo-logo-container:focus-visible{outline:2px solid var(--ytt-accent);outline-offset:2px}.youtubetempo-settings-link-icon[data-glyph=github] svg{width:17px;height:17px}.youtubetempo-settings-link-icon[data-glyph=social-x] svg{width:15px;height:15px}.youtubetempo-shortcut-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--ytt-s-2);margin:var(--ytt-s-2) 0}.youtubetempo-shortcut-grid>.youtubetempo-settings-row{position:relative;box-sizing:border-box;min-width:0;min-height:0;flex-direction:column;align-items:stretch;gap:6px;padding:var(--ytt-s-2) 10px 10px;border-radius:var(--ytt-r-2);background:var(--ytt-fill-1);box-shadow:inset 0 0 0 1px var(--ytt-line);transition:background-color calc(var(--ytt-duration-base) * var(--ytt-fx-speed)) var(--ytt-ease-standard),box-shadow calc(var(--ytt-duration-base) * var(--ytt-fx-speed)) var(--ytt-ease-standard)}.youtubetempo-shortcut-grid>.youtubetempo-settings-row:hover,.youtubetempo-shortcut-grid>.youtubetempo-settings-row:focus-within{background:rgb(var(--ytt-tone-rgb) / .08);box-shadow:inset 0 0 0 1px rgb(var(--ytt-tone-rgb) / .32)}.youtubetempo-shortcut-grid .youtubetempo-settings-label{flex:none;padding-right:22px;color:var(--ytt-ink-2);font-size:var(--ytt-t-1);font-weight:500;line-height:16px}.youtubetempo-shortcut-grid>.youtubetempo-settings-row:hover .youtubetempo-settings-label,.youtubetempo-shortcut-grid>.youtubetempo-settings-row:focus-within .youtubetempo-settings-label{color:var(--ytt-ink-1)}.youtubetempo-shortcut-grid .youtubetempo-settings-input-wrapper{position:static;width:100%;max-width:100%;min-width:0}.youtubetempo-shortcut-grid .youtubetempo-settings-reset-btn{position:absolute;top:6px;right:6px;width:20px;height:20px;margin:0;padding:2px}.youtubetempo-shortcut-grid .youtubetempo-settings-input[type=text]{width:100%;min-width:0;flex:1;height:var(--ytt-d-tile);border-radius:var(--ytt-r-1);background:#00000052;box-shadow:inset 0 1px #ffffff14,inset 0 0 0 1px var(--ytt-line);color:var(--ytt-ink-1);font-size:var(--ytt-t-2);font-weight:600;letter-spacing:.02em;cursor:pointer}.youtubetempo-shortcut-grid .youtubetempo-settings-input[type=text]:hover{background:#0000006b;box-shadow:inset 0 1px #ffffff1f,inset 0 0 0 1px rgb(var(--ytt-tone-rgb) / .4)}.youtubetempo-shortcut-grid .youtubetempo-settings-input[type=text]:focus-visible{background:var(--ytt-tone-bg);color:rgb(var(--ytt-tone-rgb));box-shadow:inset 0 0 0 1.5px rgb(var(--ytt-tone-rgb))}@media (max-width: 300px){.youtubetempo-shortcut-grid{grid-template-columns:minmax(0,1fr)}}';

  const fxPlayerOverlaysStyles = '.youtubetempo-seek-osd{position:absolute;top:50%;left:50%;pointer-events:none;opacity:0;z-index:var(--ytt-z-player-top);transition:opacity var(--ytt-duration-base) var(--ytt-ease-standard)}.youtubetempo-seek-osd,.youtubetempo-turbo-overlay{--ytt-badge-rgb: var(--ytt-hue-red);display:flex;align-items:center;gap:var(--ytt-s-2);box-sizing:border-box;width:fit-content;max-width:calc(100% - 16px);height:44px;height:clamp(34px,2.2em,44px);margin-inline:auto;padding:0 var(--ytt-s-4) 0 var(--ytt-s-1);border:2px solid rgb(var(--ytt-badge-rgb) / .4);border-radius:var(--ytt-r-pill);background:var(--ytt-c-surface);box-shadow:none;color:rgb(var(--ytt-badge-rgb));font-family:var(--ytt-c-readout);font-size:var(--ytt-t-5);font-size:clamp(14px,2.4cqw,22px);font-weight:600;line-height:1;transform:none}.youtubetempo-turbo-overlay{right:0;left:0;animation:youtubetempo-fade-in calc(var(--ytt-duration-base) * var(--ytt-fx-speed)) var(--ytt-ease-standard)}.youtubetempo-seek-osd{--ytt-badge-rgb: var(--ytt-hue-brand);inset:0;margin-block:auto}.youtubetempo-seek-osd:not(.visible) .youtubetempo-badge-beam:before,.youtubetempo-seek-osd:not(.visible) .youtubetempo-badge-chevron{animation-play-state:paused}.youtubetempo-turbo-pressure{animation:youtubetempo-fade-in calc(var(--ytt-duration-base) * var(--ytt-fx-speed)) var(--ytt-ease-standard),ytt-turbo-heat calc(var(--ytt-duration-ambient) * 8 * var(--ytt-fx-speed)) linear forwards}.youtubetempo-turbo-pressure .youtubetempo-badge-glyph{animation:ytt-turbo-disc calc(var(--ytt-duration-ambient) * 8 * var(--ytt-fx-speed)) linear forwards}@keyframes ytt-turbo-heat{to{border-color:rgb(var(--ytt-hue-amber));box-shadow:0 0 18px 2px rgb(var(--ytt-hue-amber) / .65)}}@keyframes ytt-turbo-disc{to{background:rgb(var(--ytt-hue-amber))}}.youtubetempo-seek-trail{position:absolute;top:50%;left:100%;width:180px;height:3px;margin-top:-2px;border-radius:var(--ytt-r-line);background:linear-gradient(to right,currentColor,transparent);opacity:0;transform-origin:left;pointer-events:none}[data-direction=back] .youtubetempo-seek-trail{right:100%;left:auto;background:linear-gradient(to left,currentColor,transparent);transform-origin:right}.youtubetempo-badge-glyph{display:inline-flex;flex:none;align-items:center;justify-content:center;width:clamp(24px,1.55em,32px);height:clamp(24px,1.55em,32px);border-radius:50%;background:rgb(var(--ytt-badge-rgb));color:var(--ytt-c-on-selected)}.youtubetempo-badge-glyph svg{display:block;width:clamp(18px,1.15em,24px);height:clamp(18px,1.15em,24px);overflow:visible}[data-direction=back] .youtubetempo-badge-glyph svg{transform:scaleX(-1)}.youtubetempo-badge-chevron{fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;opacity:calc(1 - .72 * var(--ytt-fx-shine));animation:ytt-chevron-run calc(var(--ytt-duration-ambient) * 1.5 * var(--ytt-fx-speed)) linear infinite;animation-delay:calc(var(--ytt-chevron) * var(--ytt-duration-ambient) * .33 * var(--ytt-fx-speed))}@keyframes ytt-chevron-run{35%{opacity:1;transform:translate(1.5px)}70%{transform:none}}.youtubetempo-seek-text,.youtubetempo-turbo-text{white-space:nowrap;font-variant-numeric:tabular-nums}.youtubetempo-seek-text{min-width:84px;text-align:center}.youtubetempo-turbo-text .youtubetempo-speed-unit{font-size:.8em}.youtubetempo-warp{position:absolute;inset:0;z-index:var(--ytt-z-player-overlay);overflow:hidden;pointer-events:none;animation:youtubetempo-fade-in calc(var(--ytt-duration-panel) * var(--ytt-fx-speed)) var(--ytt-ease-standard)}.youtubetempo-warp:before,.youtubetempo-warp:after{content:"";position:absolute;top:50%;left:50%;width:200vmax;height:200vmax;margin:-100vmax 0 0 -100vmax;background:repeating-conic-gradient(transparent 0deg 6deg,rgb(var(--ytt-hue-red) / .75) 6.5deg,rgb(255 255 255 / .55) 7deg,transparent 8deg 13deg);-webkit-mask:radial-gradient(circle,transparent 18%,#000 42%);mask:radial-gradient(circle,transparent 18%,#000 42%);animation:ytt-warp-rush calc(var(--ytt-duration-ambient) * 2 * var(--ytt-fx-speed)) linear infinite}.youtubetempo-warp:after{transform:rotate(4deg);animation-delay:calc(var(--ytt-duration-ambient) * -1 * var(--ytt-fx-speed))}@keyframes ytt-warp-rush{0%{opacity:0;transform:scale(.7)}30%{opacity:1}to{opacity:0;transform:scale(1.3)}}';

  const fxOverlaysStyles = ".youtubetempo-tooltip{--ytt-tooltip-bg: var(--ytt-c-surface);--ytt-tooltip-border: rgba(255, 255, 255, .16);border:1px solid var(--ytt-tooltip-border);border-radius:var(--ytt-r-1);background:var(--ytt-tooltip-bg);color:var(--ytt-ink-1);padding:8px 12px;font-family:var(--ytt-c-font);font-size:var(--ytt-t-1);font-weight:500;letter-spacing:normal;line-height:1.4;backdrop-filter:none;-webkit-backdrop-filter:none;box-shadow:var(--ytt-shadow-surface)}.youtubetempo-toast-container{inset:auto auto 72px 24px;align-items:flex-start;gap:var(--ytt-s-2)}.youtubetempo-toast-container[data-placement=top]{top:max(8px,env(safe-area-inset-top));bottom:auto;left:50%;right:auto;transform:translate(-50%);align-items:center}.youtubetempo-toast{position:relative;box-sizing:border-box;max-width:min(320px,calc(100vw - 48px));overflow:hidden;border:none;gap:var(--ytt-s-2);padding:var(--ytt-s-3) var(--ytt-s-3) var(--ytt-s-3) var(--ytt-s-4);border-radius:var(--ytt-r-2);background:var(--ytt-c-surface);box-shadow:var(--ytt-shadow-surface);font-family:var(--ytt-c-font);font-size:var(--ytt-t-2);font-weight:500;animation:youtubetempo-toast-rise calc(var(--ytt-duration-slow) * var(--ytt-fx-speed)) var(--ytt-ease-decelerate) forwards}.youtubetempo-toast[data-tone]{box-shadow:0 16px 36px -14px #000000b3,0 0 0 1px rgb(var(--ytt-tone-rgb) / .35)}.youtubetempo-toast.youtubetempo-toast-closing{animation:youtubetempo-toast-fade-out calc(var(--ytt-duration-base) * var(--ytt-fx-speed)) var(--ytt-ease-standard) forwards}.youtubetempo-toast-actions{display:inline-flex;flex:0 0 auto;align-items:center;gap:var(--ytt-s-1)}.youtubetempo-toast-action{display:inline-flex;align-items:center;justify-content:center;min-height:26px;padding:0 10px;border:1px solid transparent;border-radius:var(--ytt-r-inner);font-family:inherit;font-size:var(--ytt-t-1);font-weight:600;line-height:1;white-space:nowrap;cursor:pointer;transition:background-color calc(var(--ytt-duration-fast) * var(--ytt-fx-speed)) var(--ytt-ease-standard),border-color calc(var(--ytt-duration-fast) * var(--ytt-fx-speed)) var(--ytt-ease-standard),filter calc(var(--ytt-duration-fast) * var(--ytt-fx-speed)) var(--ytt-ease-standard),transform calc(var(--ytt-duration-fast) * var(--ytt-fx-speed)) var(--ytt-ease-standard)}.youtubetempo-toast-action:active{transform:scale(.97)}.youtubetempo-toast-action:focus-visible{outline:var(--ytt-focus-ring);outline-offset:2px}.youtubetempo-toast-action-secondary{border-color:var(--ytt-line);background:var(--ytt-fill-2);color:var(--ytt-ink-1)}.youtubetempo-toast-action-secondary:hover{border-color:var(--ytt-line-strong);background:var(--ytt-fill-3)}.youtubetempo-toast-action-primary{background:rgb(var(--ytt-tone-rgb, var(--ytt-hue-brand)));color:var(--ytt-c-on-selected)}.youtubetempo-toast-action-primary:hover{filter:brightness(1.08)}.youtubetempo-toast-icon{display:inline-flex;flex:0 0 auto;align-items:center;justify-content:center}.youtubetempo-toast-icon-svg{display:block;width:18px;height:18px}.youtubetempo-toast-content{flex:1 1 auto;min-width:0;max-height:min(200px,calc(100vh - 144px));overflow:auto;overflow-wrap:anywhere}.youtubetempo-toast-progress{height:2px;border-radius:0;background:#ffffff80}.youtubetempo-toast[data-tone] .youtubetempo-toast-progress{background:rgb(var(--ytt-tone-rgb) / .72)}.youtubetempo-toast-close{flex:0 0 24px;width:24px;height:24px;color:var(--ytt-ink-3)}.youtubetempo-toast-close svg{width:14px;height:14px}@keyframes youtubetempo-toast-rise{0%{opacity:0;transform:translateY(calc(12px * var(--ytt-fx-motion)))}to{opacity:1;transform:translateY(0)}}@keyframes youtubetempo-modal-in{0%{opacity:0;transform:scale(calc(1 - .03 * var(--ytt-fx-motion)))}to{opacity:1;transform:scale(1)}}.youtubetempo-modal-content{border:none;border-radius:var(--ytt-r-3);background:var(--ytt-c-surface);box-shadow:var(--ytt-shadow-surface);font-family:var(--ytt-c-font);animation:youtubetempo-modal-in calc(var(--ytt-duration-panel) * var(--ytt-fx-speed)) var(--ytt-ease-decelerate)}.youtubetempo-confirm-modal{width:440px;max-width:min(440px,calc(100vw - 32px))}.youtubetempo-modal-header{box-sizing:border-box;gap:var(--ytt-s-3);min-height:54px;padding:12px 14px 12px 20px;border-bottom-color:var(--ytt-line)}.youtubetempo-modal-title{flex:1 1 auto;min-width:0;color:var(--ytt-ink-1);font-size:var(--ytt-t-4);font-weight:600;line-height:1.3}.youtubetempo-modal-title-extra{display:contents}.youtubetempo-help-modal .youtubetempo-modal-header,.youtubetempo-help-custom-modal .youtubetempo-modal-header{display:grid;grid-template-columns:auto minmax(0,1fr) auto}.youtubetempo-modal-header .youtubetempo-modal-close{margin-left:auto}.youtubetempo-help-modal .youtubetempo-modal-close,.youtubetempo-help-custom-modal .youtubetempo-modal-close{margin-left:0;flex:none;justify-self:end}.youtubetempo-modal-body{padding:18px 20px;color:var(--ytt-ink-2);font-size:var(--ytt-t-3)}.youtubetempo-modal-footer{gap:var(--ytt-s-2);padding:12px 20px;border-top-color:var(--ytt-line);background:var(--ytt-fill-1)}.youtubetempo-modal-body,.youtubetempo-help-main,.youtubetempo-help-nav,.youtubetempo-toast-content{scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.2) transparent}.youtubetempo-modal-body::-webkit-scrollbar,.youtubetempo-help-main::-webkit-scrollbar,.youtubetempo-help-nav::-webkit-scrollbar,.youtubetempo-toast-content::-webkit-scrollbar{width:6px;height:6px;background:transparent}.youtubetempo-modal-body::-webkit-scrollbar-track,.youtubetempo-help-main::-webkit-scrollbar-track,.youtubetempo-help-nav::-webkit-scrollbar-track,.youtubetempo-toast-content::-webkit-scrollbar-track{background:transparent}.youtubetempo-modal-body::-webkit-scrollbar-thumb,.youtubetempo-help-main::-webkit-scrollbar-thumb,.youtubetempo-help-nav::-webkit-scrollbar-thumb,.youtubetempo-toast-content::-webkit-scrollbar-thumb{background:#ffffff38;border-radius:var(--ytt-r-inner);border:1px solid transparent;background-clip:content-box}.youtubetempo-modal-body::-webkit-scrollbar-thumb:hover,.youtubetempo-help-main::-webkit-scrollbar-thumb:hover,.youtubetempo-help-nav::-webkit-scrollbar-thumb:hover,.youtubetempo-toast-content::-webkit-scrollbar-thumb:hover{background:#ffffff57;background-clip:content-box}.youtubetempo-btn{min-height:36px;padding:0 16px;border-radius:var(--ytt-r-1);font-size:var(--ytt-t-2);font-weight:600;transition:background-color calc(var(--ytt-duration-fast) * var(--ytt-fx-speed)) var(--ytt-ease-standard),border-color calc(var(--ytt-duration-fast) * var(--ytt-fx-speed)) var(--ytt-ease-standard),color calc(var(--ytt-duration-fast) * var(--ytt-fx-speed)) var(--ytt-ease-standard),transform calc(var(--ytt-duration-fast) * var(--ytt-fx-speed)) var(--ytt-ease-standard)}.youtubetempo-btn:active{transform:scale(.97)}.youtubetempo-btn:focus-visible{outline:var(--ytt-focus-ring);outline-offset:2px}.youtubetempo-btn-secondary{border-color:var(--ytt-line);background:var(--ytt-fill-2)}.youtubetempo-btn-secondary:hover{border-color:var(--ytt-line-strong);background:var(--ytt-fill-3)}.youtubetempo-btn-primary{border-color:transparent;background:rgb(var(--ytt-hue-brand));color:var(--ytt-c-on-selected)}.youtubetempo-btn-primary:hover{filter:brightness(1.08)}.youtubetempo-btn-danger{border-color:transparent;background:rgb(var(--ytt-hue-red));color:var(--ytt-c-on-selected)}.youtubetempo-btn-danger:hover{filter:brightness(1.08)}";

  const fxPlayerResponsiveStyles = "@media (max-width: 400px){.youtubetempo-reset,.youtubetempo-saved-time,.youtubetempo-remaining-time{display:none!important}.ytp-button.ytp-button.youtubetempo-button{flex:0 0 auto!important;width:28px!important;height:28px!important;margin:0 1px}.ytp-button.ytp-button.youtubetempo-button svg,.ytp-button.ytp-button.youtubetempo-slower svg,.ytp-button.ytp-button.youtubetempo-faster svg{width:18px!important;height:18px!important}.youtubetempo-speed-indicator{flex:0 0 auto;width:auto;min-width:4.3em;height:clamp(24px,1.95em,28px);margin:0 1px;padding:0 .45em}}@container ytt-player (max-width: 400px){.youtubetempo-reset,.youtubetempo-saved-time,.youtubetempo-remaining-time{display:none!important}.ytp-button.ytp-button.youtubetempo-button{flex:0 0 auto!important;width:28px!important;height:28px!important;margin:0 1px}.ytp-button.ytp-button.youtubetempo-button svg,.ytp-button.ytp-button.youtubetempo-slower svg,.ytp-button.ytp-button.youtubetempo-faster svg{width:18px!important;height:18px!important}.youtubetempo-speed-indicator{flex:0 0 auto;width:auto;min-width:4.3em;height:clamp(24px,1.95em,28px);margin:0 1px;padding:0 .45em}}@container ytt-player (min-width: 441px) and (max-width: 820px){.youtubetempo-slider-wrapper{width:60px}}@media (min-width: 441px) and (max-width: 820px){.youtubetempo-slider-wrapper{width:60px}}@container ytt-player (max-width: 440px){.youtubetempo-slider-container{display:none!important}}@media (max-width: 440px){.youtubetempo-slider-container{display:none!important}}@container ytt-player (max-width: 340px){:not(.youtubetempo-shorts-controls)>.youtubetempo-slower,:not(.youtubetempo-shorts-controls)>.youtubetempo-faster{display:none!important}:not(.youtubetempo-shorts-controls)>.youtubetempo-settings-wrapper .youtubetempo-speed-indicator{width:auto;min-width:4.2em;padding:0 .4em}}@media (max-width: 340px){:not(.youtubetempo-shorts-controls)>.youtubetempo-slower,:not(.youtubetempo-shorts-controls)>.youtubetempo-faster{display:none!important}:not(.youtubetempo-shorts-controls)>.youtubetempo-settings-wrapper .youtubetempo-speed-indicator{width:auto;min-width:4.2em;padding:0 .4em}}@container ytt-player (max-width: 420px){.youtubetempo-seek-osd,.youtubetempo-turbo-overlay{height:34px;padding:0 var(--ytt-s-3) 0 var(--ytt-s-1);font-size:var(--ytt-t-3)}.youtubetempo-turbo-overlay{top:8px}.youtubetempo-bezel>svg{width:28px;height:28px}}@media (max-width: 420px),(max-height: 260px){.youtubetempo-seek-osd,.youtubetempo-turbo-overlay{height:34px;padding:0 var(--ytt-s-3) 0 var(--ytt-s-1);font-size:var(--ytt-t-3)}.youtubetempo-turbo-overlay{top:8px}.youtubetempo-bezel>svg{width:28px;height:28px}}@media (prefers-reduced-motion: reduce){.ytp-button.ytp-button.youtubetempo-button:hover:before{transition-duration:.01ms!important}}.youtubetempo-speed-indicator.youtubetempo-ad-playing{opacity:.45}.youtubetempo-speed-indicator.youtubetempo-ad-playing .youtubetempo-speed-text{color:var(--ytt-text-primary, #fff);text-shadow:none}.youtubetempo-speed-indicator.youtubetempo-ad-playing .youtubetempo-speed-fx,.youtubetempo-speed-indicator.youtubetempo-ad-playing .youtubetempo-speed-beam{display:none}";

  const fxResponsiveStyles = '.youtubetempo-settings-menu[data-fitted=over-controls]{background:var(--ytt-c-surface)}@media (max-height: 420px){.youtubetempo-settings-menu{background:var(--ytt-c-surface)}.youtubetempo-settings-title{padding:var(--ytt-s-1) var(--ytt-s-3)}.youtubetempo-settings-brand{grid-template-columns:minmax(0,148px);gap:var(--ytt-s-1)}.youtubetempo-settings-brand .youtubetempo-logo-container{height:22px}.youtubetempo-settings-title .youtubetempo-version{min-height:0}.ytt-toolbar{padding:var(--ytt-s-1) var(--ytt-s-3)}.ytt-tab-list{padding:var(--ytt-d-bar) var(--ytt-s-3)}.ytt-tab-btn{box-sizing:border-box;min-height:var(--ytt-h-control);padding:0 2px}.ytt-tab-icon{display:none}}.youtubetempo-settings-menu[data-density=compact]{--ytt-d-title: 36px;--ytt-h-row: 36px;--ytt-h-control: 26px;--ytt-d-tile: 26px;--ytt-d-scroll: 8px;--ytt-d-card-gap: 6px;--ytt-d-bar: 4px;--ytt-d-tab: 2px;--ytt-d-grid: 48px;--ytt-t-3: 12.5px;--ytt-t-2: 11.5px;--ytt-t-1: 11px;background:var(--ytt-c-surface);line-height:16px}.youtubetempo-settings-menu[data-density=compact] .youtubetempo-settings-title{min-height:36px;height:36px;padding:4px var(--ytt-s-2)}.youtubetempo-settings-menu[data-density=compact] .youtubetempo-settings-brand{gap:var(--ytt-s-1);grid-template-columns:minmax(0,118px) auto}.youtubetempo-settings-menu[data-density=compact] .youtubetempo-settings-brand .youtubetempo-logo-container{width:118px;height:20px}.youtubetempo-settings-menu[data-density=compact] .youtubetempo-settings-title .youtubetempo-version{min-height:0;font-size:10px}.youtubetempo-settings-menu[data-density=compact] .youtubetempo-settings-link-icon svg{width:16px;height:16px}.youtubetempo-settings-menu[data-density=compact] .ytt-toolbar-btn{width:28px;height:28px}.youtubetempo-settings-menu[data-density=compact] .ytt-toolbar-btn svg{width:20px;height:20px}.youtubetempo-settings-menu[data-density=compact] .youtubetempo-group-icon svg{width:18px;height:18px}.youtubetempo-settings-menu[data-density=compact] .ytt-toolbar,.youtubetempo-settings-menu[data-density=compact] .ytt-tab-list{min-height:34px;height:34px;padding:var(--ytt-d-bar) var(--ytt-s-2)}.youtubetempo-settings-menu[data-density=compact] .ytt-tab-indicator{left:var(--ytt-s-2);width:calc((100% - 2 * var(--ytt-s-2) - 6px) / 4)}.youtubetempo-settings-menu[data-density=compact] .ytt-tab-btn{box-sizing:border-box;min-height:0;padding:0 2px;font-size:11.5px}.youtubetempo-settings-menu[data-density=compact] .ytt-tab-icon{display:none}.youtubetempo-settings-menu[data-density=micro]{--ytt-d-title: 30px;--ytt-h-row: 30px;--ytt-h-control: 22px;--ytt-d-tile: 22px;--ytt-d-scroll: 6px;--ytt-d-card-gap: 4px;--ytt-d-bar: 4px;--ytt-d-tab: 2px;--ytt-d-grid: 42px;--ytt-t-3: 11.5px;--ytt-t-2: 11px;--ytt-t-1: 10px;background:var(--ytt-c-surface);line-height:14px}.youtubetempo-settings-menu[data-density=micro] .youtubetempo-settings-title{min-height:30px;height:30px;padding:2px 6px}.youtubetempo-settings-menu[data-density=micro] .youtubetempo-settings-brand{gap:4px;grid-template-columns:minmax(0,98px) auto}.youtubetempo-settings-menu[data-density=micro] .youtubetempo-settings-brand .youtubetempo-logo-container{width:98px;height:17px}.youtubetempo-settings-menu[data-density=micro] .youtubetempo-settings-title .youtubetempo-version{min-height:0;font-size:9.5px}.youtubetempo-settings-menu[data-density=micro] .youtubetempo-settings-link-icon{flex:0 0 22px;width:22px;height:22px}.youtubetempo-settings-menu[data-density=micro] .youtubetempo-settings-link-icon svg{width:14px;height:14px}.youtubetempo-settings-menu[data-density=micro] .ytt-toolbar-btn{width:24px;height:24px}.youtubetempo-settings-menu[data-density=micro] .ytt-toolbar-btn svg{width:18px;height:18px}.youtubetempo-settings-menu[data-density=micro] .youtubetempo-group-icon svg{width:15px;height:15px}.youtubetempo-settings-menu[data-density=micro] .youtubetempo-settings-group-header,.youtubetempo-settings-menu[data-density=micro] .youtubetempo-collapse-inner{padding:0 8px}.youtubetempo-settings-menu[data-density=micro] .youtubetempo-spinner-btn{width:22px;height:22px;font-size:13px}.youtubetempo-settings-menu[data-density=micro] .youtubetempo-settings-input[inputmode=decimal]{width:38px;font-size:11px}.youtubetempo-settings-menu[data-density=micro] .ytt-toolbar,.youtubetempo-settings-menu[data-density=micro] .ytt-tab-list{min-height:28px;height:28px;padding:2px 6px}.youtubetempo-settings-menu[data-density=micro] .ytt-tab-indicator{top:2px;bottom:2px;left:6px;width:calc((100% - 18px)/4)}.youtubetempo-settings-menu[data-density=micro] .ytt-tab-btn{box-sizing:border-box;min-height:0;padding:0 2px;font-size:11px}.youtubetempo-settings-menu[data-density=micro] .ytt-tab-icon{display:none}@container ytt-settings-menu (max-width: 310px){.youtubetempo-shortcut-grid{grid-template-columns:minmax(0,1fr)}.youtubetempo-settings-row:has(.ytt-segmented-control){flex-wrap:wrap;row-gap:var(--ytt-s-1);padding-block:var(--ytt-s-2);height:auto}.youtubetempo-settings-row:has(.ytt-segmented-control) .ytt-segmented-control,.youtubetempo-settings-row .ytt-segmented-control[data-options="2"]{width:100%}.youtubetempo-settings-menu .youtubetempo-settings-label{white-space:normal}.youtubetempo-icon-grid{gap:var(--ytt-s-1)}.youtubetempo-grid-item{padding:var(--ytt-s-2) var(--ytt-s-1)}}@media (max-width: 480px){.youtubetempo-quick-tools{max-width:calc(100vw - 24px)}.youtubetempo-quick-tools .ytt-toolbar{flex-wrap:wrap;justify-content:center}}@container ytt-player (max-width: 480px){.youtubetempo-quick-tools{max-width:calc(100cqw - 24px)}.youtubetempo-quick-tools .ytt-toolbar{flex-wrap:wrap;justify-content:center}}@media (max-width: 480px),(max-height: 300px){.youtubetempo-toast-container{max-width:calc(100vw - 16px)}.youtubetempo-toast{max-width:min(300px,calc(100vw - 16px));padding:var(--ytt-s-2) var(--ytt-s-3);font-size:var(--ytt-t-1)}}@media (max-width: 360px),(max-height: 220px){.youtubetempo-toast-container[data-placement=top]{top:4px;gap:4px}.youtubetempo-toast-container{max-width:calc(100vw - 12px)}.youtubetempo-toast{max-width:calc(100vw - 12px);padding:4px 8px;gap:6px;font-size:11px;border-radius:var(--ytt-r-1)}.youtubetempo-toast-content{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-height:20px}.youtubetempo-toast-icon-svg{width:15px;height:15px}.youtubetempo-toast-close{flex:0 0 18px;width:18px;height:18px}.youtubetempo-toast-close svg{width:12px;height:12px}}@media (max-width: 380px),(max-height: 240px){.youtubetempo-tooltip{max-width:min(190px,calc(100vw - 16px));padding:4px 8px;font-size:11px;line-height:1.3}}@media (max-width: 520px),(max-height: 380px){.youtubetempo-help-modal .youtubetempo-modal-header,.youtubetempo-help-custom-modal .youtubetempo-modal-header{min-height:36px;padding:4px 8px 4px 10px;gap:6px;grid-template-columns:auto minmax(0,1fr) auto}.youtubetempo-help-modal .youtubetempo-modal-logo,.youtubetempo-help-custom-modal .youtubetempo-modal-logo{width:108px;height:18px;grid-template-columns:minmax(0,108px) auto}.youtubetempo-help-modal .youtubetempo-modal-logo .youtubetempo-logo-container,.youtubetempo-help-custom-modal .youtubetempo-modal-logo .youtubetempo-logo-container{height:18px}.youtubetempo-help-modal .youtubetempo-modal-title,.youtubetempo-help-custom-modal .youtubetempo-modal-title{font-size:13px}.youtubetempo-modal-header .youtubetempo-modal-close{flex:0 0 26px;width:26px;height:26px}.youtubetempo-modal-header .youtubetempo-modal-close svg{width:16px;height:16px}.youtubetempo-confirm-modal{width:min(440px,calc(100vw - 12px));max-width:min(440px,calc(100vw - 12px));max-height:calc(100vh - 12px)}.youtubetempo-modal-content:not(.youtubetempo-help-modal):not(.youtubetempo-help-custom-modal) .youtubetempo-modal-header{min-height:34px;padding:6px 10px 6px 12px}.youtubetempo-modal-content:not(.youtubetempo-help-modal):not(.youtubetempo-help-custom-modal) .youtubetempo-modal-title{font-size:13px}.youtubetempo-modal-content:not(.youtubetempo-help-modal):not(.youtubetempo-help-custom-modal) .youtubetempo-modal-body{padding:8px 12px;font-size:12px;line-height:1.4}.youtubetempo-modal-content .youtubetempo-modal-footer{padding:6px 10px;gap:6px}.youtubetempo-modal-content .youtubetempo-btn{min-height:28px;padding:0 12px;font-size:11.5px}}@media (max-width: 360px),(max-height: 240px){.youtubetempo-help-modal .youtubetempo-modal-header,.youtubetempo-help-custom-modal .youtubetempo-modal-header{min-height:30px;padding:3px 6px 3px 8px}.youtubetempo-help-modal .youtubetempo-modal-logo,.youtubetempo-help-custom-modal .youtubetempo-modal-logo{width:92px;height:16px;grid-template-columns:minmax(0,92px) auto}.youtubetempo-help-modal .youtubetempo-modal-logo .youtubetempo-logo-container,.youtubetempo-help-custom-modal .youtubetempo-modal-logo .youtubetempo-logo-container{height:16px}.youtubetempo-modal-header .youtubetempo-modal-close{flex:0 0 24px;width:24px;height:24px}.youtubetempo-modal-header .youtubetempo-modal-close svg{width:14px;height:14px}}@media (prefers-reduced-motion: reduce){.youtubetempo-settings-link-icon:hover svg,.youtubetempo-settings-link-icon:focus-visible svg,.youtubetempo-settings-link-icon:active svg,.youtubetempo-settings-link-icon:active{transform:none}}';

  const monochromeOverridesStyles = ".youtubetempo-monochrome svg{fill:currentColor!important}:root.youtubetempo-mono-ui .youtubetempo-podcast-card-badge{background:#ffffff29;border-color:#ffffff73;color:#fff}:root.youtubetempo-mono-ui .youtubetempo-podcast-backdrop-img{filter:grayscale(1) brightness(.42)}:root.youtubetempo-mono-ui .youtubetempo-podcast-card-status{color:#ffffffd9}";

  const BRAND_THEME = {
   id: "kinetic-rhythm",
   name: "Kinetic Rhythm",
   surface: {
    base: "#17191D",
    border: "#383E4A"
   },
   colors: {
    primary: "#ff7066",
    accent: "#5ee28b",
    support: "#ffc457"
   },
   rgb: {
    primary: "255 112 102",
    accent: "94 226 139",
    support: "255 196 87"
   },
   monochrome: {
    rgb: "241 241 241",
    hex: "#ffffff"
   },
   semantic: {
    info: "#7ab6ff",
    infoRgb: "122 182 255",
    danger: "#ff8a80",
    dangerRgb: "255 138 128",
    success: "#5ee28b",
    successRgb: "94 226 139",
    warning: "#ffc457",
    warningRgb: "255 196 87"
   },
   speedScale: {
    slow: [ {
     at: 0,
     cssStop: "0%",
     color: "#7ab6ff"
    }, {
     at: .45,
     cssStop: "22%",
     color: "#a694ff"
    }, {
     at: .78,
     cssStop: "39%",
     color: "#e07eb8"
    }, {
     at: 1,
     cssStop: "50%",
     color: "#ff7066",
     cssExpr: "rgb(var(--ytt-hue-brand))"
    } ],
    fast: [ {
     at: 0,
     cssStop: "50%",
     color: "#ff7066",
     cssExpr: "rgb(var(--ytt-hue-brand))"
    }, {
     at: .26,
     cssStop: "63%",
     color: "#ffc457"
    }, {
     at: .52,
     cssStop: "76%",
     color: "#8be85b"
    }, {
     at: .78,
     cssStop: "89%",
     color: "#5ee28b"
    }, {
     at: 1,
     cssStop: "100%",
     color: "#38e0b8"
    } ]
   },
   wordmark: {
    youtube: "#FFFFFF",
    tempo: "#FF7066"
   },
   glyph: {
    play: "#FFFFFF",
    chevron: "#5EE28B",
    track: "#FFFFFF",
    trackOpacity: "0.15"
   }
  };

  function buildEmblemShapes(theme) {
   const longArcColor = theme.colors.primary.toUpperCase();
   const shortArcColor = theme.colors.accent.toUpperCase();
   return [ `<rect x="2" y="2" width="124" height="124" rx="32" fill="${theme.surface.base}" stroke="${theme.surface.border}" stroke-width="4" />`, `<path d="M 30.3 92.3 A 44 44 0 1 1 97.7 92.3" stroke="${theme.glyph.track}" stroke-opacity="${theme.glyph.trackOpacity}" stroke-width="10.5" stroke-linecap="round" fill="none" />`, `<path d="M 30.3 92.3 A 44 44 0 0 1 95.1 32.9" stroke="${longArcColor}" stroke-width="10.5" stroke-linecap="round" fill="none" />`, `<path d="M 103.9 45.4 A 44 44 0 0 1 97.7 92.3" stroke="${shortArcColor}" stroke-width="10.5" stroke-linecap="round" fill="none" />`, `<path d="M 43 43 L 70 64 L 43 85 Z" fill="${theme.glyph.play}" stroke="${theme.glyph.play}" stroke-width="4" stroke-linejoin="round" />`, `<path d="M 73 46 L 91 64 L 73 82" stroke="${theme.glyph.chevron}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none" />` ].join("");
  }

  function buildBrandLogoSvg(theme = BRAND_THEME) {
   return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 184 32" preserveAspectRatio="xMinYMid meet" focusable="false" aria-hidden="true"><g transform="translate(0, 0) scale(0.25)">${buildEmblemShapes(theme)}</g><text x="38" y="23" font-family="'YouTube Sans', Roboto, Arial, sans-serif" font-weight="600" font-size="20.5" style="letter-spacing: -0.45px;"><tspan fill="${theme.wordmark.youtube}">YouTube</tspan><tspan fill="${theme.wordmark.tempo}">Tempo</tspan></text></svg>`;
  }

  const HUES = {
   brand: BRAND_THEME.colors.primary,
   amber: BRAND_THEME.colors.support,
   red: BRAND_THEME.semantic.danger,
   green: BRAND_THEME.colors.accent
  };

  const TOKENS = {
   primary: "--ytt-primary",
   primaryHover: "--ytt-primary-hover",
   accent: "--ytt-accent",
   accentMuted: "--ytt-accent-muted",
   bgElevated: "--ytt-bg-elevated",
   bgOverlay: "--ytt-bg-overlay",
   textPrimary: "--ytt-text-primary",
   textSecondary: "--ytt-text-secondary",
   textMuted: "--ytt-text-muted",
   textInverse: "--ytt-text-inverse",
   border: "--ytt-border",
   borderLight: "--ytt-border-light",
   success: "--ytt-success",
   warning: "--ytt-warning",
   error: "--ytt-error",
   errorBg: "--ytt-error-bg",
   durationInstant: "--ytt-duration-instant",
   durationFast: "--ytt-duration-fast",
   durationBase: "--ytt-duration-base",
   durationSlow: "--ytt-duration-slow",
   durationPanel: "--ytt-duration-panel",
   durationDeliberate: "--ytt-duration-deliberate",
   durationAmbient: "--ytt-duration-ambient",
   easeStandard: "--ytt-ease-standard",
   easeDecelerate: "--ytt-ease-decelerate",
   easeOvershoot: "--ytt-ease-overshoot",
   easeLinear: "--ytt-ease-linear",
   zBehind: "--ytt-z-behind",
   zRaised: "--ytt-z-raised",
   zControl: "--ytt-z-control",
   zPodcastOverlay: "--ytt-z-podcast-overlay",
   zPlayerOverlay: "--ytt-z-player-overlay",
   zPlayerBase: "--ytt-z-player-base",
   zPlayerTop: "--ytt-z-player-top",
   zModal: "--ytt-z-modal",
   zToast: "--ytt-z-toast",
   zFloatingControl: "--ytt-z-floating-control",
   zTop: "--ytt-z-top"
  };

  const COMMON_TOKENS = {
   [TOKENS.durationInstant]: "100ms",
   [TOKENS.durationFast]: "150ms",
   [TOKENS.durationBase]: "200ms",
   [TOKENS.durationSlow]: "250ms",
   [TOKENS.durationPanel]: "300ms",
   [TOKENS.durationDeliberate]: "400ms",
   [TOKENS.durationAmbient]: "500ms",
   [TOKENS.easeStandard]: "cubic-bezier(0.4, 0, 0.2, 1)",
   [TOKENS.easeDecelerate]: "cubic-bezier(0.16, 1, 0.3, 1)",
   [TOKENS.easeOvershoot]: "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
   [TOKENS.easeLinear]: "linear",
   [TOKENS.success]: HUES.green,
   [TOKENS.warning]: HUES.amber,
   [TOKENS.error]: HUES.red,
   [TOKENS.errorBg]: "rgba(255, 138, 128, 0.1)",
   [TOKENS.zBehind]: "-1",
   [TOKENS.zRaised]: "1",
   [TOKENS.zControl]: "2",
   [TOKENS.zPodcastOverlay]: "25",
   [TOKENS.zPlayerOverlay]: "400",
   [TOKENS.zPlayerBase]: "500",
   [TOKENS.zPlayerTop]: "2000",
   [TOKENS.zModal]: "1000000",
   [TOKENS.zToast]: "1000001",
   [TOKENS.zFloatingControl]: "2147483000",
   [TOKENS.zTop]: "2147483647"
  };

  const PALETTE_TOKENS = {
   [TOKENS.bgElevated]: "#2d2d2d",
   [TOKENS.bgOverlay]: "rgba(0, 0, 0, 0.7)",
   [TOKENS.textPrimary]: "#ffffff",
   [TOKENS.textSecondary]: "#aaaaaa",
   [TOKENS.textMuted]: "#717171",
   [TOKENS.textInverse]: "#0f0f0f",
   [TOKENS.border]: "#3f3f3f",
   [TOKENS.borderLight]: "#4a4a4a",
   [TOKENS.primary]: "#ffffff",
   [TOKENS.primaryHover]: "#e5e5e5",
   [TOKENS.accent]: HUES.brand,
   [TOKENS.accentMuted]: "rgba(255, 112, 102, 0.15)"
  };

  function getDesignSystemCSS(selector = ":root") {
   const vars = Object.entries({
    ...COMMON_TOKENS,
    ...PALETTE_TOKENS
   }).map(([key, value]) => `    ${key}: ${value};`).join("\n");
   return `\n/* Design System Tokens */\n${selector} {\n${vars}\n}\n`;
  }

  const GLOBAL_STYLE_SEGMENTS = [ playerBaseStyles, shortsStyles, playerButtonStyles, playerIndicatorStyles, settingsAccessibilityStyles, overlayPodcastStyles, interactionAnimationsGlobalStyles, interactionPlayerControlsStyles, interactionCinemaModeStyles, fxSharedStyles, fxSystemStyles, fxPlayerOverlaysStyles, fxPlayerResponsiveStyles, monochromeOverridesStyles ];

  const SHADOW_STYLE_SEGMENTS = [ playerSettingsControlStyles, settingsMenuShellStyles, settingsTabStyles, settingsSidebarStyles, settingsControlStyles, settingsGroupStyles, settingsAccessibilityStyles, overlayModalStyles, overlayHelpStyles, overlayFeedbackStyles, interactionAnimationStyles, interactionSettingsEnhancementsStyles, fxSharedStyles, fxSettingsStyles, fxOverlaysStyles, fxResponsiveStyles ];

  const GLOBAL_STYLES = GLOBAL_STYLE_SEGMENTS.join("\n");

  const SHADOW_STYLES = SHADOW_STYLE_SEGMENTS.join("\n");

  function getGlobalStyles() {
   return [ GLOBAL_STYLES, "", getDesignSystemCSS() ].join("\n");
  }

  let cachedShadowStyles = null;

  let cachedShadowStyleSheet = null;

  let cachedShadowStyleSheetDoc = null;

  let cachedShadowStyleSheetCtor;

  function getShadowStyles() {
   if (cachedShadowStyles) return cachedShadowStyles;
   const tokenCSS = getDesignSystemCSS(":host");
   cachedShadowStyles = [ "/* ═══════════════════════════════════════════════════════════════", "   SHADOW DOM STYLES - Isolated from YouTube CSS", "   ═══════════════════════════════════════════════════════════════ */", "", tokenCSS, "", SHADOW_STYLES ].join("\n");
   return cachedShadowStyles;
  }

  function getSharedShadowStyleSheet(doc) {
   const SheetCtor = doc.defaultView?.CSSStyleSheet ?? globalThis.CSSStyleSheet;
   if (typeof SheetCtor !== "function") {
    return null;
   }
   if (cachedShadowStyleSheet && cachedShadowStyleSheetDoc === doc && cachedShadowStyleSheetCtor === SheetCtor) {
    return cachedShadowStyleSheet;
   }
   try {
    const sheet = new SheetCtor;
    if (typeof sheet.replaceSync !== "function") {
     return null;
    }
    sheet.replaceSync(getShadowStyles());
    cachedShadowStyleSheet = sheet;
    cachedShadowStyleSheetDoc = doc;
    cachedShadowStyleSheetCtor = SheetCtor;
    return sheet;
   } catch {
    return null;
   }
  }

  function createShadowRoot(host, mode = "open") {
   const shadow = host.attachShadow({
    mode
   });
   const doc = host.ownerDocument ?? document;
   const sharedSheet = getSharedShadowStyleSheet(doc);
   if (sharedSheet && "adoptedStyleSheets" in shadow) {
    try {
     shadow.adoptedStyleSheets = [ ...shadow.adoptedStyleSheets, sharedSheet ];
     if (shadow.adoptedStyleSheets.includes(sharedSheet)) {
      return shadow;
     }
    } catch {}
   }
   const style = doc.createElement("style");
   style.textContent = getShadowStyles();
   shadow.appendChild(style);
   return shadow;
  }

  function createIsolatedContainer(id, className) {
   const host = document.createElement("div");
   host.id = id;
   if (className) host.className = className;
   const shadow = createShadowRoot(host);
   return {
    host,
    shadow
   };
  }

  function applyInlineStyles(element, styles) {
   if (!styles) return;
   Object.entries(styles).forEach(([property, value]) => {
    element.style.setProperty(property, value);
   });
  }

  class UiSurfaceManager {
   constructor(options) {
    this.options = options;
   }
   host=null;
   shadow=null;
   root=null;
   ensure(parent) {
    if (!this.host || !this.shadow || !this.root) {
     const {host, shadow} = createIsolatedContainer(this.options.id, this.options.hostClassName);
     const root = document.createElement("div");
     if (this.options.rootClassName) {
      root.className = this.options.rootClassName;
     }
     applyInlineStyles(host, this.options.hostStyle);
     applyInlineStyles(root, this.options.rootStyle);
     shadow.appendChild(root);
     this.host = host;
     this.shadow = shadow;
     this.root = root;
    }
    if (this.host.parentElement !== parent) {
     parent.appendChild(this.host);
    }
    return this.root;
   }
   mount(parent, node) {
    const root = this.ensure(parent);
    if (node.parentElement !== root) {
     root.appendChild(node);
    }
    return root;
   }
   containsNode(node) {
    if (!node) return false;
    return Boolean(this.root?.contains(node) || this.host?.contains(node));
   }
   containsEvent(event) {
    const path = typeof event.composedPath === "function" ? event.composedPath() : [];
    if (this.root && path.includes(this.root)) return true;
    if (this.host && path.includes(this.host)) return true;
    return this.containsNode(event.target);
   }
   querySelector(selector) {
    return this.root?.querySelector(selector) ?? null;
   }
   getHost() {
    return this.host;
   }
   getRoot() {
    return this.root;
   }
   getShadowRoot() {
    return this.shadow;
   }
   destroy() {
    this.root?.replaceChildren();
    this.host?.remove();
    this.root = null;
    this.shadow = null;
    this.host = null;
   }
  }

  function resolveOverlayParent() {
   const fullscreen = document.fullscreenElement;
   return fullscreen ?? document.body ?? document.documentElement;
  }

  const overlaySurfaceManager = new UiSurfaceManager({
   id: "youtubetempo-overlay-surface",
   hostClassName: "youtubetempo-overlay-surface-host",
   hostStyle: {
    position: "fixed",
    inset: "0",
    width: "100vw",
    height: "100vh",
    overflow: "visible",
    "pointer-events": "none",
    "z-index": "2147483647"
   },
   rootClassName: "youtubetempo-overlay-surface-root",
   rootStyle: {
    position: "relative",
    width: "100%",
    height: "100%",
    overflow: "visible",
    "pointer-events": "none"
   }
  });

  let fullscreenScope = null;

  function armFullscreenReparenting() {
   if (typeof document === "undefined") return;
   if (fullscreenScope && !fullscreenScope.isDisposed) return;
   const scope = new DisposalScope;
   fullscreenScope = scope;
   scope.on(document, "fullscreenchange", () => {
    if (overlaySurfaceManager.getHost()) {
     overlaySurfaceManager.ensure(resolveOverlayParent());
    }
   });
  }

  const OverlaySurface = {
   ensure() {
    armFullscreenReparenting();
    return overlaySurfaceManager.ensure(resolveOverlayParent());
   },
   append(node) {
    const root = this.ensure();
    if (node.parentElement !== root) {
     root.appendChild(node);
    }
    return root;
   },
   querySelector(selector) {
    return overlaySurfaceManager.querySelector(selector);
   },
   containsEvent(event) {
    return overlaySurfaceManager.containsEvent(event);
   },
   getHost() {
    return overlaySurfaceManager.getHost();
   },
   getRoot() {
    return overlaySurfaceManager.getRoot();
   },
   destroy() {
    fullscreenScope?.dispose();
    fullscreenScope = null;
    overlaySurfaceManager.destroy();
   }
  };

  function isTargetClippedByScrollContainer(container, target) {
   const containerRect = container.getBoundingClientRect();
   const targetRect = target.getBoundingClientRect();
   return containerRect.height > 0 && (targetRect.bottom <= containerRect.top || targetRect.top >= containerRect.bottom);
  }

  function positionTooltipElement(tooltip, target) {
   const rect = target.getBoundingClientRect();
   const tooltipRect = tooltip.getBoundingClientRect();
   const tooltipWidth = tooltip.offsetWidth || tooltipRect.width;
   const tooltipHeight = tooltip.offsetHeight || tooltipRect.height;
   const OFFSET = 14;
   const MARGIN = 10;
   const viewportW = typeof window !== "undefined" ? window.innerWidth : 0;
   const viewportH = typeof window !== "undefined" ? window.innerHeight : 0;
   let placement = "top";
   let top = Math.round(rect.top - tooltipHeight - OFFSET);
   if (top < MARGIN) {
    const bottomTop = Math.round(rect.bottom + OFFSET);
    if (viewportH <= 0 || bottomTop + tooltipHeight <= viewportH - MARGIN || rect.top < viewportH - rect.bottom) {
     placement = "bottom";
     top = bottomTop;
    } else {
     top = MARGIN;
    }
   }
   const targetCenterX = rect.left + rect.width / 2;
   let left = Math.round(targetCenterX - tooltipWidth / 2);
   if (left < MARGIN) left = MARGIN;
   if (viewportW > 0 && tooltipWidth > 0 && left + tooltipWidth > viewportW - MARGIN) {
    left = Math.max(MARGIN, Math.round(viewportW - tooltipWidth - MARGIN));
   }
   if (tooltipWidth >= 28) {
    const arrowX = Math.round(Math.max(14, Math.min(tooltipWidth - 14, targetCenterX - left)));
    tooltip.style.setProperty("--ytt-tooltip-arrow-x", `${arrowX}px`);
   } else {
    tooltip.style.setProperty("--ytt-tooltip-arrow-x", "50%");
   }
   tooltip.dataset.placement = placement;
   tooltip.style.top = `${top}px`;
   tooltip.style.left = `${left}px`;
  }

  function isMicroViewport() {
   return typeof window !== "undefined" && (window.innerWidth > 0 && window.innerWidth <= 360 || window.innerHeight > 0 && window.innerHeight <= 220);
  }

  function muteElementTitle(target) {
   const title = target.getAttribute("title");
   if (title) {
    target.setAttribute("data-title", title);
    target.removeAttribute("title");
    return title;
   }
   return target.getAttribute("data-title");
  }

  function restoreElementTitle(target) {
   if (!target || target.hasAttribute("title")) return;
   const dataTitle = target.getAttribute("data-title");
   if (dataTitle) {
    target.setAttribute("title", dataTitle);
   }
  }

  function muteAncestorTitles(target, mutedAncestors) {
   let ancestor = target.parentElement?.closest("[title], [data-title]");
   while (ancestor) {
    const ancestorTitle = ancestor.getAttribute("title") ?? ancestor.getAttribute("data-title");
    if (ancestorTitle) {
     ancestor.setAttribute("data-title", ancestorTitle);
     ancestor.removeAttribute("title");
     if (!mutedAncestors.includes(ancestor)) {
      mutedAncestors.push(ancestor);
     }
    }
    ancestor = ancestor.parentElement?.closest("[title], [data-title]");
   }
  }

  function restoreAncestorTitles(mutedAncestors) {
   for (const ancestor of mutedAncestors) {
    restoreElementTitle(ancestor);
   }
   mutedAncestors.length = 0;
  }

  function releaseMutedTargets(targets, mutedAncestors) {
   for (const target of targets) {
    restoreElementTitle(target);
   }
   restoreAncestorTitles(mutedAncestors);
  }

  const TOOLTIP_DESCRIPTION_ID = "youtubetempo-tooltip-description";

  const SHOW_DELAY_MS = 350;

  const TooltipManager = {
   tooltip: null,
   activeTarget: null,
   showTimer: null,
   pendingTarget: null,
   pendingText: null,
   describedTarget: null,
   descriptionNode: null,
   mutedHoverTarget: null,
   mutedTitleAncestors: [],
   registeredContainers: new Set,
   onMouseOver: null,
   onMouseOut: null,
   onFocusIn: null,
   onFocusOut: null,
   onViewportChange: null,
   onWindowBlur: null,
   viewportListenersAttached: false,
   suppressFocusTooltip: false,
   bindDelegates() {
    const onMouseOver = this.onMouseOver ??= this.handleMouseOver.bind(this);
    const onMouseOut = this.onMouseOut ??= this.handleMouseOut.bind(this);
    const onFocusIn = this.onFocusIn ??= this.handleFocusIn.bind(this);
    const onFocusOut = this.onFocusOut ??= this.handleFocusOut.bind(this);
    return {
     onMouseOver,
     onMouseOut,
     onFocusIn,
     onFocusOut
    };
   },
   register(container) {
    if (this.registeredContainers.has(container)) {
     return;
    }
    this.ensureTooltip();
    const {onMouseOver, onMouseOut, onFocusIn, onFocusOut} = this.bindDelegates();
    const onViewportChange = this.onViewportChange ??= this.handleViewportChange.bind(this);
    container.addEventListener("mouseover", onMouseOver);
    container.addEventListener("mouseout", onMouseOut);
    container.addEventListener("focusin", onFocusIn);
    container.addEventListener("focusout", onFocusOut);
    container.addEventListener("scroll", onViewportChange, {
     capture: true,
     passive: true
    });
    this.registeredContainers.add(container);
   },
   unregister(container) {
    if (!this.registeredContainers.delete(container)) return;
    const {onMouseOver, onMouseOut, onFocusIn, onFocusOut} = this.bindDelegates();
    container.removeEventListener("mouseover", onMouseOver);
    container.removeEventListener("mouseout", onMouseOut);
    container.removeEventListener("focusin", onFocusIn);
    container.removeEventListener("focusout", onFocusOut);
    if (this.onViewportChange) {
     container.removeEventListener("scroll", this.onViewportChange, true);
    }
    if (this.activeTarget && container.contains(this.activeTarget) || this.pendingTarget && container.contains(this.pendingTarget)) {
     this.hide();
     this.restoreAncestorTitles();
    }
    if (this.mutedHoverTarget && container.contains(this.mutedHoverTarget)) {
     this.restoreElementTitle(this.mutedHoverTarget);
     this.mutedHoverTarget = null;
     this.restoreAncestorTitles();
    } else if (this.mutedTitleAncestors.some(ancestor => container.contains(ancestor))) {
     this.restoreAncestorTitles();
    }
   },
   ensureTooltip() {
    if (!this.tooltip) {
     this.tooltip = el("div", {
      className: "youtubetempo-tooltip",
      role: "tooltip"
     });
    }
    OverlaySurface.append(this.tooltip);
    if (!this.viewportListenersAttached && typeof window !== "undefined") {
     const onViewportChange = this.onViewportChange ??= this.handleViewportChange.bind(this);
     const onWindowBlur2 = this.onWindowBlur ??= this.dismissForBlur.bind(this);
     window.addEventListener("scroll", onViewportChange, {
      capture: true,
      passive: true
     });
     window.addEventListener("resize", onViewportChange, {
      passive: true
     });
     window.addEventListener("blur", onWindowBlur2);
     this.viewportListenersAttached = true;
    }
   },
   isMicroViewport() {
    return isMicroViewport();
   },
   restoreElementTitle(target) {
    restoreElementTitle(target);
   },
   handleViewportChange(e) {
    if (this.isMicroViewport()) {
     this.dismissForBlur();
     return;
    }
    if (e.type === "scroll" && this.pendingTarget) {
     this.cancelPendingShow();
    }
    if (!this.activeTarget || !this.tooltip) return;
    if (!this.activeTarget.isConnected) {
     this.hide();
     this.restoreAncestorTitles();
     return;
    }
    if (e.type === "scroll" && e.target instanceof HTMLElement && e.target.contains(this.activeTarget) && isTargetClippedByScrollContainer(e.target, this.activeTarget)) {
     this.hide();
     this.restoreAncestorTitles();
     return;
    }
    this.updatePosition(this.activeTarget);
   },
   handleMouseOver(e) {
    const target = e.target.closest("[title], [data-title]");
    if (!target) return;
    this.muteAncestorTitles(target);
    const title = muteElementTitle(target);
    if (!title) return;
    if (this.isMicroViewport()) {
     this.mutedHoverTarget = target;
     return;
    }
    this.mutedHoverTarget = null;
    this.scheduleShow(target, title);
   },
   muteAncestorTitles(target) {
    muteAncestorTitles(target, this.mutedTitleAncestors);
   },
   restoreAncestorTitles() {
    restoreAncestorTitles(this.mutedTitleAncestors);
   },
   handleMouseOut(e) {
    const target = e.target.closest("[data-title]");
    if (!target) return;
    const next = e.relatedTarget;
    if (next && target.contains(next)) {
     const nextTooltipOwner = next instanceof Element ? next.closest("[title], [data-title]") : null;
     if (!nextTooltipOwner || nextTooltipOwner === target) return;
    }
    if (getDeepActiveElement() === target) return;
    target.setAttribute("title", target.getAttribute("data-title"));
    if (this.mutedHoverTarget === target) {
     this.mutedHoverTarget = null;
    }
    const focusOwnsOtherTooltip = Boolean(this.activeTarget && this.activeTarget !== target && getDeepActiveElement() === this.activeTarget);
    if (focusOwnsOtherTooltip) {
     if (this.pendingTarget === target) {
      this.cancelPendingShow();
     }
     return;
    }
    this.restoreAncestorTitles();
    this.hide();
   },
   handleFocusIn(e) {
    if (this.suppressFocusTooltip) return;
    const target = e.target.closest("[title], [data-title]");
    if (!target) return;
    const text = target.getAttribute("data-title") ?? target.getAttribute("title");
    if (!text || text.trim() === "") return;
    this.muteAncestorTitles(target);
    target.setAttribute("data-title", text);
    target.removeAttribute("title");
    this.cancelPendingShow();
    this.show(target, text);
   },
   handleFocusOut(e) {
    const target = e.target.closest("[data-title]");
    if (!target) return;
    const next = e.relatedTarget;
    if (next && target.contains(next)) {
     const nextTooltipOwner = next.closest("[title], [data-title]");
     if (!nextTooltipOwner || nextTooltipOwner === target) return;
    }
    if (this.pendingTarget === target) {
     this.cancelPendingShow();
    }
    if (this.activeTarget === target) {
     this.hide();
     this.restoreAncestorTitles();
    }
    restoreElementTitle(target);
   },
   suppressFocusTooltipDuring(focus) {
    this.suppressFocusTooltip = true;
    try {
     return focus();
    } finally {
     this.suppressFocusTooltip = false;
    }
   },
   scheduleShow(target, text) {
    this.cancelPendingShow();
    if (!text || text.trim() === "") return;
    if (this.activeTarget === target && this.tooltip?.textContent === text) return;
    this.pendingTarget = target;
    this.pendingText = text;
    this.showTimer = setTimeout(() => {
     const pending2 = this.pendingTarget;
     const label = this.pendingText;
     this.showTimer = null;
     this.pendingTarget = null;
     this.pendingText = null;
     if (pending2?.isConnected && label && !this.isMicroViewport()) this.show(pending2, label);
    }, SHOW_DELAY_MS);
   },
   cancelPendingShow() {
    if (this.showTimer !== null) {
     clearTimeout(this.showTimer);
     this.showTimer = null;
    }
    this.pendingTarget = null;
    this.pendingText = null;
   },
   describe(target, text) {
    const parent = target.parentElement;
    if (!parent) return;
    this.describedTarget = target;
    if (!this.descriptionNode) {
     this.descriptionNode = el("span", {
      id: TOOLTIP_DESCRIPTION_ID,
      className: "youtubetempo-sr-only"
     });
    }
    this.descriptionNode.textContent = text;
    if (this.descriptionNode.parentElement !== parent) {
     parent.appendChild(this.descriptionNode);
    }
    const existing = target.getAttribute("aria-describedby");
    const current = existing ? existing.split(/\s+/).filter(Boolean) : [];
    if (current.includes(TOOLTIP_DESCRIPTION_ID)) return;
    target.setAttribute("aria-describedby", [ ...current, TOOLTIP_DESCRIPTION_ID ].join(" "));
   },
   undescribe() {
    this.descriptionNode?.remove();
    const target = this.describedTarget;
    this.describedTarget = null;
    if (!target) return;
    const existing = target.getAttribute("aria-describedby");
    if (!existing) return;
    const remaining = existing.split(/\s+/).filter(id => id && id !== TOOLTIP_DESCRIPTION_ID);
    if (remaining.length) {
     target.setAttribute("aria-describedby", remaining.join(" "));
    } else {
     target.removeAttribute("aria-describedby");
    }
   },
   show(target, text) {
    if (!text || text.trim() === "") return;
    if (this.activeTarget === target && this.tooltip?.textContent === text) return;
    this.cancelPendingShow();
    if (this.describedTarget && this.describedTarget !== target) {
     this.undescribe();
    }
    this.activeTarget = target;
    this.ensureTooltip();
    if (this.tooltip) {
     this.tooltip.textContent = text;
     this.tooltip.classList.add("visible");
     this.describe(target, text);
     this.updatePosition(target);
    }
   },
   setText(target, text) {
    if (!text) {
     target.removeAttribute("title");
     target.removeAttribute("data-title");
     if (this.pendingTarget === target) this.cancelPendingShow();
     if (this.activeTarget === target) this.hide();
     return;
    }
    const hovered = !target.hasAttribute("title") && target.hasAttribute("data-title");
    target.setAttribute("data-title", text);
    if (!hovered) target.title = text;
    if (this.pendingTarget === target) this.pendingText = text;
    if (this.activeTarget === target) this.show(target, text);
   },
   hide() {
    this.cancelPendingShow();
    this.activeTarget = null;
    this.undescribe();
    if (this.tooltip) {
     this.tooltip.classList.remove("visible");
    }
   },
   dismissForBlur() {
    const active = this.activeTarget;
    const pending2 = this.pendingTarget;
    const muted = this.mutedHoverTarget;
    this.mutedHoverTarget = null;
    this.hide();
    releaseMutedTargets([ active, pending2, muted ], this.mutedTitleAncestors);
   },
   updatePosition(target) {
    if (!this.activeTarget || !this.tooltip) return;
    positionTooltipElement(this.tooltip, target);
   },
   pruneDisconnected() {
    for (const container of Array.from(this.registeredContainers)) {
     if (!container.isConnected) {
      this.unregister(container);
     }
    }
    if (this.activeTarget && !this.activeTarget.isConnected) {
     this.hide();
     this.restoreAncestorTitles();
    }
    if (this.pendingTarget && !this.pendingTarget.isConnected) {
     this.cancelPendingShow();
     this.restoreAncestorTitles();
    }
    if (this.mutedHoverTarget && !this.mutedHoverTarget.isConnected) {
     this.restoreElementTitle(this.mutedHoverTarget);
     this.mutedHoverTarget = null;
     this.restoreAncestorTitles();
    } else if (this.mutedTitleAncestors.some(ancestor => !ancestor.isConnected)) {
     this.restoreAncestorTitles();
    }
   },
   reset() {
    const muted = this.mutedHoverTarget;
    this.mutedHoverTarget = null;
    this.hide();
    this.tooltip?.remove();
    this.tooltip = null;
    this.activeTarget = null;
    this.descriptionNode = null;
    releaseMutedTargets([ muted ], this.mutedTitleAncestors);
    if (this.onMouseOver && this.onMouseOut && this.onFocusIn && this.onFocusOut) {
     const {onMouseOver, onMouseOut, onFocusIn, onFocusOut} = this.bindDelegates();
     for (const container of this.registeredContainers) {
      container.removeEventListener("mouseover", onMouseOver);
      container.removeEventListener("mouseout", onMouseOut);
      container.removeEventListener("focusin", onFocusIn);
      container.removeEventListener("focusout", onFocusOut);
      if (this.onViewportChange) {
       container.removeEventListener("scroll", this.onViewportChange, true);
      }
     }
    } else if (this.onViewportChange) {
     for (const container of this.registeredContainers) {
      container.removeEventListener("scroll", this.onViewportChange, true);
     }
    }
    if (this.viewportListenersAttached && this.onViewportChange && typeof window !== "undefined") {
     window.removeEventListener("scroll", this.onViewportChange, true);
     window.removeEventListener("resize", this.onViewportChange);
     if (this.onWindowBlur) {
      window.removeEventListener("blur", this.onWindowBlur);
     }
     this.viewportListenersAttached = false;
    }
    this.registeredContainers.clear();
   }
  };

  const SPEED_SCALE_STOPS = {
   slow: BRAND_THEME.speedScale.slow.map(({at, color}) => ({
    at,
    color
   })),
   fast: BRAND_THEME.speedScale.fast.map(({at, color}) => ({
    at,
    color
   }))
  };

  function hexToRgb(hex) {
   const value = parseInt(hex.replace(/#/, ""), 16);
   return [ value >> 16 & 255, value >> 8 & 255, value & 255 ];
  }

  function rgbToHsl(r, g, b) {
   const normalizedR = r / 255;
   const normalizedG = g / 255;
   const normalizedB = b / 255;
   const max = Math.max(normalizedR, normalizedG, normalizedB);
   const min = Math.min(normalizedR, normalizedG, normalizedB);
   let hue = 0;
   let saturation = 0;
   const lightness = (max + min) / 2;
   if (max !== min) {
    const delta = max - min;
    saturation = lightness > .5 ? delta / (2 - max - min) : delta / (max + min);
    switch (max) {
    case normalizedR:
     hue = (normalizedG - normalizedB) / delta + (normalizedG < normalizedB ? 6 : 0);
     break;

    case normalizedG:
     hue = (normalizedB - normalizedR) / delta + 2;
     break;

    case normalizedB:
     hue = (normalizedR - normalizedG) / delta + 4;
     break;
    }
    hue /= 6;
   }
   return [ hue * 360, saturation * 100, lightness * 100 ];
  }

  function hslToRgb(h, s, l) {
   const hue = h / 360;
   const saturation = s / 100;
   const lightness = l / 100;
   if (saturation === 0) {
    const channel = Math.round(lightness * 255);
    return [ channel, channel, channel ];
   }
   const hue2rgb = (p2, q2, t2) => {
    if (t2 < 0) t2 += 1;
    if (t2 > 1) t2 -= 1;
    if (t2 < 1 / 6) return p2 + (q2 - p2) * 6 * t2;
    if (t2 < 1 / 2) return q2;
    if (t2 < 2 / 3) return p2 + (q2 - p2) * (2 / 3 - t2) * 6;
    return p2;
   };
   const q = lightness < .5 ? lightness * (1 + saturation) : lightness + saturation - lightness * saturation;
   const p = 2 * lightness - q;
   const red = hue2rgb(p, q, hue + 1 / 3);
   const green = hue2rgb(p, q, hue);
   const blue = hue2rgb(p, q, hue - 1 / 3);
   return [ Math.round(red * 255), Math.round(green * 255), Math.round(blue * 255) ];
  }

  function clamp01$1(value) {
   return Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0;
  }

  function lerpUiColor(colorA, colorB, amount) {
   const clampedAmount = clamp01$1(amount);
   const [startRed, startGreen, startBlue] = hexToRgb(colorA);
   const [endRed, endGreen, endBlue] = hexToRgb(colorB);
   const [startHue, startSaturation, startLightness] = rgbToHsl(startRed, startGreen, startBlue);
   const [endHue, endSaturation, endLightness] = rgbToHsl(endRed, endGreen, endBlue);
   let hueDelta = endHue - startHue;
   if (hueDelta > 180) {
    hueDelta -= 360;
   } else if (hueDelta < -180) {
    hueDelta += 360;
   }
   const hue = (startHue + hueDelta * clampedAmount + 360) % 360;
   const saturation = startSaturation + (endSaturation - startSaturation) * clampedAmount;
   const lightness = startLightness + (endLightness - startLightness) * clampedAmount;
   const [rawRed, rawGreen, rawBlue] = hslToRgb(hue, saturation, lightness);
   const red = Math.max(0, Math.min(255, Math.round(rawRed)));
   const green = Math.max(0, Math.min(255, Math.round(rawGreen)));
   const blue = Math.max(0, Math.min(255, Math.round(rawBlue)));
   return `#${(1 << 24 | red << 16 | green << 8 | blue).toString(16).slice(1)}`;
  }

  function sampleSpeedScale(stops, amount, lerpColor) {
   const t2 = clamp01$1(amount);
   if (t2 <= 0) return stops[0].color;
   const lastIndex = stops.length - 1;
   if (t2 >= 1) return stops[lastIndex].color;
   for (let i = 0; i < lastIndex; i += 1) {
    const prev = stops[i];
    const next = stops[i + 1];
    if (t2 <= next.at) {
     const segmentSpan = next.at - prev.at;
     const localT = segmentSpan > 0 ? clamp01$1((t2 - prev.at) / segmentSpan) : 0;
     return lerpColor(prev.color, next.color, localT);
    }
   }
   return stops[lastIndex].color;
  }

  function getSpeedColorForConfig(speed, config, lerpColor = lerpUiColor) {
   if (config.isMonochromeIconsEnabled) return "#fff";
   if (!Number.isFinite(speed) || speed === 1) return HUES.brand;
   if (speed < 1) {
    const span = 1 - config.minSpeed;
    const amount2 = span > 0 ? clamp01$1((speed - config.minSpeed) / span) : 0;
    return sampleSpeedScale(SPEED_SCALE_STOPS.slow, amount2, lerpColor);
   }
   const amount = config.maxSpeed <= 1 || speed >= config.maxSpeed ? 1 : clamp01$1(Math.log(speed) / Math.log(config.maxSpeed));
   return sampleSpeedScale(SPEED_SCALE_STOPS.fast, amount, lerpColor);
  }

  function handleFocusTrap(e, container) {
   return UIUtils.handleFocusTrap(e, container);
  }

  const UIUtils = {
   lerpColor(colorA, colorB, amount) {
    return lerpUiColor(colorA, colorB, amount);
   },
   getSpeedColor(speed) {
    return getSpeedColorForConfig(speed, {
     isMonochromeIconsEnabled: interfaceConfig.isMonochromeIconsEnabled,
     minSpeed: playbackConfig.minSpeed,
     maxSpeed: playbackConfig.maxSpeed
    }, (colorA, colorB, amount) => this.lerpColor(colorA, colorB, amount));
   },
   formatTime(totalSeconds) {
    return formatDurationTime(totalSeconds);
   },
   handleFocusTrap(e, container) {
    trapFocusInContainer(e, container);
   }
  };

  const CSS_PREFIX_LEGACY = "youtubetempo";

  const CLASSES = {
   REMAINING_TIME: `${CSS_PREFIX_LEGACY}-remaining-time`,
   SETTINGS_WRAPPER: `${CSS_PREFIX_LEGACY}-settings-wrapper`,
   BUTTON: `${CSS_PREFIX_LEGACY}-button`,
   SLIDER: `${CSS_PREFIX_LEGACY}-slider`,
   SPEED_FRAME: `${CSS_PREFIX_LEGACY}-speed-frame-on`
  };

  const MONOCHROME_ROOT_CLASS = "youtubetempo-mono-ui";

  const COMPACT_ROOT_CLASS = "youtubetempo-compact-ui";

  const REDUCE_MOTION_ROOT_CLASS = "youtubetempo-reduce-motion";

  const HIGH_SPEED_PERF_ROOT_CLASS = "youtubetempo-perf-high-speed";

  const HIGH_SPEED_PERF_THRESHOLD = 2;

  const FX_STYLE_PRESETS = {
   lively: {
    motion: 1,
    shine: 1,
    speed: 1,
    entrance: "ytt-stagger-in",
    reveal: "ytt-row-reveal"
   },
   calm: {
    motion: 0,
    shine: 0,
    speed: .8,
    entrance: "none",
    reveal: "ytt-row-reveal"
   },
   off: {
    motion: 0,
    shine: 0,
    speed: 0,
    entrance: "none",
    reveal: "none"
   }
  };

  function resolveFxStyle(name) {
   return Object.prototype.hasOwnProperty.call(FX_STYLE_PRESETS, name) ? name : DEFAULTS.ICON_EFFECT_STYLE;
  }

  function applyFxStyle(name) {
   const {style, classList} = document.documentElement;
   const isHighSpeedPerfActive = classList.contains(HIGH_SPEED_PERF_ROOT_CLASS);
   const preset = FX_STYLE_PRESETS[interfaceConfig.isReduceMotionEnabled || isHighSpeedPerfActive ? "off" : resolveFxStyle(name)];
   style.setProperty("--ytt-fx-motion", String(preset.motion));
   style.setProperty("--ytt-fx-shine", String(preset.shine));
   style.setProperty("--ytt-fx-speed", String(preset.speed));
   style.setProperty("--ytt-fx-entrance", preset.entrance);
   style.setProperty("--ytt-fx-reveal", preset.reveal);
  }

  function syncHighSpeedPerformanceMode(playbackRate) {
   if (typeof document === "undefined") {
    return;
   }
   const active = systemConfig.isPerformanceModeEnabled && typeof playbackRate === "number" && Number.isFinite(playbackRate) && playbackRate >= HIGH_SPEED_PERF_THRESHOLD;
   const {classList} = document.documentElement;
   const wasActive = classList.contains(HIGH_SPEED_PERF_ROOT_CLASS);
   if (active === wasActive) {
    return;
   }
   classList.toggle(HIGH_SPEED_PERF_ROOT_CLASS, active);
   applyFxStyle(interfaceConfig.iconEffectStyle);
  }

  function applySettingsOpacity(percent) {
   const parsed = Number(percent);
   const solid = Math.max(5, Math.min(100, Number.isFinite(parsed) ? parsed : 85));
   document.documentElement.style.setProperty("--ytt-panel-alpha", String(solid / 100));
  }

  function applyCompactSettings(isCompact) {
   document.documentElement.classList.toggle(COMPACT_ROOT_CLASS, isCompact);
  }

  function applyReduceMotion(isReduced) {
   document.documentElement.classList.toggle(REDUCE_MOTION_ROOT_CLASS, isReduced);
   applyFxStyle(interfaceConfig.iconEffectStyle);
  }

  function notifyPlayerControlActivity(sourceEvent) {
   const host = state.activePlayerControls ?? state.playerContainer;
   if (!host || typeof MouseEvent !== "function") {
    return;
   }
   const mouse = sourceEvent;
   const clientX = typeof mouse?.clientX === "number" ? mouse.clientX : 0;
   const clientY = typeof mouse?.clientY === "number" ? mouse.clientY : 0;
   try {
    host.dispatchEvent(new MouseEvent("mousemove", {
     bubbles: true,
     cancelable: true,
     clientX,
     clientY
    }));
   } catch {}
  }

  const DIAL_CX = 480;

  const DIAL_CY = -480;

  const DIAL_R_OUT = 408;

  const DIAL_R_IN = 312;

  const TRACK_MIN_DEG = -130;

  const TRACK_MAX_DEG = 130;

  const IND_HALF_DEG = 28;

  const GAP_DEG = 20;

  const MAX_TRAVEL_DEG = 102;

  const TWEEN_DURATION_MS = 180;

  const dialAnimStates = new WeakMap;

  function clamp01(value) {
   return Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0;
  }

  function pt(deg, r) {
   const rad = deg * Math.PI / 180;
   return [ +(DIAL_CX + r * Math.sin(rad)).toFixed(2), +(DIAL_CY - r * Math.cos(rad)).toFixed(2) ];
  }

  function computeResetDialAngle(speed, defaultSpeed, minSpeed, maxSpeed) {
   if (!Number.isFinite(speed) || isSameSpeed(speed, defaultSpeed)) {
    return 0;
   }
   if (speed < defaultSpeed) {
    const span = Math.max(.01, defaultSpeed - minSpeed);
    return -MAX_TRAVEL_DEG * clamp01((defaultSpeed - speed) / span);
   }
   const ratio = Math.max(1.01, maxSpeed / Math.max(.01, defaultSpeed));
   return MAX_TRAVEL_DEG * clamp01(Math.log(speed / Math.max(.01, defaultSpeed)) / Math.log(ratio));
  }

  function buildFilledArcPath(startDeg, endDeg, rOut = DIAL_R_OUT, rIn = DIAL_R_IN) {
   const span = endDeg - startDeg;
   if (span < 2) {
    return "";
   }
   const rCap = (rOut - rIn) / 2;
   const [olx, oly] = pt(startDeg, rOut);
   const [orx, ory] = pt(endDeg, rOut);
   const [irx, iry] = pt(endDeg, rIn);
   const [ilx, ily] = pt(startDeg, rIn);
   const largeArc = span > 180 ? 1 : 0;
   return [ `M ${olx} ${oly}`, `A ${rOut} ${rOut} 0 ${largeArc} 1 ${orx} ${ory}`, `A ${rCap} ${rCap} 0 0 1 ${irx} ${iry}`, `A ${rIn} ${rIn} 0 ${largeArc} 0 ${ilx} ${ily}`, `A ${rCap} ${rCap} 0 0 1 ${olx} ${oly}`, "Z" ].join(" ");
  }

  function buildResetDialPaths(angleDeg) {
   const indStart = angleDeg - IND_HALF_DEG;
   const indEnd = angleDeg + IND_HALF_DEG;
   const leftEnd = Math.min(TRACK_MAX_DEG, indStart - GAP_DEG);
   const rightStart = Math.max(TRACK_MIN_DEG, indEnd + GAP_DEG);
   return {
    leftArc: buildFilledArcPath(TRACK_MIN_DEG, leftEnd),
    rightArc: buildFilledArcPath(rightStart, TRACK_MAX_DEG),
    indicatorArc: buildFilledArcPath(indStart, indEnd)
   };
  }

  function updateResetDial(button, speed, defaultSpeed, minSpeed, maxSpeed, animate = true) {
   const isAtDefault = isSameSpeed(speed, defaultSpeed);
   const targetAngle = computeResetDialAngle(speed, defaultSpeed, minSpeed, maxSpeed);
   button.classList.toggle("youtubetempo-reset-active", !isAtDefault);
   button.dataset.dialAngle = String(Math.round(targetAngle));
   const leftEl = button.querySelector(".ytt-reset-arc-left");
   const rightEl = button.querySelector(".ytt-reset-arc-right");
   const indEl = button.querySelector(".ytt-reset-indicator");
   if (!leftEl || !rightEl || !indEl) {
    return;
   }
   const prevState = dialAnimStates.get(button);
   if (prevState?.rafId != null && typeof cancelAnimationFrame === "function") {
    cancelAnimationFrame(prevState.rafId);
   }
   const applyAngle = deg => {
    const {leftArc, rightArc, indicatorArc} = buildResetDialPaths(deg);
    leftEl.setAttribute("d", leftArc);
    rightEl.setAttribute("d", rightArc);
    indEl.setAttribute("d", indicatorArc);
   };
   const motionReduced = typeof document !== "undefined" && document.documentElement?.style?.getPropertyValue("--ytt-fx-motion") === "0";
   if (!prevState || !animate || motionReduced || Math.abs(targetAngle - prevState.currentAngle) < .25 || typeof requestAnimationFrame !== "function" || !button.isConnected) {
    applyAngle(targetAngle);
    dialAnimStates.set(button, {
     currentAngle: targetAngle,
     rafId: null
    });
    return;
   }
   const startAngle = prevState.currentAngle;
   const delta = targetAngle - startAngle;
   const startTime = typeof performance !== "undefined" ? performance.now() : Date.now();
   const nextState = {
    currentAngle: startAngle,
    rafId: null
   };
   dialAnimStates.set(button, nextState);
   const step = now => {
    if (!button.isConnected) {
     nextState.rafId = null;
     return;
    }
    const elapsed = Math.max(0, now - startTime);
    const progress = clamp01(elapsed / TWEEN_DURATION_MS);
    const eased = 1 - (1 - progress) ** 3;
    const angle = startAngle + delta * eased;
    nextState.currentAngle = angle;
    applyAngle(angle);
    if (progress < 1) {
     nextState.rafId = requestAnimationFrame(step);
    } else {
     nextState.currentAngle = targetAngle;
     nextState.rafId = null;
     applyAngle(targetAngle);
    }
   };
   nextState.rafId = requestAnimationFrame(step);
  }

  const BEAM_RHYTHM = .75;

  const BEAM_TURN_MS = 900;

  const BEAM_SHORTEST_TURN_MS = 420;

  const BEAM_LONGEST_TURN_MS = 1300;

  const BEAM_SHORTEST_ARC_START = 74;

  const BEAM_LONGEST_ARC_START = 34;

  let governedReducedMotion = false;

  function applyReducedMotionDirective(reduced) {
   governedReducedMotion = reduced;
  }

  function isMotionOff() {
   return governedReducedMotion || document.documentElement.style.getPropertyValue("--ytt-fx-shine") === "0";
  }

  function getDefaultSpeed() {
   return playbackConfig.isFixedDefaultSpeedEnabled ? playbackConfig.fixedDefaultSpeedValue : 1;
  }

  function beamTurnMs(speed) {
   const pace = BEAM_TURN_MS / speed ** BEAM_RHYTHM;
   return Math.max(BEAM_SHORTEST_TURN_MS, Math.min(BEAM_LONGEST_TURN_MS, pace));
  }

  function beamArcStart(speed) {
   const reach = Math.min(1, Math.abs(Math.log2(speed)) / 3);
   return BEAM_SHORTEST_ARC_START - reach * (BEAM_SHORTEST_ARC_START - BEAM_LONGEST_ARC_START);
  }

  function playBeamTurn(indicator, speed, isFaster) {
   const beam = indicator.querySelector(".youtubetempo-speed-beam");
   const light = beam?.firstElementChild;
   if (!beam || typeof light?.animate !== "function" || isMotionOff()) {
    return;
   }
   light.getAnimations?.().forEach(animation => {
    animation.finished?.catch(() => void 0);
    animation.cancel();
   });
   beam.style.setProperty("--ytt-beam-arc-start", `${beamArcStart(speed).toFixed(1)}%`);
   beam.style.display = "block";
   const turn = isFaster ? 360 : -360;
   light.animate([ {
    opacity: 0,
    transform: "rotate(0deg)"
   }, {
    opacity: 1,
    offset: .12
   }, {
    opacity: 1,
    offset: .82
   }, {
    opacity: 0,
    transform: `rotate(${turn}deg)`
   } ], {
    duration: beamTurnMs(speed),
    easing: "linear"
   }).onfinish = () => {
    beam.style.display = "";
   };
  }

  function closeOnCentre(sheens) {
   sheens.forEach((sheen, index) => {
    const from = index === 0 ? -100 : 100;
    sheen.animate([ {
     opacity: 0,
     transform: `translateX(${from}%)`
    }, {
     opacity: .8,
     transform: `translateX(${from * .1}%)`,
     offset: .75
    }, {
     opacity: 0,
     transform: "translateX(0)"
    } ], {
     duration: TIMINGS.READOUT_GLIDE,
     easing: "ease-in"
    });
   });
  }

  function syncSpeedFrame(indicator, speed) {
   const isShown = playbackConfig.isSilenceSkipEnabled || !isSameSpeed(speed, getDefaultSpeed());
   indicator.classList.toggle(CLASSES.SPEED_FRAME, isShown);
   indicator.classList.toggle("youtubetempo-wave-on", interfaceConfig.isSilenceWaveEnabled);
  }

  function playReadoutEffect(indicator, effect) {
   const sheens = indicator.querySelectorAll(".youtubetempo-speed-sheen");
   const sheen = sheens[0];
   if (typeof sheen?.animate !== "function" || isMotionOff()) {
    return;
   }
   if (effect === "reset") {
    closeOnCentre(sheens);
    return;
   }
   const from = effect === "up" ? "-100%" : "100%";
   const to = effect === "up" ? "100%" : "-100%";
   sheen.animate([ {
    opacity: 0,
    transform: `translateX(${from})`
   }, {
    opacity: .7,
    offset: .4
   }, {
    opacity: 0,
    transform: `translateX(${to})`
   } ], {
    duration: TIMINGS.READOUT_GLIDE,
    easing: "ease-in-out"
   });
  }

  function refreshSpeedFrame() {
   if (state.speedIndicatorElement) {
    syncSpeedFrame(state.speedIndicatorElement, state.currentVideoElement?.playbackRate ?? 1);
   }
  }

  function rollReadout(indicator, isFaster) {
   const digits = indicator.querySelector(".youtubetempo-speed-digits") ?? indicator.querySelector(".youtubetempo-speed-text");
   if (isMotionOff()) {
    return;
   }
   digits?.animate?.([ {
    opacity: .2,
    transform: `translateY(${isFaster ? "" : "-"}0.55em)`
   }, {
    opacity: 1,
    transform: "translateY(0)"
   } ], {
    duration: TIMINGS.READOUT_ROLL,
    easing: "cubic-bezier(0.2, 0, 0, 1)"
   });
  }

  function shakeReadout() {
   if (isMotionOff()) {
    return;
   }
   state.speedIndicatorElement?.animate?.([ {
    transform: "translateX(0)"
   }, {
    transform: "translateX(-3px)"
   }, {
    transform: "translateX(3px)"
   }, {
    transform: "translateX(-2px)"
   }, {
    transform: "translateX(0)"
   } ], {
    duration: TIMINGS.READOUT_LIMIT,
    easing: "ease-out"
   });
  }

  const SVG_NS$1 = "http://www.w3.org/2000/svg";

  const getSpeedColor$1 = speed => UIUtils.getSpeedColor(speed);

  function createSpeedDigits(initialText) {
   const digits = document.createElement("span");
   digits.className = "youtubetempo-speed-digits";
   const textNode = document.createTextNode(initialText);
   digits.appendChild(textNode);
   return {
    digits,
    textNode
   };
  }

  function createSpeedUnit() {
   const unit = document.createElement("span");
   unit.className = "youtubetempo-speed-unit";
   const svg = document.createElementNS(SVG_NS$1, "svg");
   svg.setAttribute("class", "youtubetempo-speed-unit-glyph");
   svg.setAttribute("viewBox", "0 0 12 12");
   svg.setAttribute("aria-hidden", "true");
   svg.setAttribute("focusable", "false");
   const path = document.createElementNS(SVG_NS$1, "path");
   path.setAttribute("d", "M2.5 2.5L9.5 9.5M9.5 2.5L2.5 9.5");
   path.setAttribute("fill", "none");
   path.setAttribute("stroke", "currentColor");
   path.setAttribute("stroke-width", "2.1");
   path.setAttribute("stroke-linecap", "round");
   svg.appendChild(path);
   const srText = document.createElement("span");
   srText.className = "youtubetempo-sr-only";
   srText.textContent = "x";
   unit.append(svg, srText);
   return unit;
  }

  function updateSpeedIndicator(speed, updateSlider2, label = null) {
   syncHighSpeedPerformanceMode(speed);
   if (!state.speedIndicatorElement) {
    return;
   }
   const displaySpeed = Number(speed).toFixed(2);
   const memoKey = [ displaySpeed, label ?? "", interfaceConfig.useSliderMode, interfaceConfig.isMonochromeIconsEnabled, systemConfig.isPerformanceModeEnabled, playbackConfig.minSpeed, playbackConfig.maxSpeed, playbackConfig.speedStep, playbackConfig.isFixedDefaultSpeedEnabled, playbackConfig.fixedDefaultSpeedValue, state.isMusicSpeedActive, state.lastSpeedBeforeReset ?? "" ].join("|");
   if (state.lastRenderedSpeed === memoKey) {
    return;
   }
   state.lastRenderedSpeed = memoKey;
   const text = label ? `${label} ${displaySpeed} ` : `${displaySpeed} `;
   if (!state.speedTextNode) {
    const span = state.speedIndicatorElement.querySelector(".youtubetempo-speed-text");
    if (span) {
     span.replaceChildren();
     const {digits, textNode} = createSpeedDigits("");
     state.speedTextNode = textNode;
     span.append(digits, createSpeedUnit());
    }
   }
   if (state.speedTextNode) {
    state.speedTextNode.textContent = text;
   } else {
    const span = document.createElement("span");
    span.className = "youtubetempo-speed-text";
    span.setAttribute("aria-live", "polite");
    span.setAttribute("aria-atomic", "true");
    const {digits, textNode} = createSpeedDigits(text);
    state.speedTextNode = textNode;
    span.append(digits, createSpeedUnit());
    state.speedIndicatorElement.appendChild(span);
   }
   const color = getSpeedColor$1(parseFloat(displaySpeed));
   state.speedIndicatorElement.style.color = color;
   state.speedIndicatorElement.querySelector(".youtubetempo-speed-text")?.setAttribute("aria-live", state.isSpeedChangeTransient ? "off" : "polite");
   const speedChanged = state.lastDisplayedSpeed !== displaySpeed;
   if (speedChanged) {
    const previousSpeed = state.lastDisplayedSpeed;
    state.lastDisplayedSpeed = displaySpeed;
    syncSpeedFrame(state.speedIndicatorElement, parseFloat(displaySpeed));
    if (previousSpeed !== null && !state.isSpeedChangeTransient) {
     const speedNow = parseFloat(displaySpeed);
     const isFaster = speedNow > parseFloat(previousSpeed);
     rollReadout(state.speedIndicatorElement, isFaster);
     const isReset = isSameSpeed(speedNow, getDefaultSpeed());
     playReadoutEffect(state.speedIndicatorElement, isReset ? "reset" : isFaster ? "up" : "down");
     if (!isReset) {
      playBeamTurn(state.speedIndicatorElement, speedNow, isFaster);
     }
    }
   }
   if (state.sliderElement) {
    state.sliderElement.style.setProperty("--thumb-color", color);
   }
   const defaultSpeed = playbackConfig.isFixedDefaultSpeedEnabled ? playbackConfig.fixedDefaultSpeedValue : 1;
   const isAtDefault = isSameSpeed(parseFloat(displaySpeed), defaultSpeed);
   if (state.resetButtonElement) {
    const canAnimate = !state.isSpeedChangeTransient && !interfaceConfig.isReduceMotionEnabled && !systemConfig.isPerformanceModeEnabled;
    updateResetDial(state.resetButtonElement, parseFloat(displaySpeed), defaultSpeed, playbackConfig.minSpeed, playbackConfig.maxSpeed, canAnimate);
   }
   syncSpeedIndicatorTooltip();
   let tooltipText = t("UI.TOOLTIP_RESET");
   if (isAtDefault && state.lastSpeedBeforeReset != null) {
    tooltipText = t("UI.TOOLTIP_RETURN", {
     speed: state.lastSpeedBeforeReset.toFixed(2)
    });
   }
   if (state.resetButtonElement) {
    TooltipManager.setText(state.resetButtonElement, tooltipText);
   }
   if (state.sliderElement) {
    TooltipManager.setText(state.sliderElement, t("UI.TOOLTIP_SLIDER_DOUBLE_CLICK", {
     action: tooltipText
    }));
   }
   updateStepTooltips(parseFloat(displaySpeed));
   if (interfaceConfig.useSliderMode) {
    updateSlider2(parseFloat(displaySpeed));
   }
  }

  function syncSpeedIndicatorTooltip() {
   const indicator = state.speedIndicatorElement;
   if (!indicator || indicator.tagName !== "BUTTON" || indicator.classList.contains("youtubetempo-ad-playing")) {
    return;
   }
   const baseText = t("UI.TOOLTIP_SPEED_SETTINGS");
   const text = state.isMusicSpeedActive ? `${t("NOTIFICATIONS.MUSIC_SPEED")} • ${baseText}` : baseText;
   TooltipManager.setText(indicator, text);
  }

  function updateStepTooltips(speed) {
   const {speedStep, minSpeed, maxSpeed} = playbackConfig;
   const steps = [ {
    selector: ".youtubetempo-faster",
    action: t("UI.TOOLTIP_FASTER"),
    target: speed + speedStep,
    atLimit: speed >= maxSpeed,
    limitText: t("UI.TOOLTIP_MAX_REACHED")
   }, {
    selector: ".youtubetempo-slower",
    action: t("UI.TOOLTIP_SLOWER"),
    target: speed - speedStep,
    atLimit: speed <= minSpeed,
    limitText: t("UI.TOOLTIP_MIN_REACHED")
   } ];
   const controlsRoot = state.activePlayerControls ?? document;
   for (const {selector, action, target, atLimit, limitText} of steps) {
    const button = controlsRoot.querySelector(selector);
    if (!button) {
     continue;
    }
    const landing = Math.max(minSpeed, Math.min(maxSpeed, target)).toFixed(2);
    const text = atLimit ? limitText : t("UI.TOOLTIP_STEP_TO", {
     action,
     speed: landing
    });
    TooltipManager.setText(button, text);
   }
  }

  function handleSharedWheelAction(e) {
   if (!interfaceConfig.isButtonWheelEnabled || e.deltaY === 0) {
    return;
   }
   e.preventDefault();
   e.stopPropagation();
   e.stopImmediatePropagation();
   notifyPlayerControlActivity(e);
   const step = playbackConfig.speedStep;
   const delta = e.deltaY < 0 ? step : -step;
   const soundType = delta > 0 ? "faster" : "slower";
   getCoreBridge().changeSpeed(delta, soundType);
   if (!state.sliderElement) {
    const btnClass = delta > 0 ? ".youtubetempo-faster" : ".youtubetempo-slower";
    const btn = (state.activePlayerControls ?? document).querySelector(btnClass);
    if (btn) {
     btn.classList.add("youtubetempo-button-active");
     setTimeout(() => btn.classList.remove("youtubetempo-button-active"), TIMINGS.SPEED_BUTTON_RESET);
    }
   }
  }

  const AD_INDICATOR_CLASS = "youtubetempo-ad-playing";

  let advertShowing = false;

  let shownFor = null;

  function syncAdIndicator() {
   if (typeof document === "undefined" || !state.currentVideoElement) {
    return;
   }
   const isAd = isAdPlaying();
   if (isAd !== advertShowing) {
    advertShowing = isAd;
    const core = tryGetCoreBridge();
    if (isAd) {
     core?.onAdvertStart?.();
     playAdvertAtNormalRate(state.currentVideoElement);
    } else {
     if (core?.resumeAfterAdvert) core.resumeAfterAdvert(); else reassertEffectiveSpeed();
    }
   }
   const indicator = state.speedIndicatorElement;
   if (!indicator || isAd === (shownFor === indicator)) {
    return;
   }
   shownFor = isAd ? indicator : null;
   indicator.classList.toggle(AD_INDICATOR_CLASS, isAd);
   if (indicator.tagName === "BUTTON") {
    if (isAd) {
     TooltipManager.setText(indicator, t("UI.TOOLTIP_SPEED_DURING_AD"));
    } else {
     syncSpeedIndicatorTooltip();
    }
   }
  }

  function resetAdIndicator() {
   advertShowing = false;
   shownFor = null;
  }

  const MIN_LAG_TO_SPEED_UP = 10;

  const MIN_BUFFER_AHEAD = 5;

  function playerShowsLive(video) {
   if (typeof video.closest !== "function") return false;
   return video.closest(YOUTUBE_CONTRACT.DOM.PLAYER_HTML5_SELECTOR)?.matches(CONFIG.selectors.liveIndicator) === true;
  }

  function isLive(video) {
   return video.duration === Infinity || getVideoData()?.isLive === true || playerShowsLive(video);
  }

  function bufferedAhead(video) {
   const {buffered, currentTime} = video;
   for (let index = 0; index < buffered.length; index += 1) {
    if (buffered.start(index) <= currentTime + .5 && currentTime <= buffered.end(index)) {
     return buffered.end(index) - currentTime;
    }
   }
   return 0;
  }

  function getLiveLag(video) {
   return isLive(video) ? getLiveHeadLag() : null;
  }

  function isAtLiveEdge(video) {
   if (!isLive(video)) {
    return false;
   }
   const lag = getLiveLag(video);
   return lag === null ? bufferedAhead(video) < MIN_BUFFER_AHEAD : lag < MIN_LAG_TO_SPEED_UP;
  }

  const BUCKETS = 300;

  const TRAIL_HEIGHT = 3;

  const MAX_LIVE_SEGMENTS = 600;

  let videoKey = "";

  let rates = new Float32Array(BUCKETS);

  let lastTime = null;

  let lastTimelineTime = null;

  let lastRecordedRate = null;

  let liveSegments = [];

  let liveWindow = null;

  let canvas = null;

  function clampBucket(index) {
   return Math.max(0, Math.min(BUCKETS - 1, index));
  }

  function hasSlidingSeekableWindow(video) {
   try {
    const seekable = video.seekable;
    if (!seekable || seekable.length === 0) {
     return false;
    }
    const start = seekable.start(0);
    return Number.isFinite(start) && start > 1;
   } catch {
    return false;
   }
  }

  function isLiveTimeline(video) {
   if (video.duration === Infinity || getVideoData()?.isLive === true || playerShowsLive(video)) {
    return true;
   }
   if (typeof video.closest === "function") {
    const player = video.closest(YOUTUBE_CONTRACT.DOM.PLAYER_HTML5_SELECTOR);
    if (player?.querySelector(`${SELECTORS.LIVE_INDICATOR}, ${SELECTORS.LIVE_BADGE}`)) {
     return true;
    }
   }
   return hasSlidingSeekableWindow(video);
  }

  function clearLiveTrailState() {
   liveSegments = [];
   liveWindow = null;
   lastTimelineTime = null;
  }

  function resolveProgressBar() {
   const playerMatch = (state.playerContainer ?? document).querySelector(PLAYER_BAR_MARKERS.PROGRESS_CONTAINER);
   if (playerMatch) {
    return playerMatch;
   }
   const embedControls = state.activePlayerControls?.closest(YOUTUBE_CONTRACT.DOM.EMBED.CONTROLS_HOST_SELECTOR) ?? document.getElementById(YOUTUBE_CONTRACT.DOM.EMBED.CONTROLS_HOST_ID);
   return (embedControls ?? document).querySelector(PLAYER_BAR_MARKERS.NEW_GEN_PROGRESS_CONTAINER);
  }

  function readProgressBarWindow(bar) {
   const slider = bar?.matches?.(SELECTORS.PROGRESS_BAR) ? bar : bar?.querySelector(SELECTORS.PROGRESS_BAR) ?? null;
   if (!slider || slider.hasAttribute("disabled")) {
    return null;
   }
   const rawMin = slider.getAttribute("aria-valuemin");
   const rawMax = slider.getAttribute("aria-valuemax");
   const rawNow = slider.getAttribute("aria-valuenow");
   if (rawMin === null || rawMax === null || rawNow === null) {
    return null;
   }
   const start = Number(rawMin);
   const end = Number(rawMax);
   const now = Number(rawNow);
   if (!Number.isFinite(start) || !Number.isFinite(end) || !Number.isFinite(now) || end <= start) {
    return null;
   }
   return {
    start,
    end,
    now: Math.min(end, Math.max(start, now))
   };
  }

  function pruneLiveSegments(windowStart) {
   if (liveSegments.length === 0) {
    return;
   }
   liveSegments = liveSegments.filter(seg => seg.end >= windowStart);
   if (liveSegments.length > MAX_LIVE_SEGMENTS) {
    liveSegments = liveSegments.slice(liveSegments.length - MAX_LIVE_SEGMENTS);
   }
  }

  function appendLiveSegment(start, end, rate) {
   const segStart = Math.min(start, end);
   const segEnd = Math.max(start, end);
   const prev = liveSegments[liveSegments.length - 1];
   if (prev && prev.rate === rate && segStart <= prev.end + 2) {
    prev.start = Math.min(prev.start, segStart);
    prev.end = Math.max(prev.end, segEnd);
    return;
   }
   liveSegments.push({
    start: segStart,
    end: segEnd,
    rate
   });
  }

  function projectLiveSegments(windowStart, windowEnd) {
   const next = new Float32Array(BUCKETS);
   const span = windowEnd - windowStart;
   if (span > 0) {
    for (const seg of liveSegments) {
     if (seg.end < windowStart || seg.start > windowEnd) {
      continue;
     }
     const first = clampBucket(Math.floor((seg.start - windowStart) / span * BUCKETS));
     const last = clampBucket(Math.floor((seg.end - windowStart) / span * BUCKETS));
     for (let index = first; index <= last; index += 1) {
      next[index] = seg.rate;
     }
    }
   }
   let isChanged = false;
   for (let index = 0; index < BUCKETS; index += 1) {
    if (rates[index] !== next[index]) {
     isChanged = true;
     rates[index] = next[index];
    }
   }
   return isChanged;
  }

  function paintBucket(context, index, rate) {
   context.fillStyle = getSpeedColorForConfig(rate, {
    isMonochromeIconsEnabled: false,
    minSpeed: playbackConfig.minSpeed,
    maxSpeed: playbackConfig.maxSpeed
   });
   context.fillRect(index, 0, 1, TRAIL_HEIGHT);
  }

  function syncWatchKey() {
   const key = getWatchKey();
   if (key !== videoKey) {
    videoKey = key;
    rates = new Float32Array(BUCKETS);
    lastTime = null;
    lastRecordedRate = null;
    clearLiveTrailState();
    canvas?.getContext("2d")?.clearRect(0, 0, BUCKETS, TRAIL_HEIGHT);
   }
  }

  function draw() {
   if (isShortsPage()) {
    resetSpeedTrailElement();
    return;
   }
   syncWatchKey();
   const bar = resolveProgressBar();
   if (!bar) {
    return;
   }
   if (liveWindow && liveSegments.length > 0) {
    const fresh = readProgressBarWindow(bar);
    if (fresh) {
     liveWindow = {
      start: fresh.start,
      end: fresh.end
     };
     pruneLiveSegments(fresh.start);
     projectLiveSegments(fresh.start, fresh.end);
    }
   }
   if (!canvas) {
    canvas = el("canvas", {
     className: "youtubetempo-speed-trail"
    });
    canvas.width = BUCKETS;
    canvas.height = TRAIL_HEIGHT;
   }
   if (canvas.parentElement !== bar) {
    bar.prepend(canvas);
   }
   const context = canvas.getContext("2d");
   if (!context) {
    return;
   }
   context.clearRect(0, 0, BUCKETS, TRAIL_HEIGHT);
   rates.forEach((rate, index) => {
    if (rate > 0) {
     paintBucket(context, index, rate);
    }
   });
  }

  function recordLiveSpeedTrail(video, elapsedWallSeconds, barWindow) {
   if (!barWindow) {
    rates = new Float32Array(BUCKETS);
    lastTime = null;
    lastRecordedRate = null;
    clearLiveTrailState();
    resetSpeedTrailElement();
    return;
   }
   const {currentTime, playbackRate} = video;
   const jumpedVideo = lastTime !== null && currentTime < lastTime;
   const jumpedBar = lastTimelineTime !== null && barWindow.now < lastTimelineTime;
   if (state.isSeeking || jumpedVideo || jumpedBar) {
    lastTime = currentTime;
    lastTimelineTime = barWindow.now;
    lastRecordedRate = null;
    if (liveSegments.length > 0) {
     pruneLiveSegments(barWindow.start);
     if (projectLiveSegments(barWindow.start, barWindow.end) || !canvas?.isConnected) {
      draw();
     }
    }
    return;
   }
   const segStart = lastTimelineTime ?? barWindow.now;
   const value = isSameSpeed(playbackRate, getDefaultSpeed()) ? 0 : playbackRate;
   let recordRate = value;
   const isBackgroundTick = elapsedWallSeconds !== void 0 && Number.isFinite(elapsedWallSeconds);
   if (isBackgroundTick && lastTimelineTime !== null) {
    const videoTimeGap = barWindow.now - lastTimelineTime;
    const maxPlayedGap = computeMaxPlayedGap(playbackRate, elapsedWallSeconds);
    if (videoTimeGap >= maxPlayedGap) {
     recordRate = lastRecordedRate ?? value;
    }
   }
   appendLiveSegment(segStart, barWindow.now, recordRate);
   pruneLiveSegments(barWindow.start);
   lastRecordedRate = value;
   lastTime = currentTime;
   lastTimelineTime = barWindow.now;
   const isChanged = projectLiveSegments(barWindow.start, barWindow.end);
   if (isChanged || !canvas?.isConnected && rates.some(rate => rate > 0)) {
    draw();
   }
  }

  function computeMaxPlayedGap(playbackRate, elapsedWallSeconds) {
   const gapMultiplier = elapsedWallSeconds !== void 0 && Number.isFinite(elapsedWallSeconds) ? Math.max(2.5, elapsedWallSeconds * 1.5) : 2.5;
   return Math.max(10, playbackRate * gapMultiplier);
  }

  function recordSpeedTrail(video, elapsedWallSeconds) {
   if (isShortsPage()) {
    resetSpeedTrailElement();
    return;
   }
   syncWatchKey();
   const barWindow = readProgressBarWindow(resolveProgressBar());
   if (isLiveTimeline(video) || barWindow !== null && barWindow.start > 1) {
    recordLiveSpeedTrail(video, elapsedWallSeconds, barWindow);
    return;
   }
   liveWindow = null;
   const {duration, currentTime, playbackRate} = video;
   if (!isFinite(duration) || duration <= 0) {
    return;
   }
   const isBackgroundTick = elapsedWallSeconds !== void 0 && Number.isFinite(elapsedWallSeconds);
   let jumped = false;
   if (isBackgroundTick) {
    jumped = lastTime !== null && currentTime < lastTime;
   } else {
    const maxPlayedGap = computeMaxPlayedGap(playbackRate, elapsedWallSeconds);
    jumped = lastTime !== null && (currentTime < lastTime || currentTime - lastTime >= maxPlayedGap);
   }
   if (state.isSeeking || jumped) {
    lastTime = currentTime;
    lastRecordedRate = null;
    return;
   }
   const start = lastTime ?? currentTime;
   const first = clampBucket(Math.floor(start / duration * BUCKETS));
   const last = clampBucket(Math.floor(currentTime / duration * BUCKETS));
   const currentValue = isSameSpeed(playbackRate, getDefaultSpeed()) ? 0 : playbackRate;
   const fillRate = lastRecordedRate !== null ? lastRecordedRate : currentValue;
   lastRecordedRate = currentValue;
   let isChanged = false;
   for (let index = first; index <= last; index += 1) {
    isChanged ||= rates[index] !== fillRate;
    rates[index] = fillRate;
   }
   lastTime = currentTime;
   if (isChanged || !canvas?.isConnected && rates.some(rate => rate > 0)) {
    draw();
   }
  }

  function notifySpeedTrailSeek() {
   lastTime = null;
   lastTimelineTime = null;
   lastRecordedRate = null;
  }

  function syncSpeedTrail() {
   const isLiveNoDvr = state.currentVideoElement !== null && isLiveTimeline(state.currentVideoElement) && readProgressBarWindow(resolveProgressBar()) === null;
   if (isShortsPage() || !interfaceConfig.isSpeedTrailEnabled || isLiveNoDvr) {
    canvas?.remove();
   } else if (state.currentVideoElement) {
    draw();
   }
  }

  function resetSpeedTrailElement() {
   canvas?.remove();
   canvas = null;
  }

  const _svg = (d, a = "") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor"${a}><path d="${d}"/></svg>`;

  const _svgRaw = (s, a = "") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor"${a}>${s}</svg>`;

  const GEAR_ICON = _svg("M413-66q-16 0-29-10-13-10-14-26l-15-95q-16-5-34-16-18-11-32-21l-85 40q-16 7-32 2-16-5-25-20l-66-119q-9-14-5-30 4-16 17-26l79-59q-1-7-2-17t0-17q0-7 1-17t2-17L93-573q-14-10-18-26-3-16 6-31l66-119q8-14 24-19 16-5 32 1l87 40q13-10 31-20 18-10 34-15l15-95q2-17 14-27 12-10 29-10h134q16 0 29 10 13 10 14 27l15 95q16 6 34 16 19 10 31 21l85-40q16-7 31-1 16 5 24 19l68 119q9 15 5 31t-18 26l-80 56q1 8 2 18 1 10 1 18 0 8-1 18-1 9-2 18l80 57q14 9 18 26 4 16-5 31l-67 119q-9 15-25 20-16 5-32-2l-87-40q-13 11-31 22-18 11-34 16l-15 95q-2 16-14 26-12 10-29 10H413ZM479-350q54 0 92-38t38-92q0-54-38-92t-92-38q-54 0-92 38t-38 92q0 54 38 92t92 38Z");

  const WAVEFORM_ICON = _svg("M274-266v-428q0-15 11-26 11-11 26-11 16 0 26 11 10 11 10 26v428q0 16-11 26-11 11-26 11t-26-11q-10-11-10-26Zm170 164v-756q0-16 11-26 11-11 26-11 15 0 26 11 10 11 10 26v756q0 16-11 26-11 10-26 10-15 0-26-10-10-10-10-26ZM106-431V-530q0-16 11-26 11-10 26-10 15 0 26 11 10 11 10 26V-430q0 16-11 26-11 10-26 10-15 0-26-11-10-11-10-26Zm506 165v-428q0-15 11-26 11-11 26-11t26 11q10 11 10 26v428q0 16-10 26-10 11-26 11t-26-11q-10-11-10-26Zm169-165V-530q0-16 11-26 11-10 26-10 16 0 26 11 10 11 10 26V-430q0 16-11 26-11 10-26 10t-26-11q-10-11-10-26Z");

  const ICONS = {
   logo: buildBrandLogoSvg(),
   gear: GEAR_ICON,
   lightning: _svg("M348-344H215q-24 0-36-21-11-21 3-41l359-519q9-13 23-17 14-4 27 1 14 5 22 18 8 13 6 28l-40 319h166q25 0 36 23 11 23-5 42L384-39q-9 12-23 15-14 3-27-3-13-6-20-18-7-12-5-28l39-272Z"),
   speakerHigh: _svg("M791-481q0-93-52-168-52-75-137-110-13-5-18-17-5-12 1-25 6-13 19-18 13-5 27 1 102 43 164 134 62 91 62 203t-62 203q-62 91-164 134-14 6-27 1-13-5-19-18-6-13-1-25 5-12 18-18 84-35 137-109Q791-388 791-481ZM271-346H143q-18 0-29-11-11-11-11-28v-189q0-17 11-29 11-12 29-12h128l152-152q19-19 43-9 25 10 25 36v518q0 27-25 37-25 10-43-9L271-346ZM678-480q0 53-27 95-27 43-76 66-9 5-16-1-7-6-7-15v-291q0-10 7-15 7-5 16-1 49 23 76 67 27 44 27 95Z"),
   wrench: _svg("M348-360q-103 0-174-72-72-72-72-173 0-20 4-37 4-17 10-38 4-9 11-14 7-5 16-7 8-2 17 0 8 2 16 9L284-583l92-86-115-115q-7-7-9-16-2-8 0-17 2-8 7-15t14-10q20-7 37-11 18-4 38-4 104 0 177 73 73 73 73 178 0 23-4 45-4 22-12 45l228 228q31 31 30 73-1 43-32 72-30 28-71 27-41 0-70-30L437-376q-22 7-43 12-21 4-47 4Z"),
   cpu: _svg("M377-417v-126q0-17 11-28T417-582h126q17 0 28 11T582-542v126q0 17-11 28T542-377H417q-17 0-28-11T377-417Zm-27 284v-53h-85q-33 0-56-23-23-23-23-56v-85h-53q-14 0-24-10-10-10-10-24 0-14 10-23t24-9h53v-131h-53q-14 0-24-10-10-10-10-24 0-14 10-23t24-9h53v-85q0-33 23-56 23-24 56-24h85v-49q0-14 10-24 10-9 24-9 14 0 23 10 9 10 9 24v49h131v-49q0-14 10-24 10-9 24-9 14 0 23 10 9 10 9 24v49h85q33 0 56 24 24 24 24 56v85h49q14 0 24 9 9 9 9 23 0 14-10 24-10 10-24 10H779v131h49q14 0 24 9 9 9 9 23 0 14-10 24-10 10-24 10H779v85q0 33-24 56-24 23-56 23h-85v53q0 14-9 24-9 10-23 10-14 0-24-10t-10-24v-53H417v53q0 14-9 24-9 10-23 10-14 0-24-10t-10-24Zm349-132v-434H265v434h434Z"),
   slower: _svgRaw('<path class="ytt-glyph-a" d="M 365 -703 A 44 44 0 0 1 427 -641 L 266 -480 L 427 -319 A 44 44 0 0 1 365 -257 L 173 -449 A 44 44 0 0 1 173 -511 Z"/><path class="ytt-glyph-b" d="M 732 -671 A 46 46 0 0 1 804 -633 L 804 -327 A 46 46 0 0 1 732 -289 L 506 -442 A 46 46 0 0 1 506 -518 L 732 -671 Z"/>'),
   reset: _svgRaw('<path class="ytt-reset-arc-left" d="M 167 -218 A 408 408 0 0 1 177 -753 A 48 48 0 0 1 248 -689 A 312 312 0 0 0 241 -279 A 48 48 0 0 1 167 -218 Z"/><path class="ytt-reset-arc-right" d="M 783 -753 A 408 408 0 0 1 793 -218 A 48 48 0 0 1 719 -279 A 312 312 0 0 0 712 -689 A 48 48 0 0 1 783 -753 Z"/><path class="ytt-reset-indicator" d="M 288 -840 A 408 408 0 0 1 672 -840 A 48 48 0 0 1 626 -755 A 312 312 0 0 0 334 -755 A 48 48 0 0 1 288 -840 Z"/><path class="ytt-reset-dot" d="M 348 -480 A 132 132 0 1 0 612 -480 A 132 132 0 1 0 348 -480 Z"/>'),
   faster: _svgRaw('<path class="ytt-glyph-a" d="M 156 -633 A 46 46 0 0 1 228 -671 L 454 -518 A 46 46 0 0 1 454 -442 L 228 -289 A 46 46 0 0 1 156 -327 L 156 -633 Z"/><path class="ytt-glyph-b" d="M 533 -641 A 44 44 0 0 1 595 -703 L 787 -511 A 44 44 0 0 1 787 -449 L 595 -257 A 44 44 0 0 1 533 -319 L 694 -480 Z"/>'),
   settingsResetIcon: _svg("M406-115q-112-24-186-115t-74-209q0-68 28-130 28-62 80-105 10-12 27-11 17 0 29 12 11 11 11 27 0 16-13 28-39 33-60 81-22 47-22 99 0 90 55 157 55 67 139 87 14 4 23 16 9 11 9 25 0 20-14 32-14 11-31 7Zm151 0q-18 5-32-7Q511-133 511-153q0-13 9-25 9-12 23-16 85-20 139-87 54-67 54-157 0-104-71-177-71-74-175-77h-22l40 40q9 9 9 23t-9 23q-10 10-25 10-14 0-24-10L358-707q-6-6-9-13-3-7-3-15 0-8 3-15 3-7 9-13l102-103q9-9 24-9 14 0 25 9 9 10 9 25 0 14-9 24l-46 45h22q139 0 235 98 96 98 96 236 0 119-74 209Q669-139 557-115Z"),
   chevron: _svg("M465-350q-7-3-13-9L254-556q-12-12-11-28t12-28q12-12 28-12t28 12L480-444l169-169q12-12 28-11t28 12q12 12 12 28t-12 28L508-359q-6 6-13 9-7 3-15 3-8 0-15-3Z"),
   github: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
   socialX: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>',
   help: _svg("M586-658q0-44-29-70-29-26-75-26-29 0-53 12-24 12-42 36-17 20-41 24-24 4-43-8-22-13-25-35-3-21 13-44 33-46 82-71 49-24 109-24 99 0 159 56 60 56 60 147 0 48-23 94-23 46-72 95-27 27-40 46-12 19-18 42-8 23-26 37-18 14-38 14-23 0-40-15t-17-37q0-37 20-73 20-36 58-67 43-35 61-67 19-31 19-65ZM483-64q-34 0-59-24-24-24-24-59t24-58q24-24 59-24t59 24q24 24 24 59t-24 58q-24 24-59 24Z"),
   close: _svg("M480-424 277-221q-12 12-28 12t-28-12q-12-12-12-28t12-28L424-480 221-683q-12-12-12-28t12-28q12-12 28-12t28 12L480-536l203-203q12-12 28-12t28 12q12 12 12 28t-12 28L536-480l203 203q12 12 12 28t-12 28q-12 12-28 12t-28-12L480-424Z"),
   rocketLaunch: _svg("M254-472q29-74 70-140 41-66 93-126l-79-15q-25-5-49 3-24 7-42 25L116-592q-15 15-11 35 4 20 23 29l126 56Zm605-416q-110-5-209 39-99 44-178 122-53 53-93 112-40 59-67 127-6 13-5 26 1 13 11 24l134 134q10 10 24 11 13 1 26-6 68-26 127-67 59-41 112-94 78-78 123-177 45-99 39-209-1-8-4-15-3-7-9-14-6-6-14-9-7-3-16-4Zm-277 252q0-28 19-47 19-19 47-19 28 0 47 19 19 19 19 47t-19 47q-19 19-47 19-28 0-47-19-19-19-19-47Zm-95 394 55 127q8 20 29 23 21 3 36-12l132-132q18-17 25-41 7-24 3-49l-15-79Q692-353 626-312q-66 41-139 70Zm-342-76q39-39 94-39 55 0 95 39 39 40 39 95 0 55-39 94-53 53-125 63Q135-56 63-48q8-73 19-145 10-72 62-124Z"),
   gauge: _svg("M418-340q25 25 63 24Q518-318 536-344l173-257q10-14-2-26t-26-2L424-456q-26 19-28 55-2 37 22 61ZM192-146q-21 0-41-10-20-10-29-30-27-50-41-103Q66-343 66-399q0-86 32-161 32-76 88-132 56-56 131-89Q393-815 478-815q86 0 162 33 76 33 133 89 57 56 89 132Q895-485 895-399q0 56-14 110-14 54-41 103-12 19-31 29-19 10-41 10H192Z"),
   review: _svg("M477-106q-145 0-249-96-105-96-118-238-3-15 8-27 11-12 28-12 16-1 28 10 12 10 16 27 13 109 94 184 81 75 194 75 124 0 211-87 87-87 87-212 0-122-88-206-88-84-210-84-63 0-120 27-56 27-98 73h60q14 0 24 10 10 10 10 24t-10 24q-10 10-24 10h-147q-17 0-28-11-11-11-11-28v-146q0-14 9-24 9-9 24-9 14 0 24 9 9 9 9 24v67q54-60 126-94 72-34 153-34 78 0 146 29 69 29 120 80 52 50 81 118 30 68 30 145 0 78-29 146-29 69-81 120-52 51-120 81-69 30-146 30Zm38-388 111 108q11 11 11 24 0 14-10 24-10 11-24 11t-24-11L459-454q-6-6-9-13-3-7-3-16v-168q0-14 10-24 10-9 24-9t24 9q9 9 9 24v156Z"),
   monitorPlay: _svg("m421-327 213-138q9-6 9-17 0-11-9-17L421-637q-10-7-20-1-10 6-10 18v276q0 12 10 18 10 6 20-1Zm-276 181q-33 0-56-23-23-23-23-56v-510q0-33 23-56 23-24 56-24h670q33 0 56 24 24 24 24 56v510q0 33-24 56-24 23-56 23H145Z"),
   waveform: WAVEFORM_ICON,
   keyboard: _svg("M140-181q-33 0-56-24Q61-228 61-260v-440q0-33 23-56 23-24 56-24h680q33 0 56 24 24 24 24 56v440q0 32-24 55-24 24-56 24H140ZM330-325h300q13 0 21-9 9-9 9-21 0-13-9-21-9-8-21-8H330q-13 0-21 9-9 9-9 22 0 13 9 21 9 9 21 9Zm-75-259q9-9 9-21 0-13-9-21-9-8-21-8-13 0-21 9-8 9-8 22 0 13 9 21 9 9 22 9 13 0 21-9Zm124 0q9-9 9-21 0-13-9-21-9-8-21-8-13 0-21 9-8 9-8 22 0 13 9 21 9 9 22 9 13 0 21-9Zm123 0q9-9 9-21 0-13-9-21-9-8-21-8-13 0-21 9-8 9-8 22 0 13 9 21 9 9 22 9 13 0 21-9Zm124 0q9-9 9-21 0-13-9-21-9-8-21-8-13 0-21 9-8 9-8 22 0 13 9 21 9 9 22 9 13 0 21-9Zm123 0q9-9 9-21 0-13-9-21-9-8-21-8-13 0-21 9-8 9-8 22 0 13 9 21 9 9 22 9 13 0 21-9Zm-494 125q9-9 9-21 0-13-9-21-9-8-21-8-13 0-21 9-8 9-8 22 0 13 9 21 9 9 22 9 13 0 21-9Zm124 0q9-9 9-21 0-13-9-21-9-8-21-8-13 0-21 9-8 9-8 22 0 13 9 21 9 9 22 9 13 0 21-9Zm123 0q9-9 9-21 0-13-9-21-9-8-21-8-13 0-21 9-8 9-8 22 0 13 9 21 9 9 22 9 13 0 21-9Zm124 0q9-9 9-21 0-13-9-21-9-8-21-8-13 0-21 9-8 9-8 22 0 13 9 21 9 9 22 9 13 0 21-9Zm123 0q9-9 9-21 0-13-9-21-9-8-21-8-13 0-21 9-8 9-8 22 0 13 9 21 9 9 22 9 13 0 21-9Z"),
   sliders: _svg("M434-117q-10-10-10-26v-166q0-16 11-26Q445-345 461-345q16 0 26 10 10 10 10 26V-262h317q16 0 26 10 10 10 10 26t-10 26q-10 10-26 10H497v46q0 16-10 26Q476-107 460-107t-26-10ZM147-189q-16 0-26-11-10-11-10-26 0-16 10-26 10-10 26-10h188q16 0 26 10 10 10 10 26t-10 26Q350-189 334-189H147Zm161-183q-10-11-10-26v-45H147q-15 0-26-11-10-11-10-26 0-15 11-26 11-10 26-10h151V-564q0-16 11-26 11-10 26-10 16 0 26 10 10 10 10 26v166q0 16-10 26-10 10-26 10t-26-11Zm152-71q-15 0-26-11-10-11-10-26 0-15 11-26 10-10 26-10h354q15 0 26 11 11 11 11 26 0 15-10 26-10 10-26 10H460Zm140-181q-10-10-10-26v-166q0-16 11-26Q611-853 627-853q16 0 26 10 10 10 10 26V-771h151q16 0 26 10 10 10 10 26t-10 26q-10 10-26 10H663v47q0 16-10 26Q642-615 626-615t-26-10ZM147-698q-16 0-26-11-10-11-10-26 0-16 10-26 10-10 26-10h354q16 0 26 10 10 10 10 26t-10 26Q516-698 500-698H147Z"),
   settings: GEAR_ICON,
   eq_flat: _svg("M168-168q-22-22-22-54v-187q0-32 22-55 22-22 54-22t54 22q22 22 22 55v187q0 32-22 54-22 22-54 22-32 0-54-22Zm312 22q-32 0-54-22-22-22-22-54v-516q0-32 22-54 22-23 54-23 32 0 54 23 22 23 22 54v516q0 32-22 54-22 22-54 22Zm204-22q-22-22-22-54v-316q0-32 23-55 23-22 55-22 32 0 54 22 22 22 22 55v316q0 32-22 54-22 22-54 22-32 0-55-22Z"),
   eq_bass: _svg("M695-66H265q-33 0-56-23-23-23-23-56v-670q0-33 23-56 23-23 56-23h430q33 0 56 23 23 23 23 56v670q0 33-23 56-23 23-56 23ZM535-621q22-22 22-54t-22-54q-22-22-54-22t-54 22q-22 22-22 54t22 54q22 22 54 22t54-22Zm62 377Q644-291 644-360t-47-116Q549-524 480-524t-116 48Q316-429 316-360t48 117Q411-196 480-196t117-47Zm-190-43Q376-317 376-360t31-73Q437-464 480-464t74 31Q584-403 584-360t-30 74Q523-256 480-256t-73-30Z"),
   eq_treble: _svg("M275-150q-46-46-46-113 0-67 46-113 46-46 113-46 25 0 45 7 20 7 35 18v-418q0-17 11-29 11-12 28-12h184q17 0 28 12 11 12 11 29v75q0 17-11 28-11 11-28 11h-144v438q0 67-46 113t-113 46q-67 0-113-46Z"),
   eq_electronic: _svg("m436-367-263-31q-25-3-33-27-8-24 11-42L607-887q5-4 10-6 6-3 17-3 18 0 28 16 10 16 1 31L522-590l264 30q25 3 33 28 8 24-11 41L353-74q-5 4-10 6-6 2-17 2-18 0-28-15-10-15-1-31l140-255Z"),
   eq_rock: _svg("M480-316q70 0 120-47T650-480q0-71-49-120T480-650q-69 0-116 50T316-480q0 69 48 117T480-316Zm-28-135Q440-463 440-480t12-28Q463-520 480-520t29 12Q520-497 520-480t-11 29Q497-440 480-440t-28-11Zm29 386q-85 0-161-32-76-32-132-89-56-56-89-132-32-75-32-161 0-86 32-162 32-76 89-131t132-89q76-33 161-33 87 0 162 33 76 33 132 89 56 56 89 131Q895-567 895-480q0 86-33 161-33 76-89 132-56 56-131 89-75 32-162 32Z"),
   eq_classical: _svg("M185-106q-33 0-56-23-23-23-23-56v-590q0-32 23-56 23-24 56-24h590q32 0 56 24 24 24 24 56v590q0 33-24 56-24 23-56 23H185Zm0-79h145v-202h-17q-15 0-24-9-9-9-9-24v-355h-95v590Zm445 0h145v-590h-95v355q0 15-9 24t-24 9h-17v202Zm-247 0h194v-202h-17q-15 0-24-9-9-9-9-24v-355h-94v355q0 14-10 23-10 9-24 9h-17v202Z"),
   eq_vocal: _svg("M397-439q-34-35-34-86v-248q0-48 34-82 34-34 83-34 49 0 83 34 34 34 34 82v248q0 51-34 86-34 35-84 35t-83-35Zm47 308v-101q-102-11-176-82-74-71-87-175-3-15 8-26 10-11 26-11 16 0 26 11 11 11 14 27 14 83 78 134 65 52 147 52 84 0 148-52 64-52 78-134 3-16 14-27 11-11 27-11 16 0 26 11 10 11 8 26-13 102-87 174-73 72-177 83v101q0 16-11 26Q495-94 480-94q-15 0-26-11-10-11-10-26Z"),
   eq_soft: _svg("M451-118q-40 0-72-21-33-21-46-58-9-17 3-34Q348-248 370-248q12 0 20 7 9 7 14 17 7 13 20 20 13 7 27 7 21 0 36-15Q502-227 502-248q0-22-15-36-15-14-36-14h-338q-17 0-28-11-11-11-11-29 0-17 11-29 11-11 28-11h338q54 0 92 38 38 38 38 93t-38 93q-38 38-92 38Zm-338-460q-17 0-28-11-11-11-11-29t11-29q11-11 28-11h500q30 0 51-21Q686-699 686-730t-21-52q-21-21-51-21-21 0-38 11-18 11-24 30-6 12-17 20Q523-734 510-734q-21 0-32-16-11-16-2-35 15-44 52-71 37-26 85-26 63 0 108 44 44 44 44 108t-44 108q-44 44-108 44h-500Zm673 346q-18 7-33-4-15-11-15-30 0-14 9-25 9-11 21-18 19-6 29-24Q807-349 807-370q0-29-20-49t-49-20h-625q-17 0-28-11Q74-461 74-478t11-28q11-11 28-11h625q62 0 105 43 43 43 43 105 0 49-27 88-27 39-73 51Z"),
   eq_ultra_bass: _svg("M344-160q-31 0-55-24t-24-56v-614q0-32 24-55Q313-933 344-933h431q32 0 56 24 24 24 24 55v614q0 32-24 56Q807-160 775-160H344ZM560-635q34 0 57-23 24-23 24-58 0-33-24-56-24-23-57-23-33 0-56 23T481-716q0 35 23 58t56 23Zm1 331q56 0 95-40 39-40 39-97 0-58-39-97-39-40-95-40-58 0-98 40-40 40-40 97 0 58 41 97 41 40 98 40Zm-3-60q-32 0-54-22-22-22-22-54 0-32 22-55t54-23q32 0 55 23 22 23 22 54t-23 54q-23 23-55 23ZM485-27H213q-32 0-56-24-24-24-24-55v-667q0-17 12-28T173-813q17 0 28 11t12 28v667h272q17 0 28 12 11 12 11 28t-11 28Q501-27 485-27Z"),
   eq_podcast: _svg("M444-91V-395q-25-11-41-34Q387-451 387-480q0-39 27-66Q441-573 480-573t66 27Q573-519 573-480q0 29-16 52-16 23-41 34v304q0 16-10 26T480-54q-15 0-26-10-10-10-10-26ZM212-198q-11 11-27 10-16-1-26-13-50-56-77-127Q54-399 54-480q0-88 33-166 33-78 91-135 58-58 135-91Q392-906 480-906q88 0 166 33 78 33 135 91 58 58 91 135Q906-568 906-480q0 81-28 152-28 71-77 127-10 12-26 13-17 1-27-10-11-11-10-26 1-16 11-28 39-46 62-104T833-480q0-147-103-250Q627-833 480-833q-147 0-250 103Q127-627 127-480q0 66 22 124 22 58 62 104 11 13 11 28 0 15-10 26Zm118-118q-11 11-27 11-15 0-25-12-27-34-42-75-15-41-15-88 0-108 75-184 75-76 184-76 108 0 184 76 76 76 76 184 0 47-16 88-16 41-43 75-10 12-24 12-15 0-25-10-11-11-11-27t9-28q17-23 27-51 10-28 10-60 0-78-54-132-54-54-132-54-78 0-132 54-54 54-54 132 0 32 10 60 10 28 27 51 9 12 9 27 1 15-10 26Z"),
   night_mode: _svg("M484-72q-86 0-161-33-75-33-131-88-56-56-88-131Q72-398 72-484q0-130 75-235 75-105 197-152 24-10 46 4 22 14 22 39-2 84 27 162 29 78 90 138 60 60 138 90 78 30 162 28 24 0 38 21 15 21 6 43-43 124-150 199Q615-72 484-72Z"),
   magic_wand: _svg("m657-447-97 155q-8 14-23 11-15-3-19-18l-32-131-298 295q-12 12-28 12-16 0-28-12-12-12-12-28 0-16 12-28l297-296-132-32q-15-4-17-19-3-15 10-23l155-98L434-840q-1-16 13-23 14-7 25 3l139 117 169-68q14-5 25 6 11 11 6 25l-69 169 117 140q10 12 4 25-6 14-22 13l-183-14ZM120-719q-6-6-6-14 0-9 6-15l53-53q6-6 14-6 9 0 15 6l51 52q6 6 6 14 0 8-6 14l-53 53q-6 6-14 6-8 0-14-6l-51-52Zm599 598-53-52q-6-6-6-14 1-8 7-14l52-51q6-6 14-6 9 0 15 6l53 52q6 6 5 14 0 8-6 14l-52 51q-6 6-14 6-8 0-14-6Z"),
   room_studio: _svg("M182-698q-15-17-22-37-6-20-6-42 0-51 35-86 35-36 86-36 51 0 86 36 35 36 35 86 0 22-7 42-7 20-22 37H182ZM404-61q-69 0-119-49-49-49-49-119h-10q-14 0-26-10-12-10-13-25l-35-349q-3-18 9-31 12-13 30-13H359q19 0 30 13 11 13 9 31l-35 349q-1 15-13 25-12 10-26 10h-16q0 39 28 67t67 28q39 0 67-28 28-28 28-67V-738q0-68 47-115 47-47 114-47 68 0 115 47 47 47 47 115v641q0 16-10 26-10 10-26 10t-26-10q-10-10-10-26v-641q0-37-26-62-26-26-63-26-36 0-62 26-26 26-26 62v509q0 70-49 119Q473-61 404-61Z"),
   room_small: _svg("M144-147q-49 0-83-35T27-268v-240q0-33 22-58 22-24 55-24 32 0 55 24Q182-541 182-508v179h596v-179q0-33 22-58 22-24 55-24 33 0 55 24Q933-541 933-508v240q0 50-33 86T817-147H144Zm98-242v-119q0-48-29-86-29-38-74-56V-691q0-50 34-86T256-813h449q49 0 83 36T821-691v41q-46 14-75 53Q718-557 718-508v119H242Z"),
   room_hall: _svg("M199-273v-266q0-15 11-26 11-11 26-11 16 0 26 11 10 11 10 26v267q0 16-10 26-10 10-26 10t-26-11Q199-258 199-273Zm249 1v-267q0-15 11-26 11-11 26-11 15 0 26 11 10 11 10 26v267q0 15-11 26-11 11-26 11-15 0-26-11-10-11-10-26Zm-342 162q-17 0-28-11t-11-28q0-17 11-28 11-11 28-11h749q17 0 28 12 12 12 12 28 0 17-12 28-12 11-28 11H105Zm583-163v-266q0-15 11-26 11-11 26-11 16 0 26 11 10 11 10 26v267q0 16-10 26-10 10-26 10t-26-11Q688-258 688-273Zm169-349H99q-14 0-24-10-10-10-10-23v-24q0-9 5-17 5-8 12-13l359-204q18-10 38-10 21 0 38 10l356 202q9 6 14 15 5 9 5 20v15q0 17-11 28t-27 11Z"),
   room_stadium: _svg("M150-744v-90q0-11 10-16 10-6 20-1l89 45q11 7 11 18 0 11-11 17l-89 45q-10 5-20-1-10-6-10-16Zm553 0v-90q0-11 10-16 10-6 20-1l89 45q11 7 11 18 0 11-11 17l-89 45q-10 5-20-1-10-6-10-16Zm-264-38v-90q0-10 10-16 10-6 20-1l89 45q11 6 11 17 0 11-11 18L468-766q-10 5-20 0-10-6-10-16ZM337-68q-121-8-196-41-76-33-76-81V-560q0-29 33-54 33-25 90-43 57-18 132-29 76-11 161-11t161 11q76 11 132 29 57 18 90 43 33 25 33 54v370q0 49-77 81-77 32-198 40-12 1-20-7t-8-20v-67q0-48-33-81-33-33-81-33t-81 33q-33 33-33 81v66q0 12-9 21-9 9-21 8ZM480-506q91 0 161-13t141-41q-38-26-116-41-79-15-185-15-107 0-185 15-79 15-116 41 71 27 141 41 70 13 161 13Z"),
   clipboard: _svg("M185-106q-34 0-57-22-23-22-23-57v-590q0-34 22-57 22-23 57-23h186q9-36 39-59 30-23 69-23 38 0 69 23 30 23 41 59h186q34 0 57 23 23 23 23 57v590q0 34-23 57-23 22-57 22H185Zm0-79h590v-590h-57v57q0 17-11 28t-28 11H282q-17 0-28-11t-11-28v-57h-57v590ZM509-793q12-12 12-28 0-17-11-28t-28-11q-17 0-28 12T440-821q0 17 12 29 12 12 29 12t29-12Z"),
   group_silence: _svg("M510-546 286-770q11-5 31-10 21-5 44-5 72 0 118 46 46 46 46 118 0 19-5 40-5 21-11 34ZM27-186v-30q0-41 23-73 23-31 53-45 69-32 133-47 64-15 126-15 28 0 64 5 36 5 64 14L403-463q-8 3-18 5-10 2-23 2-73 0-118-46-45-46-46-116 0-11 2-22 2-12 5-20L64-799q-11-11-10-24 1-14 11-24 10-10 23-10 14 0 25 10l732 729q10 10 10 24 0 13-11 24-11 10-24 10-14 0-23-10l-101-99h1q0 27-19 45-19 18-45 18H106q-33 0-56-23Q27-153 27-186Zm906-435q0 81-24 144Q884-414 839-360q-11 13-26 14-16 1-27-11-11-12-11-27 0-16 11-28 35-44 55-92 19-48 19-116 0-67-18-115-18-48-54-92-10-12-10-28 0-16 11-27 11-11 26-10 15 1 26 14 44 54 69 116 24 62 24 142Zm-206 1q0 31-9 60t-25 54q-8 13-22 13-14 0-25-11-11-12-12-26-1-15 6-29 7-13 11-28 4-16 4-33 0-17-4-32-4-15-11-28-7-14-6-29 1-15 13-27 11-11 26-10 15 1 23 13 15 25 24 54 9 28 9 59Z"),
   group_trainer: _svg("M95-243q-12-12-12-28 0-16 12-29L319-522q23-23 55-23 33 0 56 23l111 111 220-221h-82q-17 0-28-11-11-12-11-28t11-28Q662-711 678-711h176q17 0 28 11 12 11 12 28v176q0 16-11 28-11 12-28 12-16 0-28-12-12-12-12-28v-79L596-355q-23 23-56 23-33 0-55-23L373-465 151-243q-12 12-28 12-16 0-28-12Z"),
   group_volume: _svg("M870-444H773q-16 0-26-11-11-11-11-26 0-15 11-26 11-10 26-10h97q15 0 26 11 11 11 11 26 0 15-11 26-11 10-26 10ZM685-278q10-12 24-14 15-2 27 7l78 58q12 9 14 24 3 15-7 27-9 12-24 15-15 3-27-7l-78-58q-12-9-14-24-3-15 7-27Zm129-455-75 57q-12 9-27 7-15-2-24-14-10-12-7-27 2-15 15-24l76-58q12-9 27-7 15 3 24 14 10 12 7 27-3 15-14 24ZM184-346h-57q-31-2-52-25Q54-394 54-425v-110q0-33 24-56 24-24 56-24h170l159-95q20-12 40-1 20 11 20 35v391q0 23-20 35-20 11-40-1l-159-95h-38v119q0 17-12 29-12 12-29 12-17 0-29-12Q184-209 184-227v-119Zm379 14V-629q33 26 53 64 20 39 20 84t-20 84q-20 39-53 64Z"),
   group_vocal: _svg("M933-621q0 81-24 144Q884-414 839-360q-11 13-26 14-16 1-27-11-11-11-11-27 0-16 11-28 35-44 55-92 19-48 19-116 0-67-18-115-18-48-54-92-10-12-10-28 0-16 11-27 11-11 26-10 15 1 26 14 44 54 69 116 24 62 24 142Zm-206 0q0 32-9 60t-26 54q-8 13-22 13-14 0-25-11-11-11-12-26-1-15 6-29 7-13 11-28 4-16 4-33 0-17-4-32-4-15-11-28-7-14-6-29 1-15 13-26 11-11 26-11 15 1 23 13 15 25 24 54 9 28 9 59ZM361-456q-72 0-118-46Q197-548 197-621q0-72 46-118t118-46q72 0 119 46 46 46 46 118t-46 119q-46 46-119 46ZM27-186v-29q0-44 23-74 23-30 53-45 51-26 124-44 73-18 135-18 62 0 134 17 72 17 124 43 30 16 53 45t23 74v29q0 34-23 57-23 23-57 23H106q-33 0-56-23Q27-152 27-186Z"),
   group_spatial: _svg("M599-775q-27-57-33-120-2-15 9-26Q586-933 602-933q15 0 25 10 10 10 13 26 6 49 27 93 21 44 57 80 35 35 79 57 44 21 93 26 16 3 26 14Q933-617 933-601q0 16-11 26-11 10-26 9-63-6-120-32t-103-73q-46-46-73-103ZM805-804q-19-19-32-43-13-24-18-50-3-14 7-25 10-11 26-11 15 0 26 10t17 24q3 11 9 22 6 11 15 20 9 9 19 16 11 7 24 10 13 6 24 18Q934-802 934-787q0 16-11 27-11 11-25 7-26-5-50-18-24-13-43-32ZM392-456q-72 0-118-46-46-46-46-118 0-72 46-118 46-46 118-46t118 46q46 46 46 118 0 72-46 118-46 46-119 46ZM57-186v-29q0-44 23-74 23-30 53-45 51-26 124-44 73-18 135-18 62 0 134 17 72 17 123 43 30 16 54 45 24 30 24 74v29q0 33-23 57-23 23-57 23H137q-33 0-56-23-23-23-23-57Z"),
   group_time_saved: _svg("M598-576q49-49 49-118v-121H313V-694q0 70 49 118 49 49 118 49t118-49ZM185-66q-17 0-28-11-11-11-11-28 0-17 11-28 11-11 28-11h48V-267q0-69 37-127 37-57 100-86-63-30-100-87Q234-625 234-694v-121h-48q-17 0-28-11-11-11-11-28 0-17 11-29 11-12 28-12h589q17 0 29 12t12 29q0 17-12 28-12 11-29 11H727V-694q0 69-37 127-37 57-100 87 63 29 100 86Q727-336 727-267v122h48q17 0 29 11t12 28q0 17-12 28-12 11-29 11H185Z"),
   group_effects: _svg("M480-261 305-155q-11 7-23 6-12-1-21-8-9-7-14-17-5-11-1-24l46-199L137-533q-10-9-13-20-2-11 0-22 3-11 12-18 10-7 23-8l204-18 79-189q5-12 16-18t21-6q11 0 21 6 11 6 16 18l79 189 204 18q13 1 22 8 10 7 12 18 3 11 1 22-2 11-12 20L668-397l46 200q3 13-2 24Q708-163 699-156q-9 7-21 7-12 1-23-6L480-261Zm307-470-66 38q-6 3-11-1-5-4-3-10l17-72-57-48q-5-4-3-10 2-6 9-7l76-6 29-68q3-6 9-6t9 6l30 68 76 6q7 1 8 7 2 6-3 10l-57 48 17 72q2 6-3 10-5 4-11 1l-66-38Z"),
   group_interface: _svg("M294-410v24q0 11 8 19 8 8 19 8 11 0 19-8 8-8 8-19v-101q0-11-8-19-8-8-19-8-11 0-19 8-8 8-8 19v24H260q-11 0-19 8-8 8-8 19 0 11 8 19 8 8 19 8h33Zm139 0h267q11 0 19-8 8-8 8-19 0-11-8-19-8-8-19-8H433q-11 0-19 8-8 8-8 19 0 11 8 19 8 8 19 8Zm233-173H700q11 0 19-8 8-8 8-19 0-11-8-19-8-8-19-8h-34v-23q0-11-8-19-8-8-19-8-11 0-19 8-8 8-8 19v100q0 11 8 19 8 8 19 8 11 0 19-8 8-8 8-19v-23Zm-406 0h267q10 0 18-8 8-8 8-19 0-11-8-19-8-8-18-8H260q-11 0-19 8-8 8-8 19 0 11 8 19 8 8 19 8ZM145-186q-32 0-56-23-23-23-23-56v-510q0-32 23-56 23-24 56-24h670q32 0 56 24 24 24 24 56v510q0 32-24 56-24 23-56 23h-177v40q0 17-12 28-12 11-29 11H362q-17 0-28-11-11-11-11-28v-40H145Z"),
   eq_preset_flat: _svg("M185-440q-17 0-28-11t-11-28q0-17 11-28 11-11 28-11h589q17 0 28 12 12 12 12 28 0 17-12 28-12 11-28 11H185Z"),
   eq_cinema: _svg("M145-146q-33 0-56-23-23-23-23-56v-510q0-33 23-56 23-24 56-24h510q33 0 56 24 24 24 24 56V-525l126-126q9-9 22-4 13 5 13 18v314q0 13-13 18-13 5-22-4L735-435v210q0 33-24 56-24 23-56 23H145Z"),
   fx_calm: _svg("M408-78Q287-111 191-210 94-309 71-475q-2-12 2-23 3-10 11-18 8-7 19-11 11-4 23-2 177 24 259 133 82 109 83 269 0 13-5 23-5 10-13 17-8 6-19 9-11 3-24-1Zm72-318q-29-45-68-86-39-40-86-60 4-69 38-157 35-88 80-159 8-11 17-16 9-5 19-5 10 0 20 5 10 5 16 15 47 71 81 162 34 91 37 154-45 18-87 60-42 42-68 86Zm65 319q5-62-1-126-6-64-20-112 36-77 110-136 75-59 199-78 13-2 24 2 11 4 19 11 8 7 12 18 4 11 1 23-22 164-116 262Q678-115 544-77Z"),
   fx_off: _svg("M320-443h321q17 0 28-11T680-483q0-17-11-28-11-11-28-11H320q-17 0-28 12T280-483q0 17 11 28 11 11 28 11ZM480-66q-86 0-161-32-75-32-132-89-56-56-89-132-32-75-32-162t32-162q32-75 89-131t132-89q75-33 162-33 86 0 162 33 75 33 131 89 56 56 89 131 33 76 33 162 0 86-33 162t-89 131q-56 56-131 89-75 33-162 33Z"),
   cinema: _svg("M223-164v18q0 16-10 26-10 10-26 10t-26-11q-10-11-10-26v-666q0-16 11-26 11-10 26-10 16 0 26 10 10 10 10 26v17h113v-14q0-17 11-28 11-11 28-11h208q17 0 28 11T623-810v14h113v-17q0-16 11-26 11-10 26-10 16 0 26 10 10 10 10 26v667q0 16-10 26-10 10-26 10t-26-11q-10-11-10-26v-17H623v14q0 17-11 28-11 11-28 11H376q-17 0-28-11T337-150v-14H223Zm0-72h113v-114H223v114Zm0-187h113v-113H223v113Zm0-186h113v-114H223v114Zm400 373h113v-114H623v114Zm0-187h113v-113H623v113Zm0-186h113v-114H623v114Z"),
   screenshot: _svg("M480-264q74 0 124-50 50-50 50-123 0-74-50-124-50-50-123-50-74 0-124 50-50 50-50 124 0 74 50 124 50 50 124 50Zm0-71q-45 0-73-29-29-29-29-73 0-45 29-74 29-29 73-29 44 0 73 29 30 29 30 74 0 44-30 73-30 29-73 29ZM145-106q-33 0-56-23-23-23-23-56v-503q0-32 23-56 23-24 56-24h135l56-63q11-13 26-19 15-6 32-6h176q16 0 31 6 15 6 26 19l56 63h134q32 0 56 24 24 24 24 56v503q0 33-24 56-24 23-56 23H145Z"),
   speedAdaptiveClarity: _svg("M780-606q0 63-19 123-19 61-57 113-10 15-9 32 0 17 13 29 12 12 29 10 17-2 27-16 48-64 72-138 24-74 24-154 0-78-23-153-23-75-72-139-10-13-27-15t-30 10q-12 11-12 28 0 17 10 30 40 52 57 114Q780-669 780-606Zm-326 70q27-27 27-66t-27-67q-27-28-66-28t-67 28q-28 28-28 67t28 66q28 27 67 27t66-27ZM181-232q0-17-11-28-11-11-28-11t-28 11q-11 11-11 28 3 74 50 118 47 45 111 45 60 0 105-34 45-34 65-84 20-52 40-81 20-29 74-71 64-51 94-113Q670-514 670-602q0-124-79-204-79-80-203-80-122 0-203 79-81 79-85 202 0 17 11 28 11 11 28 11t28-11Q180-587 180-604q4-88 62-144t147-56q86 0 144 59 58 59 58 145 0 70-28 120-28 50-93 99-38 28-61 62-23 34-44 84-17 43-42 65-25 23-60 23-32 0-55-23Q185-195 181-232Z"),
   headphones: _svg("M261-107h-76q-32 0-56-23-23-23-23-56V-480q0-78 29-146 29-68 80-119 51-51 119-80Q402-855 480-855t146 30q68 30 119 80 51 51 80 119Q855-558 855-480v294q0 32-24 56Q807-107 775-107h-75q-33 0-57-23-23-23-23-56v-164q0-33 23-56T700-429h75v-51q0-123-86-209-86-86-209-86-123 0-209 86-86 86-86 209v51h76q33 0 56 23t23 56v164q0 33-23 56T261-107Z"),
   liveRewind: _svg("m427-379 181-117Q624-506 624-523q0-17-16-28l-181-117q-16-11-33 0-17 10-17 30v230q0 19 17 30 17 10 33-1ZM145-186q-33 0-56-23-23-23-23-56v-510q0-33 23-56 23-24 56-24h670q33 0 56 24 24 24 24 56v510q0 33-24 56-24 23-56 23h-177v40q0 17-12 28-12 11-29 11H362q-17 0-28-11-11-11-11-28v-40H145Z"),
   silenceSpeed: WAVEFORM_ICON,
   play: _svg("M306-250v-466q0-19 12-29 12-11 28-11 5 0 11 1 5 1 11 4l367 235q9 6 14 14 5 8 5 19t-5 19q-5 8-14 14L367-216q-6 3-11 4-5 1-11 1-16 0-27-10-12-10-12-29Z"),
   pause: _svg("M628-174q-33 0-56-23-23-23-23-56v-452q0-33 23-56Q595-786 628-786h55q33 0 56 23 23 23 23 56v452q0 33-23 56Q716-174 683-174h-55Zm-350 0q-33 0-56-23-23-23-23-56v-452q0-33 23-56Q245-786 277-786h55q33 0 56 23 23 23 23 56v452q0 33-23 56Q365-174 332-174h-55Z"),
   toastSuccess: _svg("m420-404-87-87q-11-11-28-11-16 0-29 12-11 12-11 28t12 28l115 116q12 12 28 12 16 0 29-12l232-233q13-12 13-28 0-16-13-29-12-11-29-11-17 1-29 12L420-404Zm60 338q-85 0-161-32-76-32-132-89-56-56-89-132-32-75-32-161 0-86 32-162 32-76 89-131t132-89q76-33 161-33 87 0 162 33 76 33 132 89 56 56 89 131Q895-567 895-480q0 86-33 161-33 76-89 132-56 56-131 89-75 32-162 32Z"),
   toastError: _svg("m480-433 122 122q10 10 23 10t24-10q10-10 10-23 0-13-11-23L527-480l122-122q10-10 10-23 0-13-10-24-10-10-24-10-13 0-23 11L480-527 358-649q-10-10-23-10-13 0-23 10-10 10-10 24 0 13 11 23L433-480 311-358q-10 10-10 23 0 13 10 23 10 10 23 10 13 0 23-11L480-433Zm0 368q-85 0-161-32-76-32-132-89-56-56-89-132-32-75-32-161 0-86 32-162 32-76 89-132 56-56 132-89 76-33 161-33 87 0 162 33t132 88q56 56 89 132Q895-567 895-480q0 86-33 161-33 76-89 132-56 56-131 89-75 32-162 32Z"),
   toastWarning: _svg("M97-113q-12 0-21-6-9-6-14-14-5-9-6-19t6-21L446-835q6-10 15-15 9-5 19-5 10 0 19 5 9 5 15 15l383 662q6 11 6 21 0 10-6 19-5 9-14 14-9 6-21 6H97Zm410-135q9-9 9-23 0-14-9-23-9-9-23-9t-23 9q-9 9-9 23 0 14 9 23 9 9 23 9t23-9ZM506-356Q514-365 514-378v-159q0-13-8-21t-21-8q-13 0-21 9t-8 22V-378q0 13 9 22T484-348q13 0 22-8Z"),
   toastInfo: _svg("M509-284q10-10 10-26v-174q0-15-11-26Q498-520 483-520q-15 0-26 10-10 10-10 26V-310q0 15 11 26 11 10 26 10 15 0 26-10Zm1-313q12-12 12-29 0-19-12-31-12-12-30-12-18 0-30 12-12 12-12 30 0 18 12 29 12 12 29 12t29-12Zm-29 531q-86 0-161-32-75-32-132-89-56-56-89-132-32-75-32-162t32-162q32-75 89-131t132-89q75-33 162-33 86 0 162 33 75 33 131 89 56 56 89 131 33 76 33 162 0 86-33 162t-89 131q-56 56-131 89-75 33-162 33Z")
  };

  let _ui = null;

  function registerUIBridge(callbacks) {
   _ui = callbacks;
  }

  function getUIBridge() {
   if (!_ui) {
    throw new Error("UI bridge not registered. Call registerUIBridge() during initialization.");
   }
   return _ui;
  }

  function tryGetUIBridge() {
   return _ui;
  }

  const LIVE_EDGE_MARGIN = 1;

  const BUFFER_START_MARGIN = 2;

  const SEEK_HOLD_ATTEMPTS = 4;

  const SEEK_HOLD_INTERVAL = 60;

  const SEEK_HOLD_TOLERANCE = 2;

  const boundBars = new Set;

  const seekHolds = new WeakMap;

  const activeSeekHolds = new Set;

  let notifiedVideoId = null;

  let secondsBehindLive = 0;

  let behindAnchor = null;

  function setSecondsBehindLive(seconds, video) {
   secondsBehindLive = Math.max(0, seconds);
   behindAnchor = video ? {
    wall: performance.now(),
    media: video.currentTime
   } : null;
  }

  function currentSecondsBehindLive() {
   const video = state.currentVideoElement;
   if (!video || !behindAnchor || secondsBehindLive === 0) {
    return secondsBehindLive;
   }
   const realElapsed = (performance.now() - behindAnchor.wall) / 1e3;
   const mediaElapsed = video.currentTime - behindAnchor.media;
   return Math.max(0, secondsBehindLive + realElapsed - mediaElapsed);
  }

  function getSecondsBehindLive() {
   return Math.round(currentSecondsBehindLive());
  }

  function resetSecondsBehindLive() {
   if (state.currentVideoElement) {
    seekHolds.get(state.currentVideoElement)?.();
   }
   setSecondsBehindLive(0, null);
  }

  function returnToLive(video) {
   seekLive(video, video.currentTime + currentSecondsBehindLive());
   seekHolds.get(video)?.();
   setSecondsBehindLive(0, null);
  }

  function hasNoLiveDvr() {
   const video = state.currentVideoElement;
   if (video && Number.isFinite(video.duration) && getVideoData()?.isLive !== true && !playerShowsLive(video)) {
    return false;
   }
   return getPlayerResponse()?.videoDetails?.isLiveDvrEnabled === false;
  }

  function getBufferedRange(video) {
   const {buffered, currentTime} = video;
   for (let index = 0; index < buffered.length; index += 1) {
    if (buffered.start(index) <= currentTime && currentTime <= buffered.end(index)) {
     return {
      start: Math.min(buffered.start(index) + BUFFER_START_MARGIN, currentTime),
      end: Math.max(buffered.end(index) - LIVE_EDGE_MARGIN, currentTime)
     };
    }
   }
   return null;
  }

  function clampLiveSeek(video, target) {
   if (!playbackConfig.isLiveRewindEnabled || !hasNoLiveDvr()) {
    return target;
   }
   const range = getBufferedRange(video);
   return range ? Math.max(range.start, Math.min(target, range.end)) : target;
  }

  function seekLive(video, target) {
   if (!Number.isFinite(target)) {
    return;
   }
   seekHolds.get(video)?.();
   const from = video.currentTime;
   const behind = currentSecondsBehindLive();
   const landing = clampLiveSeek(video, target);
   video.currentTime = landing;
   if (!playbackConfig.isLiveRewindEnabled || !hasNoLiveDvr()) {
    return;
   }
   setSecondsBehindLive(behind + from - landing, video);
   let expected = landing;
   let updatedAt = performance.now();
   let rate = video.paused ? 0 : video.playbackRate;
   let attempts = 0;
   let timer;
   const updateProgress = () => {
    const now = performance.now();
    expected += (now - updatedAt) / 1e3 * rate;
    updatedAt = now;
   };
   const playbackChanged = () => {
    updateProgress();
    rate = video.paused ? 0 : video.playbackRate;
   };
   const events = [ "ratechange", "play", "pause" ];
   const cancel = () => {
    clearTimeout(timer);
    for (const event of events) video.removeEventListener(event, playbackChanged);
    seekHolds.delete(video);
    activeSeekHolds.delete(cancel);
   };
   const hold = () => {
    if (video !== state.currentVideoElement || !playbackConfig.isLiveRewindEnabled || !hasNoLiveDvr()) {
     cancel();
     return;
    }
    updateProgress();
    if (Math.abs(video.currentTime - expected) > SEEK_HOLD_TOLERANCE) {
     video.currentTime = landing;
     expected = landing;
    }
    attempts += 1;
    if (attempts < SEEK_HOLD_ATTEMPTS) {
     timer = setTimeout(hold, SEEK_HOLD_INTERVAL);
    } else {
     cancel();
    }
   };
   for (const event of events) video.addEventListener(event, playbackChanged);
   seekHolds.set(video, cancel);
   activeSeekHolds.add(cancel);
   timer = setTimeout(hold, SEEK_HOLD_INTERVAL);
  }

  function handleBarPress(event) {
   if (playbackConfig.isLiveRewindEnabled && hasNoLiveDvr()) {
    event.stopPropagation();
   }
  }

  function handleBarClick(event) {
   const video = state.currentVideoElement;
   const bar = event.currentTarget;
   if (!video || !playbackConfig.isLiveRewindEnabled || !hasNoLiveDvr()) {
    return;
   }
   const range = getBufferedRange(video);
   if (!range) {
    return;
   }
   event.stopPropagation();
   const {left, width} = bar.getBoundingClientRect();
   if (width <= 0) {
    return;
   }
   const ratio = Math.max(0, Math.min(1, (event.clientX - left) / width));
   seekLive(video, range.start + ratio * (range.end - range.start));
  }

  function enableBufferedRewind() {
   for (const bound of [ ...boundBars ]) {
    if (!bound.isConnected) {
     bound.removeEventListener("pointerdown", handleBarPress, true);
     bound.removeEventListener("mousedown", handleBarPress, true);
     bound.removeEventListener("click", handleBarClick, true);
     boundBars.delete(bound);
    }
   }
   const activeVideo = state.currentVideoElement;
   const player = (activeVideo && typeof activeVideo.closest === "function" ? activeVideo.closest(".html5-video-player") : null) ?? getPlayer();
   const bar = (player ?? document).querySelector(SELECTORS.PROGRESS_CONTAINER);
   if (bar && !boundBars.has(bar)) {
    boundBars.add(bar);
    bar.addEventListener("pointerdown", handleBarPress, true);
    bar.addEventListener("mousedown", handleBarPress, true);
    bar.addEventListener("click", handleBarClick, true);
   }
   const video = state.currentVideoElement;
   const isSettled = !!video && !video.paused && !!state.speedIndicatorElement?.isConnected;
   const {videoId} = getVideoData();
   if (isSettled && videoId && videoId !== notifiedVideoId) {
    const ui = tryGetUIBridge();
    if (ui) {
     ui.showToast(t("NOTIFICATIONS.LIVE_REWIND_BUFFER_ONLY"), "info", 5e3);
     notifiedVideoId = videoId;
    }
   }
  }

  function cleanupBufferedRewind() {
   for (const cancel of [ ...activeSeekHolds ]) {
    cancel();
   }
   for (const bar of [ ...boundBars ]) {
    bar.removeEventListener("pointerdown", handleBarPress, true);
    bar.removeEventListener("mousedown", handleBarPress, true);
    bar.removeEventListener("click", handleBarClick, true);
   }
   boundBars.clear();
  }

  const formatTime$1 = totalSeconds => UIUtils.formatTime(totalSeconds);

  const LIVE_CHIP_CLASS = "youtubetempo-live-chip";

  function isWithinHiddenWatchPage(element) {
   return Boolean(element.closest(YOUTUBE_CONTRACT.DOM.WATCH_FLEXY)?.hasAttribute("hidden"));
  }

  function getEmbedControlsRoot() {
   return state.activePlayerControls?.closest(YOUTUBE_CONTRACT.DOM.EMBED.CONTROLS_HOST_SELECTOR) ?? document.getElementById(YOUTUBE_CONTRACT.DOM.EMBED.CONTROLS_HOST_ID);
  }

  function isTimeElementOwnedByActivePlayer(element) {
   if (!element.isConnected) {
    return false;
   }
   if (!state.playerContainer || state.playerContainer.contains(element)) {
    return true;
   }
   return Boolean(getEmbedControlsRoot()?.contains(element));
  }

  function queryVisibleScopedElement(selector) {
   const playerMatch = (state.playerContainer ?? document).querySelector(selector);
   if (playerMatch && !isWithinHiddenWatchPage(playerMatch)) {
    return playerMatch;
   }
   const embedControlsRoot = getEmbedControlsRoot();
   if (embedControlsRoot) {
    const embedMatch = embedControlsRoot.querySelector(selector);
    if (embedMatch && !isWithinHiddenWatchPage(embedMatch)) {
     return embedMatch;
    }
   }
   if (!state.playerContainer) {
    for (const candidate of document.querySelectorAll(selector)) {
     if (!isWithinHiddenWatchPage(candidate)) {
      return candidate;
     }
    }
   }
   return null;
  }

  function clearLiveChip(chip2) {
   if (!chip2.classList.contains(LIVE_CHIP_CLASS) && chip2.dataset.liveLabel === void 0) return false;
   chip2.classList.remove(LIVE_CHIP_CLASS);
   delete chip2.dataset.liveLabel;
   TooltipManager.setText(chip2, "");
   return true;
  }

  function renderLiveRewindChip(chip2) {
   if (!playbackConfig.isLiveRewindEnabled) {
    clearLiveChip(chip2);
    chip2.textContent = "";
    return;
   }
   const liveBadge = queryVisibleScopedElement(LIVE_PLAYER_MARKERS.BADGE_BUTTON);
   if (liveBadge && chip2.previousElementSibling !== liveBadge) {
    liveBadge.insertAdjacentElement("afterend", chip2);
   }
   const behind = getSecondsBehindLive();
   const label = behind > 0 ? `−${behind} s` : t("SETTINGS.LABELS.LIVE_REWIND");
   if (chip2.dataset.liveLabel === label && chip2.classList.contains(LIVE_CHIP_CLASS)) {
    return;
   }
   chip2.dataset.liveLabel = label;
   chip2.classList.add(LIVE_CHIP_CLASS);
   TooltipManager.setText(chip2, behind > 0 ? t("UI.TOOLTIP_BACK_TO_LIVE") : "");
   chip2.replaceChildren(el("span", {
    className: "youtubetempo-live-glyph",
    html: ICONS.liveRewind
   }), document.createTextNode(label));
  }

  function updateRemainingTime() {
   if (isShortsPage()) {
    state.remainingTimeElement?.remove();
    state.remainingTimeElement = null;
    return;
   }
   if (!interfaceConfig.isRemainingTimeEnabled || !state.currentVideoElement) {
    return;
   }
   if (isAdPlaying()) {
    if (state.remainingTimeElement) {
     clearLiveChip(state.remainingTimeElement);
     state.remainingTimeElement.textContent = "";
    }
    return;
   }
   if (!state.remainingTimeElement || state.remainingTimeElement.isConnected && !isTimeElementOwnedByActivePlayer(state.remainingTimeElement)) {
    updateRemainingTimeVisibility(true, () => {});
    if (!state.remainingTimeElement) {
     return;
    }
   }
   const isLive2 = state.currentVideoElement.duration === Infinity || playerShowsLive(state.currentVideoElement);
   if (isLive2 || !isFinite(state.currentVideoElement.duration)) {
    renderLiveRewindChip(state.remainingTimeElement);
    return;
   }
   clearLiveChip(state.remainingTimeElement);
   const durationDisplay = resolveDurationDisplay();
   if (durationDisplay && state.remainingTimeElement.previousElementSibling !== durationDisplay) {
    durationDisplay.insertAdjacentElement("afterend", state.remainingTimeElement);
   }
   const remaining = (state.currentVideoElement.duration - state.currentVideoElement.currentTime) / state.currentVideoElement.playbackRate;
   const text = remaining > 0 && isFinite(remaining) ? `−${formatTime$1(remaining)}` : "";
   if (state.remainingTimeElement.textContent !== text) state.remainingTimeElement.textContent = text;
  }

  function resolveDurationDisplay() {
   return isShortsPage() ? null : queryVisibleScopedElement(CONFIG.selectors.durationDisplay);
  }

  function resolveRemainingTimeAnchor() {
   const durationDisplay = resolveDurationDisplay();
   if (durationDisplay) {
    return durationDisplay;
   }
   const video = state.currentVideoElement;
   const isLive2 = !!video && (video.duration === Infinity || playerShowsLive(video));
   return isLive2 ? queryVisibleScopedElement(LIVE_PLAYER_MARKERS.BADGE_BUTTON) : null;
  }

  function updateRemainingTimeVisibility(shouldBeVisible, refreshRemainingTime) {
   if (shouldBeVisible && !isShortsPage()) {
    const isMounted = !!state.remainingTimeElement && isTimeElementOwnedByActivePlayer(state.remainingTimeElement);
    if (!isMounted) {
     const anchor = resolveRemainingTimeAnchor();
     if (anchor) {
      const stopBubble2 = e => {
       e.stopPropagation();
      };
      state.remainingTimeElement?.remove();
      state.remainingTimeElement = el("span", {
       className: "youtubetempo-remaining-time",
       onmousedown: stopBubble2,
       onpointerdown: stopBubble2,
       onclick: e => {
        e.stopPropagation();
        const video = state.currentVideoElement;
        const isLive2 = !!video && (video.duration === Infinity || playerShowsLive(video));
        if (video && isLive2 && getSecondsBehindLive() > 0) {
         returnToLive(video);
         refreshRemainingTime();
        }
       }
      });
      anchor.insertAdjacentElement("afterend", state.remainingTimeElement);
      refreshRemainingTime();
     }
    }
    return;
   }
   if (state.remainingTimeElement) {
    state.remainingTimeElement.remove();
    state.remainingTimeElement = null;
   }
  }

  let chip = null;

  let isChipHovered = false;

  function syncChipTitle(target) {
   const title = t("UI.TOOLTIP_TIME_SAVED", {
    total: UIUtils.formatTime(TimeSaved.getTotal())
   });
   if (target.title !== title) {
    target.title = title;
   }
  }

  function createChipElement() {
   const stopBubble2 = e => {
    e.stopPropagation();
   };
   const element = el("span", {
    className: "youtubetempo-saved-time",
    onmousedown: stopBubble2,
    onpointerdown: stopBubble2,
    onclick: stopBubble2
   });
   element.addEventListener("pointerenter", () => {
    syncChipTitle(element);
    isChipHovered = true;
   });
   element.addEventListener("pointerleave", () => {
    isChipHovered = false;
    syncChipTitle(element);
   });
   return element;
  }

  function findAnchor() {
   if (state.remainingTimeElement?.isConnected) {
    return state.remainingTimeElement;
   }
   return state.currentVideoElement?.duration === Infinity ? (state.playerContainer ?? document).querySelector(LIVE_PLAYER_MARKERS.BADGE_BUTTON) ?? state.activePlayerControls?.closest(YOUTUBE_CONTRACT.DOM.EMBED.CONTROLS_HOST_SELECTOR)?.querySelector(LIVE_PLAYER_MARKERS.BADGE_BUTTON) ?? null : resolveDurationDisplay();
  }

  function renderTimeSavedChip() {
   if (isShortsPage()) {
    resetTimeSavedChip();
    return;
   }
   const seconds = Math.floor(TimeSaved.getVideoSeconds());
   const anchor = findAnchor();
   if (!interfaceConfig.isTimeSavedEnabled || !interfaceConfig.isTimeSavedChipEnabled || seconds < 1 || !anchor) {
    isChipHovered = false;
    chip?.remove();
    return;
   }
   chip ??= createChipElement();
   if (anchor.nextElementSibling !== chip) {
    anchor.insertAdjacentElement("afterend", chip);
   }
   const text = `+${UIUtils.formatTime(seconds)}`;
   if (chip.textContent !== text) chip.textContent = text;
   if (!isChipHovered && !chip.matches(":hover")) {
    syncChipTitle(chip);
   }
  }

  function resetTimeSavedChip() {
   isChipHovered = false;
   chip?.remove();
   chip = null;
  }

  const MAX_TICK_SECONDS = 65;

  let lastPlayingAt = null;

  let lastMediaTime = null;

  let lastPlayingKey = null;

  function playedSeconds(video, now) {
   const wall = Math.min(MAX_TICK_SECONDS, (now - (lastPlayingAt ?? now)) / 1e3);
   if (lastMediaTime === null || !(video.playbackRate > 0)) {
    return wall;
   }
   const media = (video.currentTime - lastMediaTime) / video.playbackRate;
   return Math.max(0, Math.min(wall, media));
  }

  function trackPlayback(video) {
   const now = performance.now();
   const key = getWatchKey();
   const elapsedWallSeconds = lastPlayingAt !== null ? Math.min(MAX_TICK_SECONDS, Math.max(0, (now - lastPlayingAt) / 1e3)) : void 0;
   if (lastPlayingAt !== null && interfaceConfig.isTimeSavedEnabled) {
    TimeSaved.record(playedSeconds(video, now), video.playbackRate, lastPlayingKey ?? key);
    renderTimeSavedChip();
   }
   lastPlayingAt = now;
   lastMediaTime = video.currentTime;
   lastPlayingKey = key;
   if (interfaceConfig.isSpeedTrailEnabled) {
    recordSpeedTrail(video, elapsedWallSeconds);
   }
  }

  function tickAmbient() {
   syncAdIndicator();
   const video = state.currentVideoElement;
   if (typeof document === "undefined" || !video || video.paused || video.readyState < 3 || isAdPlaying()) {
    lastPlayingAt = null;
    lastMediaTime = null;
    lastPlayingKey = null;
    return;
   }
   trackPlayback(video);
  }

  function flushAmbientPlayback() {
   if (lastPlayingAt !== null) {
    tickAmbient();
   }
  }

  function settleAmbientPlayback(includeSpeedTrail = true) {
   if (lastPlayingAt === null) {
    return;
   }
   const video = state.currentVideoElement;
   if (typeof document === "undefined" || !video || video.readyState < 3 || isAdPlaying()) {
    lastPlayingAt = null;
    lastMediaTime = null;
    lastPlayingKey = null;
    return;
   }
   const now = performance.now();
   const elapsedSeconds = playedSeconds(video, now);
   const elapsedWallSeconds = lastPlayingAt !== null ? Math.min(MAX_TICK_SECONDS, Math.max(0, (now - lastPlayingAt) / 1e3)) : void 0;
   const key = lastPlayingKey ?? getWatchKey();
   lastPlayingAt = null;
   lastMediaTime = null;
   lastPlayingKey = null;
   if (elapsedSeconds > 0 && interfaceConfig.isTimeSavedEnabled) {
    TimeSaved.record(elapsedSeconds, video.playbackRate, key);
    renderTimeSavedChip();
   }
   if (includeSpeedTrail && interfaceConfig.isSpeedTrailEnabled) {
    recordSpeedTrail(video, elapsedWallSeconds);
   }
  }

  function refreshAmbient() {
   syncSpeedTrail();
   renderTimeSavedChip();
  }

  function resetAmbientPlayback() {
   lastPlayingAt = null;
   lastMediaTime = null;
   lastPlayingKey = null;
  }

  async function resetAllStorage() {
   TimeSaved.pendingSeconds = 0;
   TimeSaved.videoSeconds = 0;
   TimeSaved.ticks = 0;
   interfaceConfig.timeSavedTotal = 0;
   try {
    await platformContext.storage.clear();
   } catch {}
   HostStorageService.removePrefixedKeys(CONFIG.STORAGE.PREFIX);
   for (const key of SETTINGS_UI_STORAGE_KEYS) {
    try {
     HostStorageService.removeKeys([ key ]);
    } catch {}
   }
   TimeSaved.pendingSeconds = 0;
   TimeSaved.videoSeconds = 0;
   TimeSaved.ticks = 0;
   interfaceConfig.timeSavedTotal = 0;
   resetAmbientPlayback();
   window.location.reload();
  }

  const NUMERIC_SETTING_SPECS = {
   speedStep: {
    min: .01,
    max: .5,
    step: .01
   },
   minSpeed: {
    min: .1,
    max: 1,
    step: .05
   },
   maxSpeed: {
    min: 1,
    max: 16,
    step: .1
   },
   turboSpeed: {
    min: 1,
    max: 16
   },
   fixedDefaultSpeedValue: {
    min: .1,
    max: 16
   },
   speedTrainerInterval: {
    min: 10,
    max: 300,
    step: 10
   },
   speedTrainerStep: {
    min: .01,
    max: .5,
    step: .01
   },
   smartReviewDuration: {
    min: 1,
    max: 60,
    step: 1
   },
   autoPodcastDelay: {
    min: 0,
    max: 300,
    step: 5
   },
   silenceSkipSpeed: {
    min: DEFAULTS.SILENCE_SKIP_SPEED_MIN,
    max: DEFAULTS.SILENCE_SKIP_SPEED_MAX,
    step: .25
   },
   silenceSensitivity: {
    min: .03,
    max: .15,
    step: .01
   },
   silenceMinDuration: {
    min: .2,
    max: 2,
    step: .05
   },
   vocalClarityStrength: {
    min: 0,
    max: 150,
    step: 5
   },
   audioBalance: {
    min: -100,
    max: 100,
    step: 5
   },
   stereoWidth: {
    min: 0,
    max: 200,
    step: 5
   },
   orbitSpeed: {
    min: .05,
    max: .5,
    step: .05
   },
   reverbLevel: {
    min: 0,
    max: 100,
    step: 5
   },
   settingsOpacity: {
    min: 5,
    max: 100,
    step: 5
   },
   eqStrength: {
    min: 0,
    max: 200,
    step: 5
   },
   volumeBoost: {
    min: 1,
    max: 4,
    step: .01
   },
   timeSavedTotal: {
    min: 0
   }
  };

  const ENUM_SETTING_OPTIONS = {
   videoCodecMode: [ "auto", "block_av1", "h264" ],
   iconEffectStyle: [ "lively", "calm", "off" ],
   screenshotMode: [ "file", "clipboard" ]
  };

  const LEGACY_STORAGE_KEYS = {
   eqPreset: [ storageKey("EQ_PRESET_LEGACY") ]
  };

  const USER_CONFIG_RUNTIME_ONLY_KEYS = [ "isPodcastModeEnabled" ];

  const USER_CONFIG_RUNTIME_ONLY_KEY_SET = new Set(USER_CONFIG_RUNTIME_ONLY_KEYS);

  const USER_CONFIG_NON_SCHEMA_STORAGE_KEYS = [ "speed", "shortsSpeed", "QUALITY_OVERRIDE_ACTIVE", "PERFORMANCE_PREV_CODEC", "isPodcastModeEnabled" ];

  function field(configKey, storageKey2) {
   return {
    configKey,
    legacyStorageKeys: LEGACY_STORAGE_KEYS[configKey],
    storageKey: storageKey2,
    defaultValue: DEFAULT_USER_CONFIG[configKey]
   };
  }

  function toDefaultStorageKey(configKey) {
   return STORAGE_PREFIX$1 + configKey.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
  }

  function resolveSchemaFields() {
   const skippedStorageKeys = new Set(USER_CONFIG_NON_SCHEMA_STORAGE_KEYS);
   const fields = [];
   const seenConfigKeys = new Set;
   for (const [storageKeyName, storageKey2] of Object.entries(CONFIG.storageKeys)) {
    if (skippedStorageKeys.has(storageKeyName)) {
     continue;
    }
    const configKey = storageKeyName in DEFAULT_USER_CONFIG ? storageKeyName : null;
    if (!configKey) {
     continue;
    }
    seenConfigKeys.add(configKey);
    fields.push(field(configKey, storageKey2));
   }
   for (const configKey of USER_CONFIG_FIELD_KEYS) {
    if (seenConfigKeys.has(configKey) || USER_CONFIG_RUNTIME_ONLY_KEY_SET.has(configKey)) {
     continue;
    }
    fields.push(field(configKey, toDefaultStorageKey(configKey)));
   }
   return fields;
  }

  const USER_CONFIG_STORAGE_FIELDS = resolveSchemaFields();

  USER_CONFIG_STORAGE_FIELDS.map(field2 => field2.configKey);

  const USER_CONFIG_STORAGE_FIELDS_BY_CONFIG_KEY = new Map(USER_CONFIG_STORAGE_FIELDS.map(entry => [ entry.configKey, entry ]));

  function getUserConfigStorageField(configKey) {
   return USER_CONFIG_STORAGE_FIELDS_BY_CONFIG_KEY.get(configKey) ?? null;
  }

  function isUserConfigRuntimeOnlyKey(configKey) {
   return USER_CONFIG_RUNTIME_ONLY_KEY_SET.has(configKey);
  }

  const ALLOWED_STRING_VALUES = {
   videoCodecMode: new Set(ENUM_SETTING_OPTIONS.videoCodecMode),
   roomPreset: new Set(ALL_ROOM_PRESET_IDS),
   crossfeedLevel: new Set(CROSSFEED_LEVEL_IDS),
   eqPreset: new Set(EQ_PRESETS.map(preset => preset.id)),
   iconEffectStyle: new Set(ENUM_SETTING_OPTIONS.iconEffectStyle),
   screenshotMode: new Set(ENUM_SETTING_OPTIONS.screenshotMode)
  };

  function isUsableStoredValue(value, defaultValue, configKey) {
   if (value === null || value === void 0) {
    return false;
   }
   if (typeof value !== typeof defaultValue) {
    return false;
   }
   if (typeof value === "number" && !Number.isFinite(value)) {
    return false;
   }
   if (typeof value === "string" && configKey) {
    const allowed = ALLOWED_STRING_VALUES[configKey];
    if (allowed && !allowed.has(value)) {
     return false;
    }
   }
   return true;
  }

  const NUMERIC_RANGES = NUMERIC_SETTING_SPECS;

  function clampStoredNumericValue(configKey, value) {
   const range = configKey ? NUMERIC_RANGES[configKey] : void 0;
   if (!range || typeof value !== "number") {
    return value;
   }
   let clamped = value;
   if (range.min !== void 0 && clamped < range.min) {
    clamped = range.min;
   }
   if (range.max !== void 0 && clamped > range.max) {
    clamped = range.max;
   }
   if (clamped !== value) {
    Logger.debug(`[Storage] Stored value for "${String(configKey)}" is outside its accepted range ${String(range.min ?? "-inf")}..${String(range.max ?? "inf")}; clamped to ${clamped}`);
   }
   return clamped;
  }

  const STORAGE_MISS$1 = Symbol("storage-miss");

  function safeStorageLoad(key) {
   try {
    return platformContext.storage.load(key, STORAGE_MISS$1);
   } catch (error) {
    Logger.warn(`[Storage] Could not read "${key}"; using fallback`, error);
    return STORAGE_MISS$1;
   }
  }

  function loadSchemaField(field2) {
   const primaryValue = safeStorageLoad(field2.storageKey);
   if (primaryValue !== STORAGE_MISS$1) {
    if (isUsableStoredValue(primaryValue, field2.defaultValue, field2.configKey)) {
     return clampStoredNumericValue(field2.configKey, primaryValue);
    }
    Logger.warn(`[Storage] Ignoring unusable stored value for "${field2.configKey}"; using the default`);
    return field2.defaultValue;
   }
   for (const legacyStorageKey of field2.legacyStorageKeys ?? []) {
    const legacyValue = safeStorageLoad(legacyStorageKey);
    if (legacyValue === STORAGE_MISS$1) {
     continue;
    }
    if (!isUsableStoredValue(legacyValue, field2.defaultValue, field2.configKey)) {
     Logger.warn(`[Storage] Ignoring unusable legacy value for "${field2.configKey}"; using the default`);
     return field2.defaultValue;
    }
    const legacyRepaired = clampStoredNumericValue(field2.configKey, legacyValue);
    try {
     platformContext.storage.save(field2.storageKey, legacyRepaired);
    } catch (error) {
     Logger.warn(`[Storage] Could not migrate "${field2.configKey}"; using the legacy value`, error);
    }
    return legacyRepaired;
   }
   return field2.defaultValue;
  }

  function loadConfigValue(configKey) {
   const field2 = getUserConfigStorageField(configKey);
   if (!field2) {
    return readConfigField(configKey);
   }
   return loadSchemaField(field2);
  }

  function hasStoredConfigValue(configKey) {
   const field2 = getUserConfigStorageField(configKey);
   if (!field2) {
    return false;
   }
   if (safeStorageLoad(field2.storageKey) !== STORAGE_MISS$1) {
    return true;
   }
   return (field2.legacyStorageKeys ?? []).some(key => safeStorageLoad(key) !== STORAGE_MISS$1);
  }

  function saveConfigValue(save, configKey, value = readConfigField(configKey)) {
   const field2 = getUserConfigStorageField(configKey);
   if (!field2) {
    return false;
   }
   save(field2.storageKey, value);
   return true;
  }

  function saveConfigValues(save, ...configKeys) {
   for (const configKey of configKeys) {
    saveConfigValue(save, configKey);
   }
  }

  function saveUserConfig(save) {
   for (const field2 of USER_CONFIG_STORAGE_FIELDS) {
    const value = readConfigField(field2.configKey);
    if (value !== void 0) {
     save(field2.storageKey, value);
    }
   }
  }

  function migrateLegacyNightMode() {
   if (!interfaceConfig.isNightModeEnabled) {
    return false;
   }
   let promotedEqPreset = false;
   let eqPresetMigrated = audioConfig.eqPreset !== "flat";
   if (audioConfig.eqPreset === "flat") {
    audioConfig.eqPreset = "night";
    promotedEqPreset = true;
    const eqField = getUserConfigStorageField("eqPreset");
    try {
     if (eqField) {
      platformContext.storage.save(eqField.storageKey, "night");
      eqPresetMigrated = true;
     }
    } catch (error) {
     Logger.warn('[Storage] Could not migrate "isNightModeEnabled" to eqPreset', error);
    }
   }
   if (eqPresetMigrated) {
    interfaceConfig.isNightModeEnabled = false;
    const nightField = getUserConfigStorageField("isNightModeEnabled");
    try {
     if (nightField) platformContext.storage.save(nightField.storageKey, false);
    } catch (error) {
     Logger.warn('[Storage] Could not clear legacy "isNightModeEnabled"', error);
    }
   }
   return promotedEqPreset;
  }

  function migrateLegacyRoomPreset() {
   const roomField = getUserConfigStorageField("roomPreset");
   if (!roomField || safeStorageLoad(roomField.storageKey) !== STORAGE_MISS$1) {
    return;
   }
   if (safeStorageLoad(storageKey("SPATIAL_MODE_LEGACY")) !== "cinema") {
    return;
   }
   const legacyRaw = safeStorageLoad(storageKey("ROOM_PRESET_LEGACY"));
   const migratedRoom = typeof legacyRaw === "string" && roomPresetIsActive(legacyRaw) ? legacyRaw : "hall";
   audioConfig.roomPreset = migratedRoom;
   try {
    platformContext.storage.save(roomField.storageKey, migratedRoom);
   } catch (error) {
    Logger.warn('[Storage] Could not migrate "roomPreset"; using derived value', error);
   }
  }

  function migrateLegacyStereoWidth() {
   const widthField = getUserConfigStorageField("stereoWidth");
   if (!widthField || safeStorageLoad(widthField.storageKey) !== STORAGE_MISS$1) {
    return;
   }
   const legacyMode = safeStorageLoad(storageKey("SPATIAL_MODE_LEGACY"));
   if (legacyMode !== "cinema" && legacyMode !== "cinema_ms" && legacyMode !== "cinema_psy") {
    return;
   }
   const legacyWidth = safeStorageLoad(storageKey("STEREO_WIDTH_LEGACY"));
   const migratedWidth = typeof legacyWidth === "number" && Number.isFinite(legacyWidth) ? Math.max(0, Math.min(200, legacyWidth)) : 100;
   audioConfig.stereoWidth = migratedWidth;
   try {
    platformContext.storage.save(widthField.storageKey, migratedWidth);
   } catch (error) {
    Logger.warn('[Storage] Could not migrate "stereoWidth"; using derived value', error);
   }
  }

  function loadUserConfig() {
   resetUserConfig();
   for (const field2 of USER_CONFIG_STORAGE_FIELDS) {
    writeConfigField(field2.configKey, loadSchemaField(field2));
   }
   migrateLegacyNightMode();
   migrateLegacyRoomPreset();
   migrateLegacyStereoWidth();
   playbackConfig.isPodcastModeEnabled = false;
   const codecField = getUserConfigStorageField("videoCodecMode");
   const storedCodecMode = codecField ? safeStorageLoad(codecField.storageKey) : STORAGE_MISS$1;
   if (storedCodecMode === STORAGE_MISS$1 && systemConfig.videoCodecMode === "auto" && systemConfig.isH264OnlyEnabled) {
    systemConfig.videoCodecMode = "h264";
    try {
     if (codecField) {
      platformContext.storage.save(codecField.storageKey, "h264");
     }
    } catch (error) {
     Logger.warn('[Storage] Could not migrate "videoCodecMode"; using derived value', error);
    }
   }
   systemConfig.isH264OnlyEnabled = systemConfig.videoCodecMode === "h264";
   playbackConfig.fixedDefaultSpeedValue = Math.max(playbackConfig.minSpeed, Math.min(playbackConfig.maxSpeed, playbackConfig.fixedDefaultSpeedValue));
   playbackConfig.smartReviewSpeed = Math.max(playbackConfig.minSpeed, Math.min(playbackConfig.maxSpeed, playbackConfig.smartReviewSpeed));
  }

  const QUALITY_OVERRIDE_OWNERS_KEY = `${STORAGE_PREFIX$1}quality-override-owners`;

  const QUALITY_OVERRIDE_OWNER_PREFIX = `${STORAGE_PREFIX$1}quality-override-owner-`;

  const QUALITY_OVERRIDE_OWNER_TTL_MS = 3 * 60 * 1e3;

  function createTabOverrideId() {
   if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
   }
   return `ytt-tab-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  }

  const TAB_OVERRIDE_ID = createTabOverrideId();

  function loadPlaybackSpeed(storage, defaultValue = 1) {
   const loaded = storage.load(CONFIG.storageKeys.speed, defaultValue);
   return isUsableStoredValue(loaded, defaultValue) ? loaded : defaultValue;
  }

  function savePlaybackSpeed(storage, speed) {
   storage.save(CONFIG.storageKeys.speed, speed);
  }

  function loadShortsPlaybackSpeed(storage, defaultValue = 1) {
   const loaded = storage.load(CONFIG.storageKeys.shortsSpeed, defaultValue);
   return isUsableStoredValue(loaded, defaultValue) ? loaded : defaultValue;
  }

  function saveShortsPlaybackSpeed(storage, speed) {
   storage.save(CONFIG.storageKeys.shortsSpeed, speed);
  }

  function isUsableOverrideFlag(storage) {
   const loaded = storage.load(CONFIG.storageKeys.QUALITY_OVERRIDE_ACTIVE, false);
   return isUsableStoredValue(loaded, false) ? loaded : false;
  }

  function isValidLeaseTimestamp(timestamp, now) {
   if (typeof timestamp !== "number" || !Number.isFinite(timestamp)) {
    return false;
   }
   const ageMs = now - timestamp;
   return ageMs < QUALITY_OVERRIDE_OWNER_TTL_MS && ageMs > -QUALITY_OVERRIDE_OWNER_TTL_MS;
  }

  function listPerTabOwnerKeys(storage) {
   if (typeof storage.listKeys !== "function" || typeof storage.delete !== "function") {
    return null;
   }
   const keys = storage.listKeys(QUALITY_OVERRIDE_OWNER_PREFIX);
   return Array.isArray(keys) ? keys : null;
  }

  function readValidPerTabQualityOverrideOwners(storage, ownerKeys, now, pruneExpired, skipTabId) {
   const valid = {};
   for (const key of ownerKeys) {
    if (!key.startsWith(QUALITY_OVERRIDE_OWNER_PREFIX)) {
     continue;
    }
    const tabId = key.slice(QUALITY_OVERRIDE_OWNER_PREFIX.length);
    if (!tabId || tabId === skipTabId) {
     continue;
    }
    const timestamp = storage.load(key, null);
    if (isValidLeaseTimestamp(timestamp, now)) {
     valid[tabId] = timestamp;
    } else if (pruneExpired) {
     storage.delete?.(key);
    }
   }
   return valid;
  }

  function isQualityOverrideActive(storage, now = Date.now()) {
   const ownerKeys = listPerTabOwnerKeys(storage);
   if (ownerKeys !== null) {
    const perTabOwners = readValidPerTabQualityOverrideOwners(storage, ownerKeys, now, false);
    if (Object.keys(perTabOwners).length > 0) {
     return true;
    }
   }
   return isUsableOverrideFlag(storage);
  }

  function setQualityOverrideActive(storage, isActive) {
   storage.save(CONFIG.storageKeys.QUALITY_OVERRIDE_ACTIVE, isActive);
  }

  function readValidQualityOverrideOwners(storage, now) {
   const raw = storage.load(QUALITY_OVERRIDE_OWNERS_KEY, null);
   if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return {};
   }
   const valid = {};
   for (const [id, timestamp] of Object.entries(raw)) {
    if (id.length > 0 && isValidLeaseTimestamp(timestamp, now)) {
     valid[id] = timestamp;
    }
   }
   return valid;
  }

  function claimQualityOverride(storage, tabId, now = Date.now()) {
   const ownerKeys = listPerTabOwnerKeys(storage);
   if (ownerKeys !== null) {
    storage.save(`${QUALITY_OVERRIDE_OWNER_PREFIX}${tabId}`, now);
    readValidPerTabQualityOverrideOwners(storage, ownerKeys, now, true, tabId);
    return;
   }
   const owners = readValidQualityOverrideOwners(storage, now);
   owners[tabId] = now;
   storage.save(QUALITY_OVERRIDE_OWNERS_KEY, owners);
   setQualityOverrideActive(storage, true);
  }

  function releaseQualityOverride(storage, tabId, now = Date.now()) {
   const ownerKeys = listPerTabOwnerKeys(storage);
   if (ownerKeys !== null) {
    storage.delete?.(`${QUALITY_OVERRIDE_OWNER_PREFIX}${tabId}`);
    const remainingPerTab = readValidPerTabQualityOverrideOwners(storage, ownerKeys, now, true, tabId);
    const legacyOwners = readValidQualityOverrideOwners(storage, now);
    if (Object.prototype.hasOwnProperty.call(legacyOwners, tabId)) {
     delete legacyOwners[tabId];
     if (Object.keys(legacyOwners).length > 0) {
      storage.save(QUALITY_OVERRIDE_OWNERS_KEY, legacyOwners);
     } else {
      storage.delete?.(QUALITY_OVERRIDE_OWNERS_KEY);
     }
    }
    const hasAnyRemainingOwner = Object.keys(remainingPerTab).length > 0 || Object.keys(legacyOwners).length > 0;
    if (!hasAnyRemainingOwner && isUsableOverrideFlag(storage)) {
     setQualityOverrideActive(storage, false);
    }
    return;
   }
   const owners = readValidQualityOverrideOwners(storage, now);
   delete owners[tabId];
   storage.save(QUALITY_OVERRIDE_OWNERS_KEY, owners);
   setQualityOverrideActive(storage, Object.keys(owners).length > 0);
  }

  function hasOtherQualityOverrideOwners(storage, tabId, now = Date.now()) {
   const legacyOwners = readValidQualityOverrideOwners(storage, now);
   if (Object.keys(legacyOwners).some(id => id !== tabId)) {
    return true;
   }
   const ownerKeys = listPerTabOwnerKeys(storage);
   if (ownerKeys !== null) {
    const perTabOwners = readValidPerTabQualityOverrideOwners(storage, ownerKeys, now, false, tabId);
    return Object.keys(perTabOwners).length > 0;
   }
   return false;
  }

  function consumeExpiredQualityOverrideOwners(storage, now = Date.now()) {
   let hadExpired = false;
   const ownerKeys = listPerTabOwnerKeys(storage);
   if (ownerKeys !== null) {
    for (const key of ownerKeys) {
     if (!key.startsWith(QUALITY_OVERRIDE_OWNER_PREFIX)) {
      continue;
     }
     const tabId = key.slice(QUALITY_OVERRIDE_OWNER_PREFIX.length);
     const timestamp = storage.load(key, null);
     if (!tabId || !isValidLeaseTimestamp(timestamp, now)) {
      storage.delete?.(key);
      if (tabId) {
       hadExpired = true;
      }
     }
    }
   }
   const rawLegacy = storage.load(QUALITY_OVERRIDE_OWNERS_KEY, null);
   if (rawLegacy && typeof rawLegacy === "object" && !Array.isArray(rawLegacy)) {
    const nextLegacy = {};
    let legacyMutated = false;
    for (const [id, timestamp] of Object.entries(rawLegacy)) {
     if (id.length > 0 && isValidLeaseTimestamp(timestamp, now)) {
      nextLegacy[id] = timestamp;
     } else {
      legacyMutated = true;
      if (id.length > 0) {
       hadExpired = true;
      }
     }
    }
    if (legacyMutated) {
     if (Object.keys(nextLegacy).length > 0) {
      storage.save(QUALITY_OVERRIDE_OWNERS_KEY, nextLegacy);
     } else if (typeof storage.delete === "function") {
      storage.delete(QUALITY_OVERRIDE_OWNERS_KEY);
     } else {
      storage.save(QUALITY_OVERRIDE_OWNERS_KEY, {});
     }
    }
   }
   return hadExpired;
  }

  function loadActiveSettingsTab(storage, defaultValue) {
   const loaded = storage.load(SETTINGS_ACTIVE_TAB_STORAGE_KEY, defaultValue);
   return isUsableStoredValue(loaded, defaultValue) ? loaded : defaultValue;
  }

  function saveActiveSettingsTab(storage, tabId) {
   storage.save(SETTINGS_ACTIVE_TAB_STORAGE_KEY, tabId);
  }

  function saveToStorage(key, value) {
   try {
    platformContext.storage.save(key, value);
   } catch (_e) {
    ErrorHandler.handle(_e, "Storage.save");
   }
  }

  function loadFromStorage(key, defaultValue) {
   try {
    return platformContext.storage.load(key, defaultValue);
   } catch {
    return defaultValue;
   }
  }

  function deleteFromStorage(key) {
   try {
    platformContext.storage.delete(key);
   } catch (_e) {
    ErrorHandler.handle(_e, "Storage.delete");
   }
  }

  function listFromStorage(prefix) {
   try {
    return platformContext.storage.listKeys?.(prefix);
   } catch {
    return void 0;
   }
  }

  const runtimeStorageAdapter = {
   load: loadFromStorage,
   save: saveToStorage,
   delete: deleteFromStorage,
   listKeys: listFromStorage
  };

  const Storage = {
   save: saveToStorage,
   load: loadFromStorage,
   delete: deleteFromStorage,
   loadPlaybackSpeed(defaultValue = 1) {
    return loadPlaybackSpeed(runtimeStorageAdapter, defaultValue);
   },
   savePlaybackSpeed(speed) {
    savePlaybackSpeed(runtimeStorageAdapter, speed);
   },
   loadShortsPlaybackSpeed(defaultValue = 1) {
    return loadShortsPlaybackSpeed(runtimeStorageAdapter, defaultValue);
   },
   saveShortsPlaybackSpeed(speed) {
    saveShortsPlaybackSpeed(runtimeStorageAdapter, speed);
   },
   isQualityOverrideActive(now = Date.now()) {
    return isQualityOverrideActive(runtimeStorageAdapter, now);
   },
   setQualityOverrideActive(isActive) {
    setQualityOverrideActive(runtimeStorageAdapter, isActive);
   },
   claimQualityOverride(tabId = TAB_OVERRIDE_ID, now = Date.now()) {
    claimQualityOverride(runtimeStorageAdapter, tabId, now);
   },
   releaseQualityOverride(tabId = TAB_OVERRIDE_ID, now = Date.now()) {
    releaseQualityOverride(runtimeStorageAdapter, tabId, now);
   },
   hasOtherQualityOverrideOwners(tabId = TAB_OVERRIDE_ID, now = Date.now()) {
    return hasOtherQualityOverrideOwners(runtimeStorageAdapter, tabId, now);
   },
   consumeExpiredQualityOverrideOwners(now = Date.now()) {
    return consumeExpiredQualityOverrideOwners(runtimeStorageAdapter, now);
   },
   loadActiveSettingsTab(defaultValue) {
    return loadActiveSettingsTab(runtimeStorageAdapter, defaultValue);
   },
   saveActiveSettingsTab(tabId) {
    saveActiveSettingsTab(runtimeStorageAdapter, tabId);
   },
   loadConfigValue(configKey) {
    return loadConfigValue(configKey);
   },
   saveConfigValue(configKey, value = readConfigField(configKey)) {
    return saveConfigValue(saveToStorage, configKey, value);
   },
   saveConfigValues(...configKeys) {
    saveConfigValues(saveToStorage, ...configKeys);
   },
   saveUserConfig() {
    saveUserConfig(saveToStorage);
   },
   loadUserConfig() {
    loadUserConfig();
   },
   flush() {
    try {
     return platformContext.storage.flush?.();
    } catch {
     return void 0;
    }
   },
   resetAll: resetAllStorage
  };

  const TICKS_BETWEEN_WRITES = 60;

  const TimeSaved = {
   videoKey: "",
   videoSeconds: 0,
   pendingSeconds: 0,
   ticks: 0,
   onUpdate: null,
   getVideoSeconds() {
    return this.videoKey === getWatchKey() ? this.videoSeconds : 0;
   },
   syncVideo(key = getWatchKey()) {
    if (key !== this.videoKey) {
     this.videoKey = key;
     this.videoSeconds = 0;
    }
   },
   record(seconds, rate, key = getWatchKey()) {
    this.syncVideo(key);
    const before = this.videoSeconds;
    this.videoSeconds = Math.max(0, before + seconds * (rate - 1));
    this.pendingSeconds += this.videoSeconds - before;
    this.ticks += 1;
    if (this.ticks >= TICKS_BETWEEN_WRITES) {
     this.persist();
    }
    this.onUpdate?.();
   },
   getTotal() {
    const stored = Number(Storage.load(CONFIG.storageKeys.timeSavedTotal, interfaceConfig.timeSavedTotal));
    if (Number.isFinite(stored) && stored >= 0) {
     interfaceConfig.timeSavedTotal = stored;
    }
    return Math.max(0, interfaceConfig.timeSavedTotal + this.pendingSeconds);
   },
   persist() {
    this.ticks = 0;
    if (this.pendingSeconds === 0) {
     return;
    }
    const stored = Number(Storage.load(CONFIG.storageKeys.timeSavedTotal, interfaceConfig.timeSavedTotal));
    const base = Number.isFinite(stored) ? stored : 0;
    interfaceConfig.timeSavedTotal = Math.max(0, base + this.pendingSeconds);
    this.pendingSeconds = 0;
    Storage.saveConfigValue("timeSavedTotal");
   },
   reset() {
    this.videoSeconds = 0;
    this.pendingSeconds = 0;
    interfaceConfig.timeSavedTotal = 0;
    Storage.saveConfigValue("timeSavedTotal");
    this.onUpdate?.();
   }
  };

  const SETTINGS_GROUP_LOOK = {
   speed_basic: {
    icon: "gauge",
    tone: "brand",
    helpFeatureName: "Basic"
   },
   speed_behavior: {
    icon: "sliders",
    tone: "brand",
    helpFeatureName: "Behavior"
   },
   turbo: {
    icon: "rocketLaunch",
    tone: "green",
    helpFeatureName: "Turbo Mode"
   },
   auto_speed: {
    icon: "group_trainer",
    tone: "green",
    helpFeatureName: "Auto Speed"
   },
   volume_control: {
    icon: "group_volume",
    tone: "amber",
    helpFeatureName: "Volume & Balance"
   },
   audio_eq: {
    icon: "eq_flat",
    tone: "amber",
    helpFeatureName: "Equalizer"
   },
   audio_spatial: {
    icon: "group_spatial",
    tone: "amber",
    helpFeatureName: "Spatial Audio Effects"
   },
   video_ads: {
    icon: "monitorPlay",
    tone: "brand",
    helpFeatureName: "Playback"
   },
   review: {
    icon: "review",
    tone: "amber",
    helpFeatureName: "Smart Review"
   },
   shorts: {
    icon: "play",
    tone: "green",
    helpFeatureName: "Shorts & Live"
   },
   time_saved: {
    icon: "group_time_saved",
    tone: "green",
    helpFeatureName: "Time Saved"
   },
   interface: {
    icon: "group_interface",
    tone: "brand",
    helpFeatureName: "Interface"
   },
   effects: {
    icon: "group_effects",
    tone: "amber",
    helpFeatureName: "Effects"
   },
   shortcuts: {
    icon: "keyboard",
    tone: "amber",
    helpFeatureName: "Keyboard"
   },
   advanced: {
    icon: "cpu",
    tone: "brand",
    helpFeatureName: "Advanced"
   }
  };

  const SETTINGS_TAB_LOOK = [ {
   id: "speed",
   icon: "lightning",
   tone: "brand",
   titleKey: "SETTINGS.SECTIONS.SPEED_CONTROL",
   shortLabelKey: "SETTINGS.TAB_LABELS.SPEED",
   helpSectionName: "Speed Control"
  }, {
   id: "audio",
   icon: "speakerHigh",
   tone: "amber",
   titleKey: "SETTINGS.SECTIONS.AUDIO",
   shortLabelKey: "SETTINGS.TAB_LABELS.AUDIO",
   helpSectionName: "Audio"
  }, {
   id: "tools",
   icon: "wrench",
   tone: "green",
   titleKey: "SETTINGS.SECTIONS.FEATURES",
   shortLabelKey: "SETTINGS.TAB_LABELS.TOOLS",
   helpSectionName: "Tools"
  }, {
   id: "system",
   icon: "gear",
   tone: "brand",
   titleKey: "SETTINGS.SECTIONS.SYSTEM",
   shortLabelKey: "SETTINGS.TAB_LABELS.SYSTEM",
   helpSectionName: "System"
  } ];

  const SETTINGS_TAB_TONES = Object.fromEntries(SETTINGS_TAB_LOOK.map(tab => [ tab.id, tab.tone ]));

  const QUICK_TOOL_LOOK = {
   cinemaMode: {
    icon: "cinema",
    tone: "brand"
   },
   screenshot: {
    icon: "screenshot",
    tone: "green"
   },
   speedAdaptiveClarity: {
    icon: "speedAdaptiveClarity",
    tone: "amber"
   },
   podcastMode: {
    icon: "headphones",
    tone: "amber"
   },
   liveRewind: {
    icon: "liveRewind",
    tone: "brand"
   },
   silenceSkip: {
    icon: "silenceSpeed",
    tone: "green"
   }
  };

  const HELP_FEATURE_ICONS = Object.fromEntries(Object.values(SETTINGS_GROUP_LOOK).map(entry => [ entry.helpFeatureName, entry.icon ]));

  const HELP_TAB_ICONS = Object.fromEntries(SETTINGS_TAB_LOOK.map(tab => [ tab.helpSectionName, tab.icon ]));

  const HELP_SECTION_TONES = {
   overview: "brand",
   diagnostics: "amber",
   shortcuts: "amber",
   ...Object.fromEntries(SETTINGS_TAB_LOOK.map(tab => [ tab.helpSectionName, tab.tone ]))
  };

  let registered = null;

  function registerPageRealm(source2) {
   registered = source2;
  }

  function source() {
   return registered ?? globalThis;
  }

  function pageWindow() {
   const page = source().unsafeWindow;
   if (!page) {
    return window;
   }
   return page.wrappedJSObject ?? page;
  }

  function pageRealm() {
   const target = pageWindow();
   const {exportFunction: exportFunction2, cloneInto: cloneInto2} = source();
   if (target !== window && typeof exportFunction2 === "function" && typeof cloneInto2 === "function") {
    return {
     target,
     bridge: {
      exportFunction: exportFunction2,
      cloneInto: cloneInto2
     }
    };
   }
   return {
    target
   };
  }

  function toConsoleValue(value, target, cloneInto2) {
   if (!cloneInto2 || value === null || typeof value !== "object") {
    return value;
   }
   try {
    return cloneInto2(value, target);
   } catch {
    return void 0;
   }
  }

  function exposeToConsole(name, fn) {
   const {target, bridge} = pageRealm();
   try {
    target[name] = bridge ? bridge.exportFunction(() => toConsoleValue(fn(), target, bridge.cloneInto), target) : fn;
   } catch {}
  }

  const fnToString = Function.prototype.toString;

  function isNativeFunction(fn) {
   if (typeof fn !== "function") return false;
   try {
    return fnToString.call(fn).includes("[native code]");
   } catch {
    return false;
   }
  }

  const initialHiddenGetter = typeof Document !== "undefined" ? Object.getOwnPropertyDescriptor(Document.prototype, "hidden")?.get : void 0;

  const initialWinAdd = typeof Window !== "undefined" ? Window.prototype.addEventListener : void 0;

  const initialWinRemove = typeof Window !== "undefined" ? Window.prototype.removeEventListener : void 0;

  const nativeRequestAnimationFrame = typeof window !== "undefined" && isNativeFunction(window.requestAnimationFrame) ? window.requestAnimationFrame.bind(window) : void 0;

  const nativeCancelAnimationFrame = typeof window !== "undefined" && isNativeFunction(window.cancelAnimationFrame) ? window.cancelAnimationFrame.bind(window) : void 0;

  let compositorOccluded = false;

  let compositorOccludedSince = 0;

  function getCurrentHiddenElapsedMs() {
   if (!compositorOccluded || compositorOccludedSince <= 0) return 0;
   return Math.max(0, Date.now() - compositorOccludedSince);
  }

  function resolveRawDocument() {
   if (typeof document === "undefined") return null;
   return document.documentElement?.ownerDocument ?? document;
  }

  function resolveRawWindow(rawDoc) {
   if (rawDoc?.defaultView) {
    return rawDoc.defaultView;
   }
   if (typeof window !== "undefined") {
    return pageWindow();
   }
   return null;
  }

  function isDocumentHidden() {
   if (typeof document === "undefined") return false;
   const ownDesc = Object.getOwnPropertyDescriptor(document, "hidden");
   if (ownDesc && "value" in ownDesc && ownDesc.value === true) {
    return true;
   }
   if (compositorOccluded) {
    return true;
   }
   const rawDoc = resolveRawDocument();
   if (rawDoc && initialHiddenGetter) {
    try {
     if (initialHiddenGetter.call(rawDoc)) {
      return true;
     }
    } catch {}
   }
   if (ownDesc && "value" in ownDesc && typeof ownDesc.value === "boolean") {
    return ownDesc.value;
   }
   return Boolean(document.hidden);
  }

  function onDocumentVisibilityChange(scope, listener2) {
   const rawDoc = resolveRawDocument();
   if (!rawDoc) return;
   const rawWin = resolveRawWindow(rawDoc);
   compositorOccluded = false;
   compositorOccludedSince = 0;
   let lastHidden = isDocumentHidden();
   const seenEvents = new WeakSet;
   const emitIfChanged = forceEvent => {
    if (forceEvent && typeof forceEvent === "object") {
     if (seenEvents.has(forceEvent)) return;
     seenEvents.add(forceEvent);
    }
    const nextHidden = isDocumentHidden();
    if (forceEvent || nextHidden !== lastHidden) {
     lastHidden = nextHidden;
     listener2();
    }
   };
   const onVisibilityEvent = event => {
    if (isNativeFunction(initialHiddenGetter)) {
     try {
      if (!initialHiddenGetter.call(rawDoc)) {
       compositorOccluded = false;
       compositorOccludedSince = 0;
      }
     } catch {}
    }
    emitIfChanged(event);
   };
   if (rawWin) {
    let attachedInitialWin = false;
    if (initialWinAdd && initialWinRemove) {
     try {
      initialWinAdd.call(rawWin, "visibilitychange", onVisibilityEvent, true);
      attachedInitialWin = true;
      scope.add(() => {
       try {
        initialWinRemove.call(rawWin, "visibilitychange", onVisibilityEvent, true);
       } catch {
        rawWin.removeEventListener("visibilitychange", onVisibilityEvent, true);
       }
      });
     } catch {
      attachedInitialWin = false;
     }
    }
    if (!attachedInitialWin) {
     scope.on(rawWin, "visibilitychange", onVisibilityEvent, true);
    }
   }
   scope.on(document, "visibilitychange", onVisibilityEvent, true);
   const raf = rawWin && isNativeFunction(rawWin.requestAnimationFrame) ? rawWin.requestAnimationFrame.bind(rawWin) : nativeRequestAnimationFrame;
   const caf = rawWin && isNativeFunction(rawWin.cancelAnimationFrame) ? rawWin.cancelAnimationFrame.bind(rawWin) : nativeCancelAnimationFrame;
   if (raf && caf) {
    let pendingRafId = null;
    let pingArmedAt = 0;
    let lastVisibleRafAt = Date.now();
    const armCompositorPing = () => {
     if (pendingRafId !== null) return;
     pingArmedAt = Date.now();
     pendingRafId = raf(() => {
      pendingRafId = null;
      lastVisibleRafAt = Date.now();
      if (compositorOccluded) {
       compositorOccluded = false;
       compositorOccludedSince = 0;
       emitIfChanged();
      }
     });
    };
    scope.setInterval(() => {
     if (!playbackConfig.isAutoPodcastEnabled && !compositorOccluded) {
      if (pendingRafId !== null) {
       caf(pendingRafId);
       pendingRafId = null;
      }
      return;
     }
     if (pendingRafId !== null) {
      if (!compositorOccluded && Date.now() - pingArmedAt >= 450) {
       compositorOccluded = true;
       compositorOccludedSince = lastVisibleRafAt > 0 ? Math.min(pingArmedAt, lastVisibleRafAt + 250) : pingArmedAt;
       emitIfChanged();
      }
      return;
     }
     armCompositorPing();
    }, 500);
    scope.add(() => {
     if (pendingRafId !== null) {
      caf(pendingRafId);
      pendingRafId = null;
     }
     compositorOccluded = false;
     compositorOccludedSince = 0;
    });
   }
  }

  function assessVoiceActivity(bins, previous, sampleRate) {
   if (!bins.length || !Number.isFinite(sampleRate) || sampleRate <= 0) {
    return {
     active: true,
     unvoiced: true,
     speechOnset: true,
     subBassRumble: false,
     speechToBassRatio: 1
    };
   }
   const width = sampleRate / 2 / bins.length;
   const first = Math.max(1, Math.floor(150 / width));
   const speechFirst = Math.max(first, Math.floor(300 / width));
   const consonantStart = Math.max(first + 1, Math.floor(1800 / width));
   const split = Math.min(bins.length - 1, Math.ceil(3400 / width));
   const last = Math.min(bins.length - 1, Math.ceil(8e3 / width));
   if (first >= split || split >= last) {
    return {
     active: true,
     unvoiced: true,
     speechOnset: true,
     subBassRumble: false,
     speechToBassRatio: 1
    };
   }
   let bassSum = 0;
   for (let index = 0; index < speechFirst; index += 1) {
    bassSum += bins[index];
   }
   const bassMean = bassSum / Math.max(1, speechFirst);
   let low = 0;
   let high = 0;
   let speechSum = 0;
   let speechPeak = 0;
   let basalLow = 0;
   let consonantBand = 0;
   let peak = 0;
   let consonantPeak = 0;
   let flux = 0;
   let prior = 0;
   for (let index = first; index <= last; index += 1) {
    const value = bins[index];
    if (index <= split) {
     low += value;
     peak = Math.max(peak, value);
     if (index >= speechFirst) {
      speechSum += value;
      speechPeak = Math.max(speechPeak, value);
     }
    } else {
     high += value;
    }
    if (index < consonantStart) {
     basalLow += value;
    } else {
     consonantBand += value;
     consonantPeak = Math.max(consonantPeak, value);
    }
    if (previous?.length === bins.length) {
     prior += previous[index];
     flux += Math.max(0, value - previous[index]);
    }
   }
   const lowMean = low / (split - first + 1);
   const speechMean = speechSum / Math.max(1, split - speechFirst + 1);
   const highMean = high / (last - split);
   const basalMean = basalLow / Math.max(1, consonantStart - first);
   const consonantMean = consonantBand / Math.max(1, last - consonantStart + 1);
   const count = last - first + 1;
   const structured = peak >= 4 && peak > lowMean * 2.5;
   const unvoiced = highMean >= 4 && highMean > lowMean * 1.5 || consonantPeak >= 10 && consonantMean >= 3.5 && consonantMean > basalMean * 1.5;
   const onset = previous?.length === bins.length && low + high > prior * 1.5 && flux / count >= 6;
   const speechOnset = unvoiced || speechPeak >= 12 && speechPeak > speechMean * 2 && speechPeak > bassMean * 1.2 && speechMean >= bassMean * .2;
   const subBassRumble = !unvoiced && bassMean >= 100 && bassMean > speechMean * 8;
   const speechToBassRatio = bassMean > 0 ? Math.min(1, speechMean / bassMean) : 1;
   return {
    active: structured || unvoiced || onset,
    unvoiced,
    speechOnset,
    subBassRumble,
    speechToBassRatio
   };
  }

  const SILENCE_HYSTERESIS = .02;

  const SPEECH_LOW_HZ = 300;

  const SPEECH_HIGH_HZ = 3400;

  const FALLBACK_SAMPLE_RATE = 48e3;

  const WAVEFORM_FFT_CEILING = 4;

  const WAVEFORM_MIN_RMS = 1 / 65536;

  const WAVEFORM_ACTIVITY_RATIO = 1 / 16;

  const SILENCE_PEAK_RATIO = .5;

  const SILENCE_MIN_PEAK_REFERENCE = .02;

  const SILENCE_MIN_CONTRAST = .2;

  const SILENCE_FLOOR_SHARE = .25;

  const SILENCE_FLOOR_RISE = .01;

  const AUDIO_RETRY_LIMIT = 8;

  const AUDIO_RETRY_STABLE_MS = 2e3;

  const stableAudioSince = new WeakMap;

  const legacyCapturePassthroughCleanup = new WeakMap;

  const streamTrackGuardListeners = new WeakMap;

  const lastScheduledPollMs = new WeakMap;

  function stopAndDetachTrack(stream, track) {
   try {
    track.stop();
   } catch (error) {
    Logger.warn("[SilenceSkipper] Failed to stop a captured track:", error);
   }
   try {
    stream.removeTrack?.(track);
   } catch {}
  }

  function setStreamTrackGuard(stream, listener2) {
   const prev = streamTrackGuardListeners.get(stream);
   if (prev) {
    try {
     stream.removeEventListener?.("addtrack", prev);
    } catch {}
   }
   try {
    stream.addEventListener?.("addtrack", listener2);
    streamTrackGuardListeners.set(stream, listener2);
   } catch {}
  }

  function scheduleNextPoll(ctx, delayMs) {
   lastScheduledPollMs.set(ctx, delayMs);
   ctx.analysisTimer = setTimeout(() => ctx.analyzeAudio(), delayMs);
  }

  function scheduleAudioInitRetry(ctx) {
   if (ctx.audioRetryTimer !== null) {
    return;
   }
   if (ctx.audioRetryCount >= AUDIO_RETRY_LIMIT) {
    Logger.warn("[SilenceSkipper] captureStream still has no audio track; audio detection unavailable for this video");
    const retryCount = ctx.audioRetryCount;
    ctx.cleanup();
    ctx.audioRetryCount = retryCount;
    if (state.currentVideoElement) watchSourceChange(ctx, state.currentVideoElement);
    return;
   }
   ctx.audioRetryCount += 1;
   ctx.audioRetryTimer = setTimeout(() => {
    ctx.audioRetryTimer = null;
    ctx.init();
   }, TIMINGS.SILENCE_AUDIO_RETRY_BACKOFF);
  }

  function watchSourceChange(ctx, video) {
   const rebind = () => {
    const priorRetryCount = ctx.audioRetryCount;
    ctx.audioRetryCount = 0;
    ctx.init();
    if (ctx.enabled && priorRetryCount > 0) {
     ctx.audioRetryCount = priorRetryCount;
    }
   };
   const interrupt = () => {
    ctx.waitingForPlayback = true;
    resetAudioDetection(ctx);
   };
   const ready = () => {
    ctx.waitingForPlayback = false;
    resetAudioDetection(ctx);
    if (ctx.enabled && !ctx.analysisTimer) {
     ctx.analyzeAudio();
    }
   };
   const context = ctx.audioContext;
   const contextChanged = () => {
    if (context?.state !== "running") {
     resetAudioDetection(ctx);
    } else if (ctx.enabled && !ctx.analysisTimer && !video.paused && !video.ended) {
     ctx.analyzeAudio();
    }
   };
   ctx.stopSourceWatch?.();
   video.addEventListener?.("emptied", rebind, {
    once: true
   });
   for (const event of [ "seeking", "waiting", "pause" ]) {
    video.addEventListener?.(event, interrupt);
   }
   for (const event of [ "playing", "seeked" ]) {
    video.addEventListener?.(event, ready);
   }
   context?.addEventListener?.("statechange", contextChanged);
   ctx.stopSourceWatch = () => {
    video.removeEventListener?.("emptied", rebind);
    for (const event of [ "seeking", "waiting", "pause" ]) {
     video.removeEventListener?.(event, interrupt);
    }
    for (const event of [ "playing", "seeked" ]) {
     video.removeEventListener?.(event, ready);
    }
    context?.removeEventListener?.("statechange", contextChanged);
   };
  }

  function initAudioBased(ctx) {
   const video = state.currentVideoElement;
   if (!video) {
    return false;
   }
   const usedLegacyMozCapture = typeof video.captureStream !== "function" && typeof video.mozCaptureStream === "function";
   const capture = video.captureStream ?? video.mozCaptureStream;
   if (!capture) {
    Logger.warn("[SilenceSkipper] captureStream unsupported in this browser; audio detection disabled");
    return false;
   }
   try {
    ctx.audioContext = AudioContextManager.getContext(!video.paused);
    const stream = capture.call(video);
    ctx.audioStream = stream;
    stream.getVideoTracks?.().forEach(track => stopAndDetachTrack(stream, track));
    setStreamTrackGuard(stream, event => {
     const track = event?.track;
     if (track && track.kind === "video") {
      stopAndDetachTrack(stream, track);
     }
    });
    if (stream.getAudioTracks().every(track => track.readyState === "ended")) {
     releaseAudioStream(ctx);
     scheduleAudioInitRetry(ctx);
     return false;
    }
    ctx.analyser = ctx.audioContext.createAnalyser();
    ctx.analyser.fftSize = 256;
    ctx.analyser.smoothingTimeConstant = .1;
    ctx.analysisBuffer = new Uint8Array(ctx.analyser.frequencyBinCount);
    const audioSource = ctx.audioContext.createMediaStreamSource(stream);
    ctx.audioSource = audioSource;
    audioSource.connect(ctx.analyser);
    if (usedLegacyMozCapture && ctx.audioContext.destination && !hasMediaElementSource(video, ctx.audioContext)) {
     const destination = ctx.audioContext.destination;
     audioSource.connect(destination);
     let detached = false;
     let unsubscribe = () => {};
     const detachPassthrough = (preserveAnalyser = true) => {
      if (detached) {
       return;
      }
      detached = true;
      unsubscribe();
      if (legacyCapturePassthroughCleanup.get(ctx) === detachPassthrough) {
       legacyCapturePassthroughCleanup.delete(ctx);
      }
      try {
       audioSource.disconnect(destination);
      } catch {
       try {
        audioSource.disconnect();
        if (preserveAnalyser && ctx.analyser && ctx.audioSource === audioSource) {
         audioSource.connect(ctx.analyser);
        }
       } catch {}
      }
     };
     const existingDetach = legacyCapturePassthroughCleanup.get(ctx);
     if (existingDetach) {
      existingDetach(false);
      legacyCapturePassthroughCleanup.delete(ctx);
     }
     unsubscribe = onMediaElementSourceCreated(mediaEl => {
      if (mediaEl === video) {
       detachPassthrough(true);
      }
     });
     legacyCapturePassthroughCleanup.set(ctx, detachPassthrough);
    }
    ctx.volumePeak = 0;
    ctx.waveformPeak = 0;
    ctx.waveformFloor = null;
    ctx.noiseFloor = null;
    resetAudioDetection(ctx);
    ctx.waitingForPlayback = video.seeking;
    ctx.enabled = true;
    watchSourceChange(ctx, video);
    analyzeAudio(ctx);
    return ctx.enabled;
   } catch (_error) {
    Logger.error("[SilenceSkipper] Audio init failed:", _error);
    const retryCount = ctx.audioRetryCount;
    ctx.cleanup();
    ctx.audioRetryCount = retryCount;
    return false;
   }
  }

  function releaseAudioStream(ctx) {
   legacyCapturePassthroughCleanup.get(ctx)?.(false);
   legacyCapturePassthroughCleanup.delete(ctx);
   const stream = ctx.audioStream;
   if (stream) {
    stream.getTracks().forEach(track => stopAndDetachTrack(stream, track));
    setStreamTrackGuard(stream, event => {
     const track = event?.track;
     if (track) {
      stopAndDetachTrack(stream, track);
     }
    });
   }
   ctx.audioStream = null;
  }

  function readSpeechLevel(ctx, bins) {
   const binWidth = (ctx.audioContext?.sampleRate ?? FALLBACK_SAMPLE_RATE) / 2 / bins.length;
   const first = Math.min(bins.length - 1, Math.floor(SPEECH_LOW_HZ / binWidth));
   const last = Math.min(bins.length - 1, Math.ceil(SPEECH_HIGH_HZ / binWidth));
   let sum = 0;
   for (let index = first; index <= last; index += 1) {
    sum += bins[index];
   }
   return sum / (last - first + 1) / 255;
  }

  function liftOverNoise(ctx, threshold) {
   const floor = ctx.noiseFloor ?? ctx.volumePeak;
   const contrast = ctx.volumePeak - floor;
   if (contrast < SILENCE_MIN_CONTRAST) {
    return threshold;
   }
   return Math.max(threshold, floor + contrast * SILENCE_FLOOR_SHARE);
  }

  function resetAudioDetection(ctx) {
   stableAudioSince.delete(ctx);
   lastScheduledPollMs.delete(ctx);
   ctx.silenceStartTime = null;
   ctx.previousSpectrum = null;
   ctx.waveformFloor = null;
   ctx.lastVoiceTime = null;
   ctx.lastAnalysisTime = null;
   if (ctx.isSkipping) ctx.returnToNormal();
  }

  function analyzeAudio(ctx) {
   if (ctx.analysisTimer !== null) {
    clearTimeout(ctx.analysisTimer);
    ctx.analysisTimer = null;
   }
   if (!ctx.enabled || !ctx.analyser) {
    resetAudioDetection(ctx);
    return;
   }
   const directive = ctx.capabilityDirective ?? DEFAULT_SILENCE_ANALYSIS_DIRECTIVE;
   if (directive.mode === "disabled") {
    resetAudioDetection(ctx);
    ctx.analysisTimer = null;
    return;
   }
   const listensWhileHidden = (playbackConfig.isPodcastModeEnabled || playbackConfig.isAutoPodcastEnabled) && !isShortsPage();
   if (isDocumentHidden() && !listensWhileHidden) {
    Logger.info("[SilenceSkipper] Tab hidden -> Sleep Mode");
    if (ctx.isSkipping) {
     ctx.returnToNormal();
    }
    resetAudioDetection(ctx);
    ctx.analysisTimer = null;
    return;
   }
   if (directive.mode === "deferred") {
    resetAudioDetection(ctx);
    scheduleNextPoll(ctx, directive.idlePollMs);
    return;
   }
   if (!ctx.audioContext || ctx.audioContext.state !== "running") {
    resetAudioDetection(ctx);
    if (ctx.audioContext?.state === "closed" || state.currentVideoElement?.paused || state.currentVideoElement?.ended) {
     ctx.analysisTimer = null;
     return;
    }
    scheduleNextPoll(ctx, directive.idlePollMs);
    return;
   }
   if (!ctx.canRun()) {
    resetAudioDetection(ctx);
    if (state.currentVideoElement?.paused || state.currentVideoElement?.ended) {
     ctx.analysisTimer = null;
     return;
    }
    scheduleNextPoll(ctx, directive.idlePollMs);
    return;
   }
   const capturedStream = ctx.audioSource?.mediaStream;
   const audioTracks = capturedStream ? capturedStream.getAudioTracks() : [];
   if (capturedStream && audioTracks.every(track => track.readyState === "ended")) {
    resetAudioDetection(ctx);
    ctx.analysisTimer = null;
    scheduleAudioInitRetry(ctx);
    return;
   }
   if (audioTracks.some(track => track.muted || track.enabled === false)) {
    resetAudioDetection(ctx);
    scheduleNextPoll(ctx, directive.idlePollMs);
    return;
   }
   const binCount = ctx.analyser.frequencyBinCount;
   if (!ctx.analysisBuffer || ctx.analysisBuffer.length !== binCount) {
    ctx.analysisBuffer = new Uint8Array(binCount);
   }
   const dataArray = ctx.analysisBuffer;
   ctx.analyser.getByteFrequencyData(dataArray);
   const now = Date.now();
   const expectedIntervalMs = lastScheduledPollMs.get(ctx) ?? 0;
   const staleGapMs = ctx.isSkipping ? 500 : Math.max(500, expectedIntervalMs + 250);
   if (ctx.lastAnalysisTime != null && now - ctx.lastAnalysisTime > staleGapMs) {
    resetAudioDetection(ctx);
   }
   const spectral = assessVoiceActivity(dataArray, ctx.previousSpectrum, ctx.audioContext.sampleRate ?? FALLBACK_SAMPLE_RATE);
   let activity = spectral.active;
   let validObservation = audioTracks.some(track => track.readyState === "live");
   if (directive.waveformAnalysis && typeof ctx.analyser.getFloatTimeDomainData === "function") {
    const sampleCount = ctx.analyser.fftSize;
    if (!ctx.waveformBuffer || ctx.waveformBuffer.length !== sampleCount) {
     ctx.waveformBuffer = new Float32Array(sampleCount);
    }
    ctx.analyser.getFloatTimeDomainData(ctx.waveformBuffer);
    const tailStart = Math.max(1, sampleCount - Math.max(16, Math.floor(sampleCount / 4)));
    let headSquareSum = 0;
    let tailSquareSum = 0;
    for (let index = 0; index < sampleCount; index += 1) {
     const sample = ctx.waveformBuffer[index];
     if (index < tailStart) {
      headSquareSum += sample * sample;
     } else {
      tailSquareSum += sample * sample;
     }
    }
    const squareSum = headSquareSum + tailSquareSum;
    const meanSquare = squareSum / sampleCount;
    if (!Number.isFinite(meanSquare)) {
     validObservation = false;
     activity = true;
    } else if (meanSquare > 0) {
     const rawRms = Math.sqrt(meanSquare);
     const speechWeight = spectral.subBassRumble ? Math.max(.1, spectral.speechToBassRatio) : 1;
     const rms = rawRms * speechWeight;
     const headRms = Math.sqrt(headSquareSum / tailStart) * speechWeight;
     const tailRms = Math.sqrt(tailSquareSum / (sampleCount - tailStart)) * speechWeight;
     ctx.waveformPeak = Math.max(ctx.waveformPeak ?? 0, rms);
     const relativeThreshold = ctx.waveformPeak >= WAVEFORM_MIN_RMS ? ctx.waveformPeak * WAVEFORM_ACTIVITY_RATIO : WAVEFORM_MIN_RMS;
     const quietPcmFloor = ctx.waveformPeak >= WAVEFORM_MIN_RMS * 64 ? WAVEFORM_MIN_RMS * 6 : WAVEFORM_MIN_RMS;
     let allBelowCeiling = true;
     for (let i = 0; i < binCount; i += 1) {
      if (dataArray[i] >= WAVEFORM_FFT_CEILING) {
       allBelowCeiling = false;
       break;
      }
     }
     const threshold = allBelowCeiling ? Math.min(quietPcmFloor, relativeThreshold) : relativeThreshold;
     const levelActive = rms >= threshold || ctx.isSkipping && tailRms >= threshold;
     const floorRef = Math.max(WAVEFORM_MIN_RMS * 4, ctx.waveformFloor ?? 0);
     const unvoicedOnset = spectral.unvoiced && Math.max(rms, tailRms) >= Math.max(WAVEFORM_MIN_RMS * 4, floorRef * 2.5);
     const tailEdgeAttack = ctx.waveformFloor != null && tailRms >= Math.max(WAVEFORM_MIN_RMS * 8, floorRef * 4) && tailRms >= headRms * 2.5;
     const softVoicedOnset = ctx.waveformFloor != null && spectral.speechOnset && rms >= Math.max(WAVEFORM_MIN_RMS * 8, floorRef * 3.5);
     const skipOnsetActive = ctx.isSkipping && (unvoicedOnset || tailEdgeAttack || softVoicedOnset);
     activity = levelActive || skipOnsetActive;
     if (!activity) {
      ctx.waveformFloor = ctx.waveformFloor == null ? rms : ctx.isSkipping ? ctx.waveformFloor * .9 + rms * .1 : Math.max(rms, ctx.waveformFloor * .9 + rms * .1);
     }
    } else if (ctx.isSkipping) {
     let allZero = true;
     for (let i = 0; i < binCount; i += 1) {
      if (dataArray[i] !== 0) {
       allZero = false;
       break;
      }
     }
     if (allZero) {
      ctx.waveformPeak = 0;
      ctx.waveformFloor = null;
     }
    }
   }
   if (!validObservation) {
    stableAudioSince.delete(ctx);
   } else if (ctx.audioRetryCount > 0) {
    const stableSince = stableAudioSince.get(ctx) ?? now;
    stableAudioSince.set(ctx, stableSince);
    if (now - stableSince >= AUDIO_RETRY_STABLE_MS) {
     ctx.audioRetryCount = 0;
     stableAudioSince.delete(ctx);
    }
   }
   if (!ctx.previousSpectrum || ctx.previousSpectrum.length !== binCount) {
    ctx.previousSpectrum = new Uint8Array(binCount);
   }
   ctx.previousSpectrum.set(dataArray);
   ctx.lastAnalysisTime = now;
   if (activity) ctx.lastVoiceTime = now;
   const voiceHeld = activity || ctx.lastVoiceTime != null && now - ctx.lastVoiceTime < 250;
   const normalizedVolume = readSpeechLevel(ctx, dataArray);
   ctx.volumePeak = Math.max(ctx.volumePeak ?? 0, normalizedVolume);
   const configuredThreshold = playbackConfig.silenceSensitivity || DEFAULTS.SILENCE_SENSITIVITY;
   const hasPeakReference = ctx.volumePeak >= SILENCE_MIN_PEAK_REFERENCE;
   const enterThreshold = liftOverNoise(ctx, hasPeakReference ? Math.min(configuredThreshold, ctx.volumePeak * SILENCE_PEAK_RATIO) : configuredThreshold);
   const exitThreshold = Math.min(enterThreshold + SILENCE_HYSTERESIS, hasPeakReference ? ctx.volumePeak * SILENCE_PEAK_RATIO : Infinity);
   ctx.noiseFloor = Math.min(normalizedVolume, (ctx.noiseFloor ?? normalizedVolume) + SILENCE_FLOOR_RISE);
   const isSilent = !activity && (ctx.isSkipping ? normalizedVolume < exitThreshold : normalizedVolume < enterThreshold);
   if (isSilent && !ctx.isSkipping) {
    if (ctx.silenceStartTime == null) {
     ctx.silenceStartTime = now;
    } else {
     const realDuration = (now - ctx.silenceStartTime) / 1e3;
     const currentRate = state.currentVideoElement ? state.currentVideoElement.playbackRate : 1;
     const videoDuration = realDuration * currentRate;
     if (!voiceHeld && realDuration >= .35 && videoDuration >= (playbackConfig.silenceMinDuration || .5)) {
      ctx.skipSilence();
     }
    }
   } else if (!isSilent || ctx.isSkipping && voiceHeld) {
    ctx.silenceStartTime = null;
    if (ctx.isSkipping) {
     ctx.returnToNormal();
    }
   }
   const idleRate = playbackConfig.isPodcastModeEnabled ? directive.podcastIdlePollMs : directive.idlePollMs;
   scheduleNextPoll(ctx, ctx.isSkipping ? directive.skipPollMs : !activity || ctx.silenceStartTime != null ? directive.activePollMs : idleRate);
  }

  function isStillMounted(video) {
   return !!video && video.isConnected;
  }

  const SoftSeekManager = {
   isFading: false,
   originalVolume: null,
   fadedVideo: null,
   fadeScope: null,
   onSeeking() {
    if (!playbackConfig.isSoftSeekEnabled || !state.currentVideoElement) return;
    const video = state.currentVideoElement;
    if (video.muted) return;
    if (this.isFading && this.fadedVideo === video) {
     this.fadeScope?.dispose();
     this.fadeScope = null;
     video.volume = 0;
     return;
    }
    if (this.isFading) {
     this.restoreAndReset();
    }
    if (video.volume === 0) {
     return;
    }
    this.isFading = true;
    this.fadedVideo = video;
    this.originalVolume = video.volume;
    video.volume = 0;
   },
   onSeeked() {
    if (!this.isFading) return;
    const faded = this.fadedVideo;
    if (!isStillMounted(faded) || this.originalVolume === null || isDocumentHidden()) {
     this.restoreAndReset();
     return;
    }
    this.fadeScope?.dispose();
    const fade = new DisposalScope;
    this.fadeScope = fade;
    fade.setTimeout(() => {
     const buffered = this.fadedVideo;
     if (!isStillMounted(buffered) || this.originalVolume === null || isDocumentHidden()) {
      this.restoreAndReset();
      return;
     }
     const targetVol = this.originalVolume;
     const fadeDurationMs = 200;
     const fadeStartedAt = Date.now();
     fade.setInterval(() => {
      const target = this.fadedVideo;
      if (!isStillMounted(target) || !this.isFading) {
       this.restoreAndReset();
       return;
      }
      if (isDocumentHidden()) {
       target.volume = targetVol;
       this.reset();
       return;
      }
      const progress = Math.min(1, Math.max(0, (Date.now() - fadeStartedAt) / fadeDurationMs));
      if (progress >= 1) {
       target.volume = targetVol;
       this.reset();
      } else {
       target.volume = targetVol * progress;
      }
     }, 40);
    }, 100);
   },
   restoreAndReset() {
    if (this.isFading && this.fadedVideo && this.originalVolume !== null) {
     this.fadedVideo.volume = this.originalVolume;
    }
    this.reset();
   },
   reset() {
    this.isFading = false;
    this.originalVolume = null;
    this.fadedVideo = null;
    this.fadeScope?.dispose();
    this.fadeScope = null;
   }
  };

  const silenceActivityListeners = new Set;

  function subscribeSilenceSkipperActivity(listener2) {
   silenceActivityListeners.add(listener2);
   return () => {
    silenceActivityListeners.delete(listener2);
   };
  }

  function notifySilenceActivity(active) {
   for (const listener2 of [ ...silenceActivityListeners ]) {
    try {
     listener2(active);
    } catch {}
   }
  }

  function initSilenceSkipper(ctx) {
   if (ctx.enabled || ctx.audioRetryTimer !== null || ctx.analysisTimer !== null || ctx.stopSourceWatch !== null) {
    const retryBudget = ctx.audioRetryCount;
    ctx.cleanup();
    ctx.audioRetryCount = retryBudget;
   }
   if (!playbackConfig.isSilenceSkipEnabled || !state.currentVideoElement) {
    return;
   }
   if (initAudioBased(ctx)) {
    ctx.enabled = true;
    ctx.detectionMethod = "audio";
    notifySilenceActivity(true);
    Logger.info("[SilenceSkipper] Using audio-based detection");
    return;
   }
   if (ctx.audioRetryTimer !== null) {
    return;
   }
   Logger.warn("[SilenceSkipper] Audio detection unavailable");
  }

  function cleanupSilenceSkipper(ctx) {
   const wasSkipping = ctx.isSkipping;
   if (ctx.analysisTimer) {
    clearTimeout(ctx.analysisTimer);
    ctx.analysisTimer = null;
   }
   if (ctx.audioRetryTimer) {
    clearTimeout(ctx.audioRetryTimer);
    ctx.audioRetryTimer = null;
   }
   ctx.audioRetryCount = 0;
   ctx.stopSourceWatch?.();
   ctx.stopSourceWatch = null;
   releaseAudioStream(ctx);
   if (ctx.audioSource) {
    try {
     ctx.audioSource.disconnect();
    } catch {}
   }
   ctx.audioContext = null;
   ctx.analyser = null;
   ctx.audioSource = null;
   ctx.analysisBuffer = null;
   ctx.waveformBuffer = null;
   ctx.waveformPeak = 0;
   ctx.waveformFloor = null;
   if (wasSkipping) {
    ctx.returnToNormal();
   } else {
    ctx.isSkipping = false;
   }
   ctx.enabled = false;
   ctx.detectionMethod = null;
   notifySilenceActivity(false);
   ctx.silenceStartTime = null;
   ctx.volumePeak = 0;
   ctx.noiseFloor = null;
   resetAudioDetection(ctx);
   ctx.waitingForPlayback = false;
  }

  function hasSafeBufferedLead(video) {
   if (video.seeking || state.isSeeking || video.readyState < 3 || video.muted || video.volume === 0) {
    return false;
   }
   const target = resolveSilenceSkipTargetSpeed(playbackConfig.silenceSkipSpeed || DEFAULTS.SILENCE_SKIP_SPEED, getUserSpeed());
   const rate = Math.max(video.playbackRate, target);
   const time = video.currentTime;
   if (!Number.isFinite(time) || !Number.isFinite(rate) || rate <= 0) return false;
   const required = Math.max(1, rate * .75);
   const {buffered} = video;
   if (!buffered) return false;
   for (let index = 0; index < buffered.length; index += 1) {
    const start = buffered.start(index);
    const end = buffered.end(index);
    if (!Number.isFinite(start) || !Number.isFinite(end) || end < start) return false;
    if (start <= time && time < end) return end - time >= required;
   }
   return false;
  }

  function canRunSilenceSkipper(ctx) {
   if (!ctx.enabled) return false;
   if (!playbackConfig.isSilenceSkipEnabled) return false;
   if (!state.currentVideoElement) return false;
   if (state.currentVideoElement.paused) return false;
   if (state.currentVideoElement.ended) return false;
   if (ctx.waitingForPlayback || !hasSafeBufferedLead(state.currentVideoElement)) return false;
   if (SoftSeekManager.isFading) return false;
   if (state.isTurboActive) return false;
   if (state.isSmartReviewActive) return false;
   if (isAdPlaying()) return false;
   if (isAtLiveEdge(state.currentVideoElement)) return false;
   return true;
  }

  function resolveSilenceSkipTargetSpeed(skipSpeed, userSpeed) {
   const target = Number.isFinite(skipSpeed) ? Math.min(DEFAULTS.SILENCE_SKIP_SPEED_MAX, Math.max(DEFAULTS.SILENCE_SKIP_SPEED_MIN, skipSpeed)) : DEFAULTS.SILENCE_SKIP_SPEED;
   return Math.max(target, userSpeed);
  }

  function skipSilence(ctx) {
   const video = state.currentVideoElement;
   if (!video || ctx.waitingForPlayback || !hasSafeBufferedLead(video)) {
    resetAudioDetection(ctx);
    return;
   }
   const now = Date.now();
   if (now - ctx.lastSpeedChange < 300) {
    return;
   }
   if (!state.currentVideoElement) {
    return;
   }
   ctx.isSkipping = true;
   ctx.lastSpeedChange = now;
   const userSpeed = getUserSpeed();
   const skipSpeed = playbackConfig.silenceSkipSpeed || DEFAULTS.SILENCE_SKIP_SPEED;
   if (userSpeed > skipSpeed && !ctx.hasShownSpeedPreservedWarning) {
    const ui = tryGetUIBridge();
    if (ui) {
     ui.showToast(t("NOTIFICATIONS.SILENCE_SPEED_PRESERVED", {
      speed: userSpeed.toFixed(2)
     }), "info", 3e3);
     ctx.hasShownSpeedPreservedWarning = true;
    }
   }
   const targetSpeed = resolveSilenceSkipTargetSpeed(skipSpeed, userSpeed);
   requestSpeedOverride(SPEED_OVERRIDE_SOURCES.SILENCE_SKIP, targetSpeed, SPEED_OVERRIDE_PRIORITIES.SILENCE_SKIP);
   state.speedIndicatorElement?.classList.add("skipping");
   if (systemConfig.isDebugModeEnabled) {
    Logger.info(`[SilenceSkipper] Skipping at ${targetSpeed}x (User speed: ${userSpeed}x, Skip speed: ${skipSpeed}x)`);
   }
  }

  function returnToNormalSpeed(ctx) {
   ctx.isSkipping = false;
   ctx.lastSpeedChange = Date.now();
   releaseSpeedOverride(SPEED_OVERRIDE_SOURCES.SILENCE_SKIP);
   state.speedIndicatorElement?.classList.remove("skipping");
   if (state.currentVideoElement) {
    if (systemConfig.isDebugModeEnabled) {
     Logger.info("[SilenceSkipper] Returned to normal speed");
    }
   }
  }

  const SilenceSkipper = {
   enabled: false,
   isSkipping: false,
   capabilityDirective: DEFAULT_SILENCE_ANALYSIS_DIRECTIVE,
   detectionMethod: null,
   audioContext: null,
   analyser: null,
   audioSource: null,
   audioStream: null,
   analysisTimer: null,
   analysisBuffer: null,
   waveformBuffer: null,
   waveformPeak: 0,
   waveformFloor: null,
   previousSpectrum: null,
   lastVoiceTime: null,
   lastAnalysisTime: null,
   waitingForPlayback: false,
   audioRetryTimer: null,
   audioRetryCount: 0,
   stopSourceWatch: null,
   lastSilenceState: false,
   silenceStartTime: null,
   volumePeak: 0,
   noiseFloor: null,
   lastSpeedChange: 0,
   hasShownSpeedPreservedWarning: false,
   init() {
    initSilenceSkipper(this);
   },
   cleanup() {
    cleanupSilenceSkipper(this);
   },
   initAudioBased() {
    return initAudioBased(this);
   },
   analyzeAudio() {
    analyzeAudio(this);
   },
   canRun() {
    return canRunSilenceSkipper(this);
   },
   skipSilence() {
    skipSilence(this);
   },
   returnToNormal() {
    returnToNormalSpeed(this);
   },
   resetLevels() {
    this.volumePeak = 0;
    this.noiseFloor = null;
    this.waveformPeak = 0;
    this.waveformFloor = null;
   },
   applyCapabilityDirective(directive) {
    const prevMode = this.capabilityDirective?.mode ?? "enabled";
    this.capabilityDirective = directive;
    if (directive.mode === "disabled") {
     if (this.analysisTimer !== null) {
      clearTimeout(this.analysisTimer);
      this.analysisTimer = null;
     }
     resetAudioDetection(this);
     return;
    }
    if (prevMode === "disabled" && this.enabled && this.analysisTimer === null) {
     this.analyzeAudio();
    }
   }
  };

  function toggleSilenceSkip(context) {
   playbackConfig.isSilenceSkipEnabled = !playbackConfig.isSilenceSkipEnabled;
   Storage.saveConfigValue("isSilenceSkipEnabled");
   if (playbackConfig.isSilenceSkipEnabled) {
    SilenceSkipper.init();
   } else {
    SilenceSkipper.cleanup();
   }
   Logger.info(`[SilenceSkipper] ${playbackConfig.isSilenceSkipEnabled ? "Enabled" : "Disabled"} via ${context}`);
   return playbackConfig.isSilenceSkipEnabled;
  }

  const DEFAULT_PODCAST_DIRECTIVE = {
   enabled: true,
   qualityEnforceIntervalMs: 3e3
  };

  const LEASE_REFRESH_INTERVAL_MS = 6e4;

  let lastLeaseRefreshAt = 0;

  function refreshQualityLeaseIfNeeded(force = false) {
   const now = Date.now();
   if (force || now - lastLeaseRefreshAt >= LEASE_REFRESH_INTERVAL_MS) {
    lastLeaseRefreshAt = now;
    Storage.claimQualityOverride();
   }
  }

  function resolveRestoreQualityTarget(saved) {
   return !saved || saved === "unknown" || saved === "auto" || saved === "tiny" ? "auto" : saved;
  }

  const ADAPTIVE_QUALITY_MIN = "tiny";

  const ADAPTIVE_QUALITY_MAX = "highres";

  function enforceLowQualityIfNeeded(isActive) {
   if (!isActive || isShortsPage()) {
    return;
   }
   refreshQualityLeaseIfNeeded();
   if (isAdPlaying()) {
    return;
   }
   const current = getPlaybackQuality();
   if (current && current !== "tiny") {
    Logger.info("Podcast Mode enforcing 144p.");
    setPlaybackQualityRange("tiny", "tiny");
   }
  }

  function applyLowQuality(isMainVideo, targetPlayer) {
   if (isAdPlaying()) return;
   if (isMainVideo) {
    setPlaybackQualityRange("tiny", "tiny");
   } else if (targetPlayer.setPlaybackQualityRange) {
    targetPlayer.setPlaybackQualityRange("tiny", "tiny");
   }
  }

  function restorePlaybackQuality(isMainVideo, targetPlayer, restoreTarget) {
   const target = isMainVideo ? restoreTarget : "auto";
   if (isMainVideo && !isShortsPage()) {
    if (target === "auto") {
     setPlaybackQualityRange(ADAPTIVE_QUALITY_MIN, ADAPTIVE_QUALITY_MAX);
    } else {
     setPlaybackQualityRange(target, target);
    }
   } else if (!isMainVideo && targetPlayer.setPlaybackQualityRange) {
    if (target === "auto") {
     targetPlayer.setPlaybackQualityRange(ADAPTIVE_QUALITY_MIN, ADAPTIVE_QUALITY_MAX);
    } else {
     targetPlayer.setPlaybackQualityRange(target, target);
    }
   }
  }

  const ALLOWED_QUALITY_LEVELS = new Set([ "small", "medium", "large", "hd720", "hd1080", "hd1440", "hd2160", "highres" ]);

  function extractQualityMemoryField(raw) {
   try {
    const outer = JSON.parse(raw);
    if (!outer || typeof outer !== "object") {
     return void 0;
    }
    const data = outer.data;
    if (typeof data === "string") {
     try {
      const inner = JSON.parse(data);
      if (inner && typeof inner === "object" && "quality" in inner) {
       return inner.quality;
      }
      return data;
     } catch {
      return data;
     }
    }
    if (data && typeof data === "object" && "quality" in data) {
     return data.quality;
    }
   } catch {
    return void 0;
   }
   return void 0;
  }

  function isLowQualityMemoryValue(raw) {
   const parsedQuality = extractQualityMemoryField(raw);
   if (parsedQuality !== void 0) {
    return parsedQuality === "tiny" || parsedQuality === 144;
   }
   return raw.includes("tiny") || /\\?"quality\\?"\s*:\s*144\b/.test(raw);
  }

  function parseQualityMemoryLevel(raw) {
   if (!raw || isLowQualityMemoryValue(raw)) {
    return null;
   }
   const quality = extractQualityMemoryField(raw);
   if (typeof quality === "number" && Number.isFinite(quality)) {
    if (quality >= 4320) return "highres";
    if (quality >= 2160) return "hd2160";
    if (quality >= 1440) return "hd1440";
    if (quality >= 1080) return "hd1080";
    if (quality >= 720) return "hd720";
    if (quality >= 480) return "large";
    if (quality >= 360) return "medium";
    if (quality >= 240) return "small";
    return null;
   }
   if (typeof quality === "string") {
    return ALLOWED_QUALITY_LEVELS.has(quality) ? quality : null;
   }
   return null;
  }

  function restoreYouTubeQualityMemory(savedMemory, logPrefix) {
   try {
    if (savedMemory !== null && !isLowQualityMemoryValue(savedMemory)) {
     HostStorageService.writeYouTubeQualityMemory(savedMemory);
    } else {
     HostStorageService.clearYouTubeQualityMemory();
    }
   } catch (error) {
    if (logPrefix) {
     console.warn(logPrefix, error);
    }
   }
  }

  function clearQualityOverrideLease(logPrefix, savedMemory = null) {
   try {
    Storage.releaseQualityOverride();
    restoreYouTubeQualityMemory(savedMemory, logPrefix);
   } catch (error) {
    if (logPrefix) {
     console.warn(logPrefix, error);
    }
   }
  }

  function fadeVideoOpacity(video, opacity) {
   video.style.transition = "opacity 0.5s ease-out";
   video.style.opacity = opacity;
  }

  function cancelMainPendingUnhide(pending2, manualTimeout, scope) {
   if (manualTimeout) {
    scope.clearTimeout(manualTimeout);
   }
   if (pending2) {
    pending2.video.removeEventListener("playing", pending2.onPlaying);
   }
  }

  function cancelContextPendingUnhides(pendingContextUnhides, video) {
   if (video) {
    const listener2 = pendingContextUnhides.get(video);
    if (listener2) {
     video.removeEventListener("playing", listener2);
     pendingContextUnhides.delete(video);
    }
    return;
   }
   for (const [el2, listener2] of pendingContextUnhides) {
    el2.removeEventListener("playing", listener2);
   }
   pendingContextUnhides.clear();
  }

  let currentPodcastDirective = DEFAULT_PODCAST_DIRECTIVE;

  const podcastActivityListeners = new Set;

  function subscribePodcastActivity(listener2) {
   podcastActivityListeners.add(listener2);
   return () => {
    podcastActivityListeners.delete(listener2);
   };
  }

  function notifyPodcastActivity(active) {
   for (const listener2 of [ ...podcastActivityListeners ]) {
    try {
     listener2(active);
    } catch {}
   }
  }

  function enforceLowQualityTick() {
   enforceLowQualityIfNeeded(PodcastManager.isActive);
  }

  function applyPodcastDirective(directive) {
   const unchanged = currentPodcastDirective.enabled === directive.enabled && currentPodcastDirective.qualityEnforceIntervalMs === directive.qualityEnforceIntervalMs;
   currentPodcastDirective = directive;
   if (unchanged) return;
   if (PodcastManager.qualityEnforceTimer !== null && !PodcastManager.scope.isDisposed) {
    PodcastManager.scope.clearInterval(PodcastManager.qualityEnforceTimer);
    PodcastManager.qualityEnforceTimer = null;
   }
   if (directive.enabled && PodcastManager.isActive && state.currentVideoElement !== null && !isShortsPage() && !hasDirectPlayerAccess() && !PodcastManager.scope.isDisposed) {
    PodcastManager.qualityEnforceTimer = PodcastManager.scope.setInterval(enforceLowQualityTick, directive.qualityEnforceIntervalMs);
   }
  }

  const PodcastManager = {
   isManualActive: false,
   isAutoActive: false,
   savedQuality: null,
   savedQualityVideo: null,
   savedQualityWatchKey: null,
   savedQualityMemory: null,
   autoTimeout: null,
   clearAutoTimeout() {
    if (this.autoTimeout) {
     this.scope.clearTimeout(this.autoTimeout);
     this.autoTimeout = null;
    }
   },
   manualTimeout: null,
   restoreCheckTimeout: null,
   memoryRestoreTimeout: null,
   pendingUnhide: null,
   pendingContextUnhides: new Map,
   hiddenVideo: null,
   qualityListener: null,
   qualityListenerPlayer: null,
   qualityEnforceTimer: null,
   qualityLeaseTimer: null,
   scope: new DisposalScope,
   get isActive() {
    return this.isManualActive || this.isAutoActive;
   },
   cancelPendingUnhide() {
    cancelMainPendingUnhide(this.pendingUnhide, this.manualTimeout, this.scope);
    this.manualTimeout = null;
    this.pendingUnhide = null;
   },
   cancelContextPendingUnhide(video) {
    cancelContextPendingUnhides(this.pendingContextUnhides, video);
   },
   clearMemoryRestoreTimeout() {
    if (this.memoryRestoreTimeout !== null) {
     this.scope.clearTimeout(this.memoryRestoreTimeout);
     this.memoryRestoreTimeout = null;
    }
   },
   reconcileQualityMemory(memoryToRestore, restoreTarget = "auto") {
    restoreYouTubeQualityMemory(memoryToRestore);
    if (!hasDirectPlayerAccess() && !this.scope.isDisposed) {
     this.clearMemoryRestoreTimeout();
     this.memoryRestoreTimeout = this.scope.setTimeout(() => {
      PodcastManager.memoryRestoreTimeout = null;
      if (!PodcastManager.isActive) {
       const currentLevel = parseQualityMemoryLevel(HostStorageService.readYouTubeQualityMemory());
       const matchesRestoreWrite = currentLevel === null || currentLevel === restoreTarget || restoreTarget === "auto" && currentLevel === "highres";
       if (matchesRestoreWrite) {
        restoreYouTubeQualityMemory(memoryToRestore);
       }
      }
     }, 100);
    }
   },
   releaseQualityOverrideForUnload() {
    clearQualityOverrideLease(void 0, this.savedQualityMemory);
   },
   stopQualityLeaseTimer() {
    if (this.qualityLeaseTimer !== null) {
     this.scope.clearInterval(this.qualityLeaseTimer);
     this.qualityLeaseTimer = null;
    }
   },
   ensureQualityLeaseTimer() {
    if (this.qualityLeaseTimer !== null || this.scope.isDisposed || !this.isActive || isShortsPage()) {
     return;
    }
    this.qualityLeaseTimer = this.scope.setInterval(() => {
     if (this.isActive && !isShortsPage()) {
      refreshQualityLeaseIfNeeded(true);
     }
    }, LEASE_REFRESH_INTERVAL_MS);
   },
   reclaimQualityLease() {
    if (!this.isActive || isShortsPage()) {
     return;
    }
    refreshQualityLeaseIfNeeded(true);
    this.ensureQualityLeaseTimer();
   },
   stopQualityEnforcement() {
    if (this.qualityListener) {
     this.qualityListenerPlayer?.removeEventListener?.(YOUTUBE_CONTRACT.EVENTS.QUALITY_CHANGE, this.qualityListener);
     this.qualityListener = null;
     this.qualityListenerPlayer = null;
    }
    if (this.qualityEnforceTimer) {
     this.scope.clearInterval(this.qualityEnforceTimer);
     this.qualityEnforceTimer = null;
    }
    this.stopQualityLeaseTimer();
    notifyPodcastActivity(false);
   },
   enable(isAuto = false, context) {
    const targetVideo = context?.video || state.currentVideoElement;
    const targetPlayer = context?.player || getPlayer();
    const isMainVideo = !context;
    if (isMainVideo && isShortsPage()) {
     this.stopQualityEnforcement();
     if (targetVideo && targetVideo.style.opacity === "0") {
      targetVideo.style.opacity = "1";
     }
     if (!isAuto && !this.isActive) {
      playbackConfig.isPodcastModeEnabled = false;
      ErrorHandler.showNotification(t("NOTIFICATIONS.PODCAST_NOT_ON_SHORTS"), "info");
     }
     return;
    }
    if (!targetVideo) return;
    const wasAlreadyActive = this.isActive;
    if (isMainVideo) {
     this.clearMemoryRestoreTimeout();
    }
    if (this.qualityListener && this.qualityListenerPlayer !== targetPlayer) {
     this.qualityListenerPlayer?.removeEventListener?.(YOUTUBE_CONTRACT.EVENTS.QUALITY_CHANGE, this.qualityListener);
     this.qualityListener = null;
     this.qualityListenerPlayer = null;
    }
    if (isMainVideo) {
     if (!isAuto && !playbackConfig.isPodcastModeEnabled) {
      playbackConfig.isPodcastModeEnabled = true;
     }
     const isEnforcing = this.qualityListener !== null || this.qualityEnforceTimer !== null;
     if (targetVideo.style.opacity === "0" && isEnforcing) {
      if (!isAuto && !this.isManualActive) {
       this.isManualActive = true;
       notifyPodcastActivity(true);
      }
      this.ensureQualityLeaseTimer();
      return;
     }
     if (!this.isManualActive && !this.isAutoActive) {
      if (!isAuto) this.isManualActive = true; else this.isAutoActive = true;
      notifyPodcastActivity(true);
     } else {
      if (!isAuto && !this.isManualActive) this.isManualActive = true;
      notifyPodcastActivity(true);
     }
    }
    const adPlaying = isAdPlaying();
    const currentWatchKey = getWatchKey();
    if (isMainVideo && !wasAlreadyActive) {
     const rawMemory = HostStorageService.readYouTubeQualityMemory();
     if (rawMemory !== null && !isLowQualityMemoryValue(rawMemory)) {
      this.savedQualityMemory = rawMemory;
     } else if (rawMemory === null) {
      this.savedQualityMemory = null;
     }
     if (this.savedQuality !== null && (this.savedQualityVideo !== null && this.savedQualityVideo !== targetVideo || this.savedQualityWatchKey !== null && this.savedQualityWatchKey !== currentWatchKey)) {
      this.savedQuality = null;
      this.savedQualityVideo = null;
      this.savedQualityWatchKey = null;
     }
     if (!adPlaying) {
      const memoryLevel = parseQualityMemoryLevel(this.savedQualityMemory);
      const quality = getPlaybackQuality();
      const captured = memoryLevel ?? (quality && quality !== "unknown" && quality !== "tiny" ? quality : null);
      if (captured) {
       this.savedQuality = captured;
       this.savedQualityVideo = targetVideo;
       this.savedQualityWatchKey = currentWatchKey;
      }
     }
    } else if (isMainVideo && wasAlreadyActive && this.savedQuality !== null) {
     if (this.savedQualityWatchKey !== currentWatchKey) {
      this.savedQuality = null;
      this.savedQualityVideo = null;
      this.savedQualityWatchKey = null;
     } else {
      this.savedQualityVideo = targetVideo;
     }
    }
    if (targetPlayer) {
     try {
      applyLowQuality(isMainVideo, targetPlayer);
      if (isMainVideo) {
       refreshQualityLeaseIfNeeded(true);
       this.ensureQualityLeaseTimer();
      }
      if (isMainVideo && !this.qualityListener && hasDirectPlayerAccess()) {
       this.qualityListener = event => {
        const nextQuality = typeof event === "string" ? event : event?.data;
        if (PodcastManager.isActive && !isShortsPage() && !isAdPlaying() && nextQuality !== "tiny") {
         Logger.info("Podcast Mode enforcing 144p.");
         setPlaybackQualityRange("tiny", "tiny");
        }
       };
       targetPlayer.addEventListener?.(YOUTUBE_CONTRACT.EVENTS.QUALITY_CHANGE, this.qualityListener);
       this.qualityListenerPlayer = targetPlayer;
      }
      if (isMainVideo && !this.qualityEnforceTimer && !hasDirectPlayerAccess() && currentPodcastDirective.enabled) {
       this.qualityEnforceTimer = this.scope.setInterval(enforceLowQualityTick, currentPodcastDirective.qualityEnforceIntervalMs);
      }
     } catch (_e) {
      console.warn("YouTubeTempo: Podcast Mode quality control failed:", _e);
      if (isMainVideo && !isAuto) {
       ErrorHandler.showNotification(t("NOTIFICATIONS.PODCAST_QUALITY_UNAVAILABLE"), "warning", 3e3);
      }
     }
    }
    if (isMainVideo || this.pendingUnhide?.video === targetVideo) {
     this.cancelPendingUnhide();
    }
    if (!isMainVideo) {
     this.cancelContextPendingUnhide(targetVideo);
    }
    if (isMainVideo && this.restoreCheckTimeout) {
     this.scope.clearTimeout(this.restoreCheckTimeout);
     this.restoreCheckTimeout = null;
    }
    if (isMainVideo && wasAlreadyActive && this.hiddenVideo && this.hiddenVideo !== targetVideo) {
     fadeVideoOpacity(this.hiddenVideo, "1");
    }
    fadeVideoOpacity(targetVideo, "0");
    if (isMainVideo) {
     this.hiddenVideo = targetVideo;
    }
    if (!isMainVideo && targetPlayer) {
     const handleLeavePiP = () => {
      targetVideo.removeEventListener("leavepictureinpicture", handleLeavePiP);
      this.disable(false, {
       video: targetVideo,
       player: targetPlayer
      });
     };
     targetVideo.addEventListener("leavepictureinpicture", handleLeavePiP);
     this.scope.add(() => targetVideo.removeEventListener("leavepictureinpicture", handleLeavePiP));
    }
    if (isMainVideo && !isAuto && !wasAlreadyActive) {
     ErrorHandler.showNotification(t("UI.PODCAST_MODE_ON"));
    }
    if (isMainVideo && SilenceSkipper.enabled) {
     SilenceSkipper.init();
    }
   },
   disable(isAuto = false, context) {
    const targetVideo = context?.video || state.currentVideoElement;
    const targetPlayer = context?.player || getPlayer();
    const isMainVideo = !context;
    const currentWatchKey = getWatchKey();
    const memoryToRestore = this.savedQualityMemory;
    let restoreTarget = "auto";
    if (isMainVideo) {
     if (isAuto) this.isAutoActive = false;
     if (isAuto && this.isManualActive) return;
     if (!isAuto) this.isManualActive = false;
     this.isAutoActive = false;
     if (this.isActive) return;
     this.clearMemoryRestoreTimeout();
     const isSavedForCurrentVideo = this.savedQuality !== null && this.savedQualityWatchKey === currentWatchKey && (!this.savedQualityVideo || this.savedQualityVideo === targetVideo);
     if (this.savedQuality !== null && !isSavedForCurrentVideo) {
      this.savedQuality = null;
      this.savedQualityVideo = null;
      this.savedQualityWatchKey = null;
     }
     const fallbackMemoryLevel = parseQualityMemoryLevel(memoryToRestore);
     restoreTarget = resolveRestoreQualityTarget(isSavedForCurrentVideo ? this.savedQuality : fallbackMemoryLevel);
     notifyPodcastActivity(false);
     playbackConfig.isPodcastModeEnabled = false;
     if (this.hiddenVideo && this.hiddenVideo !== targetVideo) {
      fadeVideoOpacity(this.hiddenVideo, "1");
      this.hiddenVideo = null;
     }
     if (this.restoreCheckTimeout) {
      this.scope.clearTimeout(this.restoreCheckTimeout);
     }
     this.restoreCheckTimeout = this.scope.setTimeout(() => {
      try {
       PodcastManager.restoreCheckTimeout = null;
       if (PodcastManager.isActive || isShortsPage() || getWatchKey() !== currentWatchKey) {
        return;
       }
       if (getPlaybackQuality() === "tiny") {
        if (restoreTarget === "auto") {
         setPlaybackQualityRange(ADAPTIVE_QUALITY_MIN, ADAPTIVE_QUALITY_MAX);
        } else {
         setPlaybackQualityRange(restoreTarget, restoreTarget);
        }
        PodcastManager.reconcileQualityMemory(memoryToRestore, restoreTarget);
       }
      } catch (_e) {
       console.warn("YouTubeTempo: Failed to restore quality:", _e);
      }
     }, 2e3);
    }
    if (isMainVideo && this.qualityListener) {
     this.qualityListenerPlayer?.removeEventListener?.(YOUTUBE_CONTRACT.EVENTS.QUALITY_CHANGE, this.qualityListener);
     this.qualityListener = null;
     this.qualityListenerPlayer = null;
    }
    if (isMainVideo && this.qualityEnforceTimer) {
     this.scope.clearInterval(this.qualityEnforceTimer);
     this.qualityEnforceTimer = null;
    }
    if (isMainVideo) {
     this.stopQualityLeaseTimer();
     this.cancelPendingUnhide();
     clearQualityOverrideLease("YouTubeTempo: Failed to clear the quality override state:", memoryToRestore);
    } else {
     if (this.pendingUnhide?.video === targetVideo) {
      this.cancelPendingUnhide();
     }
     if (targetVideo) {
      this.cancelContextPendingUnhide(targetVideo);
     }
    }
    if (!targetVideo) return;
    if (targetPlayer) {
     try {
      restorePlaybackQuality(isMainVideo, targetPlayer, restoreTarget);
     } catch (_e) {
      console.warn("YouTubeTempo: Failed to restore quality:", _e);
     }
    }
    if (isMainVideo) {
     this.reconcileQualityMemory(memoryToRestore, restoreTarget);
    }
    let armed = null;
    const onPlaying = () => {
     if (isMainVideo && armed && PodcastManager.pendingUnhide === armed) {
      PodcastManager.cancelPendingUnhide();
     } else if (!isMainVideo && targetVideo && PodcastManager.pendingContextUnhides.get(targetVideo) === onPlaying) {
      PodcastManager.pendingContextUnhides.delete(targetVideo);
     }
     if (targetVideo) {
      fadeVideoOpacity(targetVideo, "1");
      targetVideo.removeEventListener("playing", onPlaying);
     }
     if (isMainVideo && PodcastManager.hiddenVideo === targetVideo) {
      PodcastManager.hiddenVideo = null;
     }
    };
    if (targetVideo && !targetVideo.paused && targetVideo.readyState > 2) {
     onPlaying();
    } else if (targetVideo) {
     targetVideo.addEventListener("playing", onPlaying);
     if (isMainVideo) {
      armed = {
       video: targetVideo,
       onPlaying
      };
      this.pendingUnhide = armed;
      const armedRecord = armed;
      this.manualTimeout = this.scope.setTimeout(() => {
       if (PodcastManager.pendingUnhide !== armedRecord) return;
       PodcastManager.manualTimeout = null;
       PodcastManager.pendingUnhide = null;
       onPlaying();
      }, 1e3);
     } else {
      this.pendingContextUnhides.set(targetVideo, onPlaying);
     }
    }
    if (isMainVideo && !isAuto) ErrorHandler.showNotification(t("UI.PODCAST_MODE_OFF"));
    if (isMainVideo && SilenceSkipper.enabled) {
     SilenceSkipper.init();
    }
   },
   cleanup() {
    const pendingVideo = this.pendingUnhide?.video ?? null;
    this.clearAutoTimeout();
    this.clearMemoryRestoreTimeout();
    this.cancelPendingUnhide();
    this.cancelContextPendingUnhide();
    if (this.isAutoActive && !this.isManualActive) {
     this.isAutoActive = false;
     clearQualityOverrideLease(void 0, this.savedQualityMemory);
    }
    if (!this.isActive) {
     this.savedQuality = null;
     this.savedQualityVideo = null;
     this.savedQualityWatchKey = null;
     this.savedQualityMemory = null;
    }
    if (pendingVideo && !this.isActive) {
     pendingVideo.style.opacity = "1";
    }
    if (this.hiddenVideo && !this.isActive) {
     this.hiddenVideo.style.opacity = "1";
     this.hiddenVideo = null;
    }
    if (this.restoreCheckTimeout) this.scope.clearTimeout(this.restoreCheckTimeout);
    this.stopQualityEnforcement();
    this.manualTimeout = null;
    this.restoreCheckTimeout = null;
    this.scope.dispose();
    this.scope = new DisposalScope;
   },
   handleVisibilityChange() {
    if (!isDocumentHidden()) {
     this.clearAutoTimeout();
     if (this.isAutoActive) {
      this.disable(true);
      if (!this.isActive) {
       tryGetUIBridge()?.showToast(t("NOTIFICATIONS.BG_SAVER_RESTORED"), "success", 5e3);
      }
     }
     return;
    }
    if (!playbackConfig.isAutoPodcastEnabled || state.isTurboActive || isShortsPage()) return;
    if (!state.currentVideoElement || state.currentVideoElement.paused || typeof document !== "undefined" && document.pictureInPictureElement === state.currentVideoElement) {
     return;
    }
    this.clearAutoTimeout();
    const delayMs = Math.max(0, playbackConfig.autoPodcastDelay * 1e3 - getCurrentHiddenElapsedMs());
    this.autoTimeout = this.scope.setTimeout(() => {
     this.autoTimeout = null;
     if (!isDocumentHidden() || !playbackConfig.isAutoPodcastEnabled || state.isTurboActive || isShortsPage() || !state.currentVideoElement || state.currentVideoElement.paused || typeof document !== "undefined" && document.pictureInPictureElement === state.currentVideoElement) {
      return;
     }
     this.enable(true);
    }, delayMs);
   }
  };

  function getActivePlayerRoot() {
   const video = state.currentVideoElement;
   if (video && typeof video.closest === "function") {
    const videoPlayer = video.closest(YOUTUBE_CONTRACT.DOM.PLAYER_HTML5_SELECTOR);
    if (videoPlayer) return videoPlayer;
   }
   return getPlayer();
  }

  function isLiveStream() {
   const video = state.currentVideoElement;
   if (video && video.duration === Infinity) {
    return true;
   }
   const videoData = getVideoData();
   if (videoData.isLive) {
    return true;
   }
   if (video && playerShowsLive(video)) {
    return true;
   }
   const player = getActivePlayerRoot();
   if (player) {
    return player.matches?.(SELECTORS.LIVE_INDICATOR) === true || player.querySelector(`${SELECTORS.LIVE_INDICATOR}, ${SELECTORS.LIVE_BADGE}`) !== null;
   }
   return document.querySelector(`${SELECTORS.LIVE_INDICATOR}, ${SELECTORS.LIVE_BADGE}`) !== null;
  }

  function isLiveSeekingDisabled() {
   if (hasNoLiveDvr()) {
    return true;
   }
   const player = getActivePlayerRoot();
   const scope = player ?? document;
   const progressBar = scope.querySelector(SELECTORS.PROGRESS_BAR);
   if (progressBar?.hasAttribute("disabled")) {
    return true;
   }
   if (player?.classList.contains(LIVE_PLAYER_MARKERS.ONLY)) {
    return true;
   }
   const timeDisplay = scope.querySelector(SELECTORS.TIME_DISPLAY);
   const progressContainer = scope.querySelector(SELECTORS.PROGRESS_CONTAINER);
   return !!timeDisplay?.classList.contains(LIVE_PLAYER_MARKERS.BADGE) && !!progressContainer?.classList.contains(LIVE_PLAYER_MARKERS.PROGRESS);
  }

  function enableLiveProgressBar() {
   const scope = getActivePlayerRoot() ?? document;
   const progressBar = scope.querySelector(SELECTORS.PROGRESS_BAR);
   if (progressBar) {
    progressBar.removeAttribute("disabled");
    progressBar.style.pointerEvents = "auto";
   }
   const progressContainer = scope.querySelector(SELECTORS.PROGRESS_CONTAINER);
   if (progressContainer) {
    progressContainer.style.pointerEvents = "auto";
    progressContainer.classList.remove(LIVE_PLAYER_MARKERS.PROGRESS);
   }
   const scrubber = scope.querySelector(LIVE_PLAYER_MARKERS.SCRUBBER);
   if (scrubber) {
    scrubber.style.display = "block";
   }
   const timeDisplay = scope.querySelector(SELECTORS.TIME_DISPLAY);
   if (timeDisplay) {
    timeDisplay.style.display = "";
   }
   Logger.info("[LiveRewind] Progress bar enabled");
  }

  function enableLiveDvrMode() {
   const player = getPlayer();
   if (!player) {
    return;
   }
   try {
    if (typeof player.setMinimalDvrMode === "function") {
     player.setMinimalDvrMode(true);
    } else {
     setMinimalDvrMode(true);
    }
   } catch {}
   Logger.info("[LiveRewind] DVR mode attempted");
  }

  function applyLiveRewind() {
   if (hasNoLiveDvr()) {
    enableBufferedRewind();
    return;
   }
   enableLiveProgressBar();
   enableLiveDvrMode();
  }

  function debounce(func, wait) {
   let timeout;
   const debounced = function(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
     timeout = void 0;
     func.apply(this, args);
    }, wait);
   };
   debounced.cancel = () => {
    clearTimeout(timeout);
    timeout = void 0;
   };
   return debounced;
  }

  function throttle(func, limit) {
   let lastFunc;
   let lastRan;
   const throttled = function(...args) {
    const now = performance.now();
    if (lastRan === void 0 || now - lastRan >= limit) {
     clearTimeout(lastFunc);
     lastFunc = void 0;
     func.apply(this, args);
     lastRan = now;
    } else {
     clearTimeout(lastFunc);
     lastFunc = setTimeout(() => {
      lastFunc = void 0;
      func.apply(this, args);
      lastRan = performance.now();
     }, Math.max(0, limit - (now - lastRan)));
    }
   };
   throttled.cancel = () => {
    clearTimeout(lastFunc);
    lastFunc = void 0;
   };
   return throttled;
  }

  class CleanupManager {
   resources=[];
   isCleanedUp=false;
   trackEvent(target, event, handler, options) {
    if (this.isCleanedUp) return;
    this.resources.push({
     type: "event",
     target,
     event,
     handler,
     capture: typeof options === "boolean" ? options : Boolean(options?.capture)
    });
   }
   trackInterval(id) {
    if (this.isCleanedUp) return;
    this.resources.push({
     type: "interval",
     id
    });
   }
   trackTimeout(id) {
    if (this.isCleanedUp) return;
    this.resources.push({
     type: "timeout",
     id
    });
   }
   trackObserver(observer) {
    if (this.isCleanedUp) return;
    this.resources.push({
     type: "observer",
     observer
    });
   }
   trackObjectUrl(url) {
    if (this.isCleanedUp) return;
    this.resources.push({
     type: "objectUrl",
     url
    });
   }
   remove(predicate) {
    const index = this.resources.findIndex(predicate);
    if (index !== -1) {
     this.resources.splice(index, 1);
    }
   }
   cleanupResource(resource) {
    switch (resource.type) {
    case "event":
     resource.target.removeEventListener(resource.event, resource.handler, resource.capture);
     break;

    case "interval":
     clearInterval(resource.id);
     break;

    case "timeout":
     clearTimeout(resource.id);
     break;

    case "observer":
     resource.observer.disconnect();
     break;

    case "objectUrl":
     URL.revokeObjectURL(resource.url);
     break;
    }
   }
   cleanupAll(reason) {
    if (this.isCleanedUp) return;
    this.isCleanedUp = true;
    if (reason) {
     console.log(`[CleanupManager] Cleaning up: ${reason}`);
    }
    for (let i = this.resources.length - 1; i >= 0; i--) {
     try {
      this.cleanupResource(this.resources[i]);
     } catch (error) {
      console.warn("[CleanupManager] Error during cleanup:", error);
     }
    }
    this.resources = [];
   }
   get size() {
    return this.resources.length;
   }
   get cleanedUp() {
    return this.isCleanedUp;
   }
  }

  const globalCleanup = new CleanupManager;

  if (typeof window !== "undefined") {
   window.addEventListener("pagehide", event => {
    if (event.persisted !== true) {
     globalCleanup.cleanupAll("page unload");
    }
   });
  }

  function managedSetTimeout(callback, delay, manager = globalCleanup) {
   if (manager.cleanedUp) {
    const noopId = setTimeout(() => void 0, 0);
    clearTimeout(noopId);
    return noopId;
   }
   const id = setTimeout(() => {
    manager.remove(resource => resource.type === "timeout" && resource.id === id);
    callback();
   }, delay);
   manager.trackTimeout(id);
   return id;
  }

  function managedAddEventListener(target, event, handler, options, manager = globalCleanup) {
   if (manager.cleanedUp) return;
   target.addEventListener(event, handler, options);
   manager.trackEvent(target, event, handler, options);
  }

  function managedMutationObserver(callback, manager = globalCleanup) {
   const observer = new MutationObserver(callback);
   manager.trackObserver(observer);
   return observer;
  }

  const SPA_INVALIDATED_EVENT = "youtubetempo:spa-invalidated";

  function isPlayerReady() {
   const targets = getPlayerInjectionTargets();
   return isShortsPage() ? !!targets.player && !!targets.video : targets.ready;
  }

  function isVideoRoute() {
   const path = window.location.pathname;
   if (isShortsPage()) {
    return isPageEnabled();
   }
   return path.startsWith(YOUTUBE_CONTRACT.ROUTES.WATCH) || isLiveVideoPath(path) || path.startsWith(YOUTUBE_CONTRACT.ROUTES.EMBED);
  }

  function patchHistoryDispatch() {
   const {target, bridge} = pageRealm();
   const targetHistory = target.history;
   if (!targetHistory) {
    return () => {};
   }
   const originalPushState = targetHistory.pushState;
   const originalReplaceState = targetHistory.replaceState;
   let active = true;
   const dispatchHistoryChange = () => {
    window.dispatchEvent(new CustomEvent(SPA_HISTORY_CHANGE_EVENT));
   };
   const toPage = fn => bridge ? bridge.exportFunction(fn, target) : fn;
   const wrapHistoryMethod = original => toPage(function(...args) {
    if (args.length >= 3) {
     original.call(this, args[0], args[1], args[2]);
    } else {
     original.call(this, args[0], args[1]);
    }
    if (active) dispatchHistoryChange();
   });
   const wrappedPushState = wrapHistoryMethod(originalPushState);
   const wrappedReplaceState = wrapHistoryMethod(originalReplaceState);
   try {
    targetHistory.pushState = wrappedPushState;
    targetHistory.replaceState = wrappedReplaceState;
   } catch {
    return () => {};
   }
   return () => {
    active = false;
    try {
     if (targetHistory.pushState === wrappedPushState) {
      targetHistory.pushState = originalPushState;
     }
     if (targetHistory.replaceState === wrappedReplaceState) {
      targetHistory.replaceState = originalReplaceState;
     }
    } catch {}
   };
  }

  function startSpaRuntime(onInvalidate, options = {}) {
   const cleanup2 = new CleanupManager;
   let fallbackArmed = false;
   let pendingReason = "mutation";
   let scheduledFlush = null;
   let stopped = false;
   const flush = () => {
    scheduledFlush = null;
    const reason = pendingReason;
    pendingReason = "mutation";
    window.dispatchEvent(new CustomEvent(SPA_INVALIDATED_EVENT, {
     detail: {
      reason
     }
    }));
    void onInvalidate(reason);
   };
   const schedule = reason => {
    if (reason === "navigation") {
     pendingReason = "navigation";
    }
    if (scheduledFlush) {
     return;
    }
    scheduledFlush = managedSetTimeout(flush, 0, cleanup2);
   };
   const runProbe = () => {
    if (stopped || !fallbackArmed || !isPlayerReady()) {
     return;
    }
    observer.disconnect();
    fallbackArmed = false;
    schedule("mutation");
   };
   const probeDispatcher = options.createProbeDispatcher ? options.createProbeDispatcher(runProbe) : (() => {
    const throttled = throttle(runProbe, TIMINGS.DOM_PROBE_THROTTLE);
    return {
     trigger: () => throttled(),
     cancel: () => throttled.cancel()
    };
   })();
   cleanup2.trackObserver({
    disconnect: () => {
     probeDispatcher.cancel();
     probeDispatcher.dispose?.();
    }
   });
   const observer = managedMutationObserver(mutations => {
    const hasStructuralChange = mutations.some(mutation => mutation.type === "childList" || mutation.addedNodes.length > 0 || mutation.removedNodes.length > 0);
    if (hasStructuralChange) {
     probeDispatcher.trigger();
    }
   }, cleanup2);
   const updateFallbackObservation = () => {
    if (!isVideoRoute() || isPlayerReady()) {
     observer.disconnect();
     fallbackArmed = false;
     return;
    }
    if (fallbackArmed) {
     return;
    }
    fallbackArmed = true;
    const root = document.body ?? document.documentElement;
    observer.observe(root, {
     childList: true,
     subtree: true,
     attributes: options.observeAttributes ?? false
    });
   };
   const onNavigationSignal = () => {
    updateFallbackObservation();
    schedule("navigation");
   };
   updateFallbackObservation();
   managedAddEventListener(document, YOUTUBE_CONTRACT.EVENTS.NAVIGATE_FINISH, onNavigationSignal, void 0, cleanup2);
   managedAddEventListener(document, YOUTUBE_CONTRACT.EVENTS.PAGE_DATA_UPDATED, onNavigationSignal, void 0, cleanup2);
   managedAddEventListener(window, "popstate", onNavigationSignal, void 0, cleanup2);
   managedAddEventListener(window, SPA_HISTORY_CHANGE_EVENT, onNavigationSignal, void 0, cleanup2);
   const restoreHistory = patchHistoryDispatch();
   cleanup2.trackObserver({
    disconnect: restoreHistory
   });
   return () => {
    stopped = true;
    cleanup2.cleanupAll("spa runtime");
   };
  }

  function onSpaInvalidation(callback) {
   const listener2 = event => {
    const reason = event.detail?.reason;
    callback(reason ?? "mutation");
   };
   window.addEventListener(SPA_INVALIDATED_EVENT, listener2);
   return () => {
    window.removeEventListener(SPA_INVALIDATED_EVENT, listener2);
   };
  }

  const DEFAULT_LIVE_REWIND_DIRECTIVE = {
   enabled: true,
   pollIntervalMs: 2e3
  };

  let currentDirective = DEFAULT_LIVE_REWIND_DIRECTIVE;

  let liveRewindActivityListener = null;

  function subscribeLiveRewindActivity(listener2) {
   liveRewindActivityListener = listener2;
   return () => {
    if (liveRewindActivityListener === listener2) {
     liveRewindActivityListener = null;
    }
   };
  }

  function notifyLiveRewindActivity(active) {
   try {
    liveRewindActivityListener?.(active);
   } catch {}
  }

  let activeWatch = null;

  function applyLiveRewindDirective(directive) {
   const unchanged = currentDirective.enabled === directive.enabled && currentDirective.pollIntervalMs === directive.pollIntervalMs;
   currentDirective = directive;
   if (unchanged || !activeWatch) return;
   const {scope} = activeWatch.runtime;
   if (!scope || scope.isDisposed) return;
   if (activeWatch.intervalId !== null) {
    scope.clearInterval(activeWatch.intervalId);
    activeWatch.intervalId = null;
   }
   if (directive.enabled) {
    activeWatch.intervalId = scope.setInterval(activeWatch.checkAndEnable, directive.pollIntervalMs);
   }
  }

  function createLiveRewindRuntimeState() {
   return {
    isEnabled: false,
    scope: null
   };
  }

  function startLiveRewindWatching(runtime2, checkAndEnable) {
   if (runtime2.scope && !runtime2.scope.isDisposed) {
    return;
   }
   const scope = new DisposalScope;
   runtime2.scope = scope;
   const intervalId = currentDirective.enabled ? scope.setInterval(checkAndEnable, currentDirective.pollIntervalMs) : null;
   activeWatch = {
    runtime: runtime2,
    checkAndEnable,
    intervalId
   };
   scope.add(onSpaInvalidation(() => checkAndEnable()));
   scope.setTimeout(checkAndEnable, TIMINGS.LIVE_REWIND_INITIAL_CHECK);
   notifyLiveRewindActivity(true);
   Logger.info("[LiveRewind] Watching for live streams");
  }

  function stopLiveRewindWatching(runtime2) {
   if (activeWatch?.runtime === runtime2) {
    activeWatch = null;
   }
   runtime2.scope?.dispose();
   runtime2.scope = null;
   notifyLiveRewindActivity(false);
   Logger.info("[LiveRewind] Stopped watching");
  }

  const runtime = createLiveRewindRuntimeState();

  function checkAndEnableLiveRewind() {
   if (!isPageEnabled() || !runtime.isEnabled || !playbackConfig.isLiveRewindEnabled) {
    return;
   }
   if (isLiveStream() && isLiveSeekingDisabled()) {
    applyLiveRewind();
   } else {
    cleanupBufferedRewind();
   }
  }

  function toggle() {
   if (playbackConfig.isLiveRewindEnabled) {
    runtime.isEnabled = true;
    startLiveRewindWatching(runtime, checkAndEnableLiveRewind);
    checkAndEnableLiveRewind();
   } else {
    runtime.isEnabled = false;
    stopLiveRewindWatching(runtime);
    cleanupBufferedRewind();
   }
   tryGetUIBridge()?.updateRemainingTime();
  }

  function init() {
   if (playbackConfig.isLiveRewindEnabled) {
    runtime.isEnabled = true;
    startLiveRewindWatching(runtime, checkAndEnableLiveRewind);
   }
  }

  function cleanup() {
   stopLiveRewindWatching(runtime);
   cleanupBufferedRewind();
   runtime.isEnabled = false;
  }

  const LiveRewind = {
   init,
   toggle,
   cleanup,
   get isEnabled() {
    return runtime.isEnabled;
   }
  };

  const entriesByOwner = new Map;

  const mirrors = new Map;

  function setToolbarIndicatorEntries(next, owner = "menu") {
   entriesByOwner.set(owner, next);
  }

  function clearToolbarIndicators() {
   entriesByOwner.clear();
   mirrors.clear();
  }

  function clearMenuToolbarIndicators() {
   entriesByOwner.delete("menu");
   for (const [key, entry] of mirrors) {
    if (entry.owner === "menu") mirrors.delete(key);
   }
  }

  function registerToolbarToggleMirror(mirrorId, mirror, owner = "menu") {
   mirrors.set(`${owner}:${mirrorId}`, {
    owner,
    mirror
   });
  }

  function updateToolbarIndicators() {
   for (const entry of [ ...entriesByOwner.values() ].flat()) {
    const isOn = entry.readState();
    const pressed = String(isOn);
    if (entry.button.getAttribute("aria-pressed") !== pressed) {
     entry.button.setAttribute("aria-pressed", pressed);
    }
    entry.button.classList.toggle("ytt-toolbar-btn--on", isOn);
    entry.button.classList.toggle("ytt-toolbar-btn--standby", isOn && Boolean(entry.readStandby?.()));
    entry.syncTooltip?.(entry.button);
   }
   for (const {mirror} of mirrors.values()) {
    mirror();
   }
  }

  const SETTINGS_TABS = SETTINGS_TAB_LOOK.map(tab => ({
   id: tab.id,
   icon: ICONS[tab.icon],
   titleKey: tab.titleKey,
   shortLabelKey: tab.shortLabelKey
  }));

  function getCurrentAudioRate() {
   const rate = state.currentVideoElement?.playbackRate ?? getTrackedAudioPlaybackRate();
   return Number.isFinite(rate) && rate > 0 ? rate : 1;
  }

  function isSpeedAdaptiveStandby() {
   return !audioConfig.audioMaster || getCurrentAudioRate() <= SPEED_ADAPTIVE_START_RATE;
  }

  function resolveSpeedAdaptiveTooltip() {
   if (!audioConfig.isSpeedAdaptiveClarityEnabled) {
    return t("SETTINGS.TOOLBAR.SPEED_ADAPTIVE_CLARITY_HINT");
   }
   if (!audioConfig.audioMaster) {
    return t("SETTINGS.TOOLBAR.SPEED_ADAPTIVE_CLARITY_ENGINE_OFF");
   }
   const rate = getCurrentAudioRate();
   if (rate <= SPEED_ADAPTIVE_START_RATE) {
    return t("SETTINGS.TOOLBAR.SPEED_ADAPTIVE_CLARITY_STANDBY");
   }
   return t("SETTINGS.TOOLBAR.SPEED_ADAPTIVE_CLARITY_ACTIVE", {
    speed: `${rate.toFixed(2)}×`
   });
  }

  function announceSpeedAdaptiveState() {
   const ui = tryGetUIBridge();
   if (!ui) return;
   if (!audioConfig.isSpeedAdaptiveClarityEnabled) {
    ui.showToast(t("SETTINGS.TOOLBAR.STATE", {
     tool: t("SETTINGS.TOOLBAR.SPEED_ADAPTIVE_CLARITY"),
     state: t("SETTINGS.TOOLBAR.OFF")
    }), "info", 1500);
    return;
   }
   if (!audioConfig.audioMaster) {
    ui.showToast(t("SETTINGS.TOOLBAR.SPEED_ADAPTIVE_TOAST_ENGINE_OFF"), "warning", 2200);
    return;
   }
   if (getCurrentAudioRate() <= SPEED_ADAPTIVE_START_RATE) {
    ui.showToast(t("SETTINGS.TOOLBAR.SPEED_ADAPTIVE_TOAST_STANDBY"), "info", 2e3);
    return;
   }
   ui.showToast(t("SETTINGS.TOOLBAR.STATE", {
    tool: t("SETTINGS.TOOLBAR.SPEED_ADAPTIVE_CLARITY"),
    state: t("SETTINGS.TOOLBAR.ON")
   }), "success", 1500);
  }

  function announceToolState(tool) {
   const isOn = !!tool.readState?.();
   tryGetUIBridge()?.showToast(t("SETTINGS.TOOLBAR.STATE", {
    tool: tool.title,
    state: t(isOn ? "SETTINGS.TOOLBAR.ON" : "SETTINGS.TOOLBAR.OFF")
   }), isOn ? "success" : "info", 1500);
  }

  function createSidebarToolButton(tool) {
   const onClick = tool.readState ? () => {
    tool.onClick();
    updateToolbarIndicators();
    if (!tool.isSelfAnnounced) {
     if (tool.announceState) {
      tool.announceState();
     } else {
      announceToolState(tool);
     }
    }
   } : tool.onClick;
   const button = el("button", {
    className: "ytt-toolbar-btn",
    "data-tone": tool.tone,
    title: tool.title,
    "aria-label": tool.ariaLabel,
    html: tool.icon,
    onclick: onClick
   });
   if (tool.readState) {
    button.setAttribute("aria-pressed", String(tool.readState()));
   }
   return button;
  }

  function createSettingsTabList(createTabBtn2, switchTab) {
   return el("div", {
    className: "ytt-tab-list",
    role: "tablist"
   }, [ el("span", {
    className: "ytt-tab-indicator",
    "aria-hidden": "true"
   }), ...SETTINGS_TABS.map(tab => {
    const button = createTabBtn2(tab.id, tab.icon, t(tab.titleKey), t(tab.shortLabelKey), () => switchTab(tab.id));
    button.dataset.tab = tab.id;
    button.dataset.tone = SETTINGS_TAB_TONES[tab.id];
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", "false");
    button.setAttribute("aria-controls", `ytt-panel-${tab.id}`);
    return button;
   }) ]);
  }

  function createSettingsToolbar(owner = "menu") {
   const allTools = [ {
    title: t("SETTINGS.TOOLBAR.CINEMA_MODE"),
    ariaLabel: t("SETTINGS.TOOLBAR.CINEMA_MODE"),
    icon: ICONS[QUICK_TOOL_LOOK.cinemaMode.icon],
    tone: QUICK_TOOL_LOOK.cinemaMode.tone,
    hidden: isEmbed(),
    onClick: () => getUIBridge().toggleCinemaMode(),
    readState: () => document.body.classList.contains("ytt-cinema-mode")
   }, {
    title: t("SETTINGS.TOOLBAR.SCREENSHOT"),
    ariaLabel: t("SETTINGS.TOOLBAR.SCREENSHOT"),
    icon: ICONS[QUICK_TOOL_LOOK.screenshot.icon],
    tone: QUICK_TOOL_LOOK.screenshot.tone,
    onClick: () => getUIBridge().takeScreenshot()
   }, {
    title: resolveSpeedAdaptiveTooltip(),
    ariaLabel: t("SETTINGS.TOOLBAR.SPEED_ADAPTIVE_CLARITY"),
    icon: ICONS[QUICK_TOOL_LOOK.speedAdaptiveClarity.icon],
    tone: QUICK_TOOL_LOOK.speedAdaptiveClarity.tone,
    onClick: () => {
     audioConfig.isSpeedAdaptiveClarityEnabled = !audioConfig.isSpeedAdaptiveClarityEnabled;
     Storage.saveConfigValue("isSpeedAdaptiveClarityEnabled");
     setTrackedAudioPlaybackRate(getCurrentAudioRate());
     VocalClarity.checkState();
     VocalClarity.updateAudioParams();
    },
    readState: () => audioConfig.isSpeedAdaptiveClarityEnabled,
    readStandby: isSpeedAdaptiveStandby,
    syncTooltip: button => TooltipManager.setText(button, resolveSpeedAdaptiveTooltip()),
    announceState: announceSpeedAdaptiveState
   }, {
    title: t("SETTINGS.TOOLBAR.PODCAST_MODE"),
    ariaLabel: t("SETTINGS.TOOLBAR.PODCAST_MODE"),
    icon: ICONS[QUICK_TOOL_LOOK.podcastMode.icon],
    tone: QUICK_TOOL_LOOK.podcastMode.tone,
    isSelfAnnounced: true,
    onClick: () => {
     if (isShortsPage()) {
      PodcastManager.enable();
      return;
     }
     const enabling = !playbackConfig.isPodcastModeEnabled;
     playbackConfig.isPodcastModeEnabled = enabling;
     if (enabling) {
      PodcastManager.enable();
     } else {
      PodcastManager.disable();
     }
    },
    readState: () => !isShortsPage() && playbackConfig.isPodcastModeEnabled
   }, {
    title: t("SETTINGS.TOOLBAR.LIVE_REWIND"),
    ariaLabel: t("SETTINGS.TOOLBAR.LIVE_REWIND"),
    icon: ICONS[QUICK_TOOL_LOOK.liveRewind.icon],
    tone: QUICK_TOOL_LOOK.liveRewind.tone,
    onClick: () => {
     playbackConfig.isLiveRewindEnabled = !playbackConfig.isLiveRewindEnabled;
     Storage.saveConfigValue("isLiveRewindEnabled");
     LiveRewind.toggle();
    },
    readState: () => playbackConfig.isLiveRewindEnabled
   }, {
    title: t("SETTINGS.TOOLBAR.SILENCE_SKIP"),
    ariaLabel: t("SETTINGS.TOOLBAR.SILENCE_SKIP"),
    icon: ICONS[QUICK_TOOL_LOOK.silenceSkip.icon],
    tone: QUICK_TOOL_LOOK.silenceSkip.tone,
    onClick: () => toggleSilenceSkip("toolbar"),
    readState: () => playbackConfig.isSilenceSkipEnabled
   } ];
   const tools = allTools.filter(tool => !tool.hidden);
   const toolbarItems = el("div", {
    className: "ytt-toolbar-items"
   }, tools.map(tool => createSidebarToolButton(tool)));
   const toolbar = el("div", {
    className: "ytt-toolbar"
   }, [ toolbarItems ]);
   if (owner === "menu") {
    toolbar.hidden = !interfaceConfig.isSettingsToolbarVisible;
   }
   setToolbarIndicatorEntries(tools.flatMap((tool, index) => {
    const button = toolbarItems.children[index];
    return tool.readState ? [ {
     button,
     readState: tool.readState,
     readStandby: tool.readStandby,
     syncTooltip: tool.syncTooltip
    } ] : [];
   }), owner);
   updateToolbarIndicators();
   return {
    toolbar
   };
  }

  const settingsSurfaceManager = new UiSurfaceManager({
   id: "youtubetempo-settings-surface",
   hostClassName: "youtubetempo-settings-surface-host",
   hostStyle: {
    position: "absolute",
    inset: "0",
    width: "100%",
    height: "100%",
    overflow: "visible",
    "pointer-events": "none",
    "z-index": "2147483647"
   },
   rootClassName: "youtubetempo-settings-surface-root",
   rootStyle: {
    position: "relative",
    width: "100%",
    height: "100%",
    overflow: "visible",
    "pointer-events": "none"
   }
  });

  function keepKeysInControl(event) {
   const target = event.composedPath()[0];
   if (target?.matches?.("input, textarea, select")) {
    event.stopPropagation();
   }
  }

  const protectedMenus = new WeakSet;

  function stopPointerBubble(event) {
   event.stopPropagation();
  }

  const SettingsSurface = {
   mount(wrapper, menu) {
    menu.style.pointerEvents = "auto";
    if (!protectedMenus.has(menu)) {
     protectedMenus.add(menu);
     for (const type of [ "keydown", "keypress", "keyup" ]) {
      menu.addEventListener(type, keepKeysInControl);
     }
     for (const type of [ "click", "mousedown", "pointerdown" ]) {
      menu.addEventListener(type, stopPointerBubble);
     }
    }
    return settingsSurfaceManager.mount(wrapper, menu);
   },
   containsEvent(event) {
    return settingsSurfaceManager.containsEvent(event);
   },
   getHost() {
    return settingsSurfaceManager.getHost();
   },
   getRoot() {
    return settingsSurfaceManager.getRoot();
   },
   destroy() {
    settingsSurfaceManager.destroy();
   }
  };

  const EDGE = 12;

  let panel = null;

  let openTimer;

  let closeTimer;

  let blurListenerAttached = false;

  const onWindowBlur = () => {
   hideQuickTools();
  };

  function clearTimers() {
   window.clearTimeout(openTimer);
   window.clearTimeout(closeTimer);
  }

  function placePanel(element, wrapper) {
   const player = state.playerContainer?.getBoundingClientRect();
   const box = wrapper.getBoundingClientRect();
   const width = element.offsetWidth;
   const ideal = box.left + box.width / 2 - width / 2;
   const left = player ? Math.max(player.left + EDGE, Math.min(ideal, Math.max(player.left + EDGE, player.right - width - EDGE))) : ideal;
   element.style.left = `${Math.round(left) - box.left}px`;
   if (isShortsPage()) {
    element.style.bottom = "auto";
    element.style.top = "calc(100% + 8px)";
   } else {
    element.style.removeProperty("bottom");
    element.style.removeProperty("top");
   }
  }

  function ensurePanel() {
   if (panel) {
    return panel;
   }
   panel = el("div", {
    className: "youtubetempo-quick-tools",
    role: "toolbar",
    "aria-label": t("SETTINGS.LABELS.QUICK_TOOLS")
   }, [ createSettingsToolbar("quick").toolbar ]);
   TooltipManager.register(panel);
   panel.addEventListener("pointerenter", () => window.clearTimeout(closeTimer));
   panel.addEventListener("pointerleave", scheduleClose);
   return panel;
  }

  function hideQuickTools() {
   clearTimers();
   document.documentElement.classList.remove("ytt-shorts-quick-tools-open", "ytt-quick-tools-open");
   if (panel) {
    if (TooltipManager.activeTarget && panel.contains(TooltipManager.activeTarget)) {
     TooltipManager.hide();
    } else if (TooltipManager.pendingTarget && panel.contains(TooltipManager.pendingTarget)) {
     TooltipManager.cancelPendingShow();
    }
    panel.style.display = "none";
   }
  }

  function showQuickTools() {
   const wrapper = state.settingsWrapperElement;
   if (!wrapper || state.isSettingsUIVisible || !interfaceConfig.isQuickToolsHoverEnabled) {
    return;
   }
   const playerRect = state.playerContainer?.getBoundingClientRect();
   if (playerRect && playerRect.width > 0 && playerRect.height > 0 && (playerRect.width <= 340 || playerRect.height <= 220)) {
    return;
   }
   const element = ensurePanel();
   SettingsSurface.mount(wrapper, element);
   element.style.display = "block";
   document.documentElement.classList.add("ytt-quick-tools-open");
   document.documentElement.classList.toggle("ytt-shorts-quick-tools-open", isShortsPage());
   placePanel(element, wrapper);
   updateToolbarIndicators();
   TooltipManager.cancelPendingShow();
   TooltipManager.hide();
  }

  function scheduleClose() {
   window.clearTimeout(openTimer);
   window.clearTimeout(closeTimer);
   closeTimer = window.setTimeout(hideQuickTools, TIMINGS.QUICK_TOOLS_CLOSE);
  }

  function bindQuickTools(indicator) {
   if (!blurListenerAttached && typeof window !== "undefined") {
    window.addEventListener("blur", onWindowBlur);
    window.addEventListener("resize", onWindowBlur);
    if (typeof document !== "undefined") {
     document.addEventListener("fullscreenchange", onWindowBlur);
    }
    blurListenerAttached = true;
   }
   indicator.addEventListener("pointerenter", event => {
    if (event.pointerType !== "mouse" || !interfaceConfig.isQuickToolsHoverEnabled) {
     return;
    }
    window.clearTimeout(closeTimer);
    window.clearTimeout(openTimer);
    openTimer = window.setTimeout(showQuickTools, TIMINGS.QUICK_TOOLS_OPEN);
   });
   indicator.addEventListener("pointerleave", scheduleClose);
   indicator.addEventListener("click", hideQuickTools);
  }

  function resetQuickTools() {
   if (blurListenerAttached && typeof window !== "undefined") {
    window.removeEventListener("blur", onWindowBlur);
    window.removeEventListener("resize", onWindowBlur);
    if (typeof document !== "undefined") {
     document.removeEventListener("fullscreenchange", onWindowBlur);
    }
    blurListenerAttached = false;
   }
   const registeredPanel = panel;
   hideQuickTools();
   if (registeredPanel) {
    TooltipManager.unregister(registeredPanel);
   }
   panel = null;
   setToolbarIndicatorEntries([], "quick");
  }

  function areControlsMissing() {
   if (typeof document === "undefined" || isDocumentHidden() || !state.currentVideoElement) {
    return false;
   }
   if (!state.currentVideoElement.isConnected || isExcludedPlayerElement(state.currentVideoElement)) {
    return true;
   }
   return !state.speedIndicatorElement?.isConnected || !document.querySelector(".youtubetempo-button, .youtubetempo-slider-container") || isShortsPage() && shortsControlsAwaitNativeRow();
  }

  function shortsControlsAwaitNativeRow() {
   const nativeRow = getShortsNativeControls(getShortsPlayer());
   if (!nativeRow) return false;
   const controls = nativeRow.querySelector(`.${SHORTS_CONTROLS_CLASS}`);
   const readout = state.speedIndicatorElement;
   return !controls || controls.hidden || !readout || !controls.contains(readout);
  }

  const CodecSpoofer = {
   isActive: false,
   _restoreFilter: null,
   inject() {
    const activeMode = () => resolveEffectiveCodecMode(systemConfig.videoCodecMode, systemConfig.isH264OnlyEnabled, systemConfig.isPerformanceModeEnabled);
    const blockHighFps = () => systemConfig.isPerformanceModeEnabled;
    if (activeMode() === "auto" && !blockHighFps() || this.isActive) return;
    Logger.info(blockHighFps() ? `High-Speed Performance filter active (${activeMode()}, <=30fps)...` : activeMode() === "h264" ? "Enforcing H.264 codec..." : "Blocking AV1 codec (keeping 4K VP9)...");
    if (isPageEnabled()) HostStorageService.clearCodecCache();
    const {target, bridge} = pageRealm();
    this._restoreFilter = installCodecFilter(target, (message, error) => Logger.warn(message, error), isPageEnabled, bridge, activeMode, blockHighFps);
    this.isActive = true;
   },
   restore() {
    if (!this.isActive) return;
    this._restoreFilter?.();
    this._restoreFilter = null;
    this.isActive = false;
   }
  };

  const CONFIGURABLE_SHORTCUT_SPECS = [ {
   id: "speed-slower",
   configKey: "shortcutSlower",
   storageKeyName: "SC_SLOWER",
   defaultKey: DEFAULTS.SC_SLOWER,
   labelKey: "SETTINGS.LABELS.SC_SLOWER",
   descriptionKey: "SETTINGS.DESCRIPTIONS.SC_SLOWER",
   nameKey: "SHORTCUTS.NAMES.SPEED_SLOWER",
   helpDescriptionKey: "SHORTCUTS.DESCRIPTIONS.SPEED_SLOWER",
   categoryKey: "SHORTCUTS.CATEGORIES.SPEED_CONTROL"
  }, {
   id: "speed-reset",
   configKey: "shortcutReset",
   storageKeyName: "SC_RESET",
   defaultKey: DEFAULTS.SC_RESET,
   labelKey: "SETTINGS.LABELS.SC_RESET",
   descriptionKey: "SETTINGS.DESCRIPTIONS.SC_RESET",
   nameKey: "SHORTCUTS.NAMES.SPEED_RESET",
   helpDescriptionKey: "SHORTCUTS.DESCRIPTIONS.SPEED_RESET",
   categoryKey: "SHORTCUTS.CATEGORIES.SPEED_CONTROL"
  }, {
   id: "speed-faster",
   configKey: "shortcutFaster",
   storageKeyName: "SC_FASTER",
   defaultKey: DEFAULTS.SC_FASTER,
   labelKey: "SETTINGS.LABELS.SC_FASTER",
   descriptionKey: "SETTINGS.DESCRIPTIONS.SC_FASTER",
   nameKey: "SHORTCUTS.NAMES.SPEED_FASTER",
   helpDescriptionKey: "SHORTCUTS.DESCRIPTIONS.SPEED_FASTER",
   categoryKey: "SHORTCUTS.CATEGORIES.SPEED_CONTROL"
  }, {
   id: "smart-review",
   configKey: "shortcutSmartReview",
   storageKeyName: "SC_SMART_REVIEW",
   defaultKey: DEFAULTS.SC_SMART,
   labelKey: "SETTINGS.LABELS.SC_REVIEW",
   descriptionKey: "SETTINGS.DESCRIPTIONS.SC_REVIEW",
   nameKey: "SHORTCUTS.NAMES.SMART_REVIEW",
   helpDescriptionKey: "SHORTCUTS.DESCRIPTIONS.SMART_REVIEW",
   categoryKey: "SHORTCUTS.CATEGORIES.NAVIGATION"
  }, {
   id: "silence-skip-toggle",
   configKey: "shortcutSilenceSkip",
   storageKeyName: "SC_SILENCE_SKIP",
   defaultKey: DEFAULTS.SC_SILENCE_SKIP,
   labelKey: "SETTINGS.LABELS.SC_SILENCE_SKIP",
   descriptionKey: "SETTINGS.DESCRIPTIONS.SC_SILENCE_SKIP",
   nameKey: "SHORTCUTS.NAMES.SILENCE_SKIP",
   helpDescriptionKey: "SHORTCUTS.DESCRIPTIONS.SILENCE_SKIP",
   categoryKey: "SHORTCUTS.CATEGORIES.AUDIO"
  }, {
   id: "podcast-toggle",
   configKey: "shortcutPodcast",
   storageKeyName: "SC_PODCAST",
   defaultKey: DEFAULTS.SC_PODCAST,
   labelKey: "SETTINGS.LABELS.SC_PODCAST",
   descriptionKey: "SETTINGS.DESCRIPTIONS.SC_PODCAST",
   nameKey: "SHORTCUTS.NAMES.PODCAST_TOGGLE",
   helpDescriptionKey: "SHORTCUTS.DESCRIPTIONS.PODCAST_TOGGLE",
   categoryKey: "SHORTCUTS.CATEGORIES.PLAYBACK"
  } ];

  const CONFIGURABLE_SHORTCUT_BY_ID = Object.fromEntries(CONFIGURABLE_SHORTCUT_SPECS.map(spec => [ spec.id, spec ]));

  const SHORTCUT_ID_BY_CONFIG_KEY = Object.fromEntries(CONFIGURABLE_SHORTCUT_SPECS.map(spec => [ spec.configKey, spec.id ]));

  const FIXED_SHORTCUT_SPECS = {
   seekBackward: {
    id: "seek-backward",
    key: "ArrowLeft",
    nameKey: "SHORTCUTS.NAMES.SEEK_BACKWARD",
    helpDescriptionKey: "SHORTCUTS.DESCRIPTIONS.SEEK_BACKWARD",
    categoryKey: "SHORTCUTS.CATEGORIES.NAVIGATION"
   },
   seekForward: {
    id: "seek-forward",
    key: "ArrowRight",
    nameKey: "SHORTCUTS.NAMES.SEEK_FORWARD",
    helpDescriptionKey: "SHORTCUTS.DESCRIPTIONS.SEEK_FORWARD",
    categoryKey: "SHORTCUTS.CATEGORIES.NAVIGATION"
   }
  };

  const MODIFIER_ALIASES = {
   ctrl: "ctrl",
   control: "ctrl",
   alt: "alt",
   option: "alt",
   shift: "shift",
   meta: "meta",
   cmd: "meta",
   command: "meta",
   win: "meta"
  };

  const MODIFIER_ORDER = [ "ctrl", "alt", "shift", "meta" ];

  function splitBindingTokens(raw) {
   return raw.split("+").map(part => part.trim()).filter(part => part.length > 0);
  }

  function canonicalModifierOrder(tokens) {
   const requested = new Set(tokens.map(part => MODIFIER_ALIASES[part.toLowerCase()]).filter(modifier => Boolean(modifier)));
   return MODIFIER_ORDER.filter(modifier => requested.has(modifier));
  }

  function parseShortcutBinding(binding) {
   const trimmed = (binding ?? "").trim();
   if (trimmed.endsWith("+")) {
    const headTokens = splitBindingTokens(trimmed.slice(0, -1));
    if (headTokens.every(part => Boolean(MODIFIER_ALIASES[part.toLowerCase()]))) {
     return {
      key: "+",
      modifiers: canonicalModifierOrder(headTokens)
     };
    }
   }
   const parts = splitBindingTokens(trimmed);
   const modifiers = [];
   let key = "";
   for (const part of parts) {
    const modifier = MODIFIER_ALIASES[part.toLowerCase()];
    if (modifier) {
     if (!modifiers.includes(modifier)) {
      modifiers.push(modifier);
     }
     continue;
    }
    key = part;
   }
   if (!key) {
    return {
     key: trimmed,
     modifiers: []
    };
   }
   return {
    key,
    modifiers: MODIFIER_ORDER.filter(modifier => modifiers.includes(modifier))
   };
  }

  function formatShortcutKeyDisplay(shortcut) {
   const parts = [];
   const modifiers = shortcut.modifiers ?? [];
   if (modifiers.length > 0) {
    const modifierOrder = [ "ctrl", "alt", "shift", "meta" ];
    modifierOrder.forEach(modifier => {
     if (modifiers.includes(modifier)) {
      parts.push(modifier.charAt(0).toUpperCase() + modifier.slice(1));
     }
    });
   }
   let key = shortcut.key;
   if (key === " ") key = "Space"; else if (key === "ArrowLeft") key = "←"; else if (key === "ArrowRight") key = "→"; else if (key === "ArrowUp") key = "↑"; else if (key === "ArrowDown") key = "↓"; else if (key.length === 1) {
    const upper = key.toUpperCase();
    if (upper.toLowerCase() === key.toLowerCase()) {
     key = upper;
    }
   }
   parts.push(key);
   return parts.join("+");
  }

  const SHIFT_INSENSITIVE_KEYS = new Set([ "+" ]);

  function isAltGraphHeld(event) {
   return event.ctrlKey && event.altKey && typeof event.getModifierState === "function" && event.getModifierState("AltGraph");
  }

  function matchesShortcutEvent(event, shortcut) {
   const eventKey = event.key === " " ? "Space" : event.key;
   const shortcutKey = shortcut.key === " " ? "Space" : shortcut.key;
   if (eventKey.toLowerCase() !== shortcutKey.toLowerCase()) {
    return false;
   }
   const requiredModifiers = shortcut.modifiers || [];
   const eventModifiers = [];
   if (event.ctrlKey) eventModifiers.push("ctrl");
   if (event.altKey) eventModifiers.push("alt");
   if (event.shiftKey) eventModifiers.push("shift");
   if (event.metaKey) eventModifiers.push("meta");
   const dropLayoutShift = modifiers => SHIFT_INSENSITIVE_KEYS.has(shortcutKey) ? modifiers.filter(m => m !== "shift") : modifiers;
   const altGraph = isAltGraphHeld(event) && !requiredModifiers.includes("ctrl") && !requiredModifiers.includes("alt");
   const dropAltGraph = modifiers => altGraph ? modifiers.filter(m => m !== "ctrl" && m !== "alt") : modifiers;
   const required = dropAltGraph(dropLayoutShift(requiredModifiers));
   const present = dropAltGraph(dropLayoutShift(eventModifiers));
   if (present.length !== required.length) {
    return false;
   }
   return required.every(modifier => present.includes(modifier));
  }

  const IGNORED_SHORTCUT_ANCESTOR_SELECTOR = YOUTUBE_CONTRACT.DOM.IGNORED_SHORTCUT_ANCESTORS;

  function shouldIgnoreShortcutTarget(target) {
   if (!target) {
    return false;
   }
   if (target.isContentEditable || [ "INPUT", "TEXTAREA", "SELECT" ].includes(target.tagName)) {
    return true;
   }
   return typeof target.closest === "function" && Boolean(target.closest(IGNORED_SHORTCUT_ANCESTOR_SELECTOR));
  }

  function findMatchingShortcut(shortcuts, currentContext, event) {
   for (const shortcut of shortcuts) {
    if (!shortcut.enabled) {
     continue;
    }
    if (shortcut.context !== "global" && shortcut.context !== currentContext) {
     continue;
    }
    if (shortcut.condition && !shortcut.condition()) {
     continue;
    }
    if (!matchesShortcutEvent(event, shortcut)) {
     continue;
    }
    return shortcut;
   }
   return null;
  }

  function resolveDispatchFlag(value) {
   return typeof value === "function" ? value() : value === true;
  }

  function dispatchShortcutMatch(shortcut, event, config, callbacks) {
   if (resolveDispatchFlag(shortcut.preventDefault)) {
    event.preventDefault();
   }
   if (resolveDispatchFlag(shortcut.stopPropagation)) {
    event.stopPropagation();
   }
   if (config.logTriggers) {
    Logger.debug(`[ShortcutManager] Triggered: ${shortcut.id}`);
   }
   try {
    shortcut.action(event);
   } catch (error) {
    Logger.error(`[ShortcutManager] Error in ${shortcut.id}:`, error);
   }
   const shortcutEvent = {
    shortcut,
    originalEvent: event,
    timestamp: Date.now()
   };
   callbacks.forEach(callback => {
    try {
     callback(shortcutEvent);
    } catch (error) {
     Logger.error("[ShortcutManager] Callback error:", error);
    }
   });
  }

  function groupShortcutHelpByCategory(shortcuts, formatKeyDisplay) {
   const categories = new Map;
   shortcuts.filter(shortcut => shortcut.enabled).forEach(shortcut => {
    const category = shortcut.category || "General";
    let entries = categories.get(category);
    if (!entries) {
     entries = [];
     categories.set(category, entries);
    }
    entries.push({
     id: shortcut.id,
     name: shortcut.name,
     description: shortcut.description,
     keyDisplay: formatKeyDisplay(shortcut),
     category: shortcut.category
    });
   });
   return Array.from(categories.entries()).map(([name, entries]) => ({
    name,
    shortcuts: entries
   }));
  }

  const homepageUrl = "https://github.com/hasanbeder/YouTubeTempo";

  const socialXUrl = "https://x.com/hasanbeder";

  const metadata = {
   homepageUrl,
   socialXUrl
  };

  const PRODUCT_METADATA = metadata;

  const MODAL_SIZES = {
   small: {
    width: "400px",
    maxHeight: "70vh"
   },
   medium: {
    width: "600px",
    maxHeight: "80vh"
   },
   large: {
    width: "800px",
    maxHeight: "85vh"
   },
   fullscreen: {
    width: "95vw",
    maxHeight: "95vh"
   }
  };

  const DEFAULT_MODAL_OPTIONS = {
   closable: true,
   closeOnOverlay: true,
   closeExisting: true,
   width: "500px"
  };

  const DEFAULT_HELP_LINKS = [ {
   icon: ICONS.github,
   title: "GitHub Repository",
   href: PRODUCT_METADATA.homepageUrl
  }, {
   icon: ICONS.socialX,
   title: "Author on X",
   href: PRODUCT_METADATA.socialXUrl
  } ];

  function buildModalContent(content, className = "youtubetempo-modal-body") {
   const container = el("div", {
    className
   });
   if (typeof content === "string") {
    container.innerHTML = trustedHTML(sanitizeHTML(content));
   } else if (Array.isArray(content)) {
    content.forEach(item => {
     if (item) {
      container.appendChild(item);
     }
    });
   } else if (content) {
    container.appendChild(content);
   }
   return container;
  }

  const modalClosers = new WeakMap;

  const handledModalKeyEvents = new WeakSet;

  function isTopmostModal(overlay) {
   const parent = overlay.parentElement;
   if (!parent || !overlay.isConnected) return false;
   const overlays = parent.querySelectorAll(".youtubetempo-modal-overlay");
   return overlays[overlays.length - 1] === overlay;
  }

  function createModal(options) {
   const opts = {
    ...DEFAULT_MODAL_OPTIONS,
    ...options
   };
   if (opts.closeExisting) {
    closeAllModals();
   }
   let isClosed = false;
   const closeState = {
    overlay: null
   };
   const previousFocus = getDeepActiveElement();
   const handleModalKeyDown = event => {
    if (isClosed) return;
    const overlay2 = closeState.overlay;
    if (!overlay2 || !overlay2.isConnected || handledModalKeyEvents.has(event) || !isTopmostModal(overlay2)) {
     return;
    }
    if (event.key === "Escape") {
     if (opts.closable) {
      handledModalKeyEvents.add(event);
      event.preventDefault();
      event.stopPropagation();
      close();
     }
     return;
    }
    if (event.key === "Tab") {
     handledModalKeyEvents.add(event);
     handleFocusTrap(event, overlay2);
    }
   };
   const close = () => {
    if (isClosed) return;
    isClosed = true;
    document.removeEventListener("keydown", handleModalKeyDown, true);
    const overlay2 = closeState.overlay;
    if (overlay2) {
     TooltipManager.unregister(overlay2);
     modalClosers.delete(overlay2);
     overlay2.remove();
    }
    if ((previousFocus instanceof HTMLElement || previousFocus instanceof SVGElement) && previousFocus.isConnected) {
     TooltipManager.suppressFocusTooltipDuring(() => previousFocus.focus());
    }
    opts.onClose?.();
   };
   const modalBody = buildModalContent(opts.content);
   const stopModalKeyBubble = event => {
    event.stopPropagation();
   };
   const onModalContentKeyDown = event => {
    handleModalKeyDown(event);
    event.stopPropagation();
   };
   const modalContent = el("div", {
    className: `youtubetempo-modal-content ${opts.className || ""}`,
    role: "dialog",
    "aria-modal": "true",
    "aria-label": opts.title,
    onkeydown: onModalContentKeyDown,
    onkeypress: stopModalKeyBubble,
    onkeyup: stopModalKeyBubble
   }, [ el("div", {
    className: "youtubetempo-modal-header"
   }, [ opts.titleIcon ? el("span", {
    className: "youtubetempo-modal-logo",
    html: opts.titleIcon
   }) : null, el("span", {
    className: "youtubetempo-modal-title"
   }, opts.title), opts.titleExtra ? buildModalContent(opts.titleExtra, "youtubetempo-modal-title-extra") : null, opts.closable ? el("button", {
    type: "button",
    className: "youtubetempo-settings-link-icon youtubetempo-modal-close",
    "aria-label": t("UI.CLOSE"),
    title: t("UI.CLOSE"),
    "data-glyph": "close",
    html: ICONS.close,
    onclick: close
   }) : null ]), modalBody ]);
   if (opts.footer) {
    const footerEl2 = buildModalContent(opts.footer, "youtubetempo-modal-footer");
    modalContent.appendChild(footerEl2);
   }
   if (opts.width) {
    modalContent.style.setProperty("--ytt-modal-width", opts.width);
   }
   if (opts.maxHeight) {
    modalContent.style.setProperty("--ytt-modal-max-height", opts.maxHeight);
   }
   const overlay = el("div", {
    className: "youtubetempo-modal-overlay",
    onclick: event => {
     if (opts.closeOnOverlay && event.target === event.currentTarget) {
      close();
     }
    },
    onkeydown: handleModalKeyDown
   }, modalContent);
   closeState.overlay = overlay;
   modalClosers.set(overlay, close);
   OverlaySurface.append(overlay);
   document.addEventListener("keydown", handleModalKeyDown, true);
   TooltipManager.register(overlay);
   const bodyEl = modalContent.querySelector(".youtubetempo-modal-body");
   const footerEl = modalContent.querySelector(".youtubetempo-modal-footer");
   const searchRoots = [ bodyEl, footerEl, modalContent ].filter(r => !!r);
   let focusable = null;
   for (const root of searchRoots) {
    focusable = root.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    if (focusable) break;
   }
   TooltipManager.suppressFocusTooltipDuring(() => focusable?.focus());
   opts.onOpen?.();
   return {
    overlay,
    modal: modalContent,
    close
   };
  }

  function createSizedModal(size, options) {
   const sizeConfig = MODAL_SIZES[size];
   return createModal({
    ...options,
    width: sizeConfig.width,
    maxHeight: sizeConfig.maxHeight
   });
  }

  function closeAllModals() {
   const root = OverlaySurface.getRoot();
   if (!root) return;
   const overlays = Array.from(root.querySelectorAll(".youtubetempo-modal-overlay"));
   for (const overlay of overlays) {
    const closer = modalClosers.get(overlay);
    if (closer) {
     closer();
    } else {
     TooltipManager.unregister(overlay);
     overlay.remove();
    }
   }
  }

  function isModalOpen() {
   return !!OverlaySurface.querySelector(".youtubetempo-modal-overlay");
  }

  const ShortcutManager = {
   _state: {
    shortcuts: new Map,
    config: {
     logTriggers: true,
     enabled: true
    },
    currentContext: "global",
    onShortcutCallbacks: [],
    boundHandler: null
   },
   init(config = {}) {
    this._state.config = {
     ...this._state.config,
     ...config
    };
    if (this._state.boundHandler) {
     document.removeEventListener("keydown", this._state.boundHandler, true);
    }
    this._state.boundHandler = this.handleKeyDown.bind(this);
    document.addEventListener("keydown", this._state.boundHandler, true);
    Logger.info("[ShortcutManager] Initialized");
   },
   destroy() {
    if (this._state.boundHandler) {
     document.removeEventListener("keydown", this._state.boundHandler, true);
     this._state.boundHandler = null;
    }
    this._state.shortcuts.clear();
    this._state.onShortcutCallbacks = [];
    this._state.currentContext = "global";
    this._state.config = {
     logTriggers: true,
     enabled: true
    };
    Logger.info("[ShortcutManager] Destroyed");
   },
   register(definition) {
    if (this._state.shortcuts.has(definition.id)) {
     Logger.warn(`[ShortcutManager] Shortcut "${definition.id}" already registered, replacing`);
    }
    const shortcut = {
     ...definition,
     context: definition.context || "global",
     preventDefault: definition.preventDefault ?? true,
     stopPropagation: definition.stopPropagation ?? false,
     userConfigurable: definition.userConfigurable ?? true,
     enabled: true
    };
    this._state.shortcuts.set(definition.id, shortcut);
    Logger.debug(`[ShortcutManager] Registered: ${definition.id}`);
   },
   registerAll(shortcuts) {
    shortcuts.forEach(s => this.register(s));
   },
   unregister(id) {
    const result = this._state.shortcuts.delete(id);
    if (result) {
     Logger.debug(`[ShortcutManager] Unregistered: ${id}`);
    }
    return result;
   },
   setEnabled(id, enabled) {
    const shortcut = this._state.shortcuts.get(id);
    if (shortcut) {
     shortcut.enabled = enabled;
     Logger.debug(`[ShortcutManager] ${enabled ? "Enabled" : "Disabled"}: ${id}`);
    }
   },
   setGlobalEnabled(enabled) {
    this._state.config.enabled = enabled;
    Logger.debug(`[ShortcutManager] Global ${enabled ? "enabled" : "disabled"}`);
   },
   setContext(context) {
    this._state.currentContext = context;
    Logger.debug(`[ShortcutManager] Context: ${context}`);
   },
   getContext() {
    return this._state.currentContext;
   },
   getAll() {
    return Array.from(this._state.shortcuts.values());
   },
   getByContext(context) {
    return this.getAll().filter(s => s.context === context || s.context === "global");
   },
   get(id) {
    return this._state.shortcuts.get(id);
   },
   updateKey(id, key, modifiers) {
    const shortcut = this._state.shortcuts.get(id);
    if (shortcut) {
     shortcut.key = key;
     if (modifiers !== void 0) {
      shortcut.modifiers = modifiers;
     }
     Logger.debug(`[ShortcutManager] Updated key for ${id}: ${this.formatKeyDisplay(shortcut)}`);
     return true;
    }
    return false;
   },
   onShortcut(callback) {
    this._state.onShortcutCallbacks.push(callback);
    return () => {
     const index = this._state.onShortcutCallbacks.indexOf(callback);
     if (index > -1) {
      this._state.onShortcutCallbacks.splice(index, 1);
     }
    };
   },
   getHelpByCategory() {
    return groupShortcutHelpByCategory(this.getAll(), shortcut => this.formatKeyDisplay(shortcut));
   },
   formatKeyDisplay(shortcut) {
    return formatShortcutKeyDisplay(shortcut);
   },
   handleKeyDown(e) {
    if (!this._state.config.enabled || !isPageEnabled()) return;
    if (e.isComposing || e.keyCode === 229) return;
    if (state.isSettingsUIVisible || isModalOpen()) return;
    const target = resolveEventTarget(e);
    if (shouldIgnoreShortcutTarget(target)) {
     return;
    }
    const shortcut = findMatchingShortcut(this._state.shortcuts.values(), this._state.currentContext, e);
    if (!shortcut) {
     return;
    }
    dispatchShortcutMatch(shortcut, e, this._state.config, this._state.onShortcutCallbacks);
   },
   matchesShortcut(e, shortcut) {
    return matchesShortcutEvent(e, shortcut);
   }
  };

  const TIMEUPDATE_THROTTLE_MS$1 = 1e3;

  function isTrainerEligible() {
   return playbackConfig.isSpeedTrainerEnabled && !state.isSmartReviewActive && !state.isTurboActive;
  }

  const RampManager = {
   lastVideoTime: 0,
   accumulatedTime: 0,
   timeUpdateHandler: null,
   boundVideoElement: null,
   lastTimeUpdate: 0,
   lastWallTime: null,
   isActive: false,
   isSeeking: false,
   hasNotifiedCeiling: false,
   start() {
    this.stop();
    if (!isTrainerEligible()) return;
    const video = state.currentVideoElement;
    if (!video) return;
    this.isActive = true;
    this.boundVideoElement = video;
    this.isSeeking = video.seeking;
    this.lastVideoTime = video.currentTime;
    this.lastWallTime = Date.now();
    this.accumulatedTime = 0;
    this.lastTimeUpdate = 0;
    this.timeUpdateHandler = () => {
     if (!this.isActive || !state.currentVideoElement) return;
     const now = Date.now();
     if (now - this.lastTimeUpdate < TIMEUPDATE_THROTTLE_MS$1) return;
     this.lastTimeUpdate = now;
     this.tick();
    };
    video.addEventListener("timeupdate", this.timeUpdateHandler);
    this.setupPlayPauseListeners();
   },
   _playHandler: null,
   _pauseHandler: null,
   _seekHandler: null,
   setupPlayPauseListeners() {
    const video = this.boundVideoElement;
    if (!video) return;
    this._playHandler = () => {
     this.lastVideoTime = video.currentTime;
     this.lastWallTime = Date.now();
    };
    this._pauseHandler = () => {
     this.lastVideoTime = video.currentTime;
     this.lastWallTime = Date.now();
    };
    this._seekHandler = event => {
     this.isSeeking = event.type === "seeking";
     this.lastVideoTime = video.currentTime;
     this.lastWallTime = Date.now();
    };
    video.addEventListener("play", this._playHandler);
    video.addEventListener("pause", this._pauseHandler);
    video.addEventListener("seeking", this._seekHandler);
    video.addEventListener("seeked", this._seekHandler);
   },
   stop() {
    const video = this.boundVideoElement;
    if (this.timeUpdateHandler && video) {
     video.removeEventListener("timeupdate", this.timeUpdateHandler);
    }
    if (this._playHandler && video) {
     video.removeEventListener("play", this._playHandler);
    }
    if (this._pauseHandler && video) {
     video.removeEventListener("pause", this._pauseHandler);
    }
    if (this._seekHandler && video) {
     video.removeEventListener("seeking", this._seekHandler);
     video.removeEventListener("seeked", this._seekHandler);
    }
    this.timeUpdateHandler = null;
    this._playHandler = null;
    this._pauseHandler = null;
    this._seekHandler = null;
    this.boundVideoElement = null;
    this.isActive = false;
    this.isSeeking = false;
    this.accumulatedTime = 0;
    this.lastVideoTime = 0;
    this.lastWallTime = null;
    this.hasNotifiedCeiling = false;
   },
   tick() {
    if (!isTrainerEligible()) {
     this.stop();
     return;
    }
    const video = state.currentVideoElement;
    if (!video || video.paused || video.seeking || this.isSeeking) return;
    const now = Date.now();
    const wallElapsedSec = this.lastWallTime !== null ? Math.max(0, (now - this.lastWallTime) / 1e3) : 0;
    this.lastWallTime = now;
    if (isAtLiveEdge(video) || state.isMusicSpeedActive || isAdPlaying()) {
     this.lastVideoTime = video.currentTime;
     return;
    }
    const currentVideoTime = video.currentTime;
    let deltaSeconds = currentVideoTime - this.lastVideoTime;
    this.lastVideoTime = currentVideoTime;
    const boundedWallSec = Math.min(65, wallElapsedSec);
    const maxNormalDelta = Math.max(10, Math.max(1, video.playbackRate) * Math.max(3, boundedWallSec * 1.5));
    if (deltaSeconds < 0 || deltaSeconds > maxNormalDelta) {
     deltaSeconds = 0;
    }
    this.accumulatedTime += deltaSeconds;
    if (this.accumulatedTime >= playbackConfig.speedTrainerInterval) {
     this.accumulatedTime = 0;
     const currentSpeed = getUserSpeed();
     if (currentSpeed >= playbackConfig.maxSpeed) {
      this.notifyCeiling(currentSpeed);
      return;
     }
     this.hasNotifiedCeiling = false;
     const bridge = getCoreBridge();
     if (bridge.stepTrainerSpeed) {
      bridge.stepTrainerSpeed(playbackConfig.speedTrainerStep);
     } else {
      bridge.changeSpeed(playbackConfig.speedTrainerStep, "faster");
     }
     const reached = getUserSpeed();
     if (reached >= playbackConfig.maxSpeed) {
      this.notifyCeiling(reached);
     }
    }
   },
   notifyCeiling(speed) {
    if (this.hasNotifiedCeiling) return;
    this.hasNotifiedCeiling = true;
    tryGetUIBridge()?.showToast(t("NOTIFICATIONS.TRAINER_CEILING", {
     speed: speed.toFixed(2)
    }), "info");
   },
   restart() {
    this.stop();
    this.start();
   },
   resetForNewMedia(video = state.currentVideoElement) {
    this.accumulatedTime = 0;
    this.lastVideoTime = video?.currentTime ?? 0;
    this.lastWallTime = Date.now();
    this.isSeeking = video?.seeking ?? false;
    this.hasNotifiedCeiling = false;
   }
  };

  const TIMEUPDATE_THROTTLE_MS = 250;

  function reviewMediaIdentity(video) {
   const url = new URL(window.location.href);
   const routeId = url.searchParams.get("v") || url.pathname.match(/^\/(?:shorts|embed|live)\/([^/]+)/)?.[1];
   return routeId || getVideoData().videoId || video.currentSrc || video.getAttribute("src") || "";
  }

  const ReviewManager = {
   isActive: false,
   targetTime: null,
   timeUpdateHandler: null,
   monitoredVideoElement: null,
   mediaIdentity: "",
   elapsedActiveTime: 0,
   maxActiveTime: 0,
   lastTick: 0,
   lastTimeUpdate: 0,
   trigger() {
    this.cancelIfMediaChanged();
    if (!state.currentVideoElement || this.isActive || !playbackConfig.isSmartReviewEnabled) return;
    if (isAdPlaying()) return;
    Logger.info("Smart Review Triggered");
    this.isActive = true;
    state.isSmartReviewActive = true;
    this.mediaIdentity = reviewMediaIdentity(state.currentVideoElement);
    RampManager.stop();
    if (SilenceSkipper.isSkipping) {
     SilenceSkipper.returnToNormal();
    }
    const currentSpeed = getUserSpeed();
    this.targetTime = state.currentVideoElement.currentTime;
    const rewindAmount = playbackConfig.isScaledReviewDurationEnabled ? playbackConfig.smartReviewDuration * currentSpeed : playbackConfig.smartReviewDuration;
    seekLive(state.currentVideoElement, Math.max(0, state.currentVideoElement.currentTime - rewindAmount));
    const reviewSpeed = clampSpeed(playbackConfig.smartReviewSpeed, {
     min: playbackConfig.minSpeed,
     max: playbackConfig.maxSpeed
    });
    if (currentSpeed > reviewSpeed) {
     requestSpeedOverride(SPEED_OVERRIDE_SOURCES.SMART_REVIEW, reviewSpeed, SPEED_OVERRIDE_PRIORITIES.SMART_REVIEW);
    }
    const effectiveSpeed = currentSpeed > reviewSpeed ? reviewSpeed : currentSpeed;
    const expectedDuration = rewindAmount / effectiveSpeed;
    this.maxActiveTime = (expectedDuration + 5) * 1e3;
    this.elapsedActiveTime = 0;
    this.lastTick = Date.now();
    this.lastTimeUpdate = 0;
    this.startMonitor();
   },
   finish(reason = "target_reached") {
    if (!this.isActive) return;
    this.stopMonitor();
    this.isActive = false;
    state.isSmartReviewActive = false;
    this.targetTime = null;
    this.mediaIdentity = "";
    releaseSpeedOverride(SPEED_OVERRIDE_SOURCES.SMART_REVIEW);
    if (!state.isTurboActive) {
     RampManager.start();
    }
    Logger.info(`Smart Review Finished(${reason})`);
   },
   cancelIfMediaChanged() {
    if (!this.isActive) return;
    const video = state.currentVideoElement;
    if (!video || video !== this.monitoredVideoElement || reviewMediaIdentity(video) !== this.mediaIdentity) {
     this.cancel("media_changed");
    }
   },
   cancel(reason = "video_unmounted") {
    if (!this.isActive) return;
    this.stopMonitor();
    this.isActive = false;
    state.isSmartReviewActive = false;
    this.targetTime = null;
    this.mediaIdentity = "";
    releaseSpeedOverride(SPEED_OVERRIDE_SOURCES.SMART_REVIEW);
    Logger.info(`Smart Review Cancelled(${reason})`);
   },
   startMonitor() {
    this.stopMonitor();
    this.lastTick = Date.now();
    this.lastTimeUpdate = 0;
    this.timeUpdateHandler = () => {
     this.cancelIfMediaChanged();
     if (!playbackConfig.isSmartReviewEnabled) {
      if (this.isActive) {
       this.cancel("config_disabled");
      }
      return;
     }
     if (!state.currentVideoElement || !this.isActive) return;
     const now = Date.now();
     if (now - this.lastTimeUpdate < TIMEUPDATE_THROTTLE_MS) return;
     this.lastTimeUpdate = now;
     if (this.targetTime !== null && state.currentVideoElement.currentTime >= this.targetTime) {
      this.finish("target_reached");
      return;
     }
     const delta = Math.min(now - this.lastTick, TIMEUPDATE_THROTTLE_MS);
     this.lastTick = now;
     if (!state.currentVideoElement.paused && !state.isTurboActive) {
      this.elapsedActiveTime += delta;
      if (this.elapsedActiveTime > this.maxActiveTime) {
       this.finish("safety_timeout");
      }
     }
    };
    const video = state.currentVideoElement;
    if (video) {
     this.monitoredVideoElement = video;
     video.addEventListener("timeupdate", this.timeUpdateHandler);
    }
   },
   pauseMonitor() {},
   resumeMonitor() {
    this.cancelIfMediaChanged();
    if (!playbackConfig.isSmartReviewEnabled) {
     if (this.isActive) {
      this.cancel("config_disabled");
     }
     return;
    }
   },
   stopMonitor() {
    if (this.timeUpdateHandler && this.monitoredVideoElement) {
     this.monitoredVideoElement.removeEventListener("timeupdate", this.timeUpdateHandler);
    }
    this.timeUpdateHandler = null;
    this.monitoredVideoElement = null;
   }
  };

  const SVG_NS = "http://www.w3.org/2000/svg";

  const CHEVRON_STARTS = [ 4, 10, 16 ];

  function createChevronGlyph() {
   const svg = document.createElementNS(SVG_NS, "svg");
   svg.setAttribute("viewBox", "0 0 24 24");
   CHEVRON_STARTS.forEach((x, index) => {
    const chevron = document.createElementNS(SVG_NS, "path");
    chevron.setAttribute("d", `M${x} 6l6 6-6 6`);
    chevron.setAttribute("class", "youtubetempo-badge-chevron");
    chevron.style.setProperty("--ytt-chevron", String(index));
    svg.appendChild(chevron);
   });
   return el("span", {
    className: "youtubetempo-badge-glyph"
   }, [ svg ]);
  }

  function createBadgeParts() {
   return [ el("span", {
    className: "youtubetempo-badge-beam",
    "aria-hidden": "true"
   }), createChevronGlyph() ];
  }

  const SeekManager = {
   accumulatedTime: 0,
   timeout: null,
   osdClearTimeout: null,
   OSD_CLEAR_DELAY: 200,
   SEEK_DELAY: 500,
   showOSD() {
    if (this.osdClearTimeout) {
     clearTimeout(this.osdClearTimeout);
     this.osdClearTimeout = null;
    }
    if (!state.seekOsdElement) {
     state.seekOsdElement = el("div", {
      className: "youtubetempo-seek-osd"
     }, [ ...createBadgeParts(), el("span", {
      className: "youtubetempo-seek-text"
     }), el("span", {
      className: "youtubetempo-seek-trail",
      "aria-hidden": "true"
     }) ]);
    }
    if (!state.seekOsdElement.isConnected) {
     state.playerContainer?.appendChild(state.seekOsdElement);
    }
    const sign = this.accumulatedTime > 0 ? "+" : "";
    state.seekOsdElement.dataset.direction = this.accumulatedTime < 0 ? "back" : "forward";
    this.setOsdText(`${sign}${this.accumulatedTime} s`);
    state.seekOsdElement.classList.add("visible");
    this.playTrail();
   },
   playTrail() {
    if (!interfaceConfig.isSeekTrailEnabled || isMotionOff()) {
     return;
    }
    state.seekOsdElement?.querySelector(".youtubetempo-seek-trail")?.animate?.([ {
     opacity: .9,
     transform: "scaleX(0.15)"
    }, {
     opacity: 0,
     transform: "scaleX(1)"
    } ], {
     duration: TIMINGS.SLIDER_TRAIL,
     easing: "ease-out"
    });
   },
   setOsdText(text) {
    const label = state.seekOsdElement?.querySelector(".youtubetempo-seek-text");
    if (label) {
     label.textContent = text;
    }
   },
   hideOSD() {
    if (state.seekOsdElement) {
     state.seekOsdElement.classList.remove("visible");
     if (this.osdClearTimeout) clearTimeout(this.osdClearTimeout);
     this.osdClearTimeout = setTimeout(() => {
      this.osdClearTimeout = null;
      this.setOsdText("");
     }, this.OSD_CLEAR_DELAY);
    }
   },
   reset() {
    if (this.timeout) {
     clearTimeout(this.timeout);
     this.timeout = null;
    }
    if (this.osdClearTimeout) {
     clearTimeout(this.osdClearTimeout);
     this.osdClearTimeout = null;
    }
    this.accumulatedTime = 0;
    state.seekOsdElement?.classList.remove("visible");
    this.setOsdText("");
   },
   accumulate(seconds) {
    if (!playbackConfig.isCumulativeSeekEnabled || !state.currentVideoElement) return false;
    if (isAdPlaying()) return false;
    const targetVideo = state.currentVideoElement;
    if (this.timeout) clearTimeout(this.timeout);
    this.accumulatedTime += seconds;
    this.showOSD();
    this.timeout = setTimeout(() => {
     if (state.currentVideoElement === targetVideo && this.accumulatedTime !== 0 && !isAdPlaying()) {
      seekLive(targetVideo, targetVideo.currentTime + this.accumulatedTime);
     }
     this.accumulatedTime = 0;
     this.hideOSD();
    }, this.SEEK_DELAY);
    return true;
   }
  };

  const PEAK_GAIN = .07;

  const START_CUSHION_SECONDS = .008;

  const COLD_START_CUSHION_SECONDS = .035;

  const COLD_CONTEXT_THRESHOLD_SECONDS = .02;

  const ATTACK_SECONDS = .008;

  const LENGTH_SECONDS = .07;

  const RELEASE_CUSHION_SECONDS = .015;

  const MIN_GAP_SECONDS = .04;

  const PAUSED_IDLE_SUSPEND_DELAY_MS = 350;

  const TONES = {
   slower: {
    from: 660,
    to: 440
   },
   reset: {
    from: 523,
    to: 523
   },
   faster: {
    from: 660,
    to: 880
   }
  };

  const lastPlayedAt = new WeakMap;

  let playingSessionToken = 0;

  function isVideoActivelyPlaying() {
   return Boolean(state.currentVideoElement && !state.currentVideoElement.paused);
  }

  function scheduleTone(ctx, type, soundSessionToken) {
   const now = ctx.currentTime;
   if (now - (lastPlayedAt.get(ctx) ?? Number.NEGATIVE_INFINITY) < MIN_GAP_SECONDS) {
    return;
   }
   const startCushion = now < COLD_CONTEXT_THRESHOLD_SECONDS ? COLD_START_CUSHION_SECONDS : START_CUSHION_SECONDS;
   const startTime = now + startCushion;
   const {from, to} = TONES[type];
   const oscillator = ctx.createOscillator();
   const gain = ctx.createGain();
   gain.gain.value = 0;
   const hasLinearRamp = typeof gain.gain.linearRampToValueAtTime === "function";
   if (hasLinearRamp) {
    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(PEAK_GAIN, startTime + ATTACK_SECONDS);
    gain.gain.exponentialRampToValueAtTime(1e-4, startTime + LENGTH_SECONDS);
    gain.gain.linearRampToValueAtTime(0, startTime + LENGTH_SECONDS + .005);
   } else {
    gain.gain.setValueAtTime(1e-4, startTime);
    gain.gain.exponentialRampToValueAtTime(PEAK_GAIN, startTime + ATTACK_SECONDS);
    gain.gain.exponentialRampToValueAtTime(1e-4, startTime + LENGTH_SECONDS);
   }
   oscillator.type = "sine";
   oscillator.frequency.setValueAtTime(from, startTime);
   oscillator.frequency.exponentialRampToValueAtTime(to, startTime + LENGTH_SECONDS);
   oscillator.connect(gain);
   gain.connect(ctx.destination);
   let cleanedUp = false;
   const cleanupNodes = () => {
    if (cleanedUp) return;
    cleanedUp = true;
    try {
     oscillator.disconnect();
     gain.disconnect();
    } catch {}
   };
   const cleanupTimeout = setTimeout(() => {
    try {
     oscillator.stop();
    } catch {}
    cleanupNodes();
   }, (startCushion + LENGTH_SECONDS + RELEASE_CUSHION_SECONDS) * 1e3 + 500);
   oscillator.onended = () => {
    clearTimeout(cleanupTimeout);
    cleanupNodes();
    if (soundSessionToken !== null && ctx === AudioContextManager.soundContext && AudioContextManager.soundSessionToken === soundSessionToken) {
     AudioContextManager.scheduleSoundContextSuspend(PAUSED_IDLE_SUSPEND_DELAY_MS, soundSessionToken);
    }
   };
   oscillator.start(startTime);
   oscillator.stop(startTime + LENGTH_SECONDS + RELEASE_CUSHION_SECONDS);
   lastPlayedAt.set(ctx, now);
  }

  const SoundManager = {
   getContext() {
    return isVideoActivelyPlaying() ? AudioContextManager.getContext(true) : AudioContextManager.getSoundContext();
   },
   playSound(type, force = false) {
    if (!force && !interfaceConfig.isControlSoundsEnabled) return;
    try {
     const playing = isVideoActivelyPlaying();
     const sessionToken = playing ? playingSessionToken += 1 : AudioContextManager.beginSoundSession();
     const ctx = this.getContext();
     const needsResume = ctx.state === "suspended" || !playing && AudioContextManager.isSoundSuspendInFlight();
     if (needsResume) {
      if (!playing) {
       AudioContextManager.markSoundResumed();
      }
      const resumeResult = ctx.resume();
      if (resumeResult && typeof resumeResult.then === "function") {
       void Promise.resolve(resumeResult).then(() => {
        const isCurrentSession = playing ? playingSessionToken === sessionToken : AudioContextManager.soundSessionToken === sessionToken;
        if (ctx.state === "closed" || !isCurrentSession) {
         return;
        }
        try {
         scheduleTone(ctx, type, playing ? null : sessionToken);
        } catch (_e) {
         ErrorHandler.handle(_e, "SoundManager.playSound");
        }
       }).catch(() => void 0);
       return;
      }
     }
     scheduleTone(ctx, type, playing ? null : sessionToken);
    } catch (_e) {
     ErrorHandler.handle(_e, "SoundManager.playSound");
    }
   }
  };

  const DURATION_DRIFT_TOLERANCE_SECONDS = .5;

  const NON_TEXT_INPUT_TYPES = new Set([ "range", "button", "submit", "reset", "checkbox", "radio" ]);

  let dispose = null;

  let boundVideo = null;

  let boundIdentity = "";

  let boundDuration = null;

  function isBlockingAutoNextFocus(target) {
   if (!target) {
    return false;
   }
   if (target.isContentEditable || target.tagName === "TEXTAREA" || target.tagName === "SELECT") {
    return true;
   }
   if (target.tagName === "INPUT") {
    const inputType = (target.type || "text").toLowerCase();
    return !NON_TEXT_INPUT_TYPES.has(inputType);
   }
   return typeof target.closest === "function" && Boolean(target.closest(YOUTUBE_CONTRACT.DOM.SHORTS.AUTO_NEXT_SUPPRESSED_ACTIVE_ANCESTORS));
  }

  function identity(video) {
   return `${location.pathname}\n${video.currentSrc || video.getAttribute("src") || ""}`;
  }

  const ShortsAutoNext = {
   cleanup() {
    dispose?.();
    dispose = null;
    boundVideo = null;
    boundIdentity = "";
    boundDuration = null;
   },
   sync() {
    const video = state.currentVideoElement;
    if (!video || !isShortsPage() || !isPageEnabled() || !playbackConfig.isShortsAutoNextEnabled) {
     this.cleanup();
     return;
    }
    const player = getShortsPlayer();
    if (!player?.contains(video)) {
     this.cleanup();
     return;
    }
    const key = identity(video);
    const duration = Number.isFinite(video.duration) ? video.duration : null;
    if (video === boundVideo && key === boundIdentity) {
     if (video.loop) {
      video.loop = false;
     }
     if (boundDuration === null && duration !== null) {
      boundDuration = duration;
      return;
     }
     if (boundDuration === null || duration === null || Math.abs(duration - boundDuration) <= DURATION_DRIFT_TOLERANCE_SECONDS) {
      return;
     }
    }
    this.cleanup();
    boundVideo = video;
    boundIdentity = key;
    boundDuration = duration;
    const originalLoop = video.loop;
    let advanced = false;
    video.loop = false;
    const ended = () => {
     if (advanced || !video.ended || isDocumentHidden() || !video.isConnected || state.currentVideoElement !== video || identity(video) !== key || boundDuration !== null && Number.isFinite(video.duration) && Math.abs(video.duration - boundDuration) > DURATION_DRIFT_TOLERANCE_SECONDS || !isShortsPage() || !isPageEnabled() || !playbackConfig.isShortsAutoNextEnabled || getShortsPlayer() !== player || isAdPlaying() || video.closest(YOUTUBE_CONTRACT.DOM.ADS.SHORTS_AD_ATTRS)) {
      return;
     }
     const suppressedByUi = state.isSettingsUIVisible || isModalOpen() || state.isSeeking || video.seeking || document.querySelector(YOUTUBE_CONTRACT.DOM.SHORTS.EXPANDED_ENGAGEMENT_PANEL) !== null || isBlockingAutoNextFocus(getDeepActiveElement());
     if (suppressedByUi) {
      if (originalLoop) {
       video.currentTime = 0;
       void video.play().catch(() => void 0);
      }
      return;
     }
     const next = document.querySelector(YOUTUBE_CONTRACT.DOM.SHORTS.NEXT_BUTTON);
     if (!next || !next.isConnected || next.disabled || next.closest('[hidden], [aria-hidden="true"], [aria-disabled="true"]')) {
      return;
     }
     advanced = true;
     next.click();
    };
    video.addEventListener("ended", ended);
    const observer = new MutationObserver(() => {
     if (identity(video) !== key) {
      this.sync();
     } else if (video.loop) {
      video.loop = false;
     }
    });
    observer.observe(video, {
     attributes: true,
     attributeFilter: [ "src", "loop" ]
    });
    const reload = () => this.sync();
    video.addEventListener("loadedmetadata", reload);
    document.addEventListener(YOUTUBE_CONTRACT.EVENTS.NAVIGATE_FINISH, reload);
    const onLoadStart = () => this.sync();
    video.addEventListener("loadstart", onLoadStart);
    const onDurationChange = () => {
     if (!Number.isFinite(video.duration)) return;
     if (boundDuration === null) {
      boundDuration = video.duration;
     } else if (Math.abs(video.duration - boundDuration) > DURATION_DRIFT_TOLERANCE_SECONDS) {
      this.sync();
     }
    };
    video.addEventListener("durationchange", onDurationChange);
    const onReplayReset = () => {
     if (video.loop) {
      video.loop = false;
     }
     if (advanced && !video.ended && (!Number.isFinite(video.duration) || video.currentTime < Math.max(0, video.duration - DURATION_DRIFT_TOLERANCE_SECONDS))) {
      advanced = false;
     }
    };
    video.addEventListener("play", onReplayReset);
    video.addEventListener("seeked", onReplayReset);
    dispose = () => {
     observer.disconnect();
     video.removeEventListener("ended", ended);
     video.removeEventListener("loadedmetadata", reload);
     document.removeEventListener(YOUTUBE_CONTRACT.EVENTS.NAVIGATE_FINISH, reload);
     video.removeEventListener("loadstart", onLoadStart);
     video.removeEventListener("durationchange", onDurationChange);
     video.removeEventListener("play", onReplayReset);
     video.removeEventListener("seeked", onReplayReset);
     video.loop = originalLoop;
    };
   }
  };

  function syncShortsControls() {
   const controls = state.activePlayerControls;
   if (!isShortsPage() || !controls) return;
   let button = controls.querySelector(".youtubetempo-shorts-auto-next");
   if (!button) {
    const stopPropagation = event => {
     event.stopPropagation();
    };
    const blurOnWindowBlur = () => {
     if (button && document.activeElement === button) {
      button.blur();
     }
    };
    button = el("button", {
     className: "ytt-toolbar-btn youtubetempo-shorts-auto-next",
     "data-tone": "green",
     type: "button",
     onmousedown: stopPropagation,
     onpointerdown: stopPropagation,
     onfocus: () => {
      window.addEventListener("blur", blurOnWindowBlur, {
       once: true
      });
     },
     onblur: () => {
      window.removeEventListener("blur", blurOnWindowBlur);
     },
     onclick: event => {
      event.stopPropagation();
      button?.blur();
      playbackConfig.isShortsAutoNextEnabled = !playbackConfig.isShortsAutoNextEnabled;
      Storage.save(CONFIG.storageKeys.isShortsAutoNextEnabled, playbackConfig.isShortsAutoNextEnabled);
      const checkbox = state.settingsMenuElement?.querySelector("#youtubetempo-toggle-isShortsAutoNextEnabled");
      if (checkbox) checkbox.checked = playbackConfig.isShortsAutoNextEnabled;
      ShortsAutoNext.sync();
      syncShortsControls();
     }
    }, [ el("span", {
     className: "youtubetempo-shorts-auto-glyph",
     "aria-hidden": "true",
     html: ICONS.faster
    }) ]);
    controls.append(button);
   }
   const label = t("SETTINGS.LABELS.SHORTS_AUTO_NEXT");
   button.classList.toggle("ytt-toolbar-btn--on", playbackConfig.isShortsAutoNextEnabled);
   const pressed = String(playbackConfig.isShortsAutoNextEnabled);
   if (button.getAttribute("aria-pressed") !== pressed) button.setAttribute("aria-pressed", pressed);
   if (button.getAttribute("aria-label") !== label) button.setAttribute("aria-label", label);
   const description = t("UI.AUTO_NEXT");
   if (button.dataset.title !== description) button.dataset.title = description;
  }

  const VALID_VIDEO_ID_PATTERN = /^[A-Za-z0-9_-]{6,20}$/;

  let overlayRefs = null;

  function readUrlVideoId() {
   if (typeof location === "undefined") return null;
   try {
    const queryId = new URLSearchParams(location.search).get("v");
    if (queryId && VALID_VIDEO_ID_PATTERN.test(queryId)) {
     return queryId;
    }
    const embedMatch = location.pathname.match(/^\/embed\/([^/?]+)/);
    const embedId = embedMatch?.[1];
    if (embedId && embedId !== "videoseries" && VALID_VIDEO_ID_PATTERN.test(embedId)) {
     return embedId;
    }
    return null;
   } catch {
    return null;
   }
  }

  function clearMetadataRetry() {
   if (!overlayRefs) return;
   if (overlayRefs.metadataRetryTimer !== null) {
    clearTimeout(overlayRefs.metadataRetryTimer);
    overlayRefs.metadataRetryTimer = null;
   }
   overlayRefs.metadataRetryCount = 0;
  }

  function extractValidVideoId(explicitVideoId) {
   let candidate = explicitVideoId ?? null;
   if (!candidate) {
    try {
     candidate = getVideoData()?.videoId ?? null;
    } catch {
     candidate = null;
    }
   }
   if (!candidate) {
    candidate = readUrlVideoId();
   }
   if (!candidate || !VALID_VIDEO_ID_PATTERN.test(candidate)) {
    return null;
   }
   return candidate;
  }

  function resolvePodcastThumbnailUrls(explicitVideoId) {
   const id = extractValidVideoId(explicitVideoId);
   if (!id) return null;
   return {
    primary: `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,
    fallback: `https://i.ytimg.com/vi/${id}/mqdefault.jpg`
   };
  }

  function stopPlayerPointerLeak(event) {
   event.stopPropagation();
  }

  function fallbackOrHideBackdrop() {
   if (!overlayRefs) return;
   const {backdropImg, activeVideoId, usedFallback} = overlayRefs;
   if (!usedFallback && activeVideoId) {
    const urls = resolvePodcastThumbnailUrls(activeVideoId);
    if (urls) {
     overlayRefs.usedFallback = true;
     backdropImg.hidden = false;
     backdropImg.src = urls.fallback;
     return;
    }
   }
   backdropImg.hidden = true;
  }

  function exitPodcastMode() {
   PodcastManager.disable(false);
   const settingsToggle = state.settingsMenuElement?.querySelector("#youtubetempo-toggle-isPodcastModeEnabled");
   if (settingsToggle) settingsToggle.checked = PodcastManager.isActive;
   updateToolbarIndicators();
   syncPodcastOverlay();
  }

  function cleanupPodcastOverlay() {
   if (!overlayRefs) return;
   clearMetadataRetry();
   overlayRefs.unsubscribe();
   TooltipManager.unregister(overlayRefs.stage);
   overlayRefs.stage.remove();
   overlayRefs = null;
  }

  function syncPodcastOverlay() {
   if (!overlayRefs) return;
   if (isShortsPage() || !overlayRefs.player.isConnected) {
    cleanupPodcastOverlay();
    return;
   }
   const active = PodcastManager.isActive && !isAdPlaying();
   const {stage, backdropImg, metaEl, exitBtn, exitShortcutEl} = overlayRefs;
   const settingsToggle = state.settingsMenuElement?.querySelector("#youtubetempo-toggle-isPodcastModeEnabled");
   if (settingsToggle && settingsToggle.checked !== PodcastManager.isActive) {
    settingsToggle.checked = PodcastManager.isActive;
   }
   stage.hidden = !active;
   stage.classList.toggle("is-active", active);
   if (!active) {
    clearMetadataRetry();
    return;
   }
   const shortcut = systemConfig.shortcutPodcast.trim();
   exitShortcutEl.textContent = shortcut;
   exitShortcutEl.hidden = shortcut.length === 0;
   const exitTip = shortcut ? `${t("UI.PODCAST_EXIT_TOOLTIP")} (${shortcut})` : t("UI.PODCAST_EXIT_TOOLTIP");
   exitBtn.setAttribute("title", exitTip);
   exitBtn.setAttribute("data-title", exitTip);
   const urlVideoId = readUrlVideoId();
   if (urlVideoId && urlVideoId !== overlayRefs.lastUrlVideoId) {
    overlayRefs.lastUrlVideoId = urlVideoId;
    overlayRefs.pendingUrlVideoId = urlVideoId;
    clearMetadataRetry();
   }
   const data = getVideoData();
   if (overlayRefs.pendingUrlVideoId && data?.videoId === overlayRefs.pendingUrlVideoId) {
    overlayRefs.pendingUrlVideoId = null;
    clearMetadataRetry();
   }
   const awaitingFreshMetadata = Boolean(overlayRefs.pendingUrlVideoId && data?.videoId !== overlayRefs.pendingUrlVideoId);
   if (awaitingFreshMetadata) {
    metaEl.textContent = "";
    metaEl.hidden = true;
    if (!overlayRefs.metadataRetryTimer && overlayRefs.metadataRetryCount < 6) {
     overlayRefs.metadataRetryCount += 1;
     overlayRefs.metadataRetryTimer = setTimeout(() => {
      if (overlayRefs) {
       overlayRefs.metadataRetryTimer = null;
      }
      syncPodcastOverlay();
     }, 350);
    }
   } else {
    const titleText = data?.title?.trim() ?? "";
    const authorText = data?.author?.trim() ?? "";
    const metaText = titleText && authorText ? `${titleText} · ${authorText}` : titleText || authorText;
    metaEl.textContent = metaText;
    metaEl.hidden = metaText.length === 0;
   }
   const videoId = awaitingFreshMetadata ? overlayRefs.pendingUrlVideoId : extractValidVideoId(data?.videoId);
   if (videoId) {
    if (overlayRefs.activeVideoId !== videoId) {
     const urls = resolvePodcastThumbnailUrls(videoId);
     overlayRefs.activeVideoId = videoId;
     overlayRefs.usedFallback = false;
     if (urls) {
      backdropImg.hidden = false;
      backdropImg.src = urls.primary;
     }
    }
   } else {
    overlayRefs.activeVideoId = null;
    overlayRefs.usedFallback = false;
    backdropImg.hidden = true;
    backdropImg.removeAttribute("src");
   }
  }

  function mountPodcastOverlay(playerContainer = state.playerContainer) {
   if (isShortsPage() || !playerContainer || !playerContainer.isConnected) {
    cleanupPodcastOverlay();
    return;
   }
   if (overlayRefs && overlayRefs.player === playerContainer && overlayRefs.stage.isConnected) {
    syncPodcastOverlay();
    return;
   }
   cleanupPodcastOverlay();
   const backdropImg = el("img", {
    className: "youtubetempo-podcast-backdrop-img",
    alt: "",
    onload: () => {
     if (!overlayRefs || !PodcastManager.isActive) return;
     if (backdropImg.naturalWidth > 0 && backdropImg.naturalWidth <= 120) {
      fallbackOrHideBackdrop();
     }
    },
    onerror: () => {
     if (!overlayRefs || !PodcastManager.isActive) return;
     fallbackOrHideBackdrop();
    }
   });
   backdropImg.decoding = "async";
   backdropImg.referrerPolicy = "no-referrer";
   backdropImg.hidden = true;
   const backdrop = el("div", {
    className: "youtubetempo-podcast-backdrop",
    "aria-hidden": "true"
   }, [ backdropImg, el("div", {
    className: "youtubetempo-podcast-backdrop-scrim"
   }) ]);
   const metaEl = el("p", {
    className: "youtubetempo-podcast-card-meta"
   });
   metaEl.hidden = true;
   const exitShortcutEl = el("kbd", {
    className: "youtubetempo-podcast-shortcut"
   });
   const exitTip = t("UI.PODCAST_EXIT_TOOLTIP");
   const exitBtn = el("button", {
    type: "button",
    className: "youtubetempo-podcast-toggle-btn",
    title: exitTip,
    "data-title": exitTip,
    onmousedown: stopPlayerPointerLeak,
    onclick: event => {
     event.stopPropagation();
     exitPodcastMode();
     exitBtn.blur();
    }
   }, [ el("span", {
    className: "youtubetempo-podcast-toggle-icon",
    html: ICONS.monitorPlay,
    "aria-hidden": "true"
   }), el("span", {}, t("UI.PODCAST_EXIT_BTN")), exitShortcutEl ]);
   const card = el("div", {
    className: "youtubetempo-podcast-card"
   }, [ el("div", {
    className: "youtubetempo-podcast-card-header"
   }, [ el("div", {
    className: "youtubetempo-podcast-card-badge",
    html: ICONS.headphones,
    "aria-hidden": "true"
   }), el("div", {
    className: "youtubetempo-podcast-card-heading"
   }, [ el("div", {
    className: "youtubetempo-podcast-card-title"
   }, t("UI.PODCAST_BADGE_TITLE")), el("div", {
    className: "youtubetempo-podcast-card-status"
   }, t("UI.PODCAST_BADGE_STATUS")) ]) ]), metaEl, el("p", {
    className: "youtubetempo-podcast-card-savings"
   }, t("UI.PODCAST_SAVINGS_DESC")), exitBtn ]);
   const stage = el("div", {
    className: "youtubetempo-podcast-stage",
    role: "region",
    "aria-label": t("UI.PODCAST_BADGE_TITLE")
   }, [ backdrop, card ]);
   stage.hidden = true;
   const mountHost = (isEmbed() ? document.getElementById(YOUTUBE_CONTRACT.DOM.EMBED.CONTROLS_HOST_ID) : null) ?? playerContainer;
   const bottomControls = mountHost !== playerContainer ? mountHost.querySelector(YOUTUBE_CONTRACT.DOM.EMBED.BOTTOM_CONTROLS) : null;
   if (bottomControls && bottomControls.parentElement === mountHost) {
    mountHost.insertBefore(stage, bottomControls);
   } else {
    mountHost.append(stage);
   }
   TooltipManager.register(stage);
   const unsubscribe = subscribePodcastActivity(() => {
    syncPodcastOverlay();
   });
   overlayRefs = {
    player: playerContainer,
    stage,
    backdropImg,
    metaEl,
    exitBtn,
    exitShortcutEl,
    unsubscribe,
    activeVideoId: null,
    usedFallback: false,
    lastUrlVideoId: readUrlVideoId(),
    pendingUrlVideoId: null,
    metadataRetryTimer: null,
    metadataRetryCount: 0
   };
   syncPodcastOverlay();
  }

  function applyPreservePitch(video, preserve) {
   if (!video) return;
   const target = video;
   target.preservesPitch = preserve;
   if ("mozPreservesPitch" in target) {
    target.mozPreservesPitch = preserve;
   }
   if ("webkitPreservesPitch" in target) {
    target.webkitPreservesPitch = preserve;
   }
  }

  function syncPreservePitch(video) {
   const target = video ?? state.currentVideoElement;
   const effectivePreserve = isPageEnabled() && audioConfig.audioMaster ? audioConfig.preservePitch : true;
   applyPreservePitch(target, effectivePreserve);
  }

  function restoreNativePreservePitch(video) {
   applyPreservePitch(video ?? state.currentVideoElement, true);
  }

  let cinemaClickHandler = null;

  let cinemaDarkTarget = null;

  let preserveCinemaDepth = 0;

  function applyCinemaDarkTheme() {
   if (document.documentElement?.hasAttribute("dark")) {
    return;
   }
   const shorts = document.querySelector(YOUTUBE_CONTRACT.DOM.SHORTS.ROOT);
   if (shorts && !shorts.hasAttribute("dark")) {
    shorts.setAttribute("dark", "");
    cinemaDarkTarget = shorts;
   }
  }

  function syncCinemaDarkTheme() {
   if (typeof document !== "undefined" && document.body?.classList.contains("ytt-cinema-mode")) {
    applyCinemaDarkTheme();
   }
  }

  function restoreCinemaDarkTheme() {
   if (cinemaDarkTarget) {
    cinemaDarkTarget.removeAttribute("dark");
    cinemaDarkTarget = null;
   }
  }

  function runPreservingCinemaMode(fn) {
   preserveCinemaDepth += 1;
   try {
    fn();
   } finally {
    preserveCinemaDepth -= 1;
   }
  }

  let cinemaScope = null;

  function teardownCinemaClickHandler() {
   cinemaScope?.dispose();
   cinemaScope = null;
   cinemaClickHandler = null;
  }

  function toggleCinemaMode() {
   if (isEmbed()) {
    cleanupCinemaMode();
    return;
   }
   const body = document.body;
   const isActive = body.classList.contains("ytt-cinema-mode");
   const willBeActive = !isActive;
   body.classList.toggle("ytt-cinema-mode", willBeActive);
   if (willBeActive) {
    applyCinemaDarkTheme();
   } else {
    restoreCinemaDarkTheme();
   }
   updateToolbarIndicators();
   if (willBeActive) {
    if (!cinemaClickHandler) {
     const scope = new DisposalScope;
     cinemaScope = scope;
     cinemaClickHandler = e => {
      if (OverlaySurface.containsEvent(e) || SettingsSurface.containsEvent(e)) {
       return;
      }
      const rawTarget = e.target;
      const target = rawTarget && typeof rawTarget.closest === "function" ? rawTarget : rawTarget?.parentElement ?? null;
      const isInsideShortsInteractive = YOUTUBE_CONTRACT.DOM.SHORTS.INTERACTIVE_CONTAINERS.some(selector => Boolean(target?.closest(selector)));
      const isInsidePlayer = Boolean(target?.closest(YOUTUBE_CONTRACT.DOM.PLAYER_CONTAINER) || target?.closest(YOUTUBE_CONTRACT.DOM.PLAYER_HTML5_SELECTOR) || target?.closest(YOUTUBE_CONTRACT.DOM.PLAYER_OUTER_CONTAINER) || target?.closest(YOUTUBE_CONTRACT.DOM.EMBED.CONTROLS_HOST_SELECTOR) || isInsideShortsInteractive);
      if (!isInsidePlayer && body.classList.contains("ytt-cinema-mode")) {
       toggleCinemaMode();
      }
     };
     scope.setTimeout(() => {
      if (cinemaClickHandler) {
       scope.on(document, "click", cinemaClickHandler);
      }
     }, 100);
    }
   } else {
    teardownCinemaClickHandler();
   }
   Logger.info(`Cinema Mode: ${willBeActive ? "ON" : "OFF"}`);
  }

  function cleanupCinemaMode() {
   if (preserveCinemaDepth > 0) {
    return;
   }
   teardownCinemaClickHandler();
   restoreCinemaDarkTheme();
   document.body.classList.remove("ytt-cinema-mode");
   updateToolbarIndicators();
  }

  function resetPerVideoState() {
   state.lastSpeedBeforeReset = null;
   SeekManager.reset();
   SoftSeekManager.restoreAndReset();
   SilenceSkipper.resetLevels();
   resetSecondsBehindLive();
   cleanupBufferedRewind();
  }

  let playerResizeObserver = null;

  let nextFocusRestoreSuppressed = false;

  function suppressNextSettingsFocusRestore() {
   nextFocusRestoreSuppressed = true;
  }

  function clearSuppressedSettingsFocusRestore() {
   nextFocusRestoreSuppressed = false;
  }

  function consumeSuppressedSettingsFocusRestore() {
   const suppressed = nextFocusRestoreSuppressed;
   nextFocusRestoreSuppressed = false;
   return suppressed;
  }

  function syncSettingsTabsOrder(menu, onShorts) {
   const layout = onShorts ? "shorts" : "watch";
   if (menu.dataset.layout === layout) return;
   menu.dataset.layout = layout;
   const container = menu.querySelector(".ytt-tabs-container");
   const contentArea = container?.querySelector(".ytt-tab-content-area");
   const toolbar = container?.querySelector(".ytt-toolbar");
   const tabList = container?.querySelector(".ytt-tab-list");
   if (!container || !contentArea || !toolbar || !tabList) return;
   if (onShorts) {
    container.append(tabList, toolbar, contentArea);
   } else {
    container.append(contentArea, toolbar, tabList);
   }
  }

  function positionSettingsMenu() {
   const menu = state.settingsMenuElement;
   const settingsWrapper = state.settingsWrapperElement;
   if (!menu || !settingsWrapper || !state.playerContainer) {
    return;
   }
   const bounds = state.playerContainer.getBoundingClientRect();
   const onShorts = isShortsPage();
   syncSettingsTabsOrder(menu, onShorts);
   const clampVertically = bounds.height > 0 && typeof window !== "undefined" && window.innerHeight > 0;
   const top = clampVertically ? Math.max(0, bounds.top) : bounds.top;
   const bottom = clampVertically ? Math.min(window.innerHeight, bounds.bottom) : bounds.bottom;
   const playerRect = clampVertically ? {
    left: bounds.left,
    right: bounds.right,
    width: bounds.width,
    top,
    bottom,
    height: Math.max(0, bottom - top)
   } : bounds;
   const wrapperRect = settingsWrapper.getBoundingClientRect();
   const rawW = bounds.width > 0 ? bounds.width : playerRect.width;
   const rawH = bounds.height > 0 ? bounds.height : playerRect.height;
   const isMicroPlayer = rawH > 0 && rawH <= 220 || rawW > 0 && rawW <= 340;
   const isCompactPlayer = !isMicroPlayer && (rawH > 0 && rawH <= 360 || rawW > 0 && rawW <= 380 && rawH <= 450);
   if (isMicroPlayer) {
    menu.dataset.density = "micro";
   } else if (isCompactPlayer) {
    menu.dataset.density = "compact";
   } else {
    menu.removeAttribute("data-density");
   }
   const menuWidth = menu.offsetWidth;
   const idealLeft = wrapperRect.left + wrapperRect.width / 2 - menuWidth / 2;
   const minLeft = playerRect.left + 12;
   const maxLeft = playerRect.right - menuWidth - 12;
   const clampedLeft = Math.max(minLeft, Math.min(idealLeft, maxLeft));
   const offsetFromWrapper = Math.round(clampedLeft) - wrapperRect.left;
   menu.style.left = `${offsetFromWrapper}px`;
   const readoutCentre = wrapperRect.left + wrapperRect.width / 2 - Math.round(clampedLeft);
   menu.style.setProperty("--ytt-menu-origin", `${readoutCentre}px ${onShorts ? "0%" : "100%"}`);
   menu.style.transform = "none";
   const isBigMode = state.playerContainer.classList.contains(YOUTUBE_CONTRACT.DOM.BIG_MODE_CLASS);
   const bottomOffset = isBigMode ? 72 : 50;
   const maxMenuHeight = Math.max(48, playerRect.height - bottomOffset - 20);
   menu.style.removeProperty("bottom");
   menu.style.removeProperty("top");
   menu.removeAttribute("data-fitted");
   if (state.settingsInnerElement) {
    state.settingsInnerElement.style.maxHeight = `${maxMenuHeight}px`;
    state.settingsInnerElement.style.overflowY = "auto";
   }
   menu.style.maxHeight = "none";
   menu.style.overflow = "visible";
   if (onShorts) {
    menu.style.bottom = "auto";
    menu.style.top = "calc(100% + 8px)";
   }
   const EDGE2 = 8;
   const GAP = 16;
   const MIN_INNER_HEIGHT = 96;
   const MIN_ROOM_ABOVE = 180;
   const menuHeight = menu.offsetHeight;
   if (menuHeight > 0) {
    const innerHeight2 = state.settingsInnerElement?.offsetHeight ?? 0;
    const chromeHeight = Math.max(0, menuHeight - innerHeight2);
    if (onShorts) {
     const SHORTS_GAP = 8;
     const spaceBelow = playerRect.bottom - EDGE2 - (wrapperRect.bottom + SHORTS_GAP);
     const roomBelow = Math.max(MIN_INNER_HEIGHT, spaceBelow - chromeHeight);
     if (state.settingsInnerElement) {
      state.settingsInnerElement.style.maxHeight = `${roomBelow}px`;
     }
     return;
    }
    const spaceAbove = wrapperRect.top - GAP - (playerRect.top + EDGE2);
    const roomAbove = spaceAbove - chromeHeight;
    if (roomAbove >= MIN_ROOM_ABOVE && state.settingsInnerElement) {
     state.settingsInnerElement.style.maxHeight = `${roomAbove}px`;
     return;
    }
    if (spaceAbove < menuHeight) {
     const availableInner = playerRect.height - EDGE2 * 2 - chromeHeight;
     const minFitted = playerRect.height > 0 && playerRect.height < 230 ? 48 : MIN_INNER_HEIGHT;
     const fittedInnerHeight = Math.max(minFitted, availableInner);
     if (state.settingsInnerElement) {
      state.settingsInnerElement.style.maxHeight = `${fittedInnerHeight}px`;
     }
     menu.style.bottom = `${wrapperRect.bottom - (playerRect.bottom - EDGE2)}px`;
     menu.dataset.fitted = "over-controls";
    } else if (state.settingsInnerElement) {
     state.settingsInnerElement.style.maxHeight = `${Math.max(48, roomAbove)}px`;
    }
   }
  }

  function watchPlayerSizeWhileMenuOpen() {
   stopWatchingPlayerSize();
   window.addEventListener("resize", positionSettingsMenu);
   window.addEventListener("scroll", positionSettingsMenu, {
    passive: true
   });
   document.addEventListener("fullscreenchange", positionSettingsMenu);
   window.visualViewport?.addEventListener("resize", positionSettingsMenu);
   if (typeof ResizeObserver === "undefined" || !state.playerContainer) {
    return;
   }
   playerResizeObserver = new ResizeObserver(() => positionSettingsMenu());
   playerResizeObserver.observe(state.playerContainer);
  }

  function stopWatchingPlayerSize() {
   window.removeEventListener("resize", positionSettingsMenu);
   window.removeEventListener("scroll", positionSettingsMenu);
   document.removeEventListener("fullscreenchange", positionSettingsMenu);
   window.visualViewport?.removeEventListener("resize", positionSettingsMenu);
   playerResizeObserver?.disconnect();
   playerResizeObserver = null;
  }

  const SHORTCUT_FIELD_PREFIX = "youtubetempo-shortcut-";

  const FOCUSABLE_SELECTOR = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

  const UNREACHABLE_SELECTOR = ".youtubetempo-group-collapsed .youtubetempo-collapse-inner, .youtubetempo-subgroup-collapsed .youtubetempo-collapse-inner, [hidden], [inert]";

  function isTabStop(el2) {
   return el2.offsetParent !== null && el2.tabIndex >= 0 && !el2.matches(":disabled") && !el2.closest(UNREACHABLE_SELECTOR);
  }

  const SPACE_OWNER_SELECTOR = 'button, [href], input, select, textarea, [role="button"], [role="radio"], [role="tab"], [role="switch"], [role="checkbox"], [role="menuitem"], [role="menuitemradio"], [role="menuitemcheckbox"], [role="option"]';

  function settingsDialogOwnsSpace() {
   const menu = state.settingsMenuElement;
   if (!state.isSettingsUIVisible || !menu) {
    return false;
   }
   const active = getDeepActiveElement();
   return Boolean(active && menu.contains(active) && active.closest(SPACE_OWNER_SELECTOR));
  }

  function handleSettingsMenuKeyDown(e) {
   const menu = state.settingsMenuElement;
   if (!state.isSettingsUIVisible || !menu || isModalOpen()) {
    return;
   }
   if (e.key === " ") {
    if (settingsDialogOwnsSpace()) {
     return;
    }
    e.preventDefault();
    e.stopPropagation();
    getUIBridge().toggleSettings();
    return;
   }
   if (e.key === "Tab") {
    const focusableElements = Array.from(menu.querySelectorAll(FOCUSABLE_SELECTOR)).filter(isTabStop);
    if (focusableElements.length === 0) {
     return;
    }
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    const active = getDeepActiveElement();
    const isFocusInside = active !== null && focusableElements.includes(active);
    if (e.shiftKey) {
     if (!isFocusInside || active === firstElement) {
      lastElement.focus();
      e.preventDefault();
     }
     return;
    }
    if (!isFocusInside || active === lastElement) {
     firstElement.focus();
     e.preventDefault();
    }
    return;
   }
   if (e.key === "Escape") {
    if (getDeepActiveElement()?.id.startsWith(SHORTCUT_FIELD_PREFIX)) {
     return;
    }
    e.preventDefault();
    e.stopPropagation();
    getUIBridge().toggleSettings();
   }
  }

  function handleSettingsClickOutside(event) {
   const target = event.target;
   if (!isModalOpen() && state.isSettingsUIVisible && state.settingsMenuElement && !SettingsSurface.containsEvent(event) && !OverlaySurface.containsEvent(event) && (!state.speedIndicatorElement || !state.speedIndicatorElement.contains(target))) {
    suppressNextSettingsFocusRestore();
    try {
     getUIBridge().toggleSettings();
    } finally {
     clearSuppressedSettingsFocusRestore();
    }
   }
  }

  function isEditableTarget(target) {
   if (!target) {
    return false;
   }
   const tag = target.tagName;
   return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
  }

  function controlsOwnSpace(target) {
   return Boolean(target && typeof target.closest === "function" && target.closest(SPACE_OWNER_SELECTOR));
  }

  function pageOwnsSpace() {
   const video = state.currentVideoElement;
   if (!video) {
    return true;
   }
   return isExcludedPlayerElement(video);
  }

  function refusesAtLiveEdge() {
   const video = state.currentVideoElement;
   if (!video || !isAtLiveEdge(video)) {
    return false;
   }
   ErrorHandler.showNotification(t("NOTIFICATIONS.TURBO_LIVE_EDGE"), "info");
   return true;
  }

  function refusesDuringAdvert() {
   return isAdPlaying();
  }

  function showTurboWarning(speedBeforeTurbo) {
   ErrorHandler.showNotification(t("NOTIFICATIONS.TURBO_WARN").replace("{old}", speedBeforeTurbo.toFixed(2)).replace("{new}", playbackConfig.turboSpeed.toFixed(2)), "warning");
  }

  let activeReleaseTurboPress = null;

  let activeTurboScope = null;

  function cancelActiveTurboPress(options) {
   activeReleaseTurboPress?.(options);
   state.isTurboActive = false;
  }

  function attachTurboInputListeners() {
   activeTurboScope?.dispose();
   const scope = new DisposalScope;
   activeTurboScope = scope;
   let spacePressTimer = null;
   let mousePressTimer = null;
   let mousePressStart = null;
   let turboProtectionTimer = null;
   let isSpaceTurboActive = false;
   let isMouseTurboActive = false;
   let wasPausedBeforeTurbo = false;
   let spacePressOutcomeIsTap = false;
   let mouseTurboClickPending = false;
   let mouseClickClearTimer = null;
   const clearPendingMouseClick = () => {
    mouseTurboClickPending = false;
    if (mouseClickClearTimer) {
     scope.clearTimeout(mouseClickClearTimer);
     mouseClickClearTimer = null;
    }
   };
   const activateTurbo = () => {
    if (state.isTurboActive) {
     return;
    }
    state.isTurboActive = true;
    RampManager.stop();
    if (state.currentVideoElement?.paused) {
     wasPausedBeforeTurbo = true;
     void state.currentVideoElement.play().catch(e => {
      Logger.warn("Turbo playback resume failed:", e);
     });
    } else {
     wasPausedBeforeTurbo = false;
    }
    requestSpeedOverride(SPEED_OVERRIDE_SOURCES.TURBO, playbackConfig.turboSpeed, SPEED_OVERRIDE_PRIORITIES.TURBO);
    getUIBridge().showTurboOverlay(playbackConfig.turboSpeed);
    if (playbackConfig.isTurboSoundsEnabled) {
     SoundManager.playSound("faster", true);
    }
   };
   const deactivateTurbo = (withSound = true, skipProtection = false) => {
    if (isSpaceTurboActive || isMouseTurboActive) {
     return;
    }
    if (turboProtectionTimer) {
     scope.clearTimeout(turboProtectionTimer);
     turboProtectionTimer = null;
    }
    PlaybackRateInterceptor.turboProtectionActive = !skipProtection;
    state.isTurboActive = false;
    releaseSpeedOverride(SPEED_OVERRIDE_SOURCES.TURBO);
    getUIBridge().hideTurboOverlay();
    if (withSound && playbackConfig.isTurboSoundsEnabled) {
     SoundManager.playSound("slower", true);
    }
    if (wasPausedBeforeTurbo) {
     state.currentVideoElement?.pause();
     wasPausedBeforeTurbo = false;
    }
    if (skipProtection) {
     return;
    }
    if (isDocumentHidden() && playbackConfig.isAutoPodcastEnabled && !PodcastManager.isAutoActive && !PodcastManager.autoTimeout) {
     PodcastManager.handleVisibilityChange();
    }
    if (state.currentVideoElement && !state.currentVideoElement.paused && !state.isSmartReviewActive) {
     RampManager.start();
    }
    turboProtectionTimer = scope.setTimeout(() => {
     turboProtectionTimer = null;
     PlaybackRateInterceptor.turboProtectionActive = false;
    }, TIMINGS.TURBO_PROTECTION);
   };
   const releaseTurboPress = options => {
    clearPendingMouseClick();
    if (spacePressTimer) {
     scope.clearTimeout(spacePressTimer);
     spacePressTimer = null;
    }
    if (mousePressTimer) {
     scope.clearTimeout(mousePressTimer);
     mousePressTimer = null;
    }
    mousePressStart = null;
    spacePressOutcomeIsTap = false;
    if (!isSpaceTurboActive && !isMouseTurboActive) {
     return;
    }
    isSpaceTurboActive = false;
    isMouseTurboActive = false;
    deactivateTurbo(false, Boolean(options?.skipProtection));
   };
   activeReleaseTurboPress = releaseTurboPress;
   scope.on(window, "blur", () => releaseTurboPress());
   scope.on(window, "pagehide", () => releaseTurboPress());
   scope.on(window, "contextmenu", () => releaseTurboPress());
   scope.on(window, "dragstart", () => releaseTurboPress());
   scope.on(window, "pointercancel", () => releaseTurboPress());
   scope.on(window, "keydown", e => {
    if (!isPageEnabled() || e.code !== "Space" || e.ctrlKey || e.altKey || e.shiftKey || e.metaKey || !playbackConfig.isTurboEnabled || pageOwnsSpace() || isModalOpen()) {
     return;
    }
    const target = resolveEventTarget(e);
    if (isEditableTarget(target) || controlsOwnSpace(target)) {
     return;
    }
    if (settingsDialogOwnsSpace()) {
     return;
    }
    if (state.isSettingsUIVisible) {
     e.preventDefault();
     e.stopPropagation();
     e.stopImmediatePropagation();
     if (!e.repeat) {
      getUIBridge().toggleSettings();
     }
     return;
    }
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    if (e.repeat || isSpaceTurboActive || spacePressTimer) {
     return;
    }
    spacePressTimer = scope.setTimeout(() => {
     if (!isPageEnabled() || !playbackConfig.isTurboEnabled || isDocumentHidden() || isModalOpen() || pageOwnsSpace() || state.currentVideoElement?.ended) {
      releaseTurboPress();
      return;
     }
     const currentSpeed = getUserSpeed();
     if (currentSpeed >= playbackConfig.turboSpeed || refusesDuringAdvert() || refusesAtLiveEdge()) {
      if (currentSpeed >= playbackConfig.turboSpeed) {
       showTurboWarning(currentSpeed);
      }
      spacePressTimer = null;
      spacePressOutcomeIsTap = true;
      return;
     }
     isSpaceTurboActive = true;
     activateTurbo();
     spacePressTimer = null;
    }, TIMINGS.LONG_PRESS_DELAY);
   }, {
    capture: true
   });
   scope.on(window, "keyup", e => {
    if (!isPageEnabled()) {
     releaseTurboPress();
     return;
    }
    if (e.code !== "Space") {
     return;
    }
    const pressInFlight = Boolean(spacePressTimer) || isSpaceTurboActive || spacePressOutcomeIsTap;
    if (!pressInFlight) {
     return;
    }
    e.preventDefault();
    e.stopImmediatePropagation();
    if (spacePressTimer) {
     scope.clearTimeout(spacePressTimer);
     spacePressTimer = null;
     Core.togglePlayPause();
     return;
    }
    if (spacePressOutcomeIsTap) {
     spacePressOutcomeIsTap = false;
     Core.togglePlayPause();
     return;
    }
    if (isSpaceTurboActive) {
     isSpaceTurboActive = false;
     deactivateTurbo();
    }
   }, {
    capture: true
   });
   scope.on(window, "mousedown", e => {
    mouseTurboClickPending = false;
    if (!isPageEnabled() || e.button !== 0 || !playbackConfig.isTurboEnabled || isModalOpen() || OverlaySurface.containsEvent(e) || SettingsSurface.containsEvent(e)) {
     return;
    }
    const target = resolveEventTarget(e);
    const player = getPlayerElement();
    const embedControlsHost = document.getElementById(YOUTUBE_CONTRACT.DOM.EMBED.CONTROLS_HOST_ID);
    const path = e.composedPath();
    const inMainPlayer = Boolean(player && (path.includes(player) || player.contains(target)));
    const inEmbedControls = Boolean(embedControlsHost && (path.includes(embedControlsHost) || embedControlsHost.contains(target)));
    if (!target || !inMainPlayer && !inEmbedControls) {
     return;
    }
    if (target.closest(YOUTUBE_CONTRACT.DOM.TURBO_EXCLUDED_TARGETS)) {
     return;
    }
    if (isMouseTurboActive || mousePressTimer) {
     return;
    }
    if (state.isSettingsUIVisible) {
     getUIBridge().toggleSettings();
    }
    clearPendingMouseClick();
    mousePressStart = {
     x: e.clientX,
     y: e.clientY
    };
    mousePressTimer = scope.setTimeout(() => {
     mousePressStart = null;
     if (!isPageEnabled() || !playbackConfig.isTurboEnabled || isDocumentHidden() || isModalOpen() || !state.currentVideoElement || state.currentVideoElement.ended) {
      releaseTurboPress();
      return;
     }
     mouseTurboClickPending = true;
     const currentSpeed = getUserSpeed();
     if (currentSpeed >= playbackConfig.turboSpeed || refusesDuringAdvert() || refusesAtLiveEdge()) {
      if (currentSpeed >= playbackConfig.turboSpeed) {
       showTurboWarning(currentSpeed);
      }
      mousePressTimer = null;
      return;
     }
     isMouseTurboActive = true;
     activateTurbo();
     mousePressTimer = null;
    }, TIMINGS.LONG_PRESS_DELAY);
   }, {
    capture: true
   });
   scope.on(window, "mousemove", e => {
    if (!mousePressTimer || !mousePressStart) return;
    if (Math.hypot(e.clientX - mousePressStart.x, e.clientY - mousePressStart.y) > 10) {
     scope.clearTimeout(mousePressTimer);
     mousePressTimer = null;
     mousePressStart = null;
    }
   }, {
    capture: true,
    passive: true
   });
   scope.on(window, "mouseup", () => {
    mousePressStart = null;
    if (mousePressTimer) {
     scope.clearTimeout(mousePressTimer);
     mousePressTimer = null;
     return;
    }
    if (mouseTurboClickPending) {
     if (mouseClickClearTimer) scope.clearTimeout(mouseClickClearTimer);
     mouseClickClearTimer = scope.setTimeout(() => {
      mouseTurboClickPending = false;
      mouseClickClearTimer = null;
     }, 0);
    }
    if (isMouseTurboActive) {
     isMouseTurboActive = false;
     deactivateTurbo();
    }
   }, {
    capture: true
   });
   scope.on(window, "click", e => {
    if (!mouseTurboClickPending) return;
    clearPendingMouseClick();
    const target = resolveEventTarget(e);
    if (target?.closest('button, a, [role="button"], input, select, textarea')) {
     return;
    }
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
   }, {
    capture: true
   });
   scope.add(() => {
    releaseTurboPress({
     skipProtection: true
    });
    turboProtectionTimer = null;
    PlaybackRateInterceptor.turboProtectionActive = false;
    state.isTurboActive = false;
    if (activeReleaseTurboPress === releaseTurboPress) {
     activeReleaseTurboPress = null;
    }
    if (activeTurboScope === scope) {
     activeTurboScope = null;
    }
   });
   return () => scope.dispose();
  }

  let videoMutationObserver = null;

  let activeVideoRefreshDispatcher = null;

  let lastMissingInjectionSignature = null;

  let hasShownMissingControlsNotice = false;

  let controlsPendingTimer = null;

  let lifecycleGeneration = 0;

  let mountedOnShorts = false;

  let shortsNativeRate = null;

  let activeWaitAbortController = null;

  function disconnectObservers() {
   if (activeVideoRefreshDispatcher) {
    activeVideoRefreshDispatcher.cancel();
    activeVideoRefreshDispatcher.dispose?.();
    activeVideoRefreshDispatcher = null;
   }
   if (videoMutationObserver) {
    videoMutationObserver.disconnect();
    videoMutationObserver = null;
   }
  }

  function removeOrphanedShortsControls() {
   document.querySelectorAll("." + SHORTS_CONTROLS_CLASS).forEach(el2 => el2.remove());
  }

  function teardownCurrentVideoBindings() {
   ShortsAutoNext.cleanup();
   mountedOnShorts = false;
   ShortcutManager.setContext("global");
   cancelActiveTurboPress({
    skipProtection: true
   });
   state.isSeeking = false;
   resetPerVideoState();
   if (state.currentVideoElement) {
    PlaybackRateInterceptor.uninstall(state.currentVideoElement);
   }
   if (state.cleanupFunctions.length) {
    state.cleanupFunctions.forEach(fn => fn());
    state.cleanupFunctions = [];
   }
   restoreNativePreservePitch(state.currentVideoElement);
   SilenceSkipper.cleanup();
   VocalClarity.cleanup();
   RampManager.stop();
   PodcastManager.stopQualityEnforcement();
   cleanupBufferedRewind();
   ReviewManager.cancel("video_unmounted");
   if (shortsNativeRate) {
    setVideoPlaybackRate(shortsNativeRate.video, shortsNativeRate.rate);
    shortsNativeRate = null;
   }
   disconnectObservers();
  }

  function hasInjectedControls(playerControls) {
   return !!((playerControls.querySelector("." + CLASSES.BUTTON) || playerControls.querySelector("." + CLASSES.SLIDER)) && playerControls.querySelector("." + CLASSES.SETTINGS_WRAPPER));
  }

  function warnMissingInjectionTargets(missing) {
   const signature = missing.join(", ");
   if (!signature || signature === lastMissingInjectionSignature) {
    return;
   }
   lastMissingInjectionSignature = signature;
   Logger.warn(`Player injection waiting for selectors: ${signature}`);
  }

  function clearMissingInjectionWarning() {
   if (lastMissingInjectionSignature && systemConfig.isDebugModeEnabled) {
    Logger.info(`Player injection selectors recovered: ${lastMissingInjectionSignature}`);
   }
   lastMissingInjectionSignature = null;
  }

  function resetMissingInjectionState() {
   const hadMissingControlsNotice = hasShownMissingControlsNotice;
   clearMissingInjectionWarning();
   clearControlsPendingExpiry();
   hasShownMissingControlsNotice = false;
   if (hadMissingControlsNotice && systemConfig.isDebugModeEnabled) {
    Logger.info("Player controls reattached after degraded UI mode");
   }
  }

  function cleanupPlayerSurface(callbacks) {
   if (isShortsPage() && isPageEnabled()) {
    runPreservingCinemaMode(() => callbacks.cleanupUI());
    return;
   }
   callbacks.cleanupUI();
  }

  function cleanupDisconnectedLifecycleState(callbacks) {
   const hasDetachedControls = !!state.activePlayerControls && (!state.activePlayerControls.isConnected || isExcludedPlayerElement(state.activePlayerControls));
   const hasDetachedVideo = !!state.currentVideoElement && (!state.currentVideoElement.isConnected || isExcludedPlayerElement(state.currentVideoElement));
   if (!hasDetachedControls && !hasDetachedVideo) {
    return;
   }
   if (hasDetachedControls && !hasDetachedVideo) {
    callbacks.cleanupInjectedUI();
    return;
   }
   teardownCurrentVideoBindings();
   state.currentVideoElement = null;
   cleanupPlayerSurface(callbacks);
   removeOrphanedShortsControls();
  }

  function clearControlsPendingExpiry() {
   if (controlsPendingTimer !== null) {
    clearTimeout(controlsPendingTimer);
    controlsPendingTimer = null;
   }
  }

  function armControlsPendingExpiry(callbacks) {
   if (controlsPendingTimer !== null) {
    return;
   }
   controlsPendingTimer = setTimeout(() => {
    controlsPendingTimer = null;
    const targets = getPlayerInjectionTargets();
    if (targets.ready || !targets.controlsPending) {
     return;
    }
    if (!targets.video || targets.video.paused) {
     armControlsPendingExpiry(callbacks);
     return;
    }
    enterMissingInjectionState(callbacks, {
     controlsPending: false,
     missing: targets.missing
    });
   }, TIMINGS.CONTROLS_PENDING_LIMIT);
  }

  function enterMissingInjectionState(callbacks, targets) {
   if (!targets.controlsPending) {
    warnMissingInjectionTargets(targets.missing);
   }
   cleanupDisconnectedLifecycleState(callbacks);
   if (targets.controlsPending) {
    armControlsPendingExpiry(callbacks);
    return;
   }
   if (targets.missing.length !== 1 || targets.missing[0] !== "CONTROLS" || hasShownMissingControlsNotice) {
    return;
   }
   hasShownMissingControlsNotice = true;
   if (state.activePlayerControls || state.settingsWrapperElement || state.isSettingsUIVisible) {
    callbacks.cleanupInjectedUI();
   }
   ErrorHandler.showNotification(t("NOTIFICATIONS.PLAYER_CONTROLS_MISSING"), "warning", TIMINGS.NOTIFICATION);
  }

  function isVideoPage() {
   const path = window.location.pathname;
   return path === YOUTUBE_CONTRACT.ROUTES.WATCH || isLiveVideoPath(path) || path.startsWith(YOUTUBE_CONTRACT.ROUTES.EMBED) || !!document.querySelector(YOUTUBE_CONTRACT.DOM.VISIBLE_WATCH_FLEXY);
  }

  function cleanupPlayerLifecycle() {
   lifecycleGeneration += 1;
   activeWaitAbortController?.abort();
   activeWaitAbortController = null;
   teardownCurrentVideoBindings();
   removeOrphanedShortsControls();
   resetMissingInjectionState();
  }

  async function syncPlayerLifecycle(callbacks) {
   const generation = ++lifecycleGeneration;
   activeWaitAbortController?.abort();
   activeWaitAbortController = null;
   if (!isPageEnabled()) {
    const controls = state.activePlayerControls;
    const hadVideo = !!state.currentVideoElement;
    LiveRewind.cleanup();
    resetMissingInjectionState();
    teardownCurrentVideoBindings();
    state.currentVideoElement = null;
    AudioContextManager.suspend();
    if (controls || hadVideo) callbacks.cleanupUI();
    if (controls?.classList.contains(SHORTS_CONTROLS_CLASS)) controls.remove();
    removeOrphanedShortsControls();
    return;
   }
   if (!getPlayerElement() && (isShortsPage() || !isVideoPage())) {
    const controls = state.activePlayerControls;
    const hadBindings = !!controls || !!state.currentVideoElement || !isShortsPage() && typeof document !== "undefined" && Boolean(document.body?.classList.contains("ytt-cinema-mode"));
    LiveRewind.cleanup();
    resetMissingInjectionState();
    teardownCurrentVideoBindings();
    state.currentVideoElement = null;
    AudioContextManager.suspend();
    if (hadBindings) cleanupPlayerSurface(callbacks);
    if (controls?.classList.contains(SHORTS_CONTROLS_CLASS)) controls.remove();
    removeOrphanedShortsControls();
    return;
   }
   if (isShortsPage()) ensureShortsControls();
   const waitController = new AbortController;
   activeWaitAbortController = waitController;
   let targets;
   try {
    targets = isShortsPage() ? getPlayerInjectionTargets() : await waitForPlayerInjectionTargets(CONFIG.ui.elementWaitTimeout, waitController.signal);
   } catch (error) {
    if (error instanceof Error && error.name === "AbortError" || error?.name === "AbortError") {
     if (activeWaitAbortController === waitController) {
      activeWaitAbortController = null;
     }
     return;
    }
    throw error;
   }
   if (activeWaitAbortController === waitController) {
    activeWaitAbortController = null;
   }
   if (generation !== lifecycleGeneration || !isPageEnabled()) {
    return;
   }
   if (!targets.ready || !targets.controls || !targets.video) {
    enterMissingInjectionState(callbacks, targets);
    return;
   }
   resetMissingInjectionState();
   const playerControls = targets.controls;
   const video = targets.video;
   const newBinding = video !== state.currentVideoElement || mountedOnShorts !== isShortsPage();
   if (newBinding) {
    teardownCurrentVideoBindings();
    const nativeRate = video.playbackRate;
    mountedOnShorts = isShortsPage();
    if (mountedOnShorts) shortsNativeRate = {
     video,
     rate: nativeRate
    };
    state.currentVideoElement = video;
    setTrackedAudioPlaybackRate(video.playbackRate);
    syncPreservePitch(video);
    PlaybackRateInterceptor.install(state.currentVideoElement);
    ShortcutManager.setContext("video");
    callbacks.setupVideoEventListeners(state.currentVideoElement);
    const refreshPresentation = () => {
     ShortsAutoNext.sync();
     callbacks.refreshVideoPresentation();
    };
    const dispatcher = callbacks.createVideoRefreshDispatcher ? callbacks.createVideoRefreshDispatcher(refreshPresentation) : null;
    activeVideoRefreshDispatcher = dispatcher;
    videoMutationObserver = new MutationObserver(mutations => {
     if (mutations.some(mutation => mutation.attributeName === "src")) {
      getCoreBridge().loadAndApplyPersistedSpeed();
     }
     if (dispatcher) {
      dispatcher.trigger();
     } else {
      refreshPresentation();
     }
    });
    videoMutationObserver.observe(video, {
     attributes: true,
     attributeFilter: [ "src", "style", "class" ]
    });
   }
   const controlsStale = playerControls !== state.activePlayerControls || !hasInjectedControls(playerControls);
   if (controlsStale) {
    const previousControls = state.activePlayerControls;
    callbacks.cleanupInjectedUI();
    if (previousControls !== playerControls && previousControls?.classList.contains(SHORTS_CONTROLS_CLASS)) {
     previousControls.remove();
    }
    callbacks.injectUI(playerControls);
   }
   if (newBinding) {
    if (!controlsStale) getCoreBridge().loadAndApplyPersistedSpeed();
    if (!video.paused) {
     RampManager.start();
    }
    if (!video.paused && isDocumentHidden() && playbackConfig.isAutoPodcastEnabled && !PodcastManager.isActive && !PodcastManager.autoTimeout) {
     PodcastManager.handleVisibilityChange();
    }
    if (PodcastManager.isActive) {
     PodcastManager.enable(PodcastManager.isAutoActive);
    }
    mountPodcastOverlay(state.playerContainer ?? getPlayerElement());
    if (playbackConfig.isLiveRewindEnabled && !LiveRewind.isEnabled) {
     LiveRewind.init();
    }
    if (playbackConfig.isSilenceSkipEnabled) {
     SilenceSkipper.init();
    }
    VocalClarity.checkState();
    callbacks.syncVideoPresentation();
    if (isShortsPage()) {
     syncCinemaDarkTheme();
    } else if (!isVideoPage()) {
     cleanupCinemaMode();
    }
    ShortsAutoNext.sync();
    syncShortsControls();
    return;
   }
   if (isShortsPage()) {
    syncCinemaDarkTheme();
   } else if (!isVideoPage()) {
    cleanupCinemaMode();
   }
   if (playbackConfig.isLiveRewindEnabled && !LiveRewind.isEnabled) {
    LiveRewind.init();
   }
   ReviewManager.cancelIfMediaChanged();
   getCoreBridge().syncSpeedToPage?.();
   ShortsAutoNext.sync();
   syncShortsControls();
   syncPodcastOverlay();
   if (interfaceConfig.isRemainingTimeEnabled && !document.querySelector("." + CLASSES.REMAINING_TIME)) {
    callbacks.updateRemainingTimeVisibility(true);
   }
  }

  const MUSIC_CATEGORY = "Music";

  function readMusicCategory() {
   const response = getPlayerResponse();
   const videoId = response?.videoDetails?.videoId;
   const path = location.pathname;
   const pageVideoId = path === "/embed" || path.startsWith("/embed/") ? getVideoData()?.videoId ?? (path.startsWith("/embed/") && !path.startsWith("/embed/videoseries") ? path.split("/").filter(Boolean).pop() : void 0) : new URLSearchParams(location.search).get("v") ?? path.split("/").filter(Boolean).pop();
   if (!videoId || pageVideoId !== videoId) {
    return null;
   }
   return response?.microformat?.playerMicroformatRenderer?.category === MUSIC_CATEGORY;
  }

  const MUSIC_RECHECK_LIMIT = 5;

  let appliedForWatchKey = null;

  let musicAppliedForWatchKey = null;

  let lastDecidedMusic = false;

  let baseImposedByRule = false;

  let userAdjustedDuringAd = false;

  let liveNoticeForWatchKey = null;

  let liveSeenForWatchKey = null;

  let musicRecheck;

  function useShortsSpeedStore() {
   return playbackConfig.isSeparateShortsSpeedEnabled && isShortsPage();
  }

  const Core = {
   togglePlayPause() {
    if (!state.currentVideoElement) return;
    if (state.currentVideoElement.paused) {
     void state.currentVideoElement.play().catch(e => {
      Logger.warn("Playback resume failed:", e);
     });
     getUIBridge().showBezel("play");
    } else {
     state.currentVideoElement.pause();
     getUIBridge().showBezel("pause");
    }
   },
   setPlaybackSpeed(speed) {
    if (!state.currentVideoElement) return;
    this.applySpeed(normalizeSpeed(parseFloat(String(speed)), this.speedBounds()));
   },
   speedBounds() {
    return {
     min: playbackConfig.minSpeed,
     max: playbackConfig.maxSpeed
    };
   },
   applySpeed(speed, options = {}) {
    if (!Number.isFinite(speed)) return;
    baseImposedByRule = false;
    if (!state.currentVideoElement) return;
    const newSpeed = normalizeSpeed(speed, this.speedBounds());
    setBaseSpeed(newSpeed);
    if (options.persist === false || state.isMusicSpeedActive || isAdPlaying()) {
     if (options.persist !== false && isAdPlaying()) {
      userAdjustedDuringAd = true;
     }
     return;
    }
    userAdjustedDuringAd = false;
    state.isTrainerSpeedActive = false;
    if (useShortsSpeedStore()) {
     if (Storage.loadShortsPlaybackSpeed() !== newSpeed) {
      Storage.saveShortsPlaybackSpeed(newSpeed);
     }
    } else if (Storage.loadPlaybackSpeed() !== newSpeed) {
     Storage.savePlaybackSpeed(newSpeed);
    }
   },
   changeSpeed(delta, soundType, options = {}) {
    if (!state.currentVideoElement) return;
    this.cancelPendingMusicRecheck();
    this.endReviewForUserSpeed();
    const now = Date.now();
    if (interfaceConfig.isControlSoundsEnabled && (soundType !== state.lastSoundType || now - state.lastSoundTime > TIMINGS.AUDIO_THROTTLE)) {
     SoundManager.playSound(soundType);
     state.lastSoundTime = now;
     state.lastSoundType = soundType;
    }
    const resolution = resolveSpeedChange({
     baseSpeed: getUserSpeed(),
     delta,
     magnetVirtualSpeed: options.magnet === false ? null : state.magnetVirtualSpeed,
     isMagnetEnabled: options.magnet !== false && playbackConfig.isSpeedMagnetEnabled,
     bounds: this.speedBounds()
    });
    const {min, max} = this.speedBounds();
    if (resolution.speed === getUserSpeed() && (resolution.speed >= max || resolution.speed <= min)) {
     getUIBridge().shakeSpeedReadout?.();
    }
    const previousMagnet = state.magnetVirtualSpeed;
    state.magnetVirtualSpeed = resolution.magnetVirtualSpeed;
    if (resolution.revealed) {
     Logger.info(`Magnet RELEASED. Revealed ${resolution.speed}`);
    } else if (previousMagnet !== null && resolution.magnetVirtualSpeed === null) {
     Logger.info("Magnet CLEARED (Reverse).");
    }
    if (resolution.snapped && systemConfig.isDebugModeEnabled) {
     Logger.info(`Magnet ACTIVATED. Snap: ${resolution.speed}, Virtual: ${resolution.magnetVirtualSpeed}`);
    }
    this.setPlaybackSpeed(resolution.speed);
   },
   stepTrainerSpeed(delta) {
    if (!state.currentVideoElement) return;
    state.magnetVirtualSpeed = null;
    state.isTrainerSpeedActive = true;
    this.applySpeed(normalizeSpeed(getUserSpeed() + delta, this.speedBounds()), {
     persist: false
    });
   },
   endReviewForUserSpeed() {
    if (ReviewManager.isActive) {
     ReviewManager.finish("user_speed");
    }
   },
   cancelPendingMusicRecheck() {
    clearTimeout(musicRecheck);
    musicRecheck = void 0;
   },
   imposeRuleBaseSpeed(speed) {
    state.isTrainerSpeedActive = false;
    setBaseSpeed(speed);
    baseImposedByRule = true;
   },
   resetSpeed() {
    if (!state.currentVideoElement) return;
    this.cancelPendingMusicRecheck();
    this.endReviewForUserSpeed();
    if (interfaceConfig.isControlSoundsEnabled) SoundManager.playSound("reset");
    const current = getUserSpeed();
    const defaultSpeed = playbackConfig.isFixedDefaultSpeedEnabled ? playbackConfig.fixedDefaultSpeedValue : 1;
    if (isSameSpeed(current, defaultSpeed) && state.lastSpeedBeforeReset !== null) {
     this.setPlaybackSpeed(state.lastSpeedBeforeReset);
    } else {
     if (!isSameSpeed(current, defaultSpeed)) state.lastSpeedBeforeReset = current;
     this.setPlaybackSpeed(defaultSpeed);
    }
   },
   loadAndApplyPersistedSpeed(keepUserSpeed = false) {
    if (isAdPlaying()) {
     if (!hasBaseSpeed()) {
      tryGetUIBridge()?.updateSpeedIndicator(normalizeSpeed(this.startSpeed(), this.speedBounds()));
     }
     return;
    }
    const watchKey = getWatchKey();
    if (userAdjustedDuringAd) {
     keepUserSpeed = true;
     userAdjustedDuringAd = false;
    } else {
     keepUserSpeed ||= appliedForWatchKey === watchKey;
    }
    appliedForWatchKey = watchKey;
    const video = state.currentVideoElement;
    const videoData = getVideoData();
    const routeVideoId = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("v") || window.location.pathname.match(/^\/(?:shorts|live)\/([^/]+)/)?.[1] || (window.location.pathname.startsWith("/embed/") && !window.location.pathname.startsWith("/embed/videoseries") ? window.location.pathname.match(/^\/embed\/([^/]+)/)?.[1] : void 0) : void 0;
    const videoDataMatchesRoute = hasDirectPlayerAccess() || !routeVideoId || !videoData?.videoId || videoData.videoId === routeVideoId;
    if (videoDataMatchesRoute && videoData?.isLive || video && (video.duration === Infinity || playerShowsLive(video))) {
     this.cancelPendingMusicRecheck();
     state.isMusicSpeedActive = false;
     lastDecidedMusic = false;
     if (keepUserSpeed && liveSeenForWatchKey === watchKey && hasBaseSpeed() && !baseImposedByRule) {
      reassertEffectiveSpeed();
      return;
     }
     liveSeenForWatchKey = watchKey;
     if (video) {
      if (liveNoticeForWatchKey !== watchKey && this.startSpeed() !== 1) {
       liveNoticeForWatchKey = watchKey;
       tryGetUIBridge()?.showToast(t("NOTIFICATIONS.LIVE_SYNC"), "info");
      }
      state.isTrainerSpeedActive = false;
      setBaseSpeed(1);
      baseImposedByRule = true;
     }
     return;
    }
    if (this.applyMusicSpeed()) {
     return;
    }
    if (keepUserSpeed && hasBaseSpeed() && !baseImposedByRule) {
     reassertEffectiveSpeed();
     return;
    }
    baseImposedByRule = false;
    const speedToApply = normalizeSpeed(this.startSpeed(), this.speedBounds());
    this.setPlaybackSpeed(speedToApply);
    getUIBridge().updateSpeedIndicator(state.currentVideoElement ? getEffectiveSpeed() : speedToApply);
   },
   resumeAfterAdvert() {
    this.loadAndApplyPersistedSpeed();
   },
   onAdvertStart() {
    this.cancelPendingMusicRecheck();
    cancelActiveTurboPress();
    if (SilenceSkipper.isSkipping) SilenceSkipper.returnToNormal();
    ReviewManager.cancel("advert");
   },
   syncSpeedToPage() {
    if (appliedForWatchKey !== null && appliedForWatchKey !== getWatchKey()) {
     this.loadAndApplyPersistedSpeed();
    }
   },
   startSpeed() {
    if (playbackConfig.isFixedDefaultSpeedEnabled) {
     return playbackConfig.fixedDefaultSpeedValue;
    }
    return useShortsSpeedStore() ? Storage.loadShortsPlaybackSpeed() : Storage.loadPlaybackSpeed();
   },
   applyMusicSpeed(attempt = 0) {
    clearTimeout(musicRecheck);
    if (isAdPlaying()) return false;
    const wasMusic = lastDecidedMusic;
    const watchKey = getWatchKey();
    const hadActiveMusicForThisWatch = state.isMusicSpeedActive && musicAppliedForWatchKey === watchKey;
    state.isMusicSpeedActive = false;
    if (!playbackConfig.isMusicNormalSpeedEnabled || !state.currentVideoElement) {
     lastDecidedMusic = false;
     return false;
    }
    const isMusic = readMusicCategory();
    if (isMusic === null) {
     if (attempt < MUSIC_RECHECK_LIMIT) {
      musicRecheck = setTimeout(() => this.applyMusicSpeed(attempt + 1), TIMINGS.MUSIC_RECHECK);
     }
     if (hadActiveMusicForThisWatch) {
      state.isMusicSpeedActive = true;
      reassertEffectiveSpeed();
      return true;
     }
     return false;
    }
    if (!isMusic) {
     lastDecidedMusic = false;
     return false;
    }
    state.isMusicSpeedActive = true;
    lastDecidedMusic = true;
    if (wasMusic && musicAppliedForWatchKey === watchKey) {
     reassertEffectiveSpeed();
     return true;
    }
    musicAppliedForWatchKey = watchKey;
    state.isTrainerSpeedActive = false;
    setBaseSpeed(1);
    baseImposedByRule = true;
    if (!wasMusic && this.startSpeed() !== 1) {
     ErrorHandler.showNotification(t("NOTIFICATIONS.MUSIC_SPEED"), "info");
    }
    return true;
   },
   cleanup() {
    this.cancelPendingMusicRecheck();
    state.isMusicSpeedActive = false;
    state.isTrainerSpeedActive = false;
    lastDecidedMusic = false;
    appliedForWatchKey = null;
    musicAppliedForWatchKey = null;
    liveNoticeForWatchKey = null;
    liveSeenForWatchKey = null;
    baseImposedByRule = false;
    userAdjustedDuringAd = false;
    cancelActiveTurboPress();
    cleanupPlayerLifecycle();
    clearSpeedOverrides();
    if (state.cleanupFunctions.length) {
     state.cleanupFunctions.forEach(fn => fn());
     state.cleanupFunctions = [];
    }
    RampManager.stop();
    PodcastManager.cleanup();
    getUIBridge().cleanup();
    state.currentVideoElement = null;
    state.liveWarningShown = false;
   }
  };

  registerCoreBridge({
   applySpeed: (speed, options) => Core.applySpeed(speed, options),
   setPlaybackSpeed: speed => Core.setPlaybackSpeed(speed),
   changeSpeed: (step, direction, options) => Core.changeSpeed(step, direction, options),
   loadAndApplyPersistedSpeed: () => Core.loadAndApplyPersistedSpeed(),
   resumeAfterAdvert: () => Core.resumeAfterAdvert(),
   onAdvertStart: () => Core.onAdvertStart(),
   syncSpeedToPage: () => Core.syncSpeedToPage(),
   applyMusicSpeed: () => Core.applyMusicSpeed(),
   stepTrainerSpeed: step => Core.stepTrainerSpeed(step),
   cancelPendingMusicRecheck: () => Core.cancelPendingMusicRecheck(),
   imposeRuleBaseSpeed: speed => Core.imposeRuleBaseSpeed(speed)
  });

  let previousOverrideSource = null;

  registerSpeedAuthorityListener((speed, overrideSource) => {
   state.isSpeedChangeTransient = overrideSource === SPEED_OVERRIDE_SOURCES.SILENCE_SKIP || previousOverrideSource === SPEED_OVERRIDE_SOURCES.SILENCE_SKIP;
   previousOverrideSource = overrideSource;
   VocalClarity.handlePlaybackRateChange(speed);
   updateToolbarIndicators();
   const ui = tryGetUIBridge();
   if (!ui) return;
   ui.updateSpeedIndicator(speed);
   ui.updateRemainingTime();
  });

  function buildConfigurableMetadata(spec) {
   return {
    id: spec.id,
    name: t(spec.nameKey),
    description: t(spec.helpDescriptionKey),
    category: t(spec.categoryKey)
   };
  }

  function getSpeedShortcuts() {
   const slowerSpec = CONFIGURABLE_SHORTCUT_BY_ID["speed-slower"];
   const resetSpec = CONFIGURABLE_SHORTCUT_BY_ID["speed-reset"];
   const fasterSpec = CONFIGURABLE_SHORTCUT_BY_ID["speed-faster"];
   const {key: slowerKey, modifiers: slowerModifiers} = parseShortcutBinding(systemConfig.shortcutSlower || slowerSpec.defaultKey);
   const {key: resetKey, modifiers: resetModifiers} = parseShortcutBinding(systemConfig.shortcutReset || resetSpec.defaultKey);
   const {key: fasterKey, modifiers: fasterModifiers} = parseShortcutBinding(systemConfig.shortcutFaster || fasterSpec.defaultKey);
   return [ {
    ...buildConfigurableMetadata(slowerSpec),
    key: slowerKey,
    modifiers: slowerModifiers,
    context: "video",
    preventDefault: () => systemConfig.overrideYouTubeShortcuts,
    stopPropagation: () => systemConfig.overrideYouTubeShortcuts,
    action: () => {
     getCoreBridge().changeSpeed(-playbackConfig.speedStep, "slower");
    }
   }, {
    ...buildConfigurableMetadata(resetSpec),
    key: resetKey,
    modifiers: resetModifiers,
    context: "video",
    preventDefault: () => systemConfig.overrideYouTubeShortcuts,
    stopPropagation: () => systemConfig.overrideYouTubeShortcuts,
    action: () => {
     Core.resetSpeed();
    }
   }, {
    ...buildConfigurableMetadata(fasterSpec),
    key: fasterKey,
    modifiers: fasterModifiers,
    context: "video",
    preventDefault: () => systemConfig.overrideYouTubeShortcuts,
    stopPropagation: () => systemConfig.overrideYouTubeShortcuts,
    action: () => {
     getCoreBridge().changeSpeed(playbackConfig.speedStep, "faster");
    }
   } ];
  }

  function getReviewShortcuts() {
   const spec = CONFIGURABLE_SHORTCUT_BY_ID["smart-review"];
   const {key, modifiers} = parseShortcutBinding(systemConfig.shortcutSmartReview || spec.defaultKey);
   return [ {
    ...buildConfigurableMetadata(spec),
    key,
    modifiers,
    context: "video",
    preventDefault: () => systemConfig.overrideYouTubeShortcuts,
    stopPropagation: () => systemConfig.overrideYouTubeShortcuts,
    condition: () => playbackConfig.isSmartReviewEnabled,
    action: () => {
     ReviewManager.trigger();
    }
   } ];
  }

  function getSilenceShortcuts() {
   const spec = CONFIGURABLE_SHORTCUT_BY_ID["silence-skip-toggle"];
   const {key, modifiers} = parseShortcutBinding(systemConfig.shortcutSilenceSkip || spec.defaultKey);
   return [ {
    ...buildConfigurableMetadata(spec),
    key,
    modifiers,
    context: "video",
    stopPropagation: () => systemConfig.overrideYouTubeShortcuts,
    action: () => {
     toggleSilenceSkip(systemConfig.shortcutSilenceSkip || spec.defaultKey);
     updateToolbarIndicators();
    }
   } ];
  }

  function getSeekShortcuts() {
   const {seekBackward, seekForward} = FIXED_SHORTCUT_SPECS;
   return [ {
    id: seekBackward.id,
    name: t(seekBackward.nameKey),
    description: t(seekBackward.helpDescriptionKey),
    key: seekBackward.key,
    category: t(seekBackward.categoryKey),
    context: "video",
    preventDefault: true,
    stopPropagation: true,
    condition: () => playbackConfig.isCumulativeSeekEnabled && !isAdPlaying(),
    action: () => {
     SeekManager.accumulate(-5);
    }
   }, {
    id: seekForward.id,
    name: t(seekForward.nameKey),
    description: t(seekForward.helpDescriptionKey),
    key: seekForward.key,
    category: t(seekForward.categoryKey),
    context: "video",
    preventDefault: true,
    stopPropagation: true,
    condition: () => playbackConfig.isCumulativeSeekEnabled && !isAdPlaying(),
    action: () => {
     SeekManager.accumulate(5);
    }
   } ];
  }

  function getPodcastShortcuts() {
   const spec = CONFIGURABLE_SHORTCUT_BY_ID["podcast-toggle"];
   const {key, modifiers} = parseShortcutBinding(systemConfig.shortcutPodcast || spec.defaultKey);
   return [ {
    ...buildConfigurableMetadata(spec),
    key,
    modifiers,
    context: "video",
    stopPropagation: () => systemConfig.overrideYouTubeShortcuts,
    condition: () => !!state.currentVideoElement && !isShortsPage(),
    action: () => {
     playbackConfig.isPodcastModeEnabled = !playbackConfig.isPodcastModeEnabled;
     if (playbackConfig.isPodcastModeEnabled) PodcastManager.enable(); else PodcastManager.disable();
     const toggle2 = state.settingsMenuElement?.querySelector("#youtubetempo-toggle-isPodcastModeEnabled");
     if (toggle2) toggle2.checked = PodcastManager.isActive;
     updateToolbarIndicators();
    }
   } ];
  }

  function getAllShortcuts() {
   return [ ...getSpeedShortcuts(), ...getReviewShortcuts(), ...getSilenceShortcuts(), ...getPodcastShortcuts(), ...getSeekShortcuts() ];
  }

  function detectSurface() {
   if (isEmbed()) return "embed";
   if (isShortsPage()) return "shorts";
   const path = typeof location !== "undefined" ? location.pathname : "/";
   if (isLiveVideoPath(path)) return "live";
   if (path === YOUTUBE_CONTRACT.ROUTES.WATCH || Boolean(document.querySelector(YOUTUBE_CONTRACT.DOM.VISIBLE_WATCH_FLEXY))) {
    return "watch";
   }
   return "browse";
  }

  function sanitizeUrlPath() {
   if (typeof location === "undefined") return "/";
   const path = location.pathname;
   if (path === YOUTUBE_CONTRACT.ROUTES.WATCH) {
    const v = new URLSearchParams(location.search).get("v");
    return v ? `${path}?v=${v}` : path;
   }
   return path;
  }

  function probeSelectors(selectors, root = document, options = {}) {
   const primaryLimit = options.primaryLimit ?? 1;
   for (let i = 0; i < selectors.length; i++) {
    const selector = selectors[i];
    const matches = Array.from(root.querySelectorAll(selector)).filter(el2 => !isExcludedPlayerElement(el2));
    if (matches.length > 0) {
     return {
      status: i < primaryLimit ? "ok" : "fallback",
      matchedSelector: selector,
      matchIndex: i,
      count: matches.length
     };
    }
   }
   if (options.pendingIfAny) {
    for (const pendingSel of options.pendingIfAny) {
     const pendingMatches = root.querySelectorAll(pendingSel).length;
     if (pendingMatches > 0) {
      return {
       status: "pending",
       matchedSelector: pendingSel,
       matchIndex: -1,
       count: pendingMatches
      };
     }
    }
   }
   return {
    status: "missing",
    matchedSelector: null,
    matchIndex: -1,
    count: 0
   };
  }

  function collectDomHints(player) {
   const roots = [];
   if (player) roots.push(player);
   const embedHost = document.getElementById(YOUTUBE_CONTRACT.DOM.EMBED.CONTROLS_HOST_ID);
   if (embedHost) roots.push(embedHost);
   if (roots.length === 0 && document.body) roots.push(document.body);
   const seen = new Set;
   const hints = [];
   for (const root of roots) {
    for (const el2 of root.querySelectorAll("[id], [class], [role], video, button")) {
     if (seen.has(el2)) continue;
     seen.add(el2);
     const classes = Array.from(el2.classList).filter(c => !c.startsWith("youtubetempo-"));
     const id = el2.id && !el2.id.startsWith("youtubetempo-") ? el2.id : null;
     const role = el2.getAttribute("role");
     if (!id && classes.length === 0 && !role && el2.tagName !== "VIDEO") continue;
     hints.push({
      tag: el2.tagName.toLowerCase(),
      id,
      classes: classes.slice(0, 6),
      role
     });
     if (hints.length >= 12) {
      return hints;
     }
    }
   }
   return hints;
  }

  function isPlainObject(value) {
   if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
   }
   const proto = Object.getPrototypeOf(value);
   return proto === Object.prototype || proto === null;
  }

  function safeParseJSON(text) {
   try {
    return JSON.parse(text);
   } catch {
    return void 0;
   }
  }

  function readHostStorageDiagnostics() {
   let qualityRaw = null;
   const codecCacheKeysPresent = [];
   try {
    qualityRaw = localStorage.getItem(YOUTUBE_CONTRACT.HOST_STORAGE.QUALITY_MEMORY_KEY);
    for (const key of YOUTUBE_CONTRACT.HOST_STORAGE.CODEC_CACHE_KEYS) {
     if (localStorage.getItem(key) !== null) {
      codecCacheKeysPresent.push(key);
     }
    }
   } catch {
    return {
     hasQualityMemory: false,
     qualityFormat: "none",
     codecCacheKeysPresent: []
    };
   }
   let qualityFormat = "none";
   if (qualityRaw !== null) {
    qualityFormat = "other";
    try {
     const outer = safeParseJSON(qualityRaw);
     if (!isPlainObject(outer)) {
      return {
       hasQualityMemory: true,
       qualityFormat,
       codecCacheKeysPresent
      };
     }
     let inner = outer;
     if (typeof outer.data === "string") {
      const parsed = safeParseJSON(outer.data);
      if (isPlainObject(parsed)) {
       inner = parsed;
      }
     } else if (isPlainObject(outer.data)) {
      inner = outer.data;
     }
     if (isPlainObject(inner) && typeof inner.quality === "number") {
      qualityFormat = "numeric";
     } else if (isPlainObject(inner) && typeof inner.quality === "string") {
      qualityFormat = "named";
     }
    } catch {
     qualityFormat = "other";
    }
   }
   return {
    hasQualityMemory: qualityRaw !== null,
    qualityFormat,
    codecCacheKeysPresent
   };
  }

  function diagnoseYouTubeCompatibility() {
   const surface = detectSurface();
   const targets = getPlayerInjectionTargets();
   const player = targets.player ?? getPlayerElement();
   const video = targets.video ?? getVideoElement();
   const controlsSelectors = [ SELECTORS.PLAYER_CONTROLS, ...SELECTORS.FALLBACK_CONTROLS ];
   const contracts = {
    player: probeSelectors(YOUTUBE_CONTRACT.DOM.PLAYER_SELECTORS),
    video: player ? probeSelectors(YOUTUBE_CONTRACT.DOM.VIDEO_IN_PLAYER_SELECTORS, player) : probeSelectors(YOUTUBE_CONTRACT.DOM.VIDEO_FALLBACK_SELECTORS),
    controls: isShortsPage() ? (() => {
     const native = getShortsNativeControls(getShortsPlayer());
     return native ? {
      status: "ok",
      matchedSelector: YOUTUBE_CONTRACT.DOM.SHORTS.RIGHT_CONTROLS,
      matchIndex: 0,
      count: 1
     } : {
      status: "missing",
      matchedSelector: null,
      matchIndex: -1,
      count: 0
     };
    })() : probeSelectors(controlsSelectors, document, {
     pendingIfAny: YOUTUBE_CONTRACT.DOM.PENDING_CONTROLS,
     primaryLimit: 1
    }),
    duration: probeSelectors([ YOUTUBE_CONTRACT.DOM.DURATION_DISPLAY ], document, {
     primaryLimit: 1
    }),
    progressBar: probeSelectors(YOUTUBE_CONTRACT.DOM.PROGRESS_BAR_ALTERNATIVES, document, {
     primaryLimit: 1
    })
   };
   if (surface === "watch") {
    contracts.watchPage = probeSelectors([ SELECTORS.WATCH_CONTAINER, SELECTORS.WATCH_FLEXY ]);
   }
   if (surface === "shorts") {
    contracts.shortsPlayer = probeSelectors([ YOUTUBE_CONTRACT.DOM.SHORTS.PLAYERS ]);
    contracts.shortsNextButton = probeSelectors([ YOUTUBE_CONTRACT.DOM.SHORTS.NEXT_BUTTON ]);
   }
   const directPlayer = player;
   const directMethods = {};
   for (const method of [ ...YOUTUBE_CONTRACT.PLAYER_API.READ_METHODS, ...YOUTUBE_CONTRACT.PLAYER_API.MUTATOR_METHODS ]) {
    directMethods[method] = typeof directPlayer?.[method] === "function";
   }
   const videoData = getVideoData$1();
   const response = getPlayerResponse();
   const hasDirect = hasDirectPlayerAccess();
   const accessMode = hasDirect ? "direct" : videoData?.videoId || response ? "bridged" : "none";
   const domHints = [];
   const missingContracts = Object.entries(contracts).filter(([, result]) => result.status === "missing").map(([name]) => name);
   if (missingContracts.length > 0 && surface !== "browse") {
    const candidates = collectDomHints(player);
    for (const contract of missingContracts) {
     domHints.push({
      contract,
      candidates
     });
    }
   }
   const indicators = document.querySelectorAll(".youtubetempo-speed-indicator");
   const buttonsOrSlider = document.querySelectorAll(".youtubetempo-button, .youtubetempo-slider-container");
   const shortsControls = document.querySelectorAll(`.${SHORTS_CONTROLS_CLASS}`);
   return {
    schemaVersion: 1,
    surface,
    frameRole: typeof window !== "undefined" && window.top !== window.self ? "iframe" : "top",
    urlPath: sanitizeUrlPath(),
    ready: Boolean(targets.ready && video),
    controlsPending: targets.controlsPending,
    injected: {
     hasSpeedIndicator: indicators.length > 0,
     hasSpeedButtonsOrSlider: buttonsOrSlider.length > 0,
     hasShortsControls: shortsControls.length > 0,
     duplicateIndicators: Math.max(0, indicators.length - 1)
    },
    contracts,
    playerApi: {
     accessMode,
     directMethods,
     videoData: {
      hasVideoId: Boolean(videoData?.videoId),
      isLive: Boolean(videoData?.isLive),
      isPlayable: Boolean(videoData?.isPlayable)
     },
     hasPlayerResponse: Boolean(response),
     playbackQuality: getPlaybackQuality(),
     liveHeadLag: getLiveHeadLag()
    },
    adState: isAdPlaying(),
    hostStorage: readHostStorageDiagnostics(),
    trustedTypes: {
     supported: typeof globalThis.trustedTypes === "object"
    },
    domHints
   };
  }

  function createHardwareSignalProvider(now = () => Date.now()) {
   return {
    id: "hardware",
    start(emit) {
     for (const reading of readHardwareSignals(now())) {
      emit(reading);
     }
    }
   };
  }

  function readHardwareSignals(timestamp) {
   const readings = [];
   if (typeof navigator === "undefined") return readings;
   const cores = navigator.hardwareConcurrency;
   if (typeof cores === "number" && Number.isFinite(cores) && cores > 0) {
    readings.push({
     name: "hardwareConcurrency",
     value: cores,
     confidence: .9,
     timestamp,
     source: "navigator.hardwareConcurrency"
    });
   }
   const mem = navigator.deviceMemory;
   if (typeof mem === "number" && Number.isFinite(mem) && mem > 0) {
    readings.push({
     name: "deviceMemoryGb",
     value: mem,
     confidence: .85,
     timestamp,
     source: "navigator.deviceMemory"
    });
   }
   return readings;
  }

  function createLongTaskSignalProvider(options = {}) {
   const windowMs = Math.max(500, options.windowMs ?? 4e3);
   const now = options.now ?? (() => Date.now());
   const samples = [];
   let lastEmittedRatio = 0;
   let expiryTimer = null;
   let activeEmit = null;
   const clearExpiryTimer = () => {
    if (expiryTimer !== null) {
     clearTimeout(expiryTimer);
     expiryTimer = null;
    }
   };
   const pruneAndCompute = timestamp => {
    const cutoff = timestamp - windowMs;
    while (samples.length > 0 && samples[0].at <= cutoff) {
     samples.shift();
    }
    let totalMs = 0;
    for (const sample of samples) {
     totalMs += sample.durationMs;
    }
    return Math.max(0, Math.min(1, totalMs / windowMs));
   };
   const scheduleNextExpiry = timestamp => {
    clearExpiryTimer();
    if (samples.length === 0 || !activeEmit) return;
    const delayMs = Math.max(1, samples[0].at + windowMs - timestamp);
    expiryTimer = setTimeout(() => {
     expiryTimer = null;
     if (!activeEmit) return;
     const currentTime = now();
     const ratio = pruneAndCompute(currentTime);
     if (ratio !== lastEmittedRatio) {
      lastEmittedRatio = ratio;
      activeEmit({
       name: "longTaskRatio",
       value: ratio,
       confidence: .85,
       timestamp: currentTime,
       source: "PerformanceObserver(longtask)"
      });
     }
     scheduleNextExpiry(currentTime);
    }, delayMs);
   };
   return {
    id: "longtask",
    start(emit) {
     activeEmit = emit;
     if (typeof PerformanceObserver === "undefined") {
      activeEmit = null;
      return void 0;
     }
     const supported = PerformanceObserver.supportedEntryTypes;
     if (Array.isArray(supported) && !supported.includes("longtask")) {
      activeEmit = null;
      return void 0;
     }
     try {
      const observer = new PerformanceObserver(list => {
       const timestamp = now();
       for (const entry of list.getEntries()) {
        if (typeof entry.duration === "number" && Number.isFinite(entry.duration)) {
         samples.push({
          at: timestamp,
          durationMs: Math.max(0, entry.duration)
         });
        }
       }
       const ratio = pruneAndCompute(timestamp);
       lastEmittedRatio = ratio;
       emit({
        name: "longTaskRatio",
        value: ratio,
        confidence: .9,
        timestamp,
        source: "PerformanceObserver(longtask)"
       });
       scheduleNextExpiry(timestamp);
      });
      observer.observe({
       entryTypes: [ "longtask" ]
      });
      return () => {
       activeEmit = null;
       clearExpiryTimer();
       samples.length = 0;
       lastEmittedRatio = 0;
       observer.disconnect();
      };
     } catch {
      activeEmit = null;
      clearExpiryTimer();
      return void 0;
     }
    },
    sample(timestamp) {
     if (samples.length === 0 && lastEmittedRatio === 0) return [];
     const ratio = pruneAndCompute(timestamp);
     lastEmittedRatio = ratio;
     return [ {
      name: "longTaskRatio",
      value: ratio,
      confidence: .85,
      timestamp,
      source: "PerformanceObserver(longtask)"
     } ];
    }
   };
  }

  function createMemorySignalProvider(options = {}) {
   const pollIntervalMs = options.pollIntervalMs ?? 0;
   const now = options.now ?? (() => Date.now());
   const readRatio = () => {
    if (typeof performance === "undefined") return null;
    const memory = performance.memory;
    if (!memory || typeof memory.usedJSHeapSize !== "number" || typeof memory.jsHeapSizeLimit !== "number" || memory.jsHeapSizeLimit <= 0) {
     return null;
    }
    return Math.max(0, Math.min(1, memory.usedJSHeapSize / memory.jsHeapSizeLimit));
   };
   return {
    id: "memory",
    start(emit) {
     if (pollIntervalMs <= 0 || readRatio() === null) {
      return void 0;
     }
     let lastEmittedRatio = -1;
     const timerId = setInterval(() => {
      const ratio = readRatio();
      if (ratio === null) return;
      if (lastEmittedRatio < 0 || Math.abs(ratio - lastEmittedRatio) >= .02 || ratio >= .95) {
       lastEmittedRatio = ratio;
       emit({
        name: "memoryPressure",
        value: ratio,
        confidence: .8,
        timestamp: now(),
        source: "performance.memory"
       });
      }
     }, pollIntervalMs);
     return () => {
      clearInterval(timerId);
     };
    },
    sample(timestamp) {
     const ratio = readRatio();
     if (ratio === null) return [];
     return [ {
      name: "memoryPressure",
      value: ratio,
      confidence: .8,
      timestamp,
      source: "performance.memory"
     } ];
    }
   };
  }

  function createReducedMotionSignalProvider(now = () => Date.now()) {
   return {
    id: "reduced-motion",
    start(emit) {
     if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return void 0;
     }
     let media;
     try {
      media = window.matchMedia("(prefers-reduced-motion: reduce)");
     } catch {
      return void 0;
     }
     if (!media) return void 0;
     const emitMatch = () => {
      emit({
       name: "reducedMotion",
       value: Boolean(media.matches),
       confidence: 1,
       timestamp: now(),
       source: "matchMedia(prefers-reduced-motion)"
      });
     };
     emitMatch();
     if (typeof media.addEventListener === "function") {
      media.addEventListener("change", emitMatch);
      return () => media.removeEventListener("change", emitMatch);
     }
     return void 0;
    }
   };
  }

  const BUILT_IN_BUDGET_DOMAINS = [ "cpu", "memory", "audio", "dom", "observer", "analysis", "background", "worker", "ui", "telemetry" ];

  const COST_CLASS_UNITS = {
   minimal: 5,
   low: 15,
   medium: 30,
   high: 55,
   extreme: 85
  };

  const PRIORITY_RANK = {
   critical: 0,
   core: 1,
   standard: 2,
   enhancement: 3,
   background: 4,
   experimental: 5
  };

  const DEFAULT_DOMAIN_CAPACITIES = {
   cpu: 360,
   memory: 200,
   audio: 300,
   dom: 150,
   observer: 120,
   analysis: 120,
   background: 120,
   worker: 150,
   ui: 120,
   telemetry: 80
  };

  const HARDWARE_SCALE = {
   constrained: .65,
   balanced: 1,
   high: 1.35
  };

  const PRESSURE_SCALE = {
   nominal: 1,
   elevated: .85,
   constrained: .6,
   critical: .35
  };

  function resolveWorkloadCost(descriptor, costMultiplier = 1) {
   if (!Number.isFinite(costMultiplier) || costMultiplier <= 0) return {};
   const units = {};
   for (const [domain, costClass] of Object.entries(descriptor.budgets)) {
    if (!costClass) continue;
    const classUnits = COST_CLASS_UNITS[costClass];
    if (classUnits === void 0) continue;
    units[domain] = Math.round(classUnits * costMultiplier * 100) / 100;
   }
   if (descriptor.explicitUnits) {
    for (const [domain, rawUnits] of Object.entries(descriptor.explicitUnits)) {
     if (typeof rawUnits === "number" && Number.isFinite(rawUnits) && rawUnits >= 0) {
      units[domain] = Math.round(rawUnits * costMultiplier * 100) / 100;
     }
    }
   }
   return units;
  }

  class BudgetLedger {
   baseCapacities=new Map;
   effectiveCapacities=new Map;
   allocations=new Map;
   currentHardwareTier="balanced";
   currentPressure="nominal";
   constructor(initialCapacities = {}) {
    for (const domain of BUILT_IN_BUDGET_DOMAINS) {
     this.baseCapacities.set(domain, DEFAULT_DOMAIN_CAPACITIES[domain] ?? 100);
    }
    for (const [domain, cap] of Object.entries(initialCapacities)) {
     if (typeof cap === "number" && Number.isFinite(cap) && cap > 0) {
      this.baseCapacities.set(domain, cap);
     }
    }
    this.beginCycle("balanced", "nominal");
   }
   registerDomain(domain, baseCapacity) {
    if (!Number.isFinite(baseCapacity) || baseCapacity <= 0) {
     throw new Error(`Invalid base capacity for domain "${domain}": ${baseCapacity}`);
    }
    this.baseCapacities.set(domain, baseCapacity);
    const scale = HARDWARE_SCALE[this.currentHardwareTier] * PRESSURE_SCALE[this.currentPressure];
    this.effectiveCapacities.set(domain, Math.max(10, Math.round(baseCapacity * scale)));
    if (!this.allocations.has(domain)) {
     this.allocations.set(domain, 0);
    }
   }
   computeEffectiveCapacities(hardwareTier, pressure, target = new Map) {
    const scale = HARDWARE_SCALE[hardwareTier] * PRESSURE_SCALE[pressure];
    for (const [domain, base] of this.baseCapacities.entries()) {
     target.set(domain, Math.max(10, Math.round(base * scale)));
    }
    return target;
   }
   beginCycle(hardwareTier, pressure) {
    this.currentHardwareTier = hardwareTier;
    this.currentPressure = pressure;
    this.computeEffectiveCapacities(hardwareTier, pressure, this.effectiveCapacities);
    this.allocations.clear();
    for (const domain of this.baseCapacities.keys()) {
     this.allocations.set(domain, 0);
    }
    return {
     tryAllocate: (workloadId, requestedUnits) => this.tryAllocate(workloadId, requestedUnits),
     getRemaining: domain => this.getRemaining(domain)
    };
   }
   tryAllocate(_workloadId, requestedUnits) {
    const entries = Object.entries(requestedUnits);
    for (const [domain, amount] of entries) {
     if (amount === void 0 || amount === 0) continue;
     if (typeof amount !== "number" || !Number.isFinite(amount) || amount < 0) {
      return {
       ok: false,
       exceedingDomain: domain
      };
     }
     if (!this.baseCapacities.has(domain)) {
      this.registerDomain(domain, 100);
     }
     const remaining = this.getRemaining(domain);
     if (amount > remaining) {
      return {
       ok: false,
       exceedingDomain: domain
      };
     }
    }
    for (const [domain, amount] of entries) {
     if (amount === void 0 || amount <= 0) continue;
     this.allocations.set(domain, (this.allocations.get(domain) ?? 0) + amount);
    }
    return {
     ok: true,
     exceedingDomain: null
    };
   }
   getRemaining(domain) {
    const capacity = this.effectiveCapacities.get(domain) ?? this.baseCapacities.get(domain) ?? 100;
    const allocated = this.allocations.get(domain) ?? 0;
    return Math.max(0, Math.round((capacity - allocated) * 100) / 100);
   }
   getDomainStatuses() {
    const statuses = [];
    for (const domain of this.baseCapacities.keys()) {
     const capacity = this.effectiveCapacities.get(domain) ?? 0;
     const allocated = Math.round((this.allocations.get(domain) ?? 0) * 100) / 100;
     const remaining = Math.max(0, Math.round((capacity - allocated) * 100) / 100);
     const utilizationRatio = capacity > 0 ? Math.min(1, allocated / capacity) : 1;
     statuses.push({
      domain,
      capacity,
      allocated,
      remaining,
      utilizationRatio,
      overSubscribed: allocated > capacity
     });
    }
    return statuses;
   }
  }

  function hasTag(descriptor, tag) {
   return descriptor.tags?.includes(tag) ?? false;
  }

  function applyLadderStep(draft, descriptor, targetIndex, policyId) {
   if (draft.state === "disabled" || draft.state === "deferred") return false;
   const ladder = descriptor.degradationLadder;
   if (!ladder || ladder.length === 0) return false;
   const clamped = Math.max(0, Math.min(ladder.length - 1, targetIndex));
   if (clamped <= draft.ladderIndex) return false;
   const step = ladder[clamped];
   draft.ladderIndex = clamped;
   draft.state = step.targetState;
   if (step.fidelity !== void 0) {
    draft.fidelity = Math.min(draft.fidelity, step.fidelity);
   }
   if (step.alternativeMode !== void 0) {
    draft.alternativeMode = step.alternativeMode;
   }
   if (step.cadenceMultiplier !== void 0) {
    draft.cadenceMultiplier = Math.max(draft.cadenceMultiplier, step.cadenceMultiplier);
   }
   const costReductionRatio = Number.isFinite(step.costReductionRatio) ? Math.max(0, Math.min(1, step.costReductionRatio)) : 0;
   draft.costMultiplier = Math.max(0, Math.min(draft.costMultiplier, 1 - costReductionRatio));
   if (step.parameters) {
    Object.assign(draft.parameters, step.parameters);
   }
   draft.reason = step.reason;
   draft.policyTrace.push(policyId);
   return true;
  }

  function forceDisableOrDefer(draft, descriptor, reason, policyId) {
   if (draft.state === "disabled" || draft.state === "deferred") return;
   const ladder = descriptor.degradationLadder;
   if (ladder && ladder.length > 0) {
    const last = ladder[ladder.length - 1];
    if (last.targetState === "disabled" || last.targetState === "deferred") {
     applyLadderStep(draft, descriptor, ladder.length - 1, policyId);
     return;
    }
   }
   draft.state = descriptor.schedule ? "deferred" : "disabled";
   draft.fidelity = 0;
   draft.costMultiplier = 0;
   draft.reason = reason;
   draft.policyTrace.push(policyId);
  }

  function createHardwareCapabilityPolicy() {
   return {
    id: "hardware-capability",
    order: 10,
    evaluate(context, draft) {
     if (context.hardwareTier !== "constrained") return;
     const {descriptor} = context;
     const isOptionalPriority = descriptor.priority === "enhancement" || descriptor.priority === "background" || descriptor.priority === "experimental";
     if (hasTag(descriptor, "hardware-degradable") && isOptionalPriority) {
      if (!applyLadderStep(draft, descriptor, 0, "hardware-capability")) {
       draft.state = "degraded";
       draft.fidelity = Math.min(draft.fidelity, .7);
       draft.reason = "constrained-hardware";
       draft.policyTrace.push("hardware-capability");
      }
     }
     if (descriptor.schedule && isOptionalPriority) {
      draft.cadenceMultiplier = Math.max(draft.cadenceMultiplier, 1.5);
      if (!draft.policyTrace.includes("hardware-capability")) {
       draft.policyTrace.push("hardware-capability");
      }
     }
    }
   };
  }

  function createReducedMotionPolicy() {
   return {
    id: "reduced-motion",
    order: 15,
    evaluate(context, draft) {
     if (!context.signals.reducedMotion || !hasTag(context.descriptor, "motion-sensitive")) {
      return;
     }
     draft.state = "disabled";
     draft.fidelity = 0;
     draft.costMultiplier = 0;
     draft.parameters.reducedMotion = true;
     draft.reason = "reduced-motion";
     draft.policyTrace.push("reduced-motion");
    }
   };
  }

  function createPlaybackVelocityPolicy() {
   return {
    id: "playback-velocity",
    order: 20,
    evaluate(context, draft) {
     const {descriptor, signals, velocityTier} = context;
     if (hasTag(descriptor, "velocity-sensitive-cadence")) {
      const rate = Math.max(1, signals.playbackRate);
      if (rate > 4) {
       draft.parameters.velocityCadenceScale = 4 / rate;
       draft.policyTrace.push("playback-velocity");
      }
     }
     if (hasTag(descriptor, "velocity-degradable-dsp") && draft.state !== "disabled" && draft.state !== "deferred") {
      if (velocityTier === "extreme") {
       const ladder = descriptor.degradationLadder;
       if (ladder && ladder.length > 0) {
        applyLadderStep(draft, descriptor, ladder.length - 1, "playback-velocity");
       } else {
        draft.state = "degraded";
        draft.fidelity = Math.min(draft.fidelity, .4);
        draft.reason = "extreme-playback-velocity";
        draft.policyTrace.push("playback-velocity");
       }
      } else if (velocityTier === "high") {
       applyLadderStep(draft, descriptor, 0, "playback-velocity");
      }
     }
    }
   };
  }

  function createHiddenTabConservationPolicy() {
   return {
    id: "hidden-tab-conservation",
    order: 30,
    evaluate(context, draft) {
     if (!context.signals.documentHidden) return;
     if (draft.state === "disabled" || draft.state === "deferred") return;
     const {descriptor} = context;
     if (descriptor.priority === "critical") return;
     if (descriptor.schedule?.suspendWhenHidden) {
      draft.state = "deferred";
      draft.resumeAfterMs = 0;
      draft.costMultiplier = 0;
      draft.reason = "document-hidden";
      draft.policyTrace.push("hidden-tab-conservation");
      return;
     }
     if (descriptor.schedule && descriptor.priority !== "core") {
      draft.cadenceMultiplier = Math.max(draft.cadenceMultiplier, 2);
      draft.policyTrace.push("hidden-tab-conservation");
     }
    }
   };
  }

  function createPressureDegradationPolicy() {
   return {
    id: "pressure-degradation",
    order: 40,
    evaluate(context, draft) {
     const {pressure, descriptor} = context;
     if (pressure === "nominal" || draft.state === "disabled" || draft.state === "deferred") {
      return;
     }
     const {priority, schedule} = descriptor;
     const ladder = descriptor.degradationLadder;
     if (pressure === "elevated") {
      if (priority === "experimental" || priority === "background") {
       applyLadderStep(draft, descriptor, 0, "pressure-degradation");
      }
      if (schedule && priority !== "critical" && priority !== "core") {
       draft.cadenceMultiplier = Math.max(draft.cadenceMultiplier, 1.5);
       if (!draft.policyTrace.includes("pressure-degradation")) {
        draft.policyTrace.push("pressure-degradation");
       }
      }
      return;
     }
     if (pressure === "constrained") {
      if (priority === "experimental" || priority === "background") {
       if (ladder && ladder.length > 0) {
        applyLadderStep(draft, descriptor, ladder.length - 1, "pressure-degradation");
       } else {
        forceDisableOrDefer(draft, descriptor, "pressure-constrained", "pressure-degradation");
       }
      } else if (priority === "enhancement") {
       applyLadderStep(draft, descriptor, 0, "pressure-degradation");
      } else if (priority === "standard" && hasTag(descriptor, "pressure-degradable")) {
       applyLadderStep(draft, descriptor, 0, "pressure-degradation");
      }
      if (schedule && priority !== "critical" && priority !== "core") {
       draft.cadenceMultiplier = Math.max(draft.cadenceMultiplier, 2);
       if (!draft.policyTrace.includes("pressure-degradation")) {
        draft.policyTrace.push("pressure-degradation");
       }
      }
      return;
     }
     if (priority === "experimental" || priority === "background" || priority === "enhancement") {
      forceDisableOrDefer(draft, descriptor, "pressure-critical", "pressure-degradation");
      return;
     }
     if (priority === "standard") {
      if (ladder && ladder.length > 0) {
       applyLadderStep(draft, descriptor, ladder.length - 1, "pressure-degradation");
      }
      if (schedule) {
       draft.cadenceMultiplier = Math.max(draft.cadenceMultiplier, 3);
      }
      if (!draft.policyTrace.includes("pressure-degradation")) {
       draft.policyTrace.push("pressure-degradation");
      }
      return;
     }
     if (priority === "core" && schedule) {
      draft.cadenceMultiplier = Math.max(draft.cadenceMultiplier, 2);
      draft.policyTrace.push("pressure-degradation");
     }
    }
   };
  }

  function createBudgetQuotaEnforcementPolicy() {
   return {
    id: "budget-quota",
    order: 50,
    evaluate(context, draft) {
     if (!context.isActive || draft.state === "disabled" || draft.state === "deferred") {
      draft.costMultiplier = 0;
      draft.budgetAllocated = {};
      return;
     }
     const {descriptor, ledger} = context;
     const requested = resolveWorkloadCost(descriptor, draft.costMultiplier);
     const initial = ledger.tryAllocate(descriptor.id, requested);
     if (initial.ok) {
      draft.budgetAllocated = requested;
      return;
     }
     const ladder = descriptor.degradationLadder ?? [];
     for (let idx = draft.ladderIndex + 1; idx < ladder.length; idx += 1) {
      const step = ladder[idx];
      if (step.targetState === "disabled" || step.targetState === "deferred") {
       applyLadderStep(draft, descriptor, idx, "budget-quota");
       draft.budgetAllocated = {};
       return;
      }
      const stepRatio = Number.isFinite(step.costReductionRatio) ? Math.max(0, Math.min(1, step.costReductionRatio)) : 0;
      const candidateUnits = resolveWorkloadCost(descriptor, Math.max(0, Math.min(draft.costMultiplier, 1 - stepRatio)));
      const attempt = ledger.tryAllocate(descriptor.id, candidateUnits);
      if (attempt.ok) {
       applyLadderStep(draft, descriptor, idx, "budget-quota");
       draft.budgetAllocated = candidateUnits;
       return;
      }
     }
     const exceedingDomain = initial.exceedingDomain ?? "cpu";
     draft.state = descriptor.schedule ? "deferred" : "disabled";
     draft.fidelity = 0;
     draft.costMultiplier = 0;
     draft.budgetAllocated = {};
     draft.reason = `budget-exhausted:${exceedingDomain}`;
     draft.policyTrace.push("budget-quota");
    }
   };
  }

  function createDefaultPolicies() {
   return [ createHardwareCapabilityPolicy(), createReducedMotionPolicy(), createPlaybackVelocityPolicy(), createHiddenTabConservationPolicy(), createPressureDegradationPolicy(), createBudgetQuotaEnforcementPolicy() ];
  }

  const DEFAULT_PRESSURE_ENGINE_CONFIG = {
   ewmaAlpha: .35,
   minConfidence: .35,
   escalationHoldMs: 1500,
   recoveryHoldMs: 5e3,
   cooldownMs: 3e3,
   velocityEscalationHoldMs: 1500,
   velocityRecoveryHoldMs: 3e3,
   bands: {
    elevated: {
     enter: .42,
     exit: .28
    },
    constrained: {
     enter: .65,
     exit: .5
    },
    critical: {
     enter: .85,
     exit: .7
    }
   }
  };

  const VELOCITY_RANK = {
   normal: 0,
   high: 1,
   extreme: 2
  };

  const PRESSURE_RANK = {
   nominal: 0,
   elevated: 1,
   constrained: 2,
   critical: 3
  };

  function clampUnit$1(value) {
   if (!Number.isFinite(value)) return 0;
   return Math.max(0, Math.min(1, value));
  }

  function classifyWithHysteresis(current, score, bands) {
   switch (current) {
   case "nominal":
    if (score >= bands.critical.enter) return "critical";
    if (score >= bands.constrained.enter) return "constrained";
    if (score >= bands.elevated.enter) return "elevated";
    return "nominal";

   case "elevated":
    if (score >= bands.critical.enter) return "critical";
    if (score >= bands.constrained.enter) return "constrained";
    if (score < bands.elevated.exit) return "nominal";
    return "elevated";

   case "constrained":
    if (score >= bands.critical.enter) return "critical";
    if (score < bands.elevated.exit) return "nominal";
    if (score < bands.constrained.exit) return "elevated";
    return "constrained";

   case "critical":
    if (score < bands.elevated.exit) return "nominal";
    if (score < bands.constrained.exit) return "elevated";
    if (score < bands.critical.exit) return "constrained";
    return "critical";

   default:
    {
     const exhaustive = current;
     return exhaustive;
    }
   }
  }

  function classifyVelocityWithHysteresis(current, rate) {
   switch (current) {
   case "normal":
    if (rate >= 8) return "extreme";
    if (rate > 4) return "high";
    return "normal";

   case "high":
    if (rate >= 8) return "extreme";
    if (rate <= 3.5) return "normal";
    return "high";

   case "extreme":
    if (rate <= 3.5) return "normal";
    if (rate <= 7) return "high";
    return "extreme";

   default:
    {
     const exhaustive = current;
     return exhaustive;
    }
   }
  }

  class PressureEngine {
   config;
   currentLevel="nominal";
   pendingLevel=null;
   pendingSince=0;
   lastTransitionAt=Number.NEGATIVE_INFINITY;
   cooldownBlockedUntil=null;
   smoothedScore=0;
   hasSampled=false;
   lastEwmaAt=Number.NEGATIVE_INFINITY;
   lastRawScore=Number.NaN;
   lastConfidence=0;
   lastRawNow=null;
   monotonicNow=0;
   currentVelocityTier="normal";
   pendingVelocityTier=null;
   pendingVelocitySince=0;
   constructor(config = {}) {
    this.config = {
     ...DEFAULT_PRESSURE_ENGINE_CONFIG,
     ...config,
     bands: {
      elevated: {
       ...DEFAULT_PRESSURE_ENGINE_CONFIG.bands.elevated,
       ...config.bands?.elevated
      },
      constrained: {
       ...DEFAULT_PRESSURE_ENGINE_CONFIG.bands.constrained,
       ...config.bands?.constrained
      },
      critical: {
       ...DEFAULT_PRESSURE_ENGINE_CONFIG.bands.critical,
       ...config.bands?.critical
      }
     }
    };
   }
   getLevel() {
    return this.currentLevel;
   }
   getVelocityTier() {
    return this.currentVelocityTier;
   }
   getSmoothedScore() {
    return this.smoothedScore;
   }
   reset() {
    this.currentLevel = "nominal";
    this.pendingLevel = null;
    this.pendingSince = 0;
    this.lastTransitionAt = Number.NEGATIVE_INFINITY;
    this.cooldownBlockedUntil = null;
    this.smoothedScore = 0;
    this.hasSampled = false;
    this.lastEwmaAt = Number.NEGATIVE_INFINITY;
    this.lastRawScore = Number.NaN;
    this.lastConfidence = 0;
    this.lastRawNow = null;
    this.monotonicNow = 0;
    this.currentVelocityTier = "normal";
    this.pendingVelocityTier = null;
    this.pendingVelocitySince = 0;
   }
   getNextTransitionDelayMs() {
    let earliestDeadline = null;
    if (this.cooldownBlockedUntil !== null) {
     earliestDeadline = this.cooldownBlockedUntil;
    }
    if (this.pendingLevel !== null) {
     const isEscalation = PRESSURE_RANK[this.pendingLevel] > PRESSURE_RANK[this.currentLevel];
     const holdRequired = isEscalation ? this.config.escalationHoldMs : this.config.recoveryHoldMs;
     const dueAt = this.pendingSince + holdRequired;
     earliestDeadline = earliestDeadline === null ? dueAt : Math.min(earliestDeadline, dueAt);
    }
    if (this.pendingVelocityTier !== null) {
     const isEscalation = VELOCITY_RANK[this.pendingVelocityTier] > VELOCITY_RANK[this.currentVelocityTier];
     const holdRequired = isEscalation ? this.config.velocityEscalationHoldMs : this.config.velocityRecoveryHoldMs;
     const dueAt = this.pendingVelocitySince + holdRequired;
     earliestDeadline = earliestDeadline === null ? dueAt : Math.min(earliestDeadline, dueAt);
    }
    if (this.hasSampled && this.config.ewmaAlpha < 1 && this.lastConfidence >= this.config.minConfidence && Number.isFinite(this.lastRawScore) && Math.abs(this.lastRawScore - this.smoothedScore) >= .005) {
     const rawCandidate = classifyWithHysteresis(this.currentLevel, this.lastRawScore, this.config.bands);
     const smoothedCandidate = classifyWithHysteresis(this.currentLevel, this.smoothedScore, this.config.bands);
     if (rawCandidate !== this.currentLevel && smoothedCandidate !== rawCandidate) {
      const ewmaDueAt = this.lastEwmaAt + 250;
      earliestDeadline = earliestDeadline === null ? ewmaDueAt : Math.min(earliestDeadline, ewmaDueAt);
     }
    }
    if (earliestDeadline === null) return null;
    return Math.max(0, earliestDeadline - this.monotonicNow);
   }
   evaluate(snapshot2, now) {
    const safeNow = Number.isFinite(now) ? now : this.monotonicNow;
    if (this.lastRawNow === null) {
     this.lastRawNow = safeNow;
     this.monotonicNow = safeNow;
    } else {
     const delta = safeNow - this.lastRawNow;
     this.lastRawNow = safeNow;
     if (delta > 0) {
      this.monotonicNow += delta;
     }
    }
    const effectiveNow = this.monotonicNow;
    const {rawScore, confidence} = this.computeInstantaneousPressure(snapshot2);
    this.lastConfidence = confidence;
    if (!this.hasSampled) {
     this.smoothedScore = rawScore;
     this.hasSampled = true;
     this.lastEwmaAt = effectiveNow;
     this.lastRawScore = rawScore;
    } else if (rawScore !== this.lastRawScore || effectiveNow - this.lastEwmaAt >= 250) {
     const alpha = this.config.ewmaAlpha;
     this.smoothedScore = alpha * rawScore + (1 - alpha) * this.smoothedScore;
     this.lastEwmaAt = effectiveNow;
     this.lastRawScore = rawScore;
    }
    const previousLevel = this.currentLevel;
    const memoryConfidence = snapshot2.confidences["memoryPressure"] ?? 0;
    const isEmergency = memoryConfidence >= .8 && snapshot2.memoryPressure >= .95;
    if (isEmergency) {
     this.currentLevel = "critical";
     this.pendingLevel = null;
     this.pendingSince = 0;
     this.cooldownBlockedUntil = null;
     if (previousLevel !== "critical") {
      this.lastTransitionAt = effectiveNow;
     }
    } else if (confidence >= this.config.minConfidence) {
     const candidate = classifyWithHysteresis(this.currentLevel, this.smoothedScore, this.config.bands);
     this.advancePressureState(candidate, effectiveNow);
    } else {
     this.pendingLevel = null;
     this.pendingSince = 0;
     this.cooldownBlockedUntil = null;
    }
    const previousVelocityTier = this.currentVelocityTier;
    const velocityCandidate = classifyVelocityWithHysteresis(this.currentVelocityTier, snapshot2.playbackRate);
    this.advanceVelocityState(velocityCandidate, effectiveNow);
    return {
     level: this.currentLevel,
     previousLevel,
     levelChanged: this.currentLevel !== previousLevel,
     rawScore,
     smoothedScore: this.smoothedScore,
     confidence,
     velocityTier: this.currentVelocityTier,
     previousVelocityTier,
     velocityChanged: this.currentVelocityTier !== previousVelocityTier
    };
   }
   advancePressureState(candidate, now) {
    if (candidate === this.currentLevel) {
     this.pendingLevel = null;
     this.pendingSince = 0;
     this.cooldownBlockedUntil = null;
     return;
    }
    if (now - this.lastTransitionAt < this.config.cooldownMs) {
     this.cooldownBlockedUntil = this.lastTransitionAt + this.config.cooldownMs;
     return;
    }
    this.cooldownBlockedUntil = null;
    if (this.pendingLevel !== candidate) {
     this.pendingLevel = candidate;
     this.pendingSince = now;
     return;
    }
    const isEscalation = PRESSURE_RANK[candidate] > PRESSURE_RANK[this.currentLevel];
    const holdRequired = isEscalation ? this.config.escalationHoldMs : this.config.recoveryHoldMs;
    if (now - this.pendingSince >= holdRequired) {
     this.currentLevel = candidate;
     this.pendingLevel = null;
     this.pendingSince = 0;
     this.lastTransitionAt = now;
    }
   }
   advanceVelocityState(candidate, now) {
    if (candidate === this.currentVelocityTier) {
     this.pendingVelocityTier = null;
     this.pendingVelocitySince = 0;
     return;
    }
    if (this.pendingVelocityTier !== candidate) {
     this.pendingVelocityTier = candidate;
     this.pendingVelocitySince = now;
     return;
    }
    const isEscalation = VELOCITY_RANK[candidate] > VELOCITY_RANK[this.currentVelocityTier];
    const holdRequired = isEscalation ? this.config.velocityEscalationHoldMs : this.config.velocityRecoveryHoldMs;
    if (now - this.pendingVelocitySince >= holdRequired) {
     this.currentVelocityTier = candidate;
     this.pendingVelocityTier = null;
     this.pendingVelocitySince = 0;
    }
   }
   computeInstantaneousPressure(snapshot2) {
    const terms = [ {
     weight: .4,
     value: snapshot2.runtimeLoad,
     confidence: snapshot2.confidences["runtimeLoad"] ?? 0
    }, {
     weight: .4,
     value: snapshot2.longTaskRatio,
     confidence: snapshot2.confidences["longTaskRatio"] ?? 0
    }, {
     weight: .2,
     value: snapshot2.memoryPressure,
     confidence: snapshot2.confidences["memoryPressure"] ?? 0
    } ];
    let weightedSum = 0;
    let activeWeight = 0;
    let maxConfidence = 0;
    for (const term of terms) {
     if (term.confidence > 0) {
      weightedSum += term.value * term.weight * term.confidence;
      activeWeight += term.weight * term.confidence;
      maxConfidence = Math.max(maxConfidence, term.confidence);
     }
    }
    if (activeWeight === 0) {
     return {
      rawScore: 0,
      confidence: 0
     };
    }
    return {
     rawScore: clampUnit$1(weightedSum / activeWeight),
     confidence: clampUnit$1(maxConfidence)
    };
   }
  }

  function nowMs() {
   return typeof performance !== "undefined" && typeof performance.now === "function" ? performance.now() : Date.now();
  }

  function isGrantRunnable$1(grant) {
   if (!grant) return true;
   return grant.decision.state !== "disabled" && grant.decision.state !== "deferred";
  }

  function addToIndex(index, workloadId, entry) {
   let bucket = index.get(workloadId);
   if (!bucket) {
    bucket = new Set;
    index.set(workloadId, bucket);
   }
   bucket.add(entry);
  }

  function removeFromIndex(index, workloadId, entry) {
   const bucket = index.get(workloadId);
   if (!bucket) return;
   bucket.delete(entry);
   if (bucket.size === 0) {
    index.delete(workloadId);
   }
  }

  class WorkloadScheduler {
   periodicByWorkload=new Map;
   dispatchersByWorkload=new Map;
   deferredByWorkload=new Map;
   latestGrants=new Map;
   onExecutionSample;
   now;
   totalRuns=0;
   lastRunDurationMs=0;
   disposed=false;
   constructor(onExecutionSample, now) {
    this.onExecutionSample = onExecutionSample;
    this.now = now ?? nowMs;
   }
   onWorkloadUnregistered(workloadId) {
    this.latestGrants.delete(workloadId);
    const periodic = this.periodicByWorkload.get(workloadId);
    if (periodic) {
     for (const entry of [ ...periodic ]) {
      entry.disposed = true;
      this.clearPeriodicTimer(entry);
     }
     this.periodicByWorkload.delete(workloadId);
    }
    const dispatchers = this.dispatchersByWorkload.get(workloadId);
    if (dispatchers) {
     for (const entry of [ ...dispatchers ]) {
      entry.disposed = true;
      this.clearDispatcherTimer(entry);
     }
     this.dispatchersByWorkload.delete(workloadId);
    }
    const deferred = this.deferredByWorkload.get(workloadId);
    if (deferred) {
     for (const entry of [ ...deferred ]) {
      entry.cancelled = true;
      this.cancelDeferredHandle(entry);
     }
     this.deferredByWorkload.delete(workloadId);
    }
   }
   onGrantUpdated(grant) {
    if (this.disposed) return;
    this.latestGrants.set(grant.workloadId, grant);
    const runnable = isGrantRunnable$1(grant);
    const periodic = this.periodicByWorkload.get(grant.workloadId);
    if (periodic) {
     for (const entry of periodic) {
      if (entry.disposed) continue;
      const prevAllowed = entry.allowed;
      const prevInterval = entry.intervalMs;
      entry.allowed = runnable;
      if (grant.effectiveIntervalMs !== void 0) {
       entry.intervalMs = grant.effectiveIntervalMs;
      }
      if (entry.allowed !== prevAllowed || entry.intervalMs !== prevInterval) {
       this.syncPeriodicTimer(entry);
      }
     }
    }
    const dispatchers = this.dispatchersByWorkload.get(grant.workloadId);
    if (dispatchers) {
     for (const entry of dispatchers) {
      if (entry.disposed) continue;
      entry.allowed = runnable;
      if (grant.effectiveIntervalMs !== void 0) {
       entry.intervalMs = grant.effectiveIntervalMs;
      }
      if (!entry.allowed) {
       this.clearDispatcherTimer(entry);
      } else if (entry.pendingTimer !== null && entry.pendingDueAt !== null) {
       const now = this.now();
       const anchor = entry.isRunning ? now : entry.lastRanAt;
       if (anchor !== void 0) {
        const targetDueAt = Math.max(now, anchor + Math.max(0, entry.intervalMs));
        if (targetDueAt !== entry.pendingDueAt) {
         this.clearDispatcherTimer(entry);
         this.scheduleTrailingDispatcher(entry, targetDueAt - now);
        }
       }
      }
     }
    }
    const deferred = this.deferredByWorkload.get(grant.workloadId);
    if (deferred) {
     if (runnable) {
      for (const entry of [ ...deferred ]) {
       if (!entry.cancelled && entry.handle === null) {
        this.armDeferredEntry(entry);
       }
      }
     } else {
      for (const entry of [ ...deferred ]) {
       if (!entry.cancelled) {
        this.cancelDeferredHandle(entry);
       }
      }
     }
    }
   }
   schedulePeriodic(workloadId, task) {
    const grant = this.latestGrants.get(workloadId) ?? null;
    const entry = {
     workloadId,
     task,
     disposed: this.disposed,
     timerId: null,
     intervalMs: grant?.effectiveIntervalMs,
     allowed: isGrantRunnable$1(grant)
    };
    if (!this.disposed) {
     addToIndex(this.periodicByWorkload, workloadId, entry);
     this.syncPeriodicTimer(entry);
    }
    return {
     workloadId,
     getIntervalMs: () => entry.intervalMs,
     isActive: () => !entry.disposed && entry.timerId !== null,
     dispose: () => {
      if (entry.disposed) return;
      entry.disposed = true;
      this.clearPeriodicTimer(entry);
      removeFromIndex(this.periodicByWorkload, workloadId, entry);
     }
    };
   }
   createThrottledDispatcher(workloadId, callback, fallbackIntervalMs = 100) {
    const grant = this.latestGrants.get(workloadId) ?? null;
    const entry = {
     workloadId,
     callback,
     intervalMs: grant?.effectiveIntervalMs ?? fallbackIntervalMs,
     allowed: isGrantRunnable$1(grant),
     disposed: this.disposed,
     isRunning: false,
     lastRanAt: void 0,
     pendingTimer: null,
     pendingDueAt: null
    };
    if (!this.disposed) {
     addToIndex(this.dispatchersByWorkload, workloadId, entry);
    }
    return {
     trigger: () => {
      if (entry.disposed || !entry.allowed) return;
      const limit = Math.max(0, entry.intervalMs);
      if (entry.isRunning) {
       if (entry.pendingTimer === null) {
        this.scheduleTrailingDispatcher(entry, limit);
       }
       return;
      }
      const now = this.now();
      if (entry.lastRanAt === void 0 || now - entry.lastRanAt >= limit) {
       this.clearDispatcherTimer(entry);
       entry.isRunning = true;
       this.runTimedTask(workloadId, callback, () => {
        entry.isRunning = false;
        entry.lastRanAt = this.now();
       });
       return;
      }
      if (entry.pendingTimer !== null) {
       return;
      }
      const remaining = Math.max(0, limit - (now - entry.lastRanAt));
      this.scheduleTrailingDispatcher(entry, remaining);
     },
     cancel: () => {
      this.clearDispatcherTimer(entry);
     },
     getIntervalMs: () => entry.intervalMs,
     dispose: () => {
      if (entry.disposed) return;
      entry.disposed = true;
      this.clearDispatcherTimer(entry);
      removeFromIndex(this.dispatchersByWorkload, workloadId, entry);
     }
    };
   }
   enqueueDeferred(workloadId, task) {
    if (this.disposed) return () => void 0;
    const entry = {
     workloadId,
     task,
     cancelled: false,
     handle: null
    };
    addToIndex(this.deferredByWorkload, workloadId, entry);
    const grant = this.latestGrants.get(workloadId) ?? null;
    if (isGrantRunnable$1(grant)) {
     this.armDeferredEntry(entry);
    }
    return () => {
     if (entry.cancelled) return;
     entry.cancelled = true;
     this.cancelDeferredHandle(entry);
     removeFromIndex(this.deferredByWorkload, workloadId, entry);
    };
   }
   getStats() {
    let activePeriodicCount = 0;
    for (const group of this.periodicByWorkload.values()) {
     for (const entry of group) {
      if (!entry.disposed && entry.timerId !== null) {
       activePeriodicCount += 1;
      }
     }
    }
    let activeDispatcherCount = 0;
    for (const group of this.dispatchersByWorkload.values()) {
     activeDispatcherCount += group.size;
    }
    let pendingDeferredCount = 0;
    for (const group of this.deferredByWorkload.values()) {
     pendingDeferredCount += group.size;
    }
    return {
     activePeriodicCount,
     activeDispatcherCount,
     pendingDeferredCount,
     totalRuns: this.totalRuns,
     lastRunDurationMs: this.lastRunDurationMs
    };
   }
   dispose() {
    if (this.disposed) return;
    this.disposed = true;
    for (const group of this.periodicByWorkload.values()) {
     for (const entry of group) {
      entry.disposed = true;
      this.clearPeriodicTimer(entry);
     }
    }
    this.periodicByWorkload.clear();
    for (const group of this.dispatchersByWorkload.values()) {
     for (const entry of group) {
      entry.disposed = true;
      this.clearDispatcherTimer(entry);
     }
    }
    this.dispatchersByWorkload.clear();
    for (const group of this.deferredByWorkload.values()) {
     for (const entry of group) {
      entry.cancelled = true;
      this.cancelDeferredHandle(entry);
     }
    }
    this.deferredByWorkload.clear();
    this.latestGrants.clear();
   }
   clearDispatcherTimer(entry) {
    if (entry.pendingTimer !== null) {
     clearTimeout(entry.pendingTimer);
     entry.pendingTimer = null;
    }
    entry.pendingDueAt = null;
   }
   scheduleTrailingDispatcher(entry, delayMs) {
    const safeDelay = Math.max(0, delayMs);
    entry.pendingDueAt = this.now() + safeDelay;
    entry.pendingTimer = setTimeout(() => {
     entry.pendingTimer = null;
     entry.pendingDueAt = null;
     if (entry.disposed || !entry.allowed || entry.isRunning) return;
     entry.isRunning = true;
     this.runTimedTask(entry.workloadId, entry.callback, () => {
      entry.isRunning = false;
      entry.lastRanAt = this.now();
     });
    }, safeDelay);
   }
   clearPeriodicTimer(entry) {
    if (entry.timerId !== null) {
     clearInterval(entry.timerId);
     entry.timerId = null;
    }
   }
   syncPeriodicTimer(entry) {
    this.clearPeriodicTimer(entry);
    if (this.disposed || entry.disposed || !entry.allowed || entry.intervalMs === void 0 || entry.intervalMs <= 0) {
     return;
    }
    const interval = entry.intervalMs;
    entry.timerId = setInterval(() => {
     if (entry.disposed || !entry.allowed) return;
     this.runTimedTask(entry.workloadId, entry.task);
    }, interval);
   }
   armDeferredEntry(entry) {
    if (this.disposed || entry.cancelled || entry.handle !== null) return;
    const run = () => {
     entry.handle = null;
     if (this.disposed || entry.cancelled) return;
     const grant = this.latestGrants.get(entry.workloadId) ?? null;
     if (!isGrantRunnable$1(grant)) return;
     removeFromIndex(this.deferredByWorkload, entry.workloadId, entry);
     this.runTimedTask(entry.workloadId, entry.task);
    };
    const ric = typeof window !== "undefined" && typeof window.requestIdleCallback === "function" ? window.requestIdleCallback.bind(window) : null;
    if (ric) {
     const id = ric(() => run());
     entry.handle = {
      kind: "idle",
      id
     };
    } else {
     const id = setTimeout(run, 0);
     entry.handle = {
      kind: "timeout",
      id
     };
    }
   }
   cancelDeferredHandle(entry) {
    if (!entry.handle) return;
    if (entry.handle.kind === "idle") {
     if (typeof window !== "undefined" && typeof window.cancelIdleCallback === "function") {
      window.cancelIdleCallback(entry.handle.id);
     }
    } else {
     clearTimeout(entry.handle.id);
    }
    entry.handle = null;
   }
   runTimedTask(workloadId, task, afterTask) {
    const start = this.now();
    try {
     task();
    } catch (error) {
     console.warn(`[GovernanceScheduler] Workload "${workloadId}" execution failed:`, error);
    } finally {
     const duration = Math.max(0, this.now() - start);
     afterTask?.();
     this.totalRuns += 1;
     this.lastRunDurationMs = duration;
     this.onExecutionSample?.(workloadId, duration);
    }
   }
  }

  function clampUnit(value) {
   if (!Number.isFinite(value)) return 0;
   return Math.max(0, Math.min(1, value));
  }

  function isCustomSignalReading(reading) {
   return reading.name.startsWith("custom:");
  }

  class SignalProfiler {
   providers=new Map;
   customSignals={};
   confidences={};
   onSignal;
   started=false;
   disposed=false;
   lastUpdatedAt=0;
   state={
    playbackRate: 1,
    hardwareConcurrency: null,
    deviceMemoryGb: null,
    runtimeLoad: 0,
    longTaskRatio: 0,
    memoryPressure: 0,
    documentHidden: false,
    reducedMotion: false
   };
   constructor(options = {}) {
    this.onSignal = options.onSignal;
   }
   registerProvider(provider2) {
    if (this.disposed) {
     return () => void 0;
    }
    if (!provider2.id || typeof provider2.id !== "string" || provider2.id.trim().length === 0) {
     throw new Error("Signal provider requires a non-empty string id.");
    }
    if (this.providers.has(provider2.id)) {
     throw new Error(`Signal provider "${provider2.id}" is already registered.`);
    }
    const entry = {
     provider: provider2,
     stop: null,
     ownedCustomKeys: new Set
    };
    this.providers.set(provider2.id, entry);
    if (this.started) {
     this.startEntry(entry);
    }
    return () => {
     const current = this.providers.get(provider2.id);
     if (current === entry) {
      try {
       current.stop?.();
      } catch (error) {
       console.warn(`[SignalProfiler] Provider "${provider2.id}" stop() failed:`, error);
      }
      this.providers.delete(provider2.id);
      this.evictOrphanedCustomKeys(current.ownedCustomKeys);
     }
    };
   }
   startEntry(entry) {
    if (entry.stop || !entry.provider.start) return;
    try {
     const stopFn = entry.provider.start(reading => {
      if (this.disposed || !this.started || this.providers.get(entry.provider.id) !== entry) {
       return;
      }
      if (reading.name.startsWith("custom:")) {
       entry.ownedCustomKeys.add(reading.name);
      }
      this.ingest(reading);
     });
     entry.stop = typeof stopFn === "function" ? stopFn : null;
    } catch (error) {
     console.warn(`[SignalProfiler] Provider "${entry.provider.id}" start() failed:`, error);
    }
   }
   evictOrphanedCustomKeys(keys) {
    for (const key of keys) {
     let retainedByOther = false;
     for (const other of this.providers.values()) {
      if (other.ownedCustomKeys.has(key)) {
       retainedByOther = true;
       break;
      }
     }
     if (!retainedByOther) {
      delete this.customSignals[key];
      delete this.confidences[key];
     }
    }
   }
   start() {
    if (this.disposed || this.started) return;
    this.started = true;
    for (const entry of this.providers.values()) {
     this.startEntry(entry);
    }
   }
   stop() {
    if (!this.started) return;
    this.started = false;
    for (const entry of this.providers.values()) {
     try {
      entry.stop?.();
     } catch (error) {
      console.warn(`[SignalProfiler] Provider "${entry.provider.id}" stop() failed:`, error);
     }
     entry.stop = null;
    }
   }
   dispose() {
    if (this.disposed) return;
    this.stop();
    this.providers.clear();
    this.disposed = true;
   }
   ingest(reading) {
    if (this.disposed) return;
    this.applyReading(reading);
    this.onSignal?.(reading);
   }
   ingestSilent(reading) {
    if (this.disposed) return false;
    return this.applyReading(reading);
   }
   sampleAll(now) {
    if (this.disposed) return [];
    const collected = [];
    for (const entry of this.providers.values()) {
     const {provider: provider2} = entry;
     if (!provider2.sample) continue;
     let readings;
     try {
      readings = provider2.sample(now);
     } catch (error) {
      console.warn(`[SignalProfiler] Provider "${provider2.id}" sample() failed:`, error);
      continue;
     }
     if (!Array.isArray(readings)) continue;
     for (const reading of readings) {
      if (reading.name.startsWith("custom:")) {
       entry.ownedCustomKeys.add(reading.name);
      }
      if (this.applyReading(reading)) {
       collected.push(reading);
      }
     }
    }
    return collected;
   }
   applyReading(reading) {
    const confidence = clampUnit(reading.confidence);
    const prevConfidence = this.confidences[reading.name];
    this.confidences[reading.name] = confidence;
    if (Number.isFinite(reading.timestamp)) {
     this.lastUpdatedAt = Math.max(this.lastUpdatedAt, reading.timestamp);
    }
    if (isCustomSignalReading(reading)) {
     if (typeof reading.value === "number" && Number.isFinite(reading.value)) {
      const prev = this.customSignals[reading.name];
      const changed = !Object.is(prev, reading.value) || prevConfidence !== confidence;
      this.customSignals[reading.name] = reading.value;
      return changed;
     }
     return prevConfidence !== confidence;
    }
    let valueChanged = false;
    switch (reading.name) {
    case "playbackRate":
    case "hardwareConcurrency":
    case "deviceMemoryGb":
     {
      if (typeof reading.value === "number" && Number.isFinite(reading.value) && reading.value > 0) {
       valueChanged = !Object.is(this.state[reading.name], reading.value);
       this.state[reading.name] = reading.value;
      }
      break;
     }

    case "runtimeLoad":
    case "longTaskRatio":
    case "memoryPressure":
     {
      if (typeof reading.value === "number") {
       const next = clampUnit(reading.value);
       valueChanged = !Object.is(this.state[reading.name], next);
       this.state[reading.name] = next;
      }
      break;
     }

    case "documentHidden":
    case "reducedMotion":
     {
      if (typeof reading.value === "boolean") {
       valueChanged = this.state[reading.name] !== reading.value;
       this.state[reading.name] = reading.value;
      }
      break;
     }

    default:
     {
      const exhaustive = reading;
      return exhaustive;
     }
    }
    return valueChanged || prevConfidence !== confidence;
   }
   getSnapshot(now) {
    const safeNow = Number.isFinite(now) ? now : this.lastUpdatedAt;
    return {
     ...this.state,
     customSignals: {
      ...this.customSignals
     },
     confidences: {
      ...this.confidences
     },
     capturedAt: Math.max(safeNow, this.lastUpdatedAt)
    };
   }
   classifyHardwareTier(snapshot2 = this.getSnapshot(0)) {
    const cores = snapshot2.hardwareConcurrency;
    const mem = snapshot2.deviceMemoryGb;
    if (cores !== null && cores <= 2 || mem !== null && mem <= 2) {
     return "constrained";
    }
    if (cores !== null && cores >= 8 && (mem === null || mem >= 8)) {
     return "high";
    }
    return "balanced";
   }
  }

  function deepEqualValues(a, b) {
   if (Object.is(a, b)) return true;
   if (typeof a !== typeof b || a === null || b === null) return false;
   if (typeof a !== "object") return false;
   if (Array.isArray(a) || Array.isArray(b)) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
    return a.every((item, idx) => deepEqualValues(item, b[idx]));
   }
   const objA = a;
   const objB = b;
   const keysA = Object.keys(objA);
   const keysB = Object.keys(objB);
   if (keysA.length !== keysB.length) return false;
   return keysA.every(key => Object.prototype.hasOwnProperty.call(objB, key) && deepEqualValues(objA[key], objB[key]));
  }

  function grantsAreStructurallyEqual(prev, next) {
   if (!prev) return false;
   return prev.workloadId === next.workloadId && prev.effectiveIntervalMs === next.effectiveIntervalMs && deepEqualValues(prev.decision, next.decision) && deepEqualValues(prev.parameters, next.parameters);
  }

  function validateWorkloadDescriptor(descriptor) {
   if (!descriptor.id || typeof descriptor.id !== "string" || descriptor.id.trim().length === 0) {
    throw new Error("Workload descriptor requires a non-empty string id.");
   }
   if (descriptor.explicitUnits) {
    for (const [domain, units] of Object.entries(descriptor.explicitUnits)) {
     if (units !== void 0 && (typeof units !== "number" || !Number.isFinite(units) || units < 0)) {
      throw new Error(`Invalid explicitUnits value for "${descriptor.id}" domain "${domain}": ${units}`);
     }
    }
   }
   if (descriptor.schedule) {
    const {baseIntervalMs, minIntervalMs, maxIntervalMs} = descriptor.schedule;
    if (typeof baseIntervalMs !== "number" || !Number.isFinite(baseIntervalMs) || baseIntervalMs < 0) {
     throw new Error(`Invalid baseIntervalMs for "${descriptor.id}": ${baseIntervalMs}`);
    }
    if (minIntervalMs !== void 0 && (typeof minIntervalMs !== "number" || !Number.isFinite(minIntervalMs) || minIntervalMs < 0)) {
     throw new Error(`Invalid minIntervalMs for "${descriptor.id}": ${minIntervalMs}`);
    }
    if (maxIntervalMs !== void 0 && (typeof maxIntervalMs !== "number" || !Number.isFinite(maxIntervalMs) || maxIntervalMs < 0)) {
     throw new Error(`Invalid maxIntervalMs for "${descriptor.id}": ${maxIntervalMs}`);
    }
    if (minIntervalMs !== void 0 && maxIntervalMs !== void 0 && minIntervalMs > maxIntervalMs) {
     throw new Error(`Invalid schedule bounds for "${descriptor.id}": minIntervalMs (${minIntervalMs}) > maxIntervalMs (${maxIntervalMs})`);
    }
   }
   if (descriptor.degradationLadder) {
    for (let i = 0; i < descriptor.degradationLadder.length; i += 1) {
     const ratio = descriptor.degradationLadder[i]?.costReductionRatio;
     if (typeof ratio !== "number" || !Number.isFinite(ratio) || ratio < 0 || ratio > 1) {
      throw new Error(`Invalid degradationLadder[${i}].costReductionRatio for "${descriptor.id}": ${ratio}`);
     }
    }
   }
  }

  class WorkloadRegistry {
   records=new Map;
   orderedCache=null;
   nextSequence=0;
   register(descriptor, receiver) {
    validateWorkloadDescriptor(descriptor);
    if (this.records.has(descriptor.id)) {
     throw new Error(`Workload "${descriptor.id}" is already registered.`);
    }
    const record = {
     descriptor,
     sequence: this.nextSequence++,
     active: descriptor.active ?? true,
     grant: null,
     receiver,
     totalSamples: 0,
     totalDurationMs: 0,
     maxDurationMs: 0
    };
    this.records.set(descriptor.id, record);
    this.orderedCache = null;
    return record;
   }
   unregister(workloadId) {
    const deleted = this.records.delete(workloadId);
    if (deleted) {
     this.orderedCache = null;
    }
    return deleted;
   }
   get(workloadId) {
    return this.records.get(workloadId);
   }
   setActive(workloadId, active) {
    const record = this.records.get(workloadId);
    if (!record || record.active === active) return false;
    record.active = active;
    return true;
   }
   recordTelemetry(workloadId, sample) {
    const record = this.records.get(workloadId);
    if (!record) return;
    if (!Number.isFinite(sample.durationMs) || sample.durationMs < 0) return;
    record.totalSamples += 1;
    record.totalDurationMs += sample.durationMs;
    if (sample.durationMs > record.maxDurationMs) {
     record.maxDurationMs = sample.durationMs;
    }
   }
   listOrdered() {
    if (!this.orderedCache) {
     this.orderedCache = [ ...this.records.values() ].sort((a, b) => {
      const rankDiff = PRIORITY_RANK[a.descriptor.priority] - PRIORITY_RANK[b.descriptor.priority];
      return rankDiff !== 0 ? rankDiff : a.sequence - b.sequence;
     });
    }
    return this.orderedCache;
   }
   commitGrant(workloadId, nextGrant) {
    const record = this.records.get(workloadId);
    if (!record) {
     return {
      changed: false,
      previous: null
     };
    }
    const previous = record.grant;
    const changed = !grantsAreStructurallyEqual(previous, nextGrant);
    record.grant = nextGrant;
    return {
     changed,
     previous
    };
   }
   clear() {
    this.records.clear();
    this.orderedCache = null;
   }
  }

  function buildCapabilityDecision(draft) {
   switch (draft.state) {
   case "enabled":
    return {
     state: "enabled",
     fidelity: draft.fidelity,
     cadenceMultiplier: draft.cadenceMultiplier,
     budgetAllocated: {
      ...draft.budgetAllocated
     },
     reason: draft.reason
    };

   case "degraded":
    return {
     state: "degraded",
     fidelity: draft.fidelity,
     cadenceMultiplier: draft.cadenceMultiplier,
     alternativeMode: draft.alternativeMode,
     budgetAllocated: {
      ...draft.budgetAllocated
     },
     reason: draft.reason
    };

   case "deferred":
    return {
     state: "deferred",
     resumeAfterMs: draft.resumeAfterMs,
     reason: draft.reason
    };

   case "disabled":
    return {
     state: "disabled",
     reason: draft.reason
    };

   default:
    {
     const exhaustive = draft.state;
     return exhaustive;
    }
   }
  }

  function resolveEffectiveInterval(descriptor, cadenceMultiplier) {
   const schedule = descriptor.schedule;
   if (!schedule) return void 0;
   const scaled = schedule.baseIntervalMs * Math.max(.1, cadenceMultiplier);
   const min = schedule.minIntervalMs ?? 0;
   const max = schedule.maxIntervalMs ?? Number.POSITIVE_INFINITY;
   return Math.max(min, Math.min(max, scaled));
  }

  class ResourceGovernancePlatform {
   now;
   profiler;
   pressureEngine;
   ledger;
   registry;
   policies=new Map;
   orderedPolicies=null;
   scheduler;
   afterPassListeners=new Set;
   autoEvaluateIntervalMs;
   autoEvaluateTimer=null;
   transitionTimer=null;
   isEvaluating=false;
   needsReevaluate=false;
   batchDepth=0;
   pendingBatchEvaluate=false;
   started=false;
   disposed=false;
   currentHardwareTier="balanced";
   currentPressure="nominal";
   currentPressureScore=0;
   currentPressureConfidence=0;
   currentVelocityTier="normal";
   lastEvaluatedAt=0;
   rollingRuntimeLoad=0;
   lastRuntimeLoadAt=0;
   constructor(options = {}) {
    this.now = options.now ?? (() => Date.now());
    this.autoEvaluateIntervalMs = options.autoEvaluateIntervalMs;
    this.profiler = new SignalProfiler({
     onSignal: reading => {
      if (!this.isEvaluating) {
       this.evaluate(reading.timestamp);
      } else {
       this.needsReevaluate = true;
      }
     }
    });
    this.pressureEngine = new PressureEngine(options.pressureConfig);
    this.ledger = new BudgetLedger(options.initialCapacities);
    this.registry = new WorkloadRegistry;
    for (const policy of options.initialPolicies ?? createDefaultPolicies()) {
     this.policies.set(policy.id, policy);
    }
    this.scheduler = new WorkloadScheduler((workloadId, durationMs) => {
     this.recordExecutionLoad(workloadId, durationMs);
    }, options.now);
   }
   start() {
    if (this.disposed || this.started) return;
    this.started = true;
    this.profiler.start();
    this.evaluate(this.now());
    if (this.autoEvaluateIntervalMs && this.autoEvaluateIntervalMs > 0) {
     this.autoEvaluateTimer = setInterval(() => {
      if (!this.disposed && this.started) {
       this.evaluate(this.now());
      }
     }, this.autoEvaluateIntervalMs);
    }
   }
   stop() {
    if (!this.started) return;
    this.started = false;
    if (this.autoEvaluateTimer !== null) {
     clearInterval(this.autoEvaluateTimer);
     this.autoEvaluateTimer = null;
    }
    this.clearTransitionTimer();
    this.profiler.stop();
   }
   dispose() {
    if (this.disposed) return;
    this.stop();
    this.clearTransitionTimer();
    this.disposed = true;
    this.scheduler.dispose();
    this.profiler.dispose();
    this.registry.clear();
    this.afterPassListeners.clear();
    this.pressureEngine.reset();
   }
   registerSignalProvider(provider2) {
    const unregister = this.profiler.registerProvider(provider2);
    if (this.started && !this.disposed) {
     this.evaluate(this.now());
    }
    return unregister;
   }
   ingestSignal(reading) {
    if (this.disposed) return;
    this.profiler.ingest(reading);
   }
   registerBudgetDomain(domain, baseCapacity) {
    if (this.disposed) return;
    this.ledger.registerDomain(domain, baseCapacity);
    this.evaluate(this.now());
   }
   registerPolicy(policy) {
    if (!policy.id || typeof policy.id !== "string" || policy.id.trim().length === 0) {
     throw new Error("Governance policy requires a non-empty string id.");
    }
    if (this.policies.has(policy.id)) {
     throw new Error(`Governance policy "${policy.id}" is already registered.`);
    }
    this.policies.set(policy.id, policy);
    this.orderedPolicies = null;
    if (!this.disposed) {
     this.evaluate(this.now());
    }
    return () => {
     if (this.policies.get(policy.id) === policy) {
      this.policies.delete(policy.id);
      this.orderedPolicies = null;
      if (!this.disposed) {
       this.evaluate(this.now());
      }
     }
    };
   }
   registerWorkload(descriptor, onGrant) {
    if (this.disposed) {
     return {
      id: descriptor.id,
      setActive: () => void 0,
      reportLoad: () => void 0,
      dispose: () => void 0
     };
    }
    const record = this.registry.register(descriptor, onGrant);
    this.evaluate(this.now());
    let handleDisposed = false;
    const ownsCurrentRecord = () => !handleDisposed && !this.disposed && this.registry.get(descriptor.id) === record;
    return {
     id: descriptor.id,
     setActive: active => {
      if (!ownsCurrentRecord()) return;
      if (this.registry.setActive(descriptor.id, active)) {
       this.evaluate(this.now());
      }
     },
     reportLoad: sample => {
      if (!ownsCurrentRecord()) return;
      this.recordExecutionLoad(descriptor.id, sample.durationMs);
     },
     dispose: () => {
      if (!ownsCurrentRecord()) {
       handleDisposed = true;
       return;
      }
      handleDisposed = true;
      if (this.registry.unregister(descriptor.id)) {
       this.scheduler.onWorkloadUnregistered(descriptor.id);
       this.evaluate(this.now());
      }
     }
    };
   }
   getGrant(workloadId) {
    return this.registry.get(workloadId)?.grant ?? null;
   }
   schedulePeriodic(workloadId, task) {
    return this.scheduler.schedulePeriodic(workloadId, task);
   }
   createThrottledDispatcher(workloadId, callback, fallbackIntervalMs) {
    return this.scheduler.createThrottledDispatcher(workloadId, callback, fallbackIntervalMs);
   }
   enqueueDeferred(workloadId, task) {
    return this.scheduler.enqueueDeferred(workloadId, task);
   }
   onAfterEvaluationPass(listener2) {
    this.afterPassListeners.add(listener2);
    return () => {
     this.afterPassListeners.delete(listener2);
    };
   }
   batch(fn) {
    this.batchDepth += 1;
    try {
     fn();
    } finally {
     this.batchDepth -= 1;
     if (this.batchDepth === 0 && this.pendingBatchEvaluate && !this.disposed) {
      this.pendingBatchEvaluate = false;
      this.evaluate(this.now());
     }
    }
   }
   evaluate(timestamp = this.now()) {
    if (this.disposed) {
     return;
    }
    if (this.batchDepth > 0) {
     this.pendingBatchEvaluate = true;
     return;
    }
    if (this.isEvaluating) {
     this.needsReevaluate = true;
     return;
    }
    this.isEvaluating = true;
    try {
     let pass = 0;
     do {
      this.needsReevaluate = false;
      this.runEvaluationPass(timestamp);
      pass += 1;
     } while (this.needsReevaluate && pass < 3);
     if (this.needsReevaluate) {
      this.needsReevaluate = false;
      console.warn("[ResourceGovernancePlatform] Cyclic re-evaluation exceeded 3 passes; halting loop.");
     }
    } finally {
     this.isEvaluating = false;
    }
   }
   getDiagnosticsSnapshot(timestamp = this.lastEvaluatedAt || this.now()) {
    const workloads = this.registry.listOrdered().map(record => ({
     id: record.descriptor.id,
     category: record.descriptor.category,
     owner: record.descriptor.owner ?? "builtin",
     priority: record.descriptor.priority,
     active: record.active,
     totalSamples: record.totalSamples,
     avgDurationMs: record.totalSamples > 0 ? Math.round(record.totalDurationMs / record.totalSamples * 100) / 100 : 0,
     maxDurationMs: Math.round(record.maxDurationMs * 100) / 100,
     grant: record.grant
    }));
    return {
     hardwareTier: this.currentHardwareTier,
     pressure: this.currentPressure,
     pressureScore: this.currentPressureScore,
     pressureConfidence: this.currentPressureConfidence,
     velocityTier: this.currentVelocityTier,
     signals: this.profiler.getSnapshot(timestamp),
     budgets: this.ledger.getDomainStatuses(),
     workloads,
     scheduler: this.scheduler.getStats(),
     evaluatedAt: this.lastEvaluatedAt
    };
   }
   runEvaluationPass(timestamp) {
    this.profiler.sampleAll(timestamp);
    if (this.decayRollingRuntimeLoad(timestamp)) {
     this.profiler.ingestSilent({
      name: "runtimeLoad",
      value: this.rollingRuntimeLoad,
      confidence: this.rollingRuntimeLoad > 0 ? .7 : .9,
      timestamp,
      source: "platform:decay"
     });
    }
    const signals = this.profiler.getSnapshot(timestamp);
    const hardwareTier = this.profiler.classifyHardwareTier(signals);
    const assessment = this.pressureEngine.evaluate(signals, timestamp);
    this.currentHardwareTier = hardwareTier;
    this.currentPressure = assessment.level;
    this.currentPressureScore = assessment.smoothedScore;
    this.currentPressureConfidence = assessment.confidence;
    this.currentVelocityTier = assessment.velocityTier;
    this.lastEvaluatedAt = timestamp;
    const allocationCtx = this.ledger.beginCycle(hardwareTier, assessment.level);
    for (const record of this.registry.listOrdered()) {
     const {descriptor} = record;
     const draft = {
      state: "enabled",
      fidelity: 1,
      cadenceMultiplier: 1,
      resumeAfterMs: 0,
      reason: "nominal",
      ladderIndex: -1,
      costMultiplier: 1,
      parameters: {
       ...descriptor.defaultParameters ?? {}
      },
      budgetAllocated: {},
      policyTrace: []
     };
     this.evaluatePolicies({
      descriptor,
      isActive: record.active,
      signals,
      hardwareTier,
      pressure: assessment.level,
      pressureScore: assessment.smoothedScore,
      velocityTier: assessment.velocityTier,
      ledger: allocationCtx,
      now: timestamp
     }, draft);
     const grant = {
      workloadId: descriptor.id,
      decision: buildCapabilityDecision(draft),
      effectiveIntervalMs: resolveEffectiveInterval(descriptor, draft.cadenceMultiplier),
      parameters: draft.parameters,
      evaluatedAt: timestamp,
      policyTrace: draft.policyTrace
     };
     const {changed} = this.registry.commitGrant(descriptor.id, grant);
     if (changed) {
      this.scheduler.onGrantUpdated(grant);
      this.deliverGrant(record.receiver, grant);
     }
    }
    for (const listener2 of [ ...this.afterPassListeners ]) {
     try {
      listener2();
     } catch (error) {
      console.warn("[ResourceGovernancePlatform] After-pass listener error:", error);
     }
    }
    this.scheduleNextWakeup();
   }
   evaluatePolicies(context, draft) {
    if (!this.orderedPolicies) {
     this.orderedPolicies = [ ...this.policies.values() ].sort((a, b) => a.order - b.order);
    }
    for (const policy of this.orderedPolicies) {
     try {
      policy.evaluate(context, draft);
     } catch (error) {
      console.warn(`[PolicyEngine] Policy "${policy.id}" threw during evaluation:`, error);
     }
    }
   }
   clearTransitionTimer() {
    if (this.transitionTimer !== null) {
     clearTimeout(this.transitionTimer);
     this.transitionTimer = null;
    }
   }
   scheduleNextWakeup() {
    this.clearTransitionTimer();
    if (!this.started || this.disposed) return;
    let delayMs = this.pressureEngine.getNextTransitionDelayMs();
    if (this.rollingRuntimeLoad >= .005) {
     const decayDelay = 2e3;
     delayMs = delayMs === null ? decayDelay : Math.min(delayMs, decayDelay);
    }
    if (delayMs === null) return;
    this.transitionTimer = setTimeout(() => {
     this.transitionTimer = null;
     if (this.started && !this.disposed) {
      this.evaluate(this.now());
     }
    }, Math.max(1, Math.ceil(delayMs)));
   }
   decayRollingRuntimeLoad(timestamp) {
    if (this.rollingRuntimeLoad <= 0) {
     this.lastRuntimeLoadAt = timestamp;
     return false;
    }
    if (this.lastRuntimeLoadAt <= 0 || timestamp <= this.lastRuntimeLoadAt) {
     this.lastRuntimeLoadAt = timestamp;
     return false;
    }
    const elapsedMs = timestamp - this.lastRuntimeLoadAt;
    if (elapsedMs < 50) return false;
    this.lastRuntimeLoadAt = timestamp;
    const decayed = this.rollingRuntimeLoad * Math.exp(-elapsedMs / 4e3);
    const nextLoad = decayed < .005 ? 0 : decayed;
    if (nextLoad === this.rollingRuntimeLoad) return false;
    this.rollingRuntimeLoad = nextLoad;
    return true;
   }
   deliverGrant(receiver, grant) {
    if (!receiver) return;
    try {
     receiver(grant);
    } catch (error) {
     console.warn(`[ResourceGovernancePlatform] Grant receiver failed for "${grant.workloadId}":`, error);
    }
   }
   recordExecutionLoad(workloadId, durationMs) {
    if (this.disposed || !Number.isFinite(durationMs) || durationMs < 0) return;
    this.registry.recordTelemetry(workloadId, {
     durationMs
    });
    const now = this.now();
    this.decayRollingRuntimeLoad(now);
    const normalized = Math.max(0, Math.min(1, durationMs / 50));
    const nextLoad = .25 * normalized + .75 * this.rollingRuntimeLoad;
    const delta = Math.abs(nextLoad - this.rollingRuntimeLoad);
    this.rollingRuntimeLoad = nextLoad;
    this.lastRuntimeLoadAt = now;
    if (durationMs >= 8 || delta >= .05) {
     this.profiler.ingest({
      name: "runtimeLoad",
      value: nextLoad,
      confidence: .7,
      timestamp: now,
      source: `scheduler:${workloadId}`
     });
    } else if (this.started && this.transitionTimer === null && nextLoad >= .005) {
     this.scheduleNextWakeup();
    }
   }
  }

  function createResourceGovernancePlatform(options = {}) {
   return new ResourceGovernancePlatform(options);
  }

  const AUDIO_WORKLOAD_IDS = {
   VOCAL_CLARITY: "audio:vocal-clarity",
   EQ: "audio:eq",
   SPATIAL_WIDTH: "audio:spatial-width",
   CROSSFEED: "audio:crossfeed",
   ORBIT: "audio:orbit",
   ORBIT_3D: "audio:orbit-3d",
   REVERB: "audio:reverb",
   SILENCE_ANALYSIS: "audio:silence-analysis"
  };

  const AUDIO_WORKLOADS = [ {
   subsystemKey: "vocalClarity",
   descriptor: {
    id: AUDIO_WORKLOAD_IDS.VOCAL_CLARITY,
    category: "audio",
    priority: "standard",
    budgets: {
     audio: "low",
     cpu: "low"
    },
    degradationLadder: [ {
     targetState: "disabled",
     costReductionRatio: 1,
     reason: "pressure-critical"
    } ]
   }
  }, {
   subsystemKey: "eq",
   descriptor: {
    id: AUDIO_WORKLOAD_IDS.EQ,
    category: "audio",
    priority: "standard",
    budgets: {
     audio: "low",
     cpu: "low"
    },
    degradationLadder: [ {
     targetState: "disabled",
     costReductionRatio: 1,
     reason: "pressure-critical"
    } ]
   }
  }, {
   subsystemKey: "spatialWidth",
   descriptor: {
    id: AUDIO_WORKLOAD_IDS.SPATIAL_WIDTH,
    category: "audio",
    priority: "enhancement",
    budgets: {
     audio: "medium",
     cpu: "low"
    },
    tags: [ "pressure-degradable" ],
    degradationLadder: [ {
     targetState: "degraded",
     fidelity: .7,
     costReductionRatio: .3,
     reason: "pressure-constrained"
    }, {
     targetState: "disabled",
     costReductionRatio: 1,
     reason: "pressure-critical"
    } ]
   }
  }, {
   subsystemKey: "crossfeed",
   descriptor: {
    id: AUDIO_WORKLOAD_IDS.CROSSFEED,
    category: "audio",
    priority: "enhancement",
    budgets: {
     audio: "low",
     cpu: "low"
    },
    degradationLadder: [ {
     targetState: "degraded",
     fidelity: .75,
     costReductionRatio: .25,
     reason: "pressure-constrained"
    }, {
     targetState: "disabled",
     costReductionRatio: 1,
     reason: "pressure-critical"
    } ]
   }
  }, {
   subsystemKey: "orbit",
   descriptor: {
    id: AUDIO_WORKLOAD_IDS.ORBIT,
    category: "audio",
    priority: "enhancement",
    budgets: {
     audio: "medium",
     cpu: "medium"
    },
    tags: [ "velocity-degradable-dsp" ],
    degradationLadder: [ {
     targetState: "degraded",
     fidelity: .7,
     costReductionRatio: .3,
     parameters: {
      maxSpeedHz: .25
     },
     reason: "orbit-reduced-rate"
    }, {
     targetState: "disabled",
     costReductionRatio: 1,
     reason: "orbit-disabled"
    } ]
   }
  }, {
   subsystemKey: "orbit3d",
   descriptor: {
    id: AUDIO_WORKLOAD_IDS.ORBIT_3D,
    category: "audio",
    priority: "enhancement",
    budgets: {
     audio: "high",
     cpu: "high",
     memory: "low"
    },
    tags: [ "hardware-degradable", "velocity-degradable-dsp" ],
    degradationLadder: [ {
     targetState: "degraded",
     fidelity: .6,
     alternativeMode: "stereo-fallback",
     costReductionRatio: .65,
     reason: "hrtf-stereo-fallback"
    }, {
     targetState: "disabled",
     costReductionRatio: 1,
     reason: "orbit-3d-disabled"
    } ]
   }
  }, {
   subsystemKey: "reverb",
   descriptor: {
    id: AUDIO_WORKLOAD_IDS.REVERB,
    category: "audio",
    priority: "enhancement",
    budgets: {
     audio: "extreme",
     cpu: "high",
     memory: "medium"
    },
    tags: [ "hardware-degradable", "velocity-degradable-dsp" ],
    degradationLadder: [ {
     targetState: "degraded",
     fidelity: .5,
     alternativeMode: "short-ir",
     costReductionRatio: .6,
     parameters: {
      maxDurationSec: .6,
      sideEnhancer: false
     },
     reason: "short-impulse-degraded"
    }, {
     targetState: "disabled",
     costReductionRatio: 1,
     reason: "reverb-disabled"
    } ]
   }
  }, {
   isSilenceAnalysis: true,
   descriptor: {
    id: AUDIO_WORKLOAD_IDS.SILENCE_ANALYSIS,
    category: "analysis",
    priority: "standard",
    budgets: {
     analysis: "medium",
     cpu: "medium",
     audio: "low"
    },
    tags: [ "velocity-sensitive-cadence", "pressure-degradable" ],
    defaultParameters: {
     skipPollMs: DEFAULT_SILENCE_ANALYSIS_DIRECTIVE.skipPollMs,
     activePollMs: 50,
     idlePollMs: 250,
     podcastIdlePollMs: 300,
     waveformAnalysis: true
    },
    degradationLadder: [ {
     targetState: "degraded",
     fidelity: .7,
     cadenceMultiplier: 1.5,
     costReductionRatio: .35,
     parameters: {
      waveformAnalysis: false
     },
     reason: "skip-waveform-analysis"
    }, {
     targetState: "degraded",
     fidelity: .4,
     cadenceMultiplier: 2,
     costReductionRatio: .65,
     parameters: {
      waveformAnalysis: false
     },
     reason: "critical-analysis-throttle"
    } ]
   }
  } ];

  function toToggleCapability(grant) {
   if (!grant) return {
    mode: "enabled"
   };
   const state2 = grant.decision.state;
   return state2 === "disabled" || state2 === "deferred" ? {
    mode: "disabled"
   } : {
    mode: "enabled"
   };
  }

  function toOrbitCapability(grant) {
   if (!grant) return {
    mode: "enabled"
   };
   const {decision, parameters} = grant;
   if (decision.state === "disabled" || decision.state === "deferred") {
    return {
     mode: "disabled"
    };
   }
   if (decision.state === "degraded") {
    const maxSpeedHz = typeof parameters.maxSpeedHz === "number" && Number.isFinite(parameters.maxSpeedHz) ? parameters.maxSpeedHz : .25;
    return {
     mode: "reduced",
     maxSpeedHz
    };
   }
   return {
    mode: "enabled"
   };
  }

  function toOrbit3dCapability(grant) {
   if (!grant) return {
    mode: "hrtf"
   };
   const {decision} = grant;
   if (decision.state === "disabled" || decision.state === "deferred") {
    return {
     mode: "disabled"
    };
   }
   if (decision.state === "degraded") {
    return {
     mode: "stereo-fallback"
    };
   }
   return {
    mode: "hrtf"
   };
  }

  function toReverbCapability(grant) {
   if (!grant) return {
    mode: "full"
   };
   const {decision, parameters} = grant;
   if (decision.state === "disabled" || decision.state === "deferred") {
    return {
     mode: "disabled"
    };
   }
   if (decision.state === "degraded") {
    const maxDurationSec = typeof parameters.maxDurationSec === "number" && Number.isFinite(parameters.maxDurationSec) ? parameters.maxDurationSec : .6;
    const sideEnhancer = parameters.sideEnhancer === true;
    return {
     mode: "degraded",
     maxDurationSec,
     sideEnhancer
    };
   }
   return {
    mode: "full"
   };
  }

  function toSilenceDirective(grant) {
   if (!grant) return DEFAULT_SILENCE_ANALYSIS_DIRECTIVE;
   const {decision, parameters} = grant;
   const multiplier = decision.state === "enabled" || decision.state === "degraded" ? decision.cadenceMultiplier : 1;
   const baseActive = typeof parameters.activePollMs === "number" ? parameters.activePollMs : 50;
   const baseIdle = typeof parameters.idlePollMs === "number" ? parameters.idlePollMs : 250;
   const basePodcastIdle = typeof parameters.podcastIdlePollMs === "number" ? parameters.podcastIdlePollMs : 300;
   const baseSkip = typeof parameters.skipPollMs === "number" ? parameters.skipPollMs : DEFAULT_SILENCE_ANALYSIS_DIRECTIVE.skipPollMs;
   const velocityScale = typeof parameters.velocityCadenceScale === "number" && Number.isFinite(parameters.velocityCadenceScale) && parameters.velocityCadenceScale > 0 ? parameters.velocityCadenceScale : 1;
   const skipFloorMs = multiplier > 1 ? baseSkip * multiplier : 6.25;
   const skipPollMs = Math.max(skipFloorMs, baseSkip * velocityScale);
   return {
    mode: decision.state,
    skipPollMs,
    activePollMs: Math.round(baseActive * multiplier),
    idlePollMs: Math.round(baseIdle * multiplier),
    podcastIdlePollMs: Math.round(basePodcastIdle * multiplier),
    waveformAnalysis: parameters.waveformAnalysis !== false
   };
  }

  class AudioGovernanceController {
   platform;
   handles=new Map;
   unsubscribers=[];
   isPushingProfile=false;
   profileDirty=false;
   disposed=false;
   constructor(platform) {
    this.platform = platform;
    const initialSubsystems = VocalClarity.getActiveSubsystems();
    this.unsubscribers.push(this.platform.onAfterEvaluationPass(() => {
     if (!this.disposed && this.profileDirty) {
      this.profileDirty = false;
      this.pushVocalClarityProfile();
     }
    }), VocalClarity.onStateChange(subsystems => {
     if (this.disposed || this.isPushingProfile) return;
     this.platform.batch(() => {
      for (const {descriptor, subsystemKey} of AUDIO_WORKLOADS) {
       if (subsystemKey) {
        this.handles.get(descriptor.id)?.setActive(subsystems[subsystemKey]);
       }
      }
     });
    }), subscribeSilenceSkipperActivity(active => {
     if (!this.disposed) {
      this.handles.get(AUDIO_WORKLOAD_IDS.SILENCE_ANALYSIS)?.setActive(active);
     }
    }));
    this.platform.batch(() => {
     for (const {descriptor, subsystemKey, isSilenceAnalysis} of AUDIO_WORKLOADS) {
      const initialActive = isSilenceAnalysis ? SilenceSkipper.enabled : subsystemKey ? initialSubsystems[subsystemKey] : false;
      const handle = this.platform.registerWorkload({
       ...descriptor,
       active: initialActive
      }, grant => {
       if (this.disposed) return;
       if (isSilenceAnalysis) {
        SilenceSkipper.applyCapabilityDirective?.(toSilenceDirective(grant));
       } else {
        this.profileDirty = true;
       }
      });
      this.handles.set(descriptor.id, handle);
     }
    });
   }
   getProfile() {
    return {
     vocalClarity: toToggleCapability(this.platform.getGrant(AUDIO_WORKLOAD_IDS.VOCAL_CLARITY)),
     eq: toToggleCapability(this.platform.getGrant(AUDIO_WORKLOAD_IDS.EQ)),
     spatialWidth: toToggleCapability(this.platform.getGrant(AUDIO_WORKLOAD_IDS.SPATIAL_WIDTH)),
     crossfeed: toToggleCapability(this.platform.getGrant(AUDIO_WORKLOAD_IDS.CROSSFEED)),
     orbit: toOrbitCapability(this.platform.getGrant(AUDIO_WORKLOAD_IDS.ORBIT)),
     orbit3d: toOrbit3dCapability(this.platform.getGrant(AUDIO_WORKLOAD_IDS.ORBIT_3D)),
     reverb: toReverbCapability(this.platform.getGrant(AUDIO_WORKLOAD_IDS.REVERB))
    };
   }
   dispose(options = {}) {
    if (this.disposed) return;
    this.disposed = true;
    for (const unsub of this.unsubscribers) {
     unsub();
    }
    this.unsubscribers.length = 0;
    this.platform.batch(() => {
     for (const handle of this.handles.values()) {
      handle.dispose();
     }
     this.handles.clear();
    });
    if (options.resetCapabilities !== false) {
     VocalClarity.applyCapabilityProfile(DEFAULT_AUDIO_CAPABILITY_PROFILE);
     SilenceSkipper.applyCapabilityDirective?.(DEFAULT_SILENCE_ANALYSIS_DIRECTIVE);
    }
   }
   pushVocalClarityProfile() {
    this.isPushingProfile = true;
    try {
     VocalClarity.applyCapabilityProfile(this.getProfile());
    } finally {
     this.isPushingProfile = false;
    }
   }
  }

  const PRESSURE_CLASS = "youtubetempo-turbo-pressure";

  const PRESSURE_MAX_RATE = 4;

  const DEFAULT_TURBO_FEEDBACK_DIRECTIVE = {
   enabled: true,
   intervalMs: TIMINGS.TURBO_PRESSURE_STEP,
   warpEnabled: true,
   reducedMotion: false
  };

  let turboDirective = DEFAULT_TURBO_FEEDBACK_DIRECTIVE;

  let pressureScope = null;

  let pressureStartedAt = 0;

  let bezelScope = null;

  const turboActivityListeners = new Set;

  function subscribeTurboFeedbackActivity(listener2) {
   turboActivityListeners.add(listener2);
   return () => {
    turboActivityListeners.delete(listener2);
   };
  }

  function notifyTurboActivity(active) {
   for (const listener2 of [ ...turboActivityListeners ]) {
    try {
     listener2(active);
    } catch {}
   }
  }

  function armPressureInterval(overlay) {
   const scope = new DisposalScope;
   pressureScope = scope;
   const beam = overlay.querySelector(".youtubetempo-badge-beam");
   scope.setInterval(() => {
    const rate = Math.min(PRESSURE_MAX_RATE, 1 + (performance.now() - pressureStartedAt) / 1e3);
    document.getAnimations?.().forEach(animation => {
     if (animation.effect?.target === beam) {
      animation.updatePlaybackRate(rate);
     }
    });
   }, turboDirective.intervalMs);
  }

  function applyTurboFeedbackDirective(directive) {
   applyReducedMotionDirective(directive.reducedMotion === true);
   const prevInterval = turboDirective.intervalMs;
   turboDirective = directive;
   if (!directive.enabled && pressureScope) {
    pressureScope.dispose();
    pressureScope = null;
    state.turboOverlayElement?.classList.remove(PRESSURE_CLASS);
   } else if (directive.enabled && pressureScope && prevInterval !== directive.intervalMs && state.turboOverlayElement) {
    pressureScope.dispose();
    armPressureInterval(state.turboOverlayElement);
   }
   if (!directive.warpEnabled) {
    state.playerContainer?.querySelector(".youtubetempo-warp")?.remove();
   }
  }

  function hideBezel() {
   bezelScope?.dispose();
   bezelScope = null;
   document.querySelector(".youtubetempo-bezel")?.remove();
  }

  function showBezel(type) {
   hideBezel();
   if (!state.playerContainer) {
    return;
   }
   const icon2 = type === "play" ? ICONS.play : ICONS.pause;
   const bezel = document.createElement("div");
   bezel.className = "youtubetempo-bezel";
   bezel.innerHTML = trustedHTML(sanitizeHTML(icon2));
   state.playerContainer.appendChild(bezel);
   const scope = new DisposalScope;
   bezelScope = scope;
   scope.add(() => bezel.remove());
   scope.setTimeout(() => {
    if (bezelScope === scope) {
     bezelScope = null;
    }
    scope.dispose();
   }, TIMINGS.BEZEL_REMOVE_DELAY);
  }

  function showTurboOverlay(speed) {
   if (!state.playerContainer) {
    return;
   }
   hideQuickTools();
   if (!state.turboOverlayElement) {
    state.turboOverlayElement = el("div", {
     className: "youtubetempo-turbo-overlay"
    });
    const textSpan = el("span", {
     className: "youtubetempo-turbo-text"
    }, [ document.createTextNode(""), createSpeedUnit() ]);
    state.turboOverlayElement.append(...createBadgeParts(), textSpan);
    state.playerContainer.appendChild(state.turboOverlayElement);
   }
   if (state.turboOverlayElement && !state.turboOverlayElement.isConnected && state.playerContainer) {
    state.playerContainer.appendChild(state.turboOverlayElement);
   }
   if (state.turboOverlayElement) {
    const digits = state.turboOverlayElement.querySelector(".youtubetempo-turbo-text")?.firstChild;
    if (digits) {
     digits.textContent = `${Number(speed).toFixed(2)} `;
    }
    state.turboOverlayElement.style.display = "flex";
   }
   if (isShortsPage()) {
    document.documentElement.classList.add("ytt-turbo-active");
   }
   notifyTurboActivity(true);
   showWarp();
   buildPressure();
  }

  function buildPressure() {
   const overlay = state.turboOverlayElement;
   if (!overlay || pressureScope || !turboDirective.enabled || !interfaceConfig.isTurboPressureEnabled || isMotionOff()) {
    return;
   }
   overlay.classList.add(PRESSURE_CLASS);
   pressureStartedAt = performance.now();
   armPressureInterval(overlay);
  }

  function showWarp() {
   if (state.playerContainer && turboDirective.warpEnabled && interfaceConfig.isTurboEffectEnabled && !isMotionOff() && !state.playerContainer.querySelector(".youtubetempo-warp")) {
    state.playerContainer.appendChild(el("div", {
     className: "youtubetempo-warp"
    }));
   }
  }

  function hideTurboOverlay() {
   if (pressureScope) {
    pressureScope.dispose();
    pressureScope = null;
   }
   document.documentElement.classList.remove("ytt-turbo-active");
   state.turboOverlayElement?.classList.remove(PRESSURE_CLASS);
   state.playerContainer?.querySelector(".youtubetempo-warp")?.remove();
   if (state.turboOverlayElement) {
    state.turboOverlayElement.style.display = "none";
   }
   notifyTurboActivity(false);
  }

  const DOM_WORKLOAD_IDS = {
   SPA_OBSERVER: "dom:spa-observer",
   VIDEO_OBSERVER: "dom:video-observer",
   ELEMENT_WAIT: "dom:element-wait",
   CONTROLS_WATCHDOG: "dom:controls-watchdog",
   SELECTOR_HEALTH: "dom:diagnostics-selector-health",
   AMBIENT_LOOP: "ui:ambient-loop",
   TURBO_PRESSURE: "ui:turbo-pressure",
   LIVE_REWIND_WATCHER: "feature:live-rewind-watcher",
   PODCAST_QUALITY_ENFORCER: "feature:podcast-quality-enforcer"
  };

  const isGrantRunnable = grant => grant.decision.state !== "disabled" && grant.decision.state !== "deferred";

  const DOM_WORKLOADS = [ {
   descriptor: {
    id: DOM_WORKLOAD_IDS.SPA_OBSERVER,
    category: "observer",
    priority: "core",
    budgets: {
     observer: "low",
     dom: "low",
     cpu: "low"
    },
    schedule: {
     kind: "observer",
     baseIntervalMs: TIMINGS.DOM_PROBE_THROTTLE,
     minIntervalMs: 50,
     maxIntervalMs: 1e3,
     suspendWhenHidden: false
    }
   }
  }, {
   descriptor: {
    id: DOM_WORKLOAD_IDS.VIDEO_OBSERVER,
    category: "observer",
    priority: "core",
    budgets: {
     observer: "low",
     dom: "low",
     cpu: "low"
    },
    schedule: {
     kind: "observer",
     baseIntervalMs: 50,
     minIntervalMs: 16,
     maxIntervalMs: 500,
     suspendWhenHidden: false
    }
   }
  }, {
   descriptor: {
    id: DOM_WORKLOAD_IDS.ELEMENT_WAIT,
    category: "dom",
    priority: "core",
    active: false,
    budgets: {
     observer: "low",
     dom: "low"
    },
    schedule: {
     kind: "observer",
     baseIntervalMs: TIMINGS.DOM_PROBE_THROTTLE,
     minIntervalMs: 50,
     maxIntervalMs: 1e3,
     suspendWhenHidden: false
    }
   },
   subscribeActivity: subscribeDomWaitActivity,
   applyGrant: grant => applyDomWaitThrottleMs(grant.effectiveIntervalMs ?? TIMINGS.DOM_PROBE_THROTTLE),
   reset: () => applyDomWaitThrottleMs(TIMINGS.DOM_PROBE_THROTTLE)
  }, {
   descriptor: {
    id: DOM_WORKLOAD_IDS.CONTROLS_WATCHDOG,
    category: "dom",
    priority: "standard",
    budgets: {
     dom: "low",
     cpu: "minimal"
    },
    schedule: {
     kind: "periodic",
     baseIntervalMs: TIMINGS.CONTROLS_WATCH,
     minIntervalMs: 1e3,
     maxIntervalMs: 15e3,
     suspendWhenHidden: true
    }
   }
  }, {
   descriptor: {
    id: DOM_WORKLOAD_IDS.SELECTOR_HEALTH,
    category: "telemetry",
    priority: "background",
    active: false,
    budgets: {
     telemetry: "low",
     dom: "low"
    },
    schedule: {
     kind: "background-idle",
     baseIntervalMs: 0,
     suspendWhenHidden: true
    },
    degradationLadder: [ {
     targetState: "deferred",
     costReductionRatio: 1,
     reason: "diagnostics-deferred"
    } ]
   }
  }, {
   descriptor: {
    id: DOM_WORKLOAD_IDS.AMBIENT_LOOP,
    category: "ui",
    priority: "standard",
    budgets: {
     ui: "low",
     cpu: "minimal"
    },
    schedule: {
     kind: "periodic",
     baseIntervalMs: TIMINGS.AMBIENT_TICK,
     minIntervalMs: 500,
     maxIntervalMs: 1e4,
     suspendWhenHidden: false
    }
   }
  }, {
   descriptor: {
    id: DOM_WORKLOAD_IDS.TURBO_PRESSURE,
    category: "ui",
    priority: "enhancement",
    active: false,
    budgets: {
     ui: "medium",
     cpu: "low"
    },
    tags: [ "motion-sensitive" ],
    defaultParameters: {
     warpEnabled: true
    },
    schedule: {
     kind: "periodic",
     baseIntervalMs: TIMINGS.TURBO_PRESSURE_STEP,
     minIntervalMs: 250,
     maxIntervalMs: 2e3,
     suspendWhenHidden: true
    },
    degradationLadder: [ {
     targetState: "disabled",
     costReductionRatio: 1,
     parameters: {
      warpEnabled: false
     },
     reason: "pressure-constrained"
    } ]
   },
   subscribeActivity: subscribeTurboFeedbackActivity,
   applyGrant: grant => {
    const runnable = isGrantRunnable(grant);
    applyTurboFeedbackDirective({
     enabled: runnable,
     intervalMs: grant.effectiveIntervalMs ?? TIMINGS.TURBO_PRESSURE_STEP,
     warpEnabled: runnable && grant.parameters.warpEnabled !== false,
     reducedMotion: grant.parameters.reducedMotion === true
    });
   },
   reset: () => applyTurboFeedbackDirective(DEFAULT_TURBO_FEEDBACK_DIRECTIVE)
  }, {
   descriptor: {
    id: DOM_WORKLOAD_IDS.LIVE_REWIND_WATCHER,
    category: "background",
    priority: "standard",
    active: false,
    budgets: {
     background: "low",
     cpu: "minimal"
    },
    schedule: {
     kind: "periodic",
     baseIntervalMs: 2e3,
     minIntervalMs: 1e3,
     maxIntervalMs: 15e3,
     suspendWhenHidden: false
    }
   },
   subscribeActivity: subscribeLiveRewindActivity,
   applyGrant: grant => applyLiveRewindDirective({
    enabled: isGrantRunnable(grant),
    pollIntervalMs: grant.effectiveIntervalMs ?? DEFAULT_LIVE_REWIND_DIRECTIVE.pollIntervalMs
   }),
   reset: () => applyLiveRewindDirective(DEFAULT_LIVE_REWIND_DIRECTIVE)
  }, {
   descriptor: {
    id: DOM_WORKLOAD_IDS.PODCAST_QUALITY_ENFORCER,
    category: "background",
    priority: "standard",
    active: false,
    budgets: {
     background: "low",
     cpu: "minimal"
    },
    schedule: {
     kind: "periodic",
     baseIntervalMs: 3e3,
     minIntervalMs: 1500,
     maxIntervalMs: 2e4,
     suspendWhenHidden: false
    }
   },
   getInitialActive: () => PodcastManager.isActive,
   subscribeActivity: subscribePodcastActivity,
   applyGrant: grant => applyPodcastDirective({
    enabled: isGrantRunnable(grant),
    qualityEnforceIntervalMs: grant.effectiveIntervalMs ?? DEFAULT_PODCAST_DIRECTIVE.qualityEnforceIntervalMs
   }),
   reset: () => applyPodcastDirective(DEFAULT_PODCAST_DIRECTIVE)
  } ];

  class DomGovernanceController {
   platform;
   handles=new Map;
   leases=new Set;
   dispatchers=new Set;
   deferredCancels=new Set;
   unsubscribers=[];
   disposed=false;
   constructor(platform) {
    this.platform = platform;
    this.platform.batch(() => {
     for (const binding of DOM_WORKLOADS) {
      const {descriptor, getInitialActive, subscribeActivity, applyGrant} = binding;
      const initialActive = getInitialActive ? getInitialActive() : descriptor.active;
      const handle = this.platform.registerWorkload(initialActive !== void 0 ? {
       ...descriptor,
       active: initialActive
      } : descriptor, applyGrant ? grant => {
       if (!this.disposed) applyGrant(grant);
      } : void 0);
      this.handles.set(descriptor.id, handle);
      if (subscribeActivity) {
       this.unsubscribers.push(subscribeActivity(active => {
        if (!this.disposed) handle.setActive(active);
       }));
      }
     }
    });
   }
   scheduleControlsWatchdog(task) {
    return this.trackLease(this.platform.schedulePeriodic(DOM_WORKLOAD_IDS.CONTROLS_WATCHDOG, task));
   }
   scheduleAmbientLoop(task) {
    return this.trackLease(this.platform.schedulePeriodic(DOM_WORKLOAD_IDS.AMBIENT_LOOP, task));
   }
   scheduleSelectorHealthCheck(task) {
    if (this.disposed) {
     return () => void 0;
    }
    const selectorHandle = this.handles.get(DOM_WORKLOAD_IDS.SELECTOR_HEALTH);
    selectorHandle?.setActive(true);
    const grant = this.platform.getGrant(DOM_WORKLOAD_IDS.SELECTOR_HEALTH);
    if (grant?.decision.state === "disabled") {
     if (this.deferredCancels.size === 0) {
      selectorHandle?.setActive(false);
     }
     return () => void 0;
    }
    if (grant?.decision.state === "deferred") {
     let completed = false;
     let settled = false;
     let cancel = () => void 0;
     const wrappedCancel = () => {
      if (settled) return;
      settled = true;
      this.deferredCancels.delete(wrappedCancel);
      cancel();
      if (this.deferredCancels.size === 0) {
       selectorHandle?.setActive(false);
      }
     };
     cancel = this.platform.enqueueDeferred(DOM_WORKLOAD_IDS.SELECTOR_HEALTH, () => {
      if (settled) return;
      settled = true;
      completed = true;
      this.deferredCancels.delete(wrappedCancel);
      try {
       if (!this.disposed) {
        task();
       }
      } finally {
       if (this.deferredCancels.size === 0) {
        selectorHandle?.setActive(false);
       }
      }
     });
     if (!completed && !settled) {
      this.deferredCancels.add(wrappedCancel);
     }
     return wrappedCancel;
    }
    const start = typeof performance !== "undefined" ? performance.now() : Date.now();
    try {
     task();
    } finally {
     const durationMs = Math.max(0, (typeof performance !== "undefined" ? performance.now() : Date.now()) - start);
     selectorHandle?.reportLoad({
      durationMs
     });
     if (this.deferredCancels.size === 0) {
      selectorHandle?.setActive(false);
     }
    }
    return () => void 0;
   }
   createSpaProbeDispatcher(callback) {
    return this.trackDispatcher(this.platform.createThrottledDispatcher(DOM_WORKLOAD_IDS.SPA_OBSERVER, callback, TIMINGS.DOM_PROBE_THROTTLE));
   }
   createVideoRefreshDispatcher(callback) {
    return this.trackDispatcher(this.platform.createThrottledDispatcher(DOM_WORKLOAD_IDS.VIDEO_OBSERVER, callback, 50));
   }
   createTimeUpdateDispatcher(callback) {
    return this.trackDispatcher(this.platform.createThrottledDispatcher(DOM_WORKLOAD_IDS.AMBIENT_LOOP, callback, TIMINGS.AMBIENT_TICK));
   }
   trackLease(raw) {
    const tracked = {
     ...raw,
     dispose: () => {
      this.leases.delete(tracked);
      raw.dispose();
     }
    };
    this.leases.add(tracked);
    return tracked;
   }
   trackDispatcher(raw) {
    const tracked = {
     ...raw,
     dispose: () => {
      this.dispatchers.delete(tracked);
      raw.dispose();
     }
    };
    this.dispatchers.add(tracked);
    return tracked;
   }
   dispose(options = {}) {
    if (this.disposed) return;
    this.disposed = true;
    for (const unsub of this.unsubscribers) {
     unsub();
    }
    this.unsubscribers.length = 0;
    for (const lease of [ ...this.leases ]) {
     lease.dispose();
    }
    this.leases.clear();
    for (const dispatcher of [ ...this.dispatchers ]) {
     dispatcher.dispose();
    }
    this.dispatchers.clear();
    for (const cancel of [ ...this.deferredCancels ]) {
     cancel();
    }
    this.deferredCancels.clear();
    this.platform.batch(() => {
     for (const handle of this.handles.values()) {
      handle.dispose();
     }
     this.handles.clear();
    });
    if (options.resetCapabilities !== false) {
     for (const binding of DOM_WORKLOADS) {
      binding.reset?.();
     }
    }
   }
  }

  let activeRuntime = null;

  let activeClock = () => Date.now();

  let stopSpeedSubscription = null;

  function startRuntimeGovernance(options = {}) {
   stopRuntimeGovernance({
    resetCapabilities: false
   });
   const clock = options.now ?? (() => Date.now());
   activeClock = clock;
   const platform = createResourceGovernancePlatform(options);
   let audioController;
   let domController;
   platform.batch(() => {
    platform.registerSignalProvider(createHardwareSignalProvider(clock));
    platform.registerSignalProvider(createLongTaskSignalProvider({
     now: clock
    }));
    platform.registerSignalProvider(createMemorySignalProvider({
     pollIntervalMs: 1e4,
     now: clock
    }));
    platform.registerSignalProvider(createReducedMotionSignalProvider(clock));
    if (typeof document !== "undefined") {
     platform.ingestSignal({
      name: "documentHidden",
      value: isDocumentHidden(),
      confidence: 1,
      timestamp: clock(),
      source: "runtime-governance:init"
     });
    }
    platform.ingestSignal({
     name: "playbackRate",
     value: getEffectiveSpeed(),
     confidence: 1,
     timestamp: clock(),
     source: "speed-authority:init"
    });
    stopSpeedSubscription = subscribeSpeedAuthority(speed => {
     platform.ingestSignal({
      name: "playbackRate",
      value: speed,
      confidence: 1,
      timestamp: clock(),
      source: "speed-authority"
     });
    });
    audioController = new AudioGovernanceController(platform);
    domController = new DomGovernanceController(platform);
    platform.start();
   });
   activeRuntime = {
    platform,
    audioController,
    domController
   };
   return activeRuntime;
  }

  function stopRuntimeGovernance(options = {}) {
   stopSpeedSubscription?.();
   stopSpeedSubscription = null;
   if (!activeRuntime) return;
   const {platform, audioController, domController} = activeRuntime;
   activeRuntime = null;
   platform.batch(() => {
    audioController.dispose(options);
    domController.dispose(options);
    platform.dispose();
   });
  }

  function getDomGovernanceController() {
   return activeRuntime?.domController ?? null;
  }

  function reportDocumentVisibility(hidden) {
   activeRuntime?.platform.ingestSignal({
    name: "documentHidden",
    value: hidden,
    confidence: 1,
    timestamp: activeClock(),
    source: "document.visibilitychange"
   });
  }

  function getGovernanceDiagnostics() {
   return activeRuntime?.platform.getDiagnosticsSnapshot() ?? null;
  }

  function setRowVisibility(row, visible) {
   if (!row) {
    return;
   }
   row.hidden = !visible;
   row.setAttribute("aria-hidden", String(!visible));
   row.style.display = visible ? "flex" : "none";
   if (!visible) {
    const {activeTarget, pendingTarget} = TooltipManager;
    if (activeTarget && row.contains(activeTarget)) {
     TooltipManager.hide();
    } else if (pendingTarget && row.contains(pendingTarget)) {
     TooltipManager.cancelPendingShow();
    }
   }
  }

  const FALLBACK_PERCENT = "0.00%";

  function setSliderProgress(input) {
   input.style.setProperty("--progress", computeSliderProgress(input));
  }

  function computeSliderProgress(input) {
   const min = parseFloat(input.min);
   const max = parseFloat(input.max);
   const value = parseFloat(input.value);
   if (!Number.isFinite(min) || !Number.isFinite(max) || !Number.isFinite(value) || max <= min) {
    return FALLBACK_PERCENT;
   }
   const ratio = Math.min(Math.max((value - min) / (max - min), 0), 1);
   return `${(ratio * 100).toFixed(2)}%`;
  }

  function resolveIconGridValue(options, currentValue, emptyValue) {
   if (emptyValue !== void 0 && currentValue === emptyValue) {
    return emptyValue;
   }
   return options.some(opt => opt.value === currentValue) ? currentValue : emptyValue ?? options[0]?.value ?? currentValue;
  }

  function syncIconGridSelection(container, activeValue) {
   const gridItems = Array.from(container.querySelectorAll(".youtubetempo-grid-item"));
   let hasMatch = false;
   gridItems.forEach(gridItem => {
    const isActive = gridItem.getAttribute("data-value") === activeValue;
    if (isActive) {
     hasMatch = true;
    }
    gridItem.classList.toggle("active", isActive);
    gridItem.setAttribute("aria-checked", String(isActive));
    gridItem.setAttribute("tabindex", isActive ? "0" : "-1");
   });
   if (!hasMatch && gridItems[0]) {
    gridItems[0].setAttribute("tabindex", "0");
   }
  }

  function createIconGrid(options, currentValue, onChange, columns = 3, emptyValue) {
   const grid = document.createElement("div");
   grid.className = "youtubetempo-icon-grid";
   grid.style.gridTemplateColumns = `repeat(${columns}, minmax(0, 1fr))`;
   grid.setAttribute("role", "radiogroup");
   const activeValue = resolveIconGridValue(options, currentValue, emptyValue);
   const hasActiveMatch = options.some(opt => opt.value === activeValue);
   const items = [];
   const selectIndex = (targetIdx, allowToggle) => {
    const targetOption = options[targetIdx];
    const targetItem = items[targetIdx];
    if (!targetOption || !targetItem) return;
    const nextValue = allowToggle && emptyValue !== void 0 && targetItem.classList.contains("active") ? emptyValue : targetOption.value;
    syncIconGridSelection(grid, nextValue);
    if (onChange) {
     onChange(nextValue);
    }
   };
   options.forEach((opt, index) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "youtubetempo-grid-item";
    const isActive = opt.value === activeValue;
    if (isActive) {
     item.classList.add("active");
    }
    item.setAttribute("data-value", opt.value);
    item.setAttribute("role", "radio");
    item.setAttribute("aria-label", opt.tooltip || opt.label);
    item.setAttribute("aria-checked", String(isActive));
    item.setAttribute("tabindex", isActive || !hasActiveMatch && index === 0 ? "0" : "-1");
    if (opt.tooltip) {
     item.setAttribute("title", opt.tooltip);
    }
    const iconContainer = document.createElement("div");
    iconContainer.className = "youtubetempo-grid-icon-wrapper";
    iconContainer.innerHTML = trustedHTML(sanitizeHTML(opt.icon));
    item.appendChild(iconContainer);
    const label = document.createElement("div");
    label.className = "youtubetempo-grid-item-label";
    label.textContent = opt.label;
    item.appendChild(label);
    item.addEventListener("click", () => selectIndex(index, true));
    item.addEventListener("keydown", event => {
     let targetIdx = null;
     if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      targetIdx = (index + 1) % items.length;
     } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      targetIdx = (index - 1 + items.length) % items.length;
     } else if (event.key === "Home") {
      targetIdx = 0;
     } else if (event.key === "End") {
      targetIdx = items.length - 1;
     }
     if (targetIdx !== null) {
      event.preventDefault();
      event.stopPropagation();
      items[targetIdx]?.focus();
      selectIndex(targetIdx, false);
     }
    });
    items.push(item);
    grid.appendChild(item);
   });
   return grid;
  }

  function setRowDisabled(row, disabled) {
   row.classList.toggle("youtubetempo-row-disabled", disabled);
   if (disabled) {
    row.setAttribute("aria-disabled", "true");
   } else {
    row.removeAttribute("aria-disabled");
   }
   row.querySelectorAll("input").forEach(input => {
    input.disabled = disabled;
   });
   row.querySelectorAll("button").forEach(button => {
    button.disabled = disabled;
   });
  }

  const SPEED_KEYS = new Set([ "speedStep", "minSpeed", "maxSpeed", "turboSpeed", "fixedDefaultSpeedValue", "smartReviewSpeed", "silenceSkipSpeed" ]);

  function fieldDecimals(configKey, step) {
   if (SPEED_KEYS.has(configKey)) {
    return 2;
   }
   const text = String(step);
   const dot = text.indexOf(".");
   return dot < 0 ? 0 : Math.min(2, text.length - dot - 1);
  }

  function parseFieldValue(text) {
   return parseFloat(text.trim().replace(",", "."));
  }

  function formatFieldValue(value, decimals) {
   return Number.isFinite(value) ? value.toFixed(decimals) : "";
  }

  function setFieldValue(input, value) {
   input.value = formatFieldValue(value, Number(input.dataset.decimals ?? 2));
  }

  function numberFieldAttributes(configKey, value, min, max, step) {
   const decimals = fieldDecimals(configKey, step);
   return {
    type: "text",
    inputMode: "decimal",
    autocomplete: "off",
    spellcheck: false,
    value: formatFieldValue(value, decimals),
    min,
    max,
    step,
    "data-decimals": String(decimals)
   };
  }

  function liveFieldBounds(input, fallbackMin, fallbackMax) {
   const min = parseFloat(input.getAttribute("min") ?? "");
   const max = parseFloat(input.getAttribute("max") ?? "");
   return {
    min: Number.isFinite(min) ? min : fallbackMin,
    max: Number.isFinite(max) ? max : fallbackMax
   };
  }

  function attachArrowStepping(input) {
   input.addEventListener("keydown", event => {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") {
     return;
    }
    event.preventDefault();
    const current = parseFieldValue(input.value);
    const size = parseFloat(input.getAttribute("step") ?? "1") || 1;
    const min = parseFloat(input.getAttribute("min") ?? "-Infinity");
    const max = parseFloat(input.getAttribute("max") ?? "Infinity");
    const next = (Number.isFinite(current) ? current : min) + (event.key === "ArrowUp" ? size : -size);
    setFieldValue(input, Math.min(max, Math.max(min, Math.round(next * 100) / 100)));
    input.dispatchEvent(new Event("change"));
   });
  }

  function resolveStoredPresetStrength(presetId) {
   const raw = Storage.load(getEqPresetStrengthStorageKey(presetId), null);
   if (typeof raw === "number" && Number.isFinite(raw)) {
    return Math.max(0, Math.min(200, raw));
   }
   return DEFAULTS.EQ_STRENGTH;
  }

  function createEqSection(renderer) {
   return renderer.createCollapsibleGroup(t("SETTINGS.SECTIONS.EQUALIZER"), "audio_eq", [ ...(() => {
    const eqOptions = [ {
     value: "speech",
     label: t("SETTINGS.LABELS.EQ.SPEECH"),
     icon: ICONS.group_vocal,
     tooltip: t("SETTINGS.DESCRIPTIONS.EQ_TOOLTIPS.SPEECH")
    }, {
     value: "bass_boost",
     label: t("SETTINGS.LABELS.EQ.BASS"),
     icon: ICONS.eq_bass,
     tooltip: t("SETTINGS.DESCRIPTIONS.EQ_TOOLTIPS.BASS")
    }, {
     value: "ultra_bass",
     label: t("SETTINGS.LABELS.EQ.ULTRA_BASS"),
     icon: ICONS.eq_ultra_bass,
     tooltip: t("SETTINGS.DESCRIPTIONS.EQ_ULTRA_BASS")
    }, {
     value: "treble_boost",
     label: t("SETTINGS.LABELS.EQ.TREBLE"),
     icon: ICONS.eq_treble,
     tooltip: t("SETTINGS.DESCRIPTIONS.EQ_TOOLTIPS.TREBLE")
    }, {
     value: "electronic",
     label: t("SETTINGS.LABELS.EQ.ELECTRONIC"),
     icon: ICONS.eq_electronic,
     tooltip: t("SETTINGS.DESCRIPTIONS.EQ_TOOLTIPS.ELECTRONIC")
    }, {
     value: "rock",
     label: t("SETTINGS.LABELS.EQ.ROCK"),
     icon: ICONS.eq_rock,
     tooltip: t("SETTINGS.DESCRIPTIONS.EQ_TOOLTIPS.ROCK")
    }, {
     value: "classical",
     label: t("SETTINGS.LABELS.EQ.CLASSICAL"),
     icon: ICONS.eq_classical,
     tooltip: t("SETTINGS.DESCRIPTIONS.EQ_TOOLTIPS.CLASSICAL")
    }, {
     value: "vocal",
     label: t("SETTINGS.LABELS.EQ.VOCAL"),
     icon: ICONS.eq_vocal,
     tooltip: t("SETTINGS.DESCRIPTIONS.EQ_TOOLTIPS.VOCAL")
    }, {
     value: "soft",
     label: t("SETTINGS.LABELS.EQ.SOFT"),
     icon: ICONS.eq_soft,
     tooltip: t("SETTINGS.DESCRIPTIONS.EQ_TOOLTIPS.SOFT")
    }, {
     value: "night",
     label: t("SETTINGS.LABELS.EQ.NIGHT"),
     icon: ICONS.night_mode,
     tooltip: t("SETTINGS.DESCRIPTIONS.EQ_NIGHT")
    }, {
     value: "podcast",
     label: t("SETTINGS.LABELS.EQ.PODCAST"),
     icon: ICONS.eq_podcast,
     tooltip: t("SETTINGS.DESCRIPTIONS.EQ_TOOLTIPS.PODCAST")
    }, {
     value: "cinema",
     label: t("SETTINGS.LABELS.EQ.CINEMA"),
     icon: ICONS.eq_cinema,
     tooltip: t("SETTINGS.DESCRIPTIONS.EQ_TOOLTIPS.CINEMA")
    } ];
    const eqPreset = resolveIconGridValue(eqOptions, audioConfig.eqPreset, "flat");
    if (eqPreset !== audioConfig.eqPreset) {
     audioConfig.eqPreset = eqPreset;
    }
    audioConfig.isVocalClarityEnabled = eqPreset === "speech";
    if (eqPreset !== "flat" && eqPreset !== "speech") {
     const rawPerPreset = Storage.load(getEqPresetStrengthStorageKey(eqPreset), null);
     if (typeof rawPerPreset === "number" && Number.isFinite(rawPerPreset)) {
      const clamped = Math.max(0, Math.min(200, rawPerPreset));
      audioConfig.eqStrength = clamped;
      Storage.saveConfigValue("eqStrength", clamped);
     }
    }
    const speechStrengthRow = renderer.createSliderRow(t("SETTINGS.LABELS.VOCAL_CLARITY_STRENGTH"), CONFIG.storageKeys.vocalClarityStrength, "vocalClarityStrength", NUMERIC_SETTING_SPECS.vocalClarityStrength.min, NUMERIC_SETTING_SPECS.vocalClarityStrength.max, NUMERIC_SETTING_SPECS.vocalClarityStrength.step, DEFAULTS.VOCAL_CLARITY_STRENGTH, t("SETTINGS.DESCRIPTIONS.VOCAL_STRENGTH_DESC"), () => VocalClarity.updateAudioParams());
    speechStrengthRow.id = "youtubetempo-row-vocalClarityStrength";
    const eqStrengthRow = renderer.createSliderRow(t("SETTINGS.LABELS.EQ_STRENGTH"), CONFIG.storageKeys.eqStrength, "eqStrength", NUMERIC_SETTING_SPECS.eqStrength.min, NUMERIC_SETTING_SPECS.eqStrength.max, NUMERIC_SETTING_SPECS.eqStrength.step, DEFAULTS.EQ_STRENGTH, t("SETTINGS.DESCRIPTIONS.EQ_STRENGTH"), () => {
     VocalClarity.updateAudioParams();
    }, val => {
     if (audioConfig.eqPreset && audioConfig.eqPreset !== "flat" && audioConfig.eqPreset !== "speech") {
      Storage.save(getEqPresetStrengthStorageKey(audioConfig.eqPreset), val);
     }
    });
    eqStrengthRow.id = "youtubetempo-row-eqStrength";
    const speedAdaptiveRow = renderer.createToggleRow(t("SETTINGS.LABELS.SPEED_ADAPTIVE_CLARITY"), CONFIG.storageKeys.isSpeedAdaptiveClarityEnabled, "isSpeedAdaptiveClarityEnabled", t("SETTINGS.DESCRIPTIONS.SPEED_ADAPTIVE_CLARITY"), () => {
     setTrackedAudioPlaybackRate(state.currentVideoElement?.playbackRate ?? getTrackedAudioPlaybackRate());
     VocalClarity.checkState();
    });
    speedAdaptiveRow.id = "youtubetempo-row-speedAdaptiveClarity";
    const syncStrengthRows = presetId => {
     const isSpeech = presetId === "speech";
     const isFlat = presetId === "flat";
     setRowVisibility(speechStrengthRow, isSpeech);
     setRowDisabled(speechStrengthRow, !isSpeech);
     setRowVisibility(eqStrengthRow, !isSpeech);
     setRowDisabled(eqStrengthRow, isFlat || isSpeech);
    };
    syncStrengthRows(eqPreset);
    const eqGrid = renderer.createIconGrid(eqOptions, eqPreset, val => {
     const isSpeech = val === "speech";
     audioConfig.eqPreset = val;
     audioConfig.isVocalClarityEnabled = isSpeech;
     Storage.saveConfigValues("eqPreset", "isVocalClarityEnabled");
     if (val !== "flat" && !isSpeech) {
      const nextStrength = resolveStoredPresetStrength(val);
      audioConfig.eqStrength = nextStrength;
      Storage.saveConfigValue("eqStrength", nextStrength);
      const slider = eqStrengthRow.querySelector('input[type="range"]');
      const numberInput = eqStrengthRow.querySelector(".youtubetempo-settings-input");
      if (slider) {
       slider.value = String(nextStrength);
       setSliderProgress(slider);
      }
      if (numberInput) {
       setFieldValue(numberInput, nextStrength);
      }
     }
     syncStrengthRows(val);
     VocalClarity.checkState();
    }, 4, "flat");
    const eqResetRow = document.createElement("div");
    eqResetRow.className = "youtubetempo-spatial-reset-row";
    const eqResetButton = document.createElement("button");
    eqResetButton.type = "button";
    eqResetButton.id = "youtubetempo-eq-reset-btn";
    eqResetButton.className = "youtubetempo-spatial-reset-btn";
    eqResetButton.title = t("SETTINGS.DESCRIPTIONS.EQ_RESET");
    const eqResetIcon = document.createElement("span");
    eqResetIcon.className = "youtubetempo-spatial-reset-icon";
    eqResetIcon.innerHTML = trustedHTML(sanitizeHTML(ICONS.settingsResetIcon));
    const eqResetLabel = document.createElement("span");
    eqResetLabel.className = "youtubetempo-spatial-reset-label";
    eqResetLabel.textContent = t("SETTINGS.LABELS.EQ_RESET");
    eqResetButton.append(eqResetIcon, eqResetLabel);
    eqResetButton.addEventListener("click", () => {
     audioConfig.eqPreset = "flat";
     audioConfig.eqStrength = DEFAULTS.EQ_STRENGTH;
     audioConfig.isVocalClarityEnabled = DEFAULTS.VOCAL_CLARITY;
     audioConfig.vocalClarityStrength = DEFAULTS.VOCAL_CLARITY_STRENGTH;
     audioConfig.isSpeedAdaptiveClarityEnabled = DEFAULTS.SPEED_ADAPTIVE_CLARITY;
     interfaceConfig.isNightModeEnabled = false;
     Storage.saveConfigValues("eqPreset", "eqStrength", "isVocalClarityEnabled", "vocalClarityStrength", "isSpeedAdaptiveClarityEnabled", "isNightModeEnabled");
     EQ_PRESETS.forEach(preset => {
      Storage.save(getEqPresetStrengthStorageKey(preset.id), DEFAULTS.EQ_STRENGTH);
     });
     syncIconGridSelection(eqGrid, "flat");
     const slider = eqStrengthRow.querySelector('input[type="range"]');
     const numberInput = eqStrengthRow.querySelector(".youtubetempo-settings-input");
     if (slider) {
      slider.value = String(DEFAULTS.EQ_STRENGTH);
      setSliderProgress(slider);
     }
     if (numberInput) {
      setFieldValue(numberInput, DEFAULTS.EQ_STRENGTH);
     }
     const speechSlider = speechStrengthRow.querySelector('input[type="range"]');
     const speechNumberInput = speechStrengthRow.querySelector(".youtubetempo-settings-input");
     if (speechSlider) {
      speechSlider.value = String(DEFAULTS.VOCAL_CLARITY_STRENGTH);
      setSliderProgress(speechSlider);
     }
     if (speechNumberInput) {
      setFieldValue(speechNumberInput, DEFAULTS.VOCAL_CLARITY_STRENGTH);
     }
     const adaptiveToggle = speedAdaptiveRow.querySelector('input[type="checkbox"]');
     if (adaptiveToggle) {
      adaptiveToggle.checked = DEFAULTS.SPEED_ADAPTIVE_CLARITY;
     }
     syncStrengthRows("flat");
     VocalClarity.checkState();
     updateToolbarIndicators();
     ErrorHandler.showNotification(`${t("SETTINGS.SECTIONS.EQUALIZER")} Reset`);
    });
    eqResetRow.appendChild(eqResetButton);
    return [ eqGrid, speechStrengthRow, eqStrengthRow, speedAdaptiveRow, eqResetRow ];
   })() ], true);
  }

  function createResetButton(onClick, title = "Reset to default") {
   return el("button", {
    className: "youtubetempo-settings-reset-btn",
    html: ICONS.settingsResetIcon,
    title,
    type: "button",
    onclick: onClick
   });
  }

  function createInputWrapper(children) {
   return el("div", {
    className: "youtubetempo-settings-input-wrapper"
   }, children);
  }

  function createSettingsRowShell(labelText, control, options) {
   const labelAttributes = {
    className: "youtubetempo-settings-label"
   };
   if (options?.inputId) {
    labelAttributes.for = options.inputId;
   }
   if (options?.labelStyle) {
    labelAttributes.style = options.labelStyle;
   }
   return el("div", {
    className: "youtubetempo-settings-row",
    title: options?.description ?? void 0
   }, [ el("label", labelAttributes, labelText), control ]);
  }

  const STORAGE_MISS = Symbol("bound-config-storage-miss");

  function loadBoundConfigValue(configKey, options) {
   const {storageKey: storageKey2, defaultValue, fallbackValue, accepts} = options;
   const current = configKey ? readConfigField(configKey) : void 0;
   const effectiveDefault = !storageKey2 && fallbackValue !== void 0 ? fallbackValue : defaultValue;
   const rawStored = storageKey2 ? Storage.load(storageKey2, STORAGE_MISS) : STORAGE_MISS;
   const schemaDefault = configKey ? getUserConfigStorageField(configKey)?.defaultValue : void 0;
   const raw = !storageKey2 ? current ?? effectiveDefault : rawStored !== STORAGE_MISS ? rawStored : current !== void 0 && schemaDefault !== void 0 && current !== schemaDefault ? current : effectiveDefault;
   const usable = isUsableStoredValue(raw, effectiveDefault, accepts ? void 0 : configKey ?? void 0) && (!accepts || accepts(raw));
   const repaired = usable ? clampStoredNumericValue(configKey ?? void 0, raw) : effectiveDefault;
   if (configKey && repaired !== void 0) {
    writeConfigField(configKey, repaired);
   }
   return repaired;
  }

  function resolveSchemaBinding(configKey, storageKey2, defaultValue, fallbackValue) {
   if (isUserConfigRuntimeOnlyKey(configKey)) {
    return {
     defaultValue: defaultValue ?? fallbackValue,
     storageKey: null
    };
   }
   const field2 = getUserConfigStorageField(configKey);
   return {
    storageKey: storageKey2 ?? field2?.storageKey ?? null,
    defaultValue: defaultValue ?? field2?.defaultValue ?? fallbackValue
   };
  }

  const FEATURE_ICONS = HELP_FEATURE_ICONS;

  const SHORTCUTS_SECTION_ID = "shortcuts";

  const DIAGNOSTICS_SECTION_ID = "diagnostics";

  const OVERVIEW_SECTION_ID = "overview";

  function icon(name, className, tone) {
   const chip2 = el("span", {
    className,
    html: ICONS[name],
    "aria-hidden": "true"
   });
   if (tone) {
    chip2.dataset.tone = tone;
   }
   return chip2;
  }

  function sectionHeading(title) {
   return el("h3", {
    className: "youtubetempo-help-heading"
   }, title);
  }

  function helpSection(id, children) {
   const section = el("section", {
    className: "youtubetempo-help-section"
   }, children);
   section.dataset.helpId = id;
   section.dataset.tone = HELP_SECTION_TONES[id];
   return section;
  }

  function barPart(visual, label) {
   return el("div", {
    className: "youtubetempo-help-bar-part"
   }, [ visual, el("span", {
    className: "youtubetempo-help-bar-label"
   }, label) ]);
  }

  function gestureCard(iconName, tone, title, description) {
   return el("div", {
    className: "youtubetempo-help-gesture"
   }, [ icon(iconName, "youtubetempo-help-chip", tone), el("strong", {}, title), el("span", {}, description) ]);
  }

  function buildOverviewSection() {
   return helpSection(OVERVIEW_SECTION_ID, [ sectionHeading(t("HELP.OVERVIEW.TITLE")), el("div", {
    className: "youtubetempo-help-bar"
   }, [ barPart(icon("slower", "youtubetempo-help-chip", "red"), t("HELP.OVERVIEW.SLOWER")), barPart(icon("reset", "youtubetempo-help-chip", "brand"), t("HELP.OVERVIEW.RESET")), barPart(icon("faster", "youtubetempo-help-chip", "green"), t("HELP.OVERVIEW.FASTER")), barPart(el("span", {
    className: "youtubetempo-help-readout"
   }, [ "1.00 ", createSpeedUnit() ]), t("HELP.OVERVIEW.READOUT")) ]), el("div", {
    className: "youtubetempo-help-scale"
   }, [ el("span", {
    className: "youtubetempo-help-scale-bar",
    "aria-hidden": "true"
   }), el("div", {
    className: "youtubetempo-help-scale-labels"
   }, [ el("span", {}, t("HELP.OVERVIEW.SCALE_SLOW")), el("span", {}, "1x"), el("span", {}, t("HELP.OVERVIEW.SCALE_FAST")) ]) ]), el("div", {
    className: "youtubetempo-help-gestures"
   }, [ gestureCard("lightning", "amber", t("HELP.OVERVIEW.HOLD_TITLE"), t("HELP.OVERVIEW.HOLD_DESC")), gestureCard("sliders", "brand", t("HELP.OVERVIEW.WHEEL_TITLE"), t("HELP.OVERVIEW.WHEEL_DESC")), gestureCard("gear", "green", t("HELP.OVERVIEW.MENU_TITLE"), t("HELP.OVERVIEW.MENU_DESC")) ]) ]);
  }

  function buildFeatureSections() {
   return getLocale().HELP.FEATURES.map(group => helpSection(group.tab, [ sectionHeading(group.tab), el("div", {
    className: "youtubetempo-help-cards"
   }, group.items.map(item => el("article", {
    className: "youtubetempo-help-card"
   }, [ icon(FEATURE_ICONS[item.name] ?? "settings", "youtubetempo-help-chip"), el("div", {
    className: "youtubetempo-help-card-text"
   }, [ el("strong", {}, item.name), el("span", {}, item.desc) ]) ]))) ]));
  }

  function keycaps(display) {
   const keys = display.length > 1 ? display.split(/\s*\+\s*(?=\S)/) : [ display ];
   return el("span", {
    className: "youtubetempo-help-keys"
   }, keys.map(key => el("kbd", {
    className: "youtubetempo-help-key"
   }, key)));
  }

  function buildShortcutSection() {
   const categories = ShortcutManager.getHelpByCategory();
   if (categories.length === 0) {
    return null;
   }
   return helpSection(SHORTCUTS_SECTION_ID, [ sectionHeading(t("HELP.NAV_SHORTCUTS")), ...categories.map(category => el("div", {
    className: "youtubetempo-help-shortcut-group"
   }, [ el("h4", {}, category.name), el("div", {
    className: "youtubetempo-help-shortcuts"
   }, category.shortcuts.map(shortcut => el("div", {
    className: "youtubetempo-help-shortcut"
   }, [ el("span", {}, shortcut.name), keycaps(shortcut.keyDisplay) ]))) ])) ]);
  }

  function buildDiagnosticsSection() {
   const diagnostics = getLocale().HELP.DIAGNOSTICS;
   return helpSection(DIAGNOSTICS_SECTION_ID, [ sectionHeading(diagnostics.TITLE), el("p", {
    className: "youtubetempo-help-intro"
   }, diagnostics.INTRO), el("div", {
    className: "youtubetempo-help-shortcuts"
   }, diagnostics.COMMANDS.map(entry => el("div", {
    className: "youtubetempo-help-shortcut"
   }, [ el("span", {}, `${entry.description} (${entry.availability})`), el("span", {
    className: "youtubetempo-help-keys"
   }, [ el("kbd", {
    className: "youtubetempo-help-key"
   }, entry.command) ]) ]))) ]);
  }

  function navEntry(id) {
   if (id === OVERVIEW_SECTION_ID) {
    return {
     label: t("HELP.NAV_OVERVIEW"),
     iconName: "monitorPlay"
    };
   }
   if (id === DIAGNOSTICS_SECTION_ID) {
    return {
     label: t("HELP.NAV_DIAGNOSTICS"),
     iconName: "toastInfo"
    };
   }
   if (id === SHORTCUTS_SECTION_ID) {
    return {
     label: t("HELP.NAV_SHORTCUTS"),
     iconName: "keyboard"
    };
   }
   return {
    label: id,
    iconName: HELP_TAB_ICONS[id] ?? "settings"
   };
  }

  function buildNav(sections, main) {
   const buttons = sections.map(section => {
    const {label, iconName} = navEntry(section.dataset.helpId ?? "");
    return el("button", {
     className: "youtubetempo-help-nav-btn",
     type: "button",
     "data-tone": HELP_SECTION_TONES[section.dataset.helpId ?? ""],
     onclick: () => section.scrollIntoView({
      block: "start"
     })
    }, [ el("span", {
     html: ICONS[iconName],
     "aria-hidden": "true"
    }), el("span", {}, label) ]);
   });
   const markCurrent = index => {
    buttons.forEach((button, i) => {
     if (i === index) {
      button.setAttribute("aria-current", "true");
     } else {
      button.removeAttribute("aria-current");
     }
    });
   };
   markCurrent(0);
   let frame = null;
   main.addEventListener("scroll", () => {
    if (frame !== null) return;
    frame = requestAnimationFrame(() => {
     frame = null;
     const top = main.getBoundingClientRect().top + 48;
     const atEnd = main.scrollTop + main.clientHeight >= main.scrollHeight - 2;
     const passed = sections.filter(section => section.getBoundingClientRect().top <= top);
     markCurrent(atEnd ? sections.length - 1 : Math.max(0, passed.length - 1));
    });
   }, {
    passive: true
   });
   return el("nav", {
    className: "youtubetempo-help-nav",
    "aria-label": t("HELP.NAV_LABEL")
   }, buttons);
  }

  function buildHelpContent(introText, footer) {
   const shortcuts = buildShortcutSection();
   const sections = [ buildOverviewSection(), ...buildFeatureSections(), buildDiagnosticsSection(), ...shortcuts ? [ shortcuts ] : [] ];
   const main = el("div", {
    className: "youtubetempo-help-main"
   }, [ el("p", {
    className: "youtubetempo-help-intro"
   }, introText), ...sections ]);
   return el("div", {
    className: "youtubetempo-help-layout"
   }, [ el("div", {
    className: "youtubetempo-help-sidebar"
   }, [ buildNav(sections, main), ...footer ? [ footer ] : [] ]), main ]);
  }

  function createBrandElements(scriptVersion, logoTag = "div") {
   return [ el(logoTag, {
    className: "youtubetempo-logo-container",
    html: ICONS.logo,
    tabIndex: 0,
    role: "img",
    "aria-label": `YouTubeTempo v${scriptVersion}`
   }), el("span", {
    className: "youtubetempo-version-slot",
    "aria-hidden": "true"
   }, [ el("span", {
    className: "youtubetempo-version",
    text: `v${scriptVersion}`
   }) ]) ];
  }

  function createHeader() {
   const scriptVersion = platformContext.platform.getScriptVersion();
   return el("div", {
    className: "youtubetempo-settings-title"
   }, [ el("div", {
    className: "youtubetempo-settings-brand"
   }, createBrandElements(scriptVersion, "div")), el("div", {
    className: "youtubetempo-settings-links"
   }, [ el("button", {
    type: "button",
    title: t("SETTINGS.LINKS.SUPPORT"),
    "aria-label": t("SETTINGS.LINKS.SUPPORT"),
    html: ICONS.help,
    "data-glyph": "help",
    className: "youtubetempo-settings-link-icon",
    "data-tone": "brand",
    onclick: () => {
     ModalRenderer.createHelp();
    }
   }), el("button", {
    type: "button",
    className: "youtubetempo-settings-link-icon youtubetempo-modal-close",
    "aria-label": t("UI.CLOSE"),
    title: t("UI.CLOSE"),
    "data-glyph": "close",
    html: ICONS.close,
    onclick: () => {
     if (state.isSettingsUIVisible) getUIBridge().toggleSettings();
    }
   }) ]) ]);
  }

  function createConfirmationModal(createModal2, options) {
   const {title, message, confirmText = t("CONFIRM"), cancelText = t("CANCEL"), confirmStyle = "primary", onConfirm, onCancel} = options;
   const closeRef = {
    current: () => {}
   };
   const handleConfirm = () => {
    onConfirm?.();
    closeRef.current();
   };
   const handleCancel = () => {
    onCancel?.();
    closeRef.current();
   };
   const modalResult = createModal2({
    title,
    className: "youtubetempo-confirm-modal",
    content: el("p", {
     text: message
    }),
    footer: [ el("button", {
     type: "button",
     className: "youtubetempo-btn youtubetempo-btn-secondary cancel-btn",
     onclick: handleCancel
    }, cancelText), el("button", {
     type: "button",
     className: `youtubetempo-btn youtubetempo-btn-${confirmStyle} confirm-btn`,
     onclick: handleConfirm
    }, confirmText) ]
   });
   closeRef.current = modalResult.close;
   return modalResult;
  }

  function normalizeHelpContent(content) {
   const helpContent = [ el("p", {
    className: "youtubetempo-help-intro"
   }, t("HELP.INTRO")) ];
   if (content) {
    if (Array.isArray(content)) {
     content.forEach(item => {
      if (typeof item === "string") {
       helpContent.push(el("div", {
        html: item
       }));
      } else if (item) {
       helpContent.push(item);
      }
     });
    } else if (typeof content === "string") {
     helpContent.push(el("div", {
      html: content
     }));
    } else {
     helpContent.push(content);
    }
    return helpContent;
   }
   helpContent.push(el("div", {
    style: {
     padding: "40px",
     textAlign: "center",
     color: "var(--ytt-text-secondary, #aaa)",
     opacity: "0.7"
    }
   }, t("HELP.EMPTY")));
   return helpContent;
  }

  function createHelpModal(createModal2, options = {}) {
   const {introText = t("HELP.INTRO"), content, links = DEFAULT_HELP_LINKS, version} = options;
   const scriptVersion = version || platformContext.getPlatformAdapter().getScriptVersion();
   const footer = el("div", {
    className: "youtubetempo-help-footer"
   }, [ el("span", {
    className: "youtubetempo-help-version",
    text: t("HELP.HEADER_VERSION", {
     version: scriptVersion
    })
   }), el("div", {
    className: "youtubetempo-help-links"
   }, links.map(link => el("a", {
    href: link.href,
    target: "_blank",
    rel: "noopener noreferrer",
    className: "youtubetempo-settings-link-icon",
    title: link.title,
    "aria-label": link.title,
    html: link.icon,
    "data-glyph": link.icon === ICONS.github ? "github" : link.icon === ICONS.socialX ? "social-x" : ""
   }))) ]);
   let helpContent;
   if (content === void 0) {
    helpContent = [ buildHelpContent(introText, footer) ];
   } else {
    helpContent = normalizeHelpContent(content);
    helpContent[0] = el("p", {
     className: "youtubetempo-help-intro"
    }, introText);
    helpContent.push(footer);
   }
   const result = createModal2({
    title: t("HELP.HEADER"),
    titleIcon: ICONS.logo,
    content: helpContent,
    className: content === void 0 ? "youtubetempo-help-modal" : "youtubetempo-help-custom-modal",
    width: "880px",
    maxHeight: "85vh"
   });
   const logo = result.modal.querySelector(".youtubetempo-modal-logo");
   if (logo) {
    logo.classList.add("youtubetempo-settings-brand");
    logo.replaceChildren(...createBrandElements(scriptVersion, "span"));
   }
   return result;
  }

  const ModalRenderer = {
   create(options) {
    return createModal(options);
   },
   buildContent(content, className) {
    return buildModalContent(content, className);
   },
   createWithSize(size, options) {
    return createSizedModal(size, options);
   },
   createConfirmation(options) {
    return createConfirmationModal(this.create.bind(this), options);
   },
   createHelp(options = {}) {
    return createHelpModal(this.create.bind(this), options);
   },
   closeAll() {
    closeAllModals();
   },
   isOpen() {
    return isModalOpen();
   }
  };

  function preserveCurrentTimestampInUrl() {
   if (typeof window === "undefined" || typeof window.location?.href !== "string") {
    return;
   }
   const video = state.currentVideoElement;
   if (!video || !Number.isFinite(video.duration) || video.duration === Infinity) {
    return;
   }
   const seconds = Math.floor(video.currentTime);
   if (seconds < 1) {
    return;
   }
   try {
    const url = new URL(window.location.href);
    const path = url.pathname;
    const routes = YOUTUBE_CONTRACT.ROUTES;
    if (path.startsWith(routes.WATCH) || path.startsWith(routes.LIVE)) {
     url.searchParams.set("t", `${seconds}s`);
    } else if (path.startsWith(routes.EMBED) && !path.startsWith(routes.EMBED_PLAYLIST)) {
     url.searchParams.set("start", String(seconds));
    } else {
     return;
    }
    window.history.replaceState(window.history.state, "", url.toString());
   } catch {}
  }

  function reloadAfterStorageFlush() {
   preserveCurrentTimestampInUrl();
   const flushed = Storage.flush();
   if (flushed && typeof flushed.then === "function") {
    void Promise.resolve(flushed).catch(() => void 0).finally(() => window.location.reload());
    return;
   }
   window.location.reload();
  }

  function getReloadToggleDefinition(configKey) {
   if (configKey === "isDebugModeEnabled") {
    return {
     enabledTitle: t("SETTINGS.TOGGLE_RELOAD.DEV_MODE_ENABLE_TITLE"),
     enabledMessage: t("SETTINGS.TOGGLE_RELOAD.DEV_MODE_ENABLE_DESC"),
     disabledTitle: t("SETTINGS.TOGGLE_RELOAD.DEV_MODE_DISABLE_TITLE"),
     disabledMessage: t("SETTINGS.TOGGLE_RELOAD.DEV_MODE_DISABLE_DESC")
    };
   }
   if (configKey === "isH264OnlyEnabled") {
    return {
     enabledTitle: "Enable H.264 Mode?",
     enabledMessage: "Forces H.264 codec. Limits to 1080p. Reload required.",
     disabledTitle: "Disable H.264 Mode?",
     disabledMessage: "Restores VP9/AV1 codecs. Reload required.",
     confirmText: "Enable & Reload"
    };
   }
   return null;
  }

  function showReloadConfirmation(configKey, storageKey2, input, isChecked, definition) {
   if (isChecked) {
    input.checked = false;
    ModalRenderer.createConfirmation({
     title: definition.enabledTitle,
     message: definition.enabledMessage,
     confirmText: definition.confirmText,
     onConfirm: () => {
      writeConfigField(configKey, true);
      if (storageKey2) {
       Storage.save(storageKey2, true);
      }
      reloadAfterStorageFlush();
     }
    });
    return;
   }
   input.checked = true;
   ModalRenderer.createConfirmation({
    title: definition.disabledTitle,
    message: definition.disabledMessage,
    onConfirm: () => {
     writeConfigField(configKey, false);
     if (storageKey2) {
      Storage.save(storageKey2, false);
     }
     reloadAfterStorageFlush();
    }
   });
  }

  function showPerformanceModeConfirmation(storageKey2, input, isChecked) {
   input.checked = !isChecked;
   ModalRenderer.createConfirmation({
    title: isChecked ? t("SETTINGS.PERF_CONFIRM.ENABLE_TITLE") : t("SETTINGS.PERF_CONFIRM.DISABLE_TITLE"),
    message: isChecked ? t("SETTINGS.PERF_CONFIRM.ENABLE_MESSAGE") : t("SETTINGS.PERF_CONFIRM.DISABLE_MESSAGE"),
    confirmText: t("SETTINGS.PERF_CONFIRM.APPLY_RELOAD"),
    onConfirm: () => {
     writeConfigField("isPerformanceModeEnabled", isChecked);
     if (storageKey2) {
      Storage.save(storageKey2, isChecked);
     }
     if (isChecked) {
      const previousCodec = systemConfig.videoCodecMode;
      Storage.save(CONFIG.storageKeys.PERFORMANCE_PREV_CODEC, previousCodec);
      if (previousCodec === "auto") {
       writeConfigField("videoCodecMode", "block_av1");
       writeConfigField("isH264OnlyEnabled", false);
       Storage.save(CONFIG.storageKeys.videoCodecMode, "block_av1");
       Storage.save(CONFIG.storageKeys.isH264OnlyEnabled, false);
      }
     } else {
      const previousCodec = Storage.load(CONFIG.storageKeys.PERFORMANCE_PREV_CODEC, null);
      if (previousCodec === "auto" && systemConfig.videoCodecMode === "block_av1") {
       writeConfigField("videoCodecMode", "auto");
       writeConfigField("isH264OnlyEnabled", false);
       Storage.save(CONFIG.storageKeys.videoCodecMode, "auto");
       Storage.save(CONFIG.storageKeys.isH264OnlyEnabled, false);
      }
      Storage.delete(CONFIG.storageKeys.PERFORMANCE_PREV_CODEC);
     }
     reloadAfterStorageFlush();
    }
   });
  }

  function tryHandleToggleInterceptor(configKey, storageKey2, input, isChecked) {
   if (configKey === "isPerformanceModeEnabled") {
    showPerformanceModeConfirmation(storageKey2, input, isChecked);
    return true;
   }
   const definition = getReloadToggleDefinition(configKey);
   if (!definition) {
    return false;
   }
   showReloadConfirmation(configKey, storageKey2, input, isChecked, definition);
   return true;
  }

  function tryHandleSegmentedInterceptor(configKey, nextValue, commitSelection) {
   if (configKey !== "videoCodecMode") {
    return false;
   }
   const copy = nextValue === "block_av1" ? {
    title: t("SETTINGS.CODEC_CONFIRM.BLOCK_AV1_TITLE"),
    message: t("SETTINGS.CODEC_CONFIRM.BLOCK_AV1_MESSAGE")
   } : nextValue === "h264" ? {
    title: t("SETTINGS.CODEC_CONFIRM.H264_TITLE"),
    message: t("SETTINGS.CODEC_CONFIRM.H264_MESSAGE")
   } : {
    title: t("SETTINGS.CODEC_CONFIRM.AUTO_TITLE"),
    message: t("SETTINGS.CODEC_CONFIRM.AUTO_MESSAGE")
   };
   ModalRenderer.createConfirmation({
    title: copy.title,
    message: copy.message,
    confirmText: t("SETTINGS.CODEC_CONFIRM.APPLY_RELOAD"),
    onConfirm: () => {
     commitSelection();
     const legacyH264 = nextValue === "h264";
     writeConfigField("isH264OnlyEnabled", legacyH264);
     Storage.save(CONFIG.storageKeys.isH264OnlyEnabled, legacyH264);
     reloadAfterStorageFlush();
    }
   });
   return true;
  }

  const segmentedSyncHandlers = new WeakMap;

  function syncSegmentedSelection(rowOrControl, value) {
   const control = rowOrControl.classList.contains("ytt-segmented-control") ? rowOrControl : rowOrControl.querySelector(".ytt-segmented-control");
   if (!control) {
    return;
   }
   segmentedSyncHandlers.get(control)?.(value);
  }

  function createSegmentedControl(labelText, options, initialValue, onSelect, interceptorConfigKey) {
   const container = el("div", {
    className: "ytt-segmented-control",
    role: "radiogroup",
    "data-options": String(options.length),
    "aria-label": labelText
   });
   const selectedIndex = options.findIndex(option => option.value === initialValue);
   const firstEnabledIndex = options.findIndex(option => !option.disabled);
   let activeValue = initialValue;
   const buttons = [];
   const applySelectionState = value => {
    activeValue = value;
    const matchExists = options.some(option => option.value === value && !option.disabled);
    buttons.forEach((button, index) => {
     const opt = options[index];
     const isActive = opt.value === value;
     const isTabStop2 = !opt.disabled && (isActive || !matchExists && index === firstEnabledIndex);
     button.classList.toggle("active", isActive);
     button.setAttribute("aria-checked", String(isActive));
     button.setAttribute("tabindex", isTabStop2 ? "0" : "-1");
    });
   };
   segmentedSyncHandlers.set(container, applySelectionState);
   const select = value => {
    const targetOption = options.find(option => option.value === value);
    if (!targetOption || targetOption.disabled || value === activeValue) return false;
    const commit = () => {
     applySelectionState(value);
     onSelect(value);
    };
    if (interceptorConfigKey && tryHandleSegmentedInterceptor(interceptorConfigKey, value, commit)) {
     return false;
    }
    commit();
    return true;
   };
   options.forEach((opt, index) => {
    const isDisabled = opt.disabled === true;
    const isActive = index === selectedIndex;
    const isTabStop2 = !isDisabled && (isActive || (selectedIndex === -1 || options[selectedIndex]?.disabled === true) && index === firstEnabledIndex);
    const tooltipText = isDisabled ? opt.disabledTooltip || opt.tooltip || opt.label : opt.tooltip || opt.label;
    const btn = el("button", {
     className: `ytt-segmented-opt${isActive ? " active" : ""}${isDisabled ? " is-disabled" : ""}`,
     type: "button",
     role: "radio",
     "aria-checked": String(isActive),
     ...isDisabled ? {
      disabled: true,
      "aria-disabled": "true"
     } : {},
     tabindex: isTabStop2 ? "0" : "-1",
     text: opt.label,
     title: tooltipText,
     "data-title": tooltipText
    });
    btn.addEventListener("click", () => {
     if (!opt.disabled) {
      select(opt.value);
     }
    });
    btn.addEventListener("keydown", event => {
     const step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0;
     if (step === 0 || options.length === 0) return;
     event.preventDefault();
     let next = index;
     for (let attempt = 0; attempt < options.length; attempt += 1) {
      next = (next + step + options.length) % options.length;
      if (!options[next].disabled) {
       if (select(options[next].value)) {
        buttons[next].focus();
       }
       break;
      }
     }
    });
    container.appendChild(btn);
    buttons.push(btn);
   });
   return container;
  }

  function createSegmentedRow(labelText, storageKey2, configKey, options, defaultValue, description = null, onChangeCallback = null) {
   const {defaultValue: resolvedDefaultValue, storageKey: resolvedStorageKey} = resolveSchemaBinding(configKey, storageKey2, defaultValue, String(readConfigField(configKey) ?? ""));
   const savedValue = loadBoundConfigValue(configKey, {
    storageKey: resolvedStorageKey,
    defaultValue: resolvedDefaultValue,
    fallbackValue: readConfigField(configKey),
    accepts: value => options.some(option => option.value === value)
   });
   const container = createSegmentedControl(labelText, options, savedValue, value => {
    writeConfigField(configKey, value);
    if (resolvedStorageKey) {
     Storage.save(resolvedStorageKey, value);
    }
    if (onChangeCallback) {
     onChangeCallback(value);
    }
   }, configKey);
   return createSettingsRowShell(labelText, container, {
    description,
    labelStyle: {
     flexGrow: "0"
    }
   });
  }

  const ROOM_ICONS = {
   studio: ICONS.room_studio,
   room: ICONS.room_small,
   hall: ICONS.room_hall,
   stadium: ICONS.room_stadium
  };

  function syncSliderDom(row, value) {
   const slider = row.querySelector('input[type="range"]');
   const numberInput = row.querySelector(".youtubetempo-settings-input");
   if (slider) {
    slider.value = String(value);
    setSliderProgress(slider);
   }
   if (numberInput) {
    setFieldValue(numberInput, value);
   }
  }

  function resolveCrossfeedSegment() {
   if (!audioConfig.crossfeedEnabled) {
    return "off";
   }
   return CROSSFEED_LEVEL_IDS.includes(audioConfig.crossfeedLevel) ? audioConfig.crossfeedLevel : DEFAULTS.CROSSFEED_LEVEL;
  }

  function resolveOrbitMode() {
   if (!audioConfig.orbitEnabled) {
    return "off";
   }
   return audioConfig.orbit3dEnabled ? "3d" : "2d";
  }

  function createSpatialSection(renderer) {
   let syncActiveDots = () => {};
   let wasWidthActive = audioConfig.stereoWidth > 0;
   const stereoWidthRow = renderer.createSliderRow(t("SETTINGS.LABELS.STEREO_WIDTH"), CONFIG.storageKeys.stereoWidth, "stereoWidth", NUMERIC_SETTING_SPECS.stereoWidth.min, NUMERIC_SETTING_SPECS.stereoWidth.max, NUMERIC_SETTING_SPECS.stereoWidth.step, DEFAULTS.STEREO_WIDTH, t("SETTINGS.DESCRIPTIONS.STEREO_WIDTH"), val => {
    syncActiveDots();
    const nowActive = val > 0;
    if (nowActive !== wasWidthActive) {
     wasWidthActive = nowActive;
     VocalClarity.checkState();
    } else {
     VocalClarity.updateAudioParams();
    }
   });
   stereoWidthRow.id = "youtubetempo-row-stereoWidth";
   if (!CROSSFEED_LEVEL_IDS.includes(audioConfig.crossfeedLevel)) {
    audioConfig.crossfeedLevel = DEFAULTS.CROSSFEED_LEVEL;
   }
   const crossfeedOptions = [ {
    value: "off",
    label: t("SETTINGS.LABELS.CROSSFEED_LEVELS.OFF"),
    tooltip: t("SETTINGS.DESCRIPTIONS.CROSSFEED_TOOLTIPS.OFF")
   }, ...CROSSFEED_LEVEL_IDS.map(lvl => ({
    value: lvl,
    label: t(`SETTINGS.LABELS.CROSSFEED_LEVELS.${lvl.toUpperCase()}`),
    tooltip: t(`SETTINGS.DESCRIPTIONS.CROSSFEED_TOOLTIPS.${lvl.toUpperCase()}`)
   })) ];
   const crossfeedControl = createSegmentedControl(t("SETTINGS.LABELS.CROSSFEED"), crossfeedOptions, resolveCrossfeedSegment(), val => {
    const wasEnabled = !!audioConfig.crossfeedEnabled;
    const enabled = val !== "off";
    audioConfig.crossfeedEnabled = enabled;
    if (enabled) {
     audioConfig.crossfeedLevel = val;
    }
    Storage.saveConfigValues("crossfeedEnabled", "crossfeedLevel");
    syncActiveDots();
    if (enabled !== wasEnabled) {
     VocalClarity.checkState();
    } else {
     VocalClarity.updateAudioParams();
    }
   });
   const crossfeedRow = createSettingsRowShell(t("SETTINGS.LABELS.CROSSFEED"), crossfeedControl, {
    description: t("SETTINGS.DESCRIPTIONS.CROSSFEED"),
    labelStyle: {
     flexGrow: "0"
    }
   });
   crossfeedRow.id = "youtubetempo-row-crossfeed";
   const roomOptions = ROOM_PRESET_IDS.map(room => ({
    value: room,
    label: t(`SETTINGS.LABELS.ROOM_PRESETS.${room.toUpperCase()}`),
    icon: ROOM_ICONS[room],
    tooltip: t(`SETTINGS.DESCRIPTIONS.ROOM_TOOLTIPS.${room.toUpperCase()}`)
   }));
   const currentRoom = resolveIconGridValue(roomOptions, audioConfig.roomPreset, "off");
   if (currentRoom !== audioConfig.roomPreset) {
    audioConfig.roomPreset = currentRoom;
   }
   let wasReverbPositive = audioConfig.reverbLevel > 0;
   const reverbRow = renderer.createSliderRow(t("SETTINGS.LABELS.REVERB_LEVEL"), CONFIG.storageKeys.reverbLevel, "reverbLevel", NUMERIC_SETTING_SPECS.reverbLevel.min, NUMERIC_SETTING_SPECS.reverbLevel.max, NUMERIC_SETTING_SPECS.reverbLevel.step, DEFAULTS.REVERB_LEVEL, t("SETTINGS.DESCRIPTIONS.REVERB_LEVEL"), val => {
    syncActiveDots();
    const nowPositive = val > 0;
    if (nowPositive !== wasReverbPositive) {
     wasReverbPositive = nowPositive;
     VocalClarity.checkState();
    } else {
     VocalClarity.updateAudioParams();
    }
   });
   reverbRow.id = "youtubetempo-row-reverbLevel";
   const syncRoomControlsDisabled = room => {
    setRowDisabled(reverbRow, !roomPresetIsActive(room));
   };
   const roomLabel = document.createElement("span");
   roomLabel.id = "youtubetempo-room-label";
   roomLabel.className = "youtubetempo-settings-label";
   roomLabel.textContent = t("SETTINGS.LABELS.ROOM");
   const roomGrid = renderer.createIconGrid(roomOptions, currentRoom, value => {
    audioConfig.roomPreset = value;
    Storage.saveConfigValue("roomPreset", value);
    syncRoomControlsDisabled(value);
    syncActiveDots();
    VocalClarity.checkState();
   }, 4, "off");
   roomGrid.setAttribute("aria-labelledby", roomLabel.id);
   const roomRow = document.createElement("div");
   roomRow.className = "youtubetempo-room-row";
   roomRow.id = "youtubetempo-row-roomPreset";
   roomRow.title = t("SETTINGS.DESCRIPTIONS.ROOM_AMBIENCE");
   roomRow.append(roomLabel, roomGrid);
   syncRoomControlsDisabled(currentRoom);
   const orbitSpeedRow = renderer.createSliderRow(t("SETTINGS.LABELS.ORBIT_SPEED"), CONFIG.storageKeys.orbitSpeed, "orbitSpeed", NUMERIC_SETTING_SPECS.orbitSpeed.min, NUMERIC_SETTING_SPECS.orbitSpeed.max, NUMERIC_SETTING_SPECS.orbitSpeed.step, DEFAULTS.ORBIT_SPEED, t("SETTINGS.DESCRIPTIONS.ORBIT_SPEED"), () => {
    VocalClarity.updateAudioParams();
   });
   orbitSpeedRow.id = "youtubetempo-row-orbitSpeed";
   const orbitModeOptions = [ {
    value: "off",
    label: t("SETTINGS.LABELS.ORBIT_MODES.OFF"),
    tooltip: t("SETTINGS.DESCRIPTIONS.ORBIT_TOOLTIPS.OFF")
   }, {
    value: "2d",
    label: t("SETTINGS.LABELS.ORBIT_MODES.STEREO_2D"),
    tooltip: t("SETTINGS.DESCRIPTIONS.ORBIT_TOOLTIPS.STEREO_2D")
   }, {
    value: "3d",
    label: t("SETTINGS.LABELS.ORBIT_MODES.BINAURAL_3D"),
    tooltip: t("SETTINGS.DESCRIPTIONS.ORBIT_TOOLTIPS.BINAURAL_3D")
   } ];
   const orbitControl = createSegmentedControl(t("SETTINGS.LABELS.ORBIT_MODE"), orbitModeOptions, resolveOrbitMode(), val => {
    audioConfig.orbitEnabled = val !== "off";
    audioConfig.orbit3dEnabled = val === "3d";
    Storage.saveConfigValues("orbitEnabled", "orbit3dEnabled");
    setRowDisabled(orbitSpeedRow, !audioConfig.orbitEnabled);
    syncActiveDots();
    VocalClarity.checkState();
   });
   const orbitModeRow = createSettingsRowShell(t("SETTINGS.LABELS.ORBIT_MODE"), orbitControl, {
    description: t("SETTINGS.DESCRIPTIONS.ORBIT_MODE"),
    labelStyle: {
     flexGrow: "0"
    }
   });
   orbitModeRow.id = "youtubetempo-row-orbitMode";
   setRowDisabled(orbitSpeedRow, !audioConfig.orbitEnabled);
   const subTabs = [ {
    id: "stage",
    label: t("SETTINGS.LABELS.SPATIAL_SUBTABS.STAGE"),
    rows: [ stereoWidthRow, crossfeedRow ]
   }, {
    id: "room",
    label: t("SETTINGS.LABELS.SPATIAL_SUBTABS.ROOM"),
    rows: [ roomRow, reverbRow ]
   }, {
    id: "motion",
    label: t("SETTINGS.LABELS.SPATIAL_SUBTABS.MOTION"),
    rows: [ orbitModeRow, orbitSpeedRow ]
   } ];
   const subTabBar = document.createElement("div");
   subTabBar.className = "ytt-subtab-bar";
   subTabBar.setAttribute("role", "tablist");
   subTabBar.setAttribute("aria-label", t("SETTINGS.LABELS.SPATIAL_SUBTABS_ARIA"));
   const subTabButtons = new Map;
   const subTabPanes = new Map;
   const orderedSubTabPanes = [];
   let activeSubTab = "stage";
   const selectSubTab = (targetId, focusButton = false) => {
    activeSubTab = targetId;
    for (const tab of subTabs) {
     const isSelected = tab.id === activeSubTab;
     const btn = subTabButtons.get(tab.id);
     const pane = subTabPanes.get(tab.id);
     if (btn) {
      btn.classList.toggle("active", isSelected);
      btn.setAttribute("aria-selected", String(isSelected));
      btn.setAttribute("tabindex", isSelected ? "0" : "-1");
      if (focusButton && isSelected) {
       btn.focus();
      }
     }
     if (pane) {
      pane.hidden = !isSelected;
     }
    }
   };
   subTabs.forEach((tab, index) => {
    const paneId = `ytt-spatial-pane-${tab.id}`;
    const btnId = `ytt-spatial-subtab-${tab.id}`;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = btnId;
    btn.className = "ytt-subtab-btn";
    btn.setAttribute("role", "tab");
    btn.setAttribute("data-subtab", tab.id);
    btn.setAttribute("aria-controls", paneId);
    const text = document.createElement("span");
    text.className = "ytt-subtab-label";
    text.textContent = tab.label;
    const dot = document.createElement("span");
    dot.className = "ytt-subtab-dot";
    dot.setAttribute("aria-hidden", "true");
    btn.append(text, dot);
    btn.addEventListener("click", () => selectSubTab(tab.id));
    btn.addEventListener("keydown", event => {
     let nextIdx = null;
     if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIdx = (index + 1) % subTabs.length;
     } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIdx = (index - 1 + subTabs.length) % subTabs.length;
     } else if (event.key === "Home") {
      nextIdx = 0;
     } else if (event.key === "End") {
      nextIdx = subTabs.length - 1;
     }
     if (nextIdx !== null) {
      event.preventDefault();
      event.stopPropagation();
      selectSubTab(subTabs[nextIdx].id, true);
     }
    });
    const pane = document.createElement("div");
    pane.id = paneId;
    pane.className = "ytt-subtab-pane";
    pane.setAttribute("role", "tabpanel");
    pane.setAttribute("aria-labelledby", btnId);
    pane.append(...tab.rows);
    subTabBar.appendChild(btn);
    subTabButtons.set(tab.id, btn);
    subTabPanes.set(tab.id, pane);
    orderedSubTabPanes.push(pane);
   });
   syncActiveDots = () => {
    const stageActive = audioConfig.stereoWidth > 0 || !!audioConfig.crossfeedEnabled;
    const roomActive = roomPresetIsActive(audioConfig.roomPreset) && audioConfig.reverbLevel > 0;
    const motionActive = !!audioConfig.orbitEnabled;
    subTabButtons.get("stage")?.setAttribute("data-has-active", String(stageActive));
    subTabButtons.get("room")?.setAttribute("data-has-active", String(roomActive));
    subTabButtons.get("motion")?.setAttribute("data-has-active", String(motionActive));
   };
   syncActiveDots();
   selectSubTab("stage");
   const resetRow = document.createElement("div");
   resetRow.className = "youtubetempo-spatial-reset-row";
   const resetBtn = document.createElement("button");
   resetBtn.type = "button";
   resetBtn.id = "youtubetempo-spatial-reset-btn";
   resetBtn.className = "youtubetempo-spatial-reset-btn";
   resetBtn.title = t("SETTINGS.DESCRIPTIONS.SPATIAL_RESET");
   const resetIcon = document.createElement("span");
   resetIcon.className = "youtubetempo-spatial-reset-icon";
   resetIcon.innerHTML = trustedHTML(sanitizeHTML(ICONS.settingsResetIcon));
   const resetLabel = document.createElement("span");
   resetLabel.textContent = t("SETTINGS.LABELS.SPATIAL_RESET");
   resetBtn.append(resetIcon, resetLabel);
   resetBtn.addEventListener("click", () => {
    audioConfig.stereoWidth = DEFAULTS.STEREO_WIDTH;
    wasWidthActive = DEFAULTS.STEREO_WIDTH > 0;
    audioConfig.roomPreset = DEFAULTS.ROOM_PRESET;
    audioConfig.reverbLevel = DEFAULTS.REVERB_LEVEL;
    wasReverbPositive = DEFAULTS.REVERB_LEVEL > 0;
    audioConfig.orbitEnabled = DEFAULTS.ORBIT_ENABLED;
    audioConfig.orbit3dEnabled = DEFAULTS.ORBIT_3D_ENABLED;
    audioConfig.orbitSpeed = DEFAULTS.ORBIT_SPEED;
    audioConfig.crossfeedEnabled = DEFAULTS.CROSSFEED_ENABLED;
    audioConfig.crossfeedLevel = DEFAULTS.CROSSFEED_LEVEL;
    Storage.saveConfigValues("stereoWidth", "roomPreset", "reverbLevel", "orbitEnabled", "orbit3dEnabled", "orbitSpeed", "crossfeedEnabled", "crossfeedLevel");
    syncSliderDom(stereoWidthRow, DEFAULTS.STEREO_WIDTH);
    syncSegmentedSelection(crossfeedRow, "off");
    syncIconGridSelection(roomRow, DEFAULTS.ROOM_PRESET);
    syncSliderDom(reverbRow, DEFAULTS.REVERB_LEVEL);
    syncSegmentedSelection(orbitModeRow, "off");
    syncSliderDom(orbitSpeedRow, DEFAULTS.ORBIT_SPEED);
    syncRoomControlsDisabled(DEFAULTS.ROOM_PRESET);
    setRowDisabled(orbitSpeedRow, true);
    syncActiveDots();
    VocalClarity.checkState();
    ErrorHandler.showNotification(`${t("SETTINGS.SECTIONS.SPATIAL_AUDIO")} ${t("NOTIFICATIONS.RESET")}`);
   });
   resetRow.appendChild(resetBtn);
   return renderer.createCollapsibleGroup(t("SETTINGS.SECTIONS.SPATIAL_AUDIO"), "audio_spatial", [ subTabBar, ...orderedSubTabPanes, resetRow ], true, "advanced");
  }

  function createVolumeSection(renderer) {
   let balanceSlider = null;
   let balanceField = null;
   let balanceResetBtn = null;
   const showBalance = (value, locked) => {
    if (balanceSlider) {
     balanceSlider.value = String(value);
     balanceSlider.disabled = locked;
     balanceSlider.style.opacity = locked ? "0.5" : "1";
     setSliderProgress(balanceSlider);
    }
    if (balanceField) {
     setFieldValue(balanceField, value);
     balanceField.disabled = locked;
    }
    if (balanceResetBtn) {
     balanceResetBtn.disabled = locked;
    }
   };
   return renderer.createCollapsibleGroup(t("SETTINGS.SECTIONS.VOLUME_AND_BALANCE"), "volume_control", [ renderer.createSliderRow(t("SETTINGS.LABELS.VOLUME_BOOST"), CONFIG.storageKeys.volumeBoost, "volumeBoost", NUMERIC_SETTING_SPECS.volumeBoost.min, NUMERIC_SETTING_SPECS.volumeBoost.max, NUMERIC_SETTING_SPECS.volumeBoost.step, CONFIG.defaults.volumeBoost, t("SETTINGS.DESCRIPTIONS.VOLUME_BOOST_DESC"), () => {
    VocalClarity.updateAudioParams();
   }), renderer.createToggleRow(t("SETTINGS.LABELS.AUDIO_MONO"), CONFIG.storageKeys.audioMono, "audioMono", t("SETTINGS.DESCRIPTIONS.AUDIO_MONO"), val => {
    showBalance(val ? 0 : audioConfig.audioBalance, val);
    VocalClarity.updateAudioParams();
   }), (() => {
    const row = renderer.createSliderRow(t("SETTINGS.LABELS.AUDIO_BALANCE"), CONFIG.storageKeys.audioBalance, "audioBalance", NUMERIC_SETTING_SPECS.audioBalance.min, NUMERIC_SETTING_SPECS.audioBalance.max, NUMERIC_SETTING_SPECS.audioBalance.step, CONFIG.defaults.audioBalance, t("SETTINGS.DESCRIPTIONS.AUDIO_BALANCE"), () => {
     VocalClarity.updateAudioParams();
    });
    row.classList.add("youtubetempo-bipolar");
    balanceSlider = row.querySelector('input[type="range"]');
    balanceField = row.querySelector(".youtubetempo-settings-input");
    balanceResetBtn = row.querySelector(".youtubetempo-settings-reset-btn");
    if (balanceSlider) {
     balanceSlider.id = "youtubetempo-slider-audioBalance";
    }
    if (audioConfig.audioMono) {
     showBalance(0, true);
    }
    return row;
   })(), renderer.createToggleRow(t("SETTINGS.LABELS.PRESERVE_PITCH"), CONFIG.storageKeys.preservePitch, "preservePitch", t("SETTINGS.DESCRIPTIONS.PRESERVE_PITCH")) ], true);
  }

  function createAudioPanel(renderer) {
   const sections = [ createVolumeSection(renderer), createEqSection(renderer), createSpatialSection(renderer) ];
   const setSectionsEnabled = enabled => {
    sections.forEach(section => {
     section.inert = !enabled;
     section.classList.toggle("youtubetempo-section-off", !enabled);
    });
   };
   const masterRow = renderer.createToggleRow(t("SETTINGS.LABELS.ENABLE_AUDIO_MASTER"), CONFIG.storageKeys.audioMaster, "audioMaster", t("SETTINGS.DESCRIPTIONS.AUDIO_MASTER"), setSectionsEnabled);
   masterRow.querySelector(".youtubetempo-settings-label")?.prepend(el("span", {
    className: "youtubetempo-group-icon",
    html: ICONS.speakerHigh,
    "aria-hidden": "true"
   }));
   const masterCard = el("div", {
    className: "youtubetempo-settings-group youtubetempo-master-card",
    "data-tone": "amber"
   }, [ masterRow ]);
   setSectionsEnabled(audioConfig.audioMaster);
   return renderer.createTabPanel("audio", t("SETTINGS.SECTIONS.AUDIO"), [ masterCard, ...sections ]);
  }

  function dependsOnMotion(row, id, {isMotion = true, isMet = () => true, hint = ""} = {}) {
   const ownTitle = row.title;
   const sync = () => {
    const isMotionOverride = isMotion && interfaceConfig.isReduceMotionEnabled;
    const isOverridden = isMotionOverride || !isMet();
    row.classList.toggle("youtubetempo-motion-overridden", isOverridden);
    row.inert = isOverridden;
    TooltipManager.setText(row, isMotionOverride ? t("SETTINGS.DESCRIPTIONS.MOTION_OVERRIDDEN") : isOverridden ? hint : ownTitle);
   };
   registerToolbarToggleMirror(`motion-row-${id}`, sync);
   sync();
   return row;
  }

  function createAutoSpeedSection({renderer, rows, toggles}) {
   return renderer.createCollapsibleGroup(t("SETTINGS.SECTIONS.AUTO_SPEED"), "auto_speed", [ ...(() => {
    const skipSpeedMax = NUMERIC_SETTING_SPECS.silenceSkipSpeed.max;
    const speedDescription = t("SETTINGS.DESCRIPTIONS.SILENCE_SKIP_SPEED", {
     speed: DEFAULTS.SILENCE_SKIP_SPEED
    });
    const skipSpeedRow = renderer.createRow(t("SETTINGS.LABELS.SILENCE_SKIP_SPEED"), CONFIG.storageKeys.silenceSkipSpeed, "silenceSkipSpeed", NUMERIC_SETTING_SPECS.silenceSkipSpeed.min, skipSpeedMax, NUMERIC_SETTING_SPECS.silenceSkipSpeed.step, CONFIG.defaults.silenceSkipSpeed, speedDescription);
    const skipSpeedInput = skipSpeedRow.querySelector("input");
    const updateSpeedWarning = enabled => {
     const speed = parseFieldValue(skipSpeedInput?.value ?? String(playbackConfig.silenceSkipSpeed));
     const show = enabled && Number.isFinite(speed) && speed > DEFAULTS.MAX_SPEED;
     const message = show ? t("SETTINGS.DESCRIPTIONS.SILENCE_SKIP_HIGH_SPEED_WARNING") : "";
     const tooltipText = message ? `${speedDescription}\n${message}` : speedDescription;
     for (const target of [ skipSpeedRow, skipSpeedInput ]) {
      target?.removeAttribute("title");
      target?.setAttribute("data-title", tooltipText);
     }
     const activeTarget = TooltipManager.activeTarget;
     const pendingTarget = TooltipManager.pendingTarget;
     if (activeTarget === skipSpeedRow || skipSpeedInput && activeTarget === skipSpeedInput) {
      if (enabled) TooltipManager.show(activeTarget, tooltipText); else TooltipManager.hide();
     } else if ((pendingTarget === skipSpeedRow || skipSpeedInput && pendingTarget === skipSpeedInput) && TooltipManager.pendingText !== tooltipText) {
      if (enabled) TooltipManager.scheduleShow(pendingTarget, tooltipText); else TooltipManager.hide();
     }
    };
    skipSpeedInput?.addEventListener("input", () => updateSpeedWarning(playbackConfig.isSilenceSkipEnabled));
    skipSpeedInput?.addEventListener("change", () => updateSpeedWarning(playbackConfig.isSilenceSkipEnabled));
    const sensitivityRow = renderer.createRow(t("SETTINGS.LABELS.SILENCE_SENSITIVITY"), CONFIG.storageKeys.silenceSensitivity, "silenceSensitivity", NUMERIC_SETTING_SPECS.silenceSensitivity.min, NUMERIC_SETTING_SPECS.silenceSensitivity.max, NUMERIC_SETTING_SPECS.silenceSensitivity.step, CONFIG.defaults.silenceSensitivity, t("SETTINGS.DESCRIPTIONS.SILENCE_SENSITIVITY"));
    const durationRow = renderer.createRow(t("SETTINGS.LABELS.SILENCE_MIN_DURATION"), CONFIG.storageKeys.silenceMinDuration, "silenceMinDuration", NUMERIC_SETTING_SPECS.silenceMinDuration.min, NUMERIC_SETTING_SPECS.silenceMinDuration.max, NUMERIC_SETTING_SPECS.silenceMinDuration.step, CONFIG.defaults.silenceMinDuration, t("SETTINGS.DESCRIPTIONS.SILENCE_MIN_DURATION"));
    const tuning = renderer.createCollapsibleSubgroup(t("SETTINGS.SECTIONS.ADVANCED"), "silence_skipper_tuning", [ skipSpeedRow, sensitivityRow, durationRow ], true, "advanced");
    const waveRow = dependsOnMotion(renderer.createToggleRow(t("SETTINGS.LABELS.SILENCE_WAVE"), CONFIG.storageKeys.isSilenceWaveEnabled, "isSilenceWaveEnabled", t("SETTINGS.DESCRIPTIONS.SILENCE_WAVE")), "silence-wave");
    const toggleSilenceSettings = show => {
     updateSpeedWarning(show);
     [ skipSpeedRow, waveRow, sensitivityRow, durationRow ].forEach(element => {
      setRowVisibility(element, show);
     });
     tuning.hidden = !show;
     tuning.setAttribute("aria-hidden", String(!show));
     tuning.style.display = show ? "" : "none";
    };
    toggleSilenceSettings(playbackConfig.isSilenceSkipEnabled);
    registerToolbarToggleMirror("isSilenceSkipEnabled:rows", () => {
     toggleSilenceSettings(playbackConfig.isSilenceSkipEnabled);
    });
    const enableRow = renderer.createToggleRow(t("SETTINGS.LABELS.ENABLE_SILENCE_SKIP"), CONFIG.storageKeys.isSilenceSkipEnabled, "isSilenceSkipEnabled", t("SETTINGS.DESCRIPTIONS.ENABLE_SILENCE_SKIP"), isChecked => {
     toggleSilenceSettings(isChecked);
     if (isChecked) {
      SilenceSkipper.init();
     } else {
      SilenceSkipper.cleanup();
     }
    });
    return [ enableRow, waveRow, tuning ];
   })(), el("div", {
    className: "youtubetempo-section-divider",
    "aria-hidden": "true"
   }), renderer.createToggleRow(t("SETTINGS.LABELS.SPEED_TRAINER"), CONFIG.storageKeys.isSpeedTrainerEnabled, "isSpeedTrainerEnabled", t("SETTINGS.DESCRIPTIONS.SPEED_TRAINER"), toggles.toggleSpeedTrainer), rows.trainerIntervalRow, rows.trainerStepRow ], true, "enhancements");
  }

  function createBasicSpeedSection({renderer}) {
   return renderer.createCollapsibleGroup(t("SETTINGS.SECTIONS.SPEED_BASIC"), "speed_basic", [ renderer.createRow(t("SETTINGS.LABELS.SPEED_STEP"), CONFIG.storageKeys.speedStep, "speedStep", NUMERIC_SETTING_SPECS.speedStep.min, NUMERIC_SETTING_SPECS.speedStep.max, NUMERIC_SETTING_SPECS.speedStep.step, CONFIG.defaults.speedStep, t("SETTINGS.DESCRIPTIONS.SPEED_STEP")), renderer.createRow(t("SETTINGS.LABELS.MIN_SPEED"), CONFIG.storageKeys.minSpeed, "minSpeed", NUMERIC_SETTING_SPECS.minSpeed.min, NUMERIC_SETTING_SPECS.minSpeed.max, NUMERIC_SETTING_SPECS.minSpeed.step, CONFIG.defaults.minSpeed, t("SETTINGS.DESCRIPTIONS.MIN_SPEED")), renderer.createRow(t("SETTINGS.LABELS.MAX_SPEED"), CONFIG.storageKeys.maxSpeed, "maxSpeed", NUMERIC_SETTING_SPECS.maxSpeed.min, NUMERIC_SETTING_SPECS.maxSpeed.max, NUMERIC_SETTING_SPECS.maxSpeed.step, CONFIG.defaults.maxSpeed, t("SETTINGS.DESCRIPTIONS.MAX_SPEED")) ], false);
  }

  function createSpeedBehaviorSection({renderer, rows, toggles}) {
   return renderer.createCollapsibleGroup(t("SETTINGS.SECTIONS.SPEED_BEHAVIOR"), "speed_behavior", [ renderer.createToggleRow(t("SETTINGS.LABELS.FIXED_START"), CONFIG.storageKeys.isFixedDefaultSpeedEnabled, "isFixedDefaultSpeedEnabled", t("SETTINGS.DESCRIPTIONS.FIXED_START"), toggles.toggleFixedStart), rows.startSpeedRow, renderer.createToggleRow(t("SETTINGS.LABELS.MUSIC_NORMAL_SPEED"), CONFIG.storageKeys.isMusicNormalSpeedEnabled, "isMusicNormalSpeedEnabled", t("SETTINGS.DESCRIPTIONS.MUSIC_NORMAL_SPEED")), renderer.createToggleRow(t("SETTINGS.LABELS.SPEED_MAGNET"), CONFIG.storageKeys.isSpeedMagnetEnabled, "isSpeedMagnetEnabled", t("SETTINGS.DESCRIPTIONS.SPEED_MAGNET")) ], true);
  }

  function createTurboSection({renderer, rows, toggles}) {
   return renderer.createCollapsibleGroup(t("SETTINGS.SECTIONS.TURBO"), "turbo", [ renderer.createToggleRow(t("SETTINGS.LABELS.ENABLE_TURBO"), CONFIG.storageKeys.isTurboEnabled, "isTurboEnabled", t("SETTINGS.DESCRIPTIONS.ENABLE_TURBO"), toggles.toggleTurbo), rows.turboSpeedRow, renderer.createToggleRow(t("SETTINGS.LABELS.TURBO_SOUNDS"), CONFIG.storageKeys.isTurboSoundsEnabled, "isTurboSoundsEnabled", t("SETTINGS.DESCRIPTIONS.TURBO_SOUNDS")), dependsOnMotion(renderer.createToggleRow(t("SETTINGS.LABELS.TURBO_EFFECT"), CONFIG.storageKeys.isTurboEffectEnabled, "isTurboEffectEnabled", t("SETTINGS.DESCRIPTIONS.TURBO_EFFECT")), "turbo-effect"), dependsOnMotion(renderer.createToggleRow(t("SETTINGS.LABELS.TURBO_PRESSURE"), CONFIG.storageKeys.isTurboPressureEnabled, "isTurboPressureEnabled", t("SETTINGS.DESCRIPTIONS.TURBO_PRESSURE")), "turbo-pressure") ], true);
  }

  function createSpeedPanel(renderer, rows, toggles) {
   const sectionArgs = {
    renderer,
    rows,
    toggles
   };
   return renderer.createTabPanel("speed", t("SETTINGS.SECTIONS.SPEED_CONTROL"), [ createBasicSpeedSection(sectionArgs), createSpeedBehaviorSection(sectionArgs), createTurboSection(sectionArgs), createAutoSpeedSection(sectionArgs) ]);
  }

  function createFactoryResetButton() {
   return el("div", {
    className: "youtubetempo-reset-container"
   }, [ el("button", {
    className: "youtubetempo-danger-zone-btn",
    onclick: () => {
     ModalRenderer.createConfirmation({
      title: t("SETTINGS.LABELS.FACTORY_RESET"),
      message: t("SETTINGS.DESCRIPTIONS.FACTORY_RESET_CONFIRM"),
      confirmText: t("SETTINGS.LABELS.FACTORY_RESET"),
      confirmStyle: "danger",
      onConfirm: () => {
       void Storage.resetAll();
      }
     });
    }
   }, [ el("span", {
    className: "youtubetempo-danger-zone-icon",
    "aria-hidden": "true",
    html: ICONS.settingsResetIcon
   }), el("span", {
    text: t("SETTINGS.LABELS.FACTORY_RESET")
   }) ]) ]);
  }

  function createAdvancedSection(renderer) {
   return renderer.createCollapsibleGroup(t("SETTINGS.SECTIONS.ADVANCED"), "advanced", [ renderer.createToggleRow(t("SETTINGS.LABELS.PERFORMANCE_MODE"), CONFIG.storageKeys.isPerformanceModeEnabled, "isPerformanceModeEnabled", t("SETTINGS.DESCRIPTIONS.PERFORMANCE_MODE")), renderer.createSegmentedRow(t("SETTINGS.LABELS.VIDEO_CODEC"), CONFIG.storageKeys.videoCodecMode, "videoCodecMode", ENUM_SETTING_OPTIONS.videoCodecMode.map(mode => ({
    value: mode,
    label: t(`SETTINGS.LABELS.VIDEO_CODEC_MODES.${mode.toUpperCase()}`),
    tooltip: t(`SETTINGS.DESCRIPTIONS.CODEC_TOOLTIPS.${mode.toUpperCase()}`),
    ...mode === "auto" ? {
     disabled: systemConfig.isPerformanceModeEnabled,
     disabledTooltip: t("SETTINGS.DESCRIPTIONS.CODEC_TOOLTIPS.AUTO_DISABLED_BY_PERF")
    } : {}
   })), CONFIG.defaults.videoCodecMode, t("SETTINGS.DESCRIPTIONS.VIDEO_CODEC")), renderer.createToggleRow(t("SETTINGS.LABELS.DEV_MODE"), CONFIG.storageKeys.isDebugModeEnabled, "isDebugModeEnabled", t("SETTINGS.DESCRIPTIONS.DEV_MODE")), createFactoryResetButton() ], true, "advanced");
  }

  const WATCH_ONLY_CONFIG_KEYS = new Set([ "isPodcastModeEnabled", "isAutoPodcastEnabled", "autoPodcastDelay", "useSliderMode", "isSliderWheelEnabled", "isButtonWheelEnabled", "isSpeedTrailEnabled", "isRemainingTimeEnabled", "isTimeSavedChipEnabled", "isLiveRewindEnabled" ]);

  function applyWatchOnlyMetadata(row, configKey) {
   if (!WATCH_ONLY_CONFIG_KEYS.has(configKey)) {
    return;
   }
   row.dataset.watchOnly = "true";
   const label = row.querySelector(".youtubetempo-settings-label");
   if (label) {
    label.dataset.watchOnlyLabel = t("SETTINGS.BADGES.WATCH_ONLY");
   }
  }

  function createSpeedControlsRow() {
   const initialMode = Storage.loadConfigValue("useSliderMode") ? "slider" : "buttons";
   const control = createSegmentedControl(t("SETTINGS.LABELS.SPEED_CONTROLS"), [ {
    value: "buttons",
    label: t("SETTINGS.LABELS.SPEED_CONTROLS_BUTTONS")
   }, {
    value: "slider",
    label: t("SETTINGS.LABELS.SPEED_CONTROLS_SLIDER")
   } ], initialMode, value => {
    const nextUseSlider = value === "slider";
    interfaceConfig.useSliderMode = nextUseSlider;
    Storage.saveConfigValue("useSliderMode");
    getUIBridge().rebuildControls();
   }, "useSliderMode");
   control.id = "youtubetempo-segmented-useSliderMode";
   const row = createSettingsRowShell(t("SETTINGS.LABELS.SPEED_CONTROLS"), control, {
    description: t("SETTINGS.DESCRIPTIONS.SPEED_CONTROLS"),
    labelStyle: {
     flexGrow: "0"
    }
   });
   applyWatchOnlyMetadata(row, "useSliderMode");
   return row;
  }

  const FX_STYLE_ICONS = {
   lively: ICONS.magic_wand,
   calm: ICONS.fx_calm,
   off: ICONS.fx_off
  };

  const SCREENSHOT_MODE_LABEL_KEYS = {
   file: "SETTINGS.LABELS.SCREENSHOT_FILE",
   clipboard: "SETTINGS.LABELS.SCREENSHOT_COPY"
  };

  function createFxStylePicker(renderer) {
   const options = ENUM_SETTING_OPTIONS.iconEffectStyle.map(value => ({
    value,
    icon: FX_STYLE_ICONS[value],
    label: t(`SETTINGS.FX.${value.toUpperCase()}`),
    tooltip: t(`SETTINGS.FX.${value.toUpperCase()}_HINT`)
   }));
   const grid = renderer.createIconGrid(options, resolveFxStyle(interfaceConfig.iconEffectStyle), value => {
    interfaceConfig.iconEffectStyle = resolveFxStyle(value);
    Storage.saveConfigValue("iconEffectStyle");
    applyFxStyle(value);
   }, 3);
   return el("div", {
    className: "youtubetempo-settings-block"
   }, [ el("div", {
    className: "youtubetempo-settings-label youtubetempo-label-block"
   }, t("SETTINGS.FX.TITLE")), grid ]);
  }

  function createInterfaceSection(renderer) {
   return renderer.createCollapsibleGroup(t("SETTINGS.SECTIONS.INTERFACE"), "interface", [ createSpeedControlsRow(), renderer.createToggleRow(t("SETTINGS.LABELS.MONOCHROME"), CONFIG.storageKeys.isMonochromeIconsEnabled, "isMonochromeIconsEnabled", t("SETTINGS.DESCRIPTIONS.MONOCHROME")), renderer.createToggleRow(t("SETTINGS.LABELS.COMPACT_SETTINGS"), CONFIG.storageKeys.isCompactSettingsEnabled, "isCompactSettingsEnabled", t("SETTINGS.DESCRIPTIONS.COMPACT_SETTINGS")), renderer.createSliderRow(t("SETTINGS.LABELS.SETTINGS_OPACITY"), CONFIG.storageKeys.settingsOpacity, "settingsOpacity", NUMERIC_SETTING_SPECS.settingsOpacity.min, NUMERIC_SETTING_SPECS.settingsOpacity.max, NUMERIC_SETTING_SPECS.settingsOpacity.step, CONFIG.defaults.settingsOpacity, t("SETTINGS.DESCRIPTIONS.SETTINGS_OPACITY"), val => {
    Storage.saveConfigValue("settingsOpacity", val);
    applySettingsOpacity(val);
   }), renderer.createToggleRow(t("SETTINGS.LABELS.SETTINGS_TOOLBAR"), CONFIG.storageKeys.isSettingsToolbarVisible, "isSettingsToolbarVisible", t("SETTINGS.DESCRIPTIONS.SETTINGS_TOOLBAR")), renderer.createToggleRow(t("SETTINGS.LABELS.QUICK_TOOLS"), CONFIG.storageKeys.isQuickToolsHoverEnabled, "isQuickToolsHoverEnabled", t("SETTINGS.DESCRIPTIONS.QUICK_TOOLS")), renderer.createSegmentedRow(t("SETTINGS.LABELS.SCREENSHOT_MODE"), CONFIG.storageKeys.screenshotMode, "screenshotMode", ENUM_SETTING_OPTIONS.screenshotMode.map(value => ({
    value,
    label: t(SCREENSHOT_MODE_LABEL_KEYS[value])
   })), CONFIG.defaults.screenshotMode, t("SETTINGS.DESCRIPTIONS.SCREENSHOT_MODE")), renderer.createToggleRow(t("SETTINGS.LABELS.SHOW_REMAINING"), CONFIG.storageKeys.isRemainingTimeEnabled, "isRemainingTimeEnabled", t("SETTINGS.DESCRIPTIONS.SHOW_REMAINING")), dependsOnMotion(renderer.createToggleRow(t("SETTINGS.LABELS.TIME_SAVED_CHIP"), CONFIG.storageKeys.isTimeSavedChipEnabled, "isTimeSavedChipEnabled", t("SETTINGS.DESCRIPTIONS.TIME_SAVED_CHIP")), "time-saved-chip", {
    isMotion: false,
    isMet: () => interfaceConfig.isTimeSavedEnabled,
    hint: t("SETTINGS.DESCRIPTIONS.NEEDS_TIME_SAVED")
   }), renderer.createToggleRow(t("SETTINGS.LABELS.SOUNDS_CONTROL"), CONFIG.storageKeys.isControlSoundsEnabled, "isControlSoundsEnabled", t("SETTINGS.DESCRIPTIONS.SOUNDS_CONTROL")) ], true);
  }

  function createEffectsSection(renderer) {
   return renderer.createCollapsibleGroup(t("SETTINGS.SECTIONS.EFFECTS"), "effects", [ renderer.createToggleRow(t("SETTINGS.LABELS.REDUCE_MOTION"), CONFIG.storageKeys.isReduceMotionEnabled, "isReduceMotionEnabled", t("SETTINGS.DESCRIPTIONS.REDUCE_MOTION")), dependsOnMotion(createFxStylePicker(renderer), "fx-style"), renderer.createToggleRow(t("SETTINGS.LABELS.SPEED_TRAIL"), CONFIG.storageKeys.isSpeedTrailEnabled, "isSpeedTrailEnabled", t("SETTINGS.DESCRIPTIONS.SPEED_TRAIL")) ], true);
  }

  function createShortcutsSection(renderer) {
   const grid = el("div", {
    className: "youtubetempo-shortcut-grid"
   }, CONFIGURABLE_SHORTCUT_SPECS.map(spec => renderer.createShortcutRow(t(spec.labelKey), storageKey(spec.storageKeyName), spec.configKey, spec.defaultKey, t(spec.descriptionKey))));
   return renderer.createCollapsibleGroup(t("SETTINGS.SECTIONS.SHORTCUTS"), "shortcuts", [ renderer.createToggleRow(t("SETTINGS.LABELS.SC_OVERRIDE"), CONFIG.storageKeys.overrideYouTubeShortcuts, "overrideYouTubeShortcuts", t("SETTINGS.DESCRIPTIONS.SC_OVERRIDE")), grid, renderer.createToggleRow(t("SETTINGS.LABELS.WHEEL_SLIDER"), CONFIG.storageKeys.isSliderWheelEnabled, "isSliderWheelEnabled", t("SETTINGS.DESCRIPTIONS.WHEEL_SLIDER")), renderer.createToggleRow(t("SETTINGS.LABELS.WHEEL_TEXT"), CONFIG.storageKeys.isButtonWheelEnabled, "isButtonWheelEnabled", t("SETTINGS.DESCRIPTIONS.WHEEL_TEXT")) ], true);
  }

  function createSystemPanel(renderer) {
   return renderer.createTabPanel("system", t("SETTINGS.SECTIONS.SYSTEM"), [ createInterfaceSection(renderer), createEffectsSection(renderer), createShortcutsSection(renderer), createAdvancedSection(renderer) ]);
  }

  const SPEED_PANEL_SELECTOR = YOUTUBE_CONTRACT.DOM.NATIVE_SPEED_MENU.SPEED_PANEL;

  const SHORTS_POPUP_SELECTOR = YOUTUBE_CONTRACT.DOM.NATIVE_SPEED_MENU.SHORTS_POPUP;

  const SHORTS_MENU_ITEM_SELECTOR = YOUTUBE_CONTRACT.DOM.NATIVE_SPEED_MENU.SHORTS_MENU_ITEM;

  const EMBED_POPUP_SELECTOR = YOUTUBE_CONTRACT.DOM.NATIVE_SPEED_MENU.EMBED_POPUP;

  const EMBED_MENU_ITEM_SELECTOR = YOUTUBE_CONTRACT.DOM.NATIVE_SPEED_MENU.EMBED_MENU_ITEM;

  const PLAIN_NUMBER = /^\d+(?:[.,]\d+)?$/;

  const SHORTS_SPEED_NUMBER = /^\d+(?:[.,]\d+)?x?$/i;

  function hasMultipleSpeedOptions(popup, itemSelector) {
   let numbers = 0;
   for (const item of popup.querySelectorAll(itemSelector)) {
    const label = item.textContent?.trim() ?? "";
    if (SHORTS_SPEED_NUMBER.test(label)) {
     numbers++;
    } else {
     for (const token of label.split(/\s+/)) {
      if (SHORTS_SPEED_NUMBER.test(token)) {
       numbers++;
       break;
      }
     }
    }
   }
   return numbers >= 3;
  }

  function isShortsSpeedPanelTarget(target) {
   const popup = target.closest(SHORTS_POPUP_SELECTOR);
   if (!popup) return false;
   if (target.closest('input[type="range"], [class*="speed-slider"], [class*="speedslider"], [class*="variable-speed"], [class*="VariableSpeed"]')) {
    return true;
   }
   if (!target.closest(SHORTS_MENU_ITEM_SELECTOR)) return false;
   return hasMultipleSpeedOptions(popup, SHORTS_MENU_ITEM_SELECTOR);
  }

  function isEmbedSpeedPanelTarget(target) {
   const popup = target.closest(EMBED_POPUP_SELECTOR);
   if (!popup) return false;
   if (target.closest('input[type="range"], [class*="speed-slider"], [class*="speedslider"], [class*="variable-speed"], [class*="VariableSpeed"], [class*="PlaybackSpeed"]')) {
    return true;
   }
   if (!target.closest(EMBED_MENU_ITEM_SELECTOR)) return false;
   return hasMultipleSpeedOptions(popup, EMBED_MENU_ITEM_SELECTOR);
  }

  function isSpeedPanelTarget(target) {
   if (target.closest(YOUTUBE_CONTRACT.DOM.NATIVE_SPEED_MENU.SETTINGS_MENU)) {
    if (target.closest(SPEED_PANEL_SELECTOR)) return true;
    const row = target.closest('[role="menuitemradio"]');
    const panel2 = row?.closest(YOUTUBE_CONTRACT.DOM.NATIVE_SPEED_MENU.SETTINGS_PANEL);
    if (!panel2) return false;
    let numbers = 0;
    for (const radio of panel2.querySelectorAll('[role="menuitemradio"]')) {
     if (PLAIN_NUMBER.test(radio.textContent?.trim() ?? "")) numbers++;
    }
    return numbers >= 3;
   }
   if (isShortsPage()) {
    return isShortsSpeedPanelTarget(target);
   }
   return isEmbed() && isEmbedSpeedPanelTarget(target);
  }

  const NATIVE_MENU_ACTIVATION_KEYS = new Set([ "Enter", " ", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End", "PageUp", "PageDown" ]);

  let lastInteractionAt = 0;

  let activeMenuScope = null;

  function attachNativeSpeedMenuTracking() {
   activeMenuScope?.dispose();
   const scope = new DisposalScope;
   activeMenuScope = scope;
   const record = event => {
    const target = event.target;
    if (typeof target?.closest === "function" && isSpeedPanelTarget(target)) {
     lastInteractionAt = Date.now();
    }
   };
   const recordKeyDown = event => {
    if (!NATIVE_MENU_ACTIVATION_KEYS.has(event.key)) {
     return;
    }
    record(event);
   };
   scope.on(document, "pointerdown", record, true);
   scope.on(document, "click", record, true);
   scope.on(document, "keydown", recordKeyDown, true);
   scope.on(document, "input", record, true);
   scope.add(() => {
    if (activeMenuScope === scope) {
     activeMenuScope = null;
    }
   });
   return () => scope.dispose();
  }

  function wasNativeSpeedMenuJustUsed() {
   return Date.now() - lastInteractionAt < TIMINGS.NATIVE_SPEED_MENU_WINDOW;
  }

  function isLiveVideo(videoEl) {
   return videoEl.duration === Infinity || getVideoData()?.isLive === true || playerShowsLive(videoEl);
  }

  function restartSilenceSkipperIfIdle() {
   if (!playbackConfig.isSilenceSkipEnabled || SilenceSkipper.enabled) {
    return;
   }
   if (SilenceSkipper.audioRetryTimer !== null) {
    return;
   }
   SilenceSkipper.audioRetryCount = 0;
   SilenceSkipper.init();
  }

  function createVideoEventHandlers(videoEl, eventState, onVideoEvent) {
   return {
    pause: () => {
     settleAmbientPlayback();
     getUIBridge().updateRemainingTime();
     ReviewManager.pauseMonitor();
     RampManager.stop();
     cancelPendingRateTransition(VocalClarity, true);
     VocalClarity.suspendContext();
     AudioContextManager.scheduleSoundContextSuspend(350);
     PodcastManager.clearAutoTimeout();
     if (SilenceSkipper.isSkipping) {
      SilenceSkipper.returnToNormal();
     }
    },
    play: () => {
     syncAdIndicator();
     ReviewManager.resumeMonitor();
     RampManager.start();
     VocalClarity.resumeContext();
     restartSilenceSkipperIfIdle();
     if (isDocumentHidden() && playbackConfig.isAutoPodcastEnabled && !PodcastManager.isAutoActive && !PodcastManager.autoTimeout) {
      PodcastManager.handleVisibilityChange();
     }
    },
    ended: () => {
     settleAmbientPlayback();
     cancelActiveTurboPress();
     if (PodcastManager.isActive && !(isDocumentHidden() && playbackConfig.isAutoPodcastEnabled)) {
      PodcastManager.disable(true);
     }
    },
    enterpictureinpicture: () => {
     PodcastManager.clearAutoTimeout();
     if (PodcastManager.isAutoActive) {
      PodcastManager.disable(true);
     }
    },
    leavepictureinpicture: () => {
     if (isDocumentHidden() && playbackConfig.isAutoPodcastEnabled && !PodcastManager.isAutoActive && !PodcastManager.autoTimeout) {
      PodcastManager.handleVisibilityChange();
     }
    },
    seeking: () => {
     settleAmbientPlayback(false);
     state.isSeeking = true;
     notifySpeedTrailSeek();
     SoftSeekManager.onSeeking();
    },
    seeked: () => {
     state.isSeeking = false;
     notifySpeedTrailSeek();
     getUIBridge().updateRemainingTime();
     SoftSeekManager.onSeeked();
     const video = state.currentVideoElement;
     if (video && !video.paused && interfaceConfig.isSpeedTrailEnabled) {
      recordSpeedTrail(video);
     }
    },
    loadedmetadata: () => {
     syncAdIndicator();
     const adPlaying = isAdPlaying();
     state.isSeeking = false;
     settleAmbientPlayback(false);
     ReviewManager.cancelIfMediaChanged();
     if (!adPlaying) {
      resetPerVideoState();
      RampManager.resetForNewMedia(videoEl);
     }
     getCoreBridge().loadAndApplyPersistedSpeed();
     syncPreservePitch(videoEl);
     restartSilenceSkipperIfIdle();
     syncPodcastOverlay();
    },
    ratechange: () => {
     syncAdIndicator();
     const overrideActive = getActiveOverrideSource() !== null;
     if (!state.isTurboActive && (!overrideActive || Math.abs(videoEl.playbackRate - getEffectiveSpeed()) > .001) && wasNativeSpeedMenuJustUsed()) {
      const pickedRate = videoEl.playbackRate;
      if (ReviewManager.isActive) {
       ReviewManager.finish("user_speed");
      }
      getCoreBridge().cancelPendingMusicRecheck?.();
      getCoreBridge().applySpeed(pickedRate);
      const effectiveRate = hasBaseSpeed() ? getEffectiveSpeed() : pickedRate;
      notifyExternalPlaybackRate(effectiveRate);
      VocalClarity.handlePlaybackRateChange(effectiveRate);
      updateToolbarIndicators();
      onVideoEvent();
      return;
     }
     if (overrideActive && Math.abs(videoEl.playbackRate - getEffectiveSpeed()) > .001) {
      reassertEffectiveSpeed();
      return;
     }
     if (overrideActive) {
      notifyExternalPlaybackRate(videoEl.playbackRate);
      VocalClarity.handlePlaybackRateChange(videoEl.playbackRate);
      updateToolbarIndicators();
      onVideoEvent();
      return;
     }
     if (getPendingRateForVideo(videoEl) !== null) {
      onVideoEvent();
      return;
     }
     if (videoEl.playbackRate === 1) {
      if (isLiveVideo(videoEl) || isAdPlaying()) {
       return;
      }
      const fallbackStoredSpeed = playbackConfig.isSeparateShortsSpeedEnabled && isShortsPage() ? Storage.loadShortsPlaybackSpeed() : Storage.loadPlaybackSpeed();
      const storedSpeed = state.isMusicSpeedActive || hasBaseSpeed() ? getEffectiveSpeed() : fallbackStoredSpeed;
      if (storedSpeed !== 1) {
       if (!state.isSeeking) {
        const now = Date.now();
        if (!eventState.lastEnforceTime || now - eventState.lastEnforceTime > 2e3) {
         eventState.enforceCount = 0;
        }
        eventState.enforceCount += 1;
        eventState.lastEnforceTime = now;
        if (eventState.enforceCount > 20) {
         if (eventState.enforceCount === 21) {
          ErrorHandler.showNotification(t("NOTIFICATIONS.SPEED_UNSTABLE"), "error");
          console.warn("YouTubeTempo: Circuit Breaker triggered. Too many speed resets.");
         }
         return;
        }
       }
       if (systemConfig.isDebugModeEnabled) {
        Logger.info(`Restoring playback speed to ${storedSpeed}x`);
       }
       if (state.isMusicSpeedActive || hasBaseSpeed()) {
        reassertEffectiveSpeed();
       } else {
        getCoreBridge().applySpeed(storedSpeed);
       }
       return;
      }
     }
     notifyExternalPlaybackRate(videoEl.playbackRate);
     VocalClarity.handlePlaybackRateChange(videoEl.playbackRate);
     updateToolbarIndicators();
     onVideoEvent();
    },
    emptied: () => {
     syncAdIndicator();
     state.isSeeking = false;
     settleAmbientPlayback(false);
     ReviewManager.cancelIfMediaChanged();
     if (!isAdPlaying()) {
      resetPerVideoState();
      RampManager.resetForNewMedia(videoEl);
     }
     getCoreBridge().loadAndApplyPersistedSpeed();
    },
    waiting: () => {
     if (state.isSeeking) {
      return;
     }
     if (isLiveVideo(videoEl) && videoEl.playbackRate > 1 && isAtLiveEdge(videoEl)) {
      if (getActiveOverrideSource() === SPEED_OVERRIDE_SOURCES.SILENCE_SKIP) {
       SilenceSkipper.returnToNormal();
       return;
      }
      if (getActiveOverrideSource() === SPEED_OVERRIDE_SOURCES.TURBO) {
       return;
      }
      if (systemConfig.isDebugModeEnabled) {
       Logger.info(`YouTubeTempo: Live Buffering detected at ${videoEl.playbackRate}x. Resetting to 1.0x.`);
      }
      ErrorHandler.showNotification(t("NOTIFICATIONS.LIVE_BRAKE"), "warning");
      const core = getCoreBridge();
      if (core.imposeRuleBaseSpeed) {
       core.imposeRuleBaseSpeed(1);
      } else {
       setBaseSpeed(1);
      }
      if (playbackConfig.isSpeedTrainerEnabled) {
       RampManager.stop();
      }
     }
    },
    timeupdate: () => {
     if (!eventState.throttledUiUpdate) {
      eventState.throttledUiUpdate = throttle(() => getUIBridge().updateRemainingTime(), 1e3);
     }
     eventState.throttledUiUpdate();
    }
   };
  }

  const videoEventHandlerState = {
   enforceCount: 0,
   lastEnforceTime: 0,
   throttledUiUpdate: null
  };

  let globalInputTeardowns = [];

  const EventHandlers = {
   get enforceCount() {
    return videoEventHandlerState.enforceCount;
   },
   set enforceCount(value) {
    videoEventHandlerState.enforceCount = value;
   },
   get lastEnforceTime() {
    return videoEventHandlerState.lastEnforceTime;
   },
   set lastEnforceTime(value) {
    videoEventHandlerState.lastEnforceTime = value;
   },
   onVideoEvent() {
    if (state.currentVideoElement) {
     getUIBridge().updateSpeedIndicator(state.currentVideoElement.playbackRate);
     getUIBridge().updateRemainingTime();
    }
   },
   setupVideoEventListeners(videoEl) {
    videoEventHandlerState.enforceCount = 0;
    videoEventHandlerState.lastEnforceTime = 0;
    const handlers = createVideoEventHandlers(videoEl, videoEventHandlerState, () => EventHandlers.onVideoEvent());
    const domGovernance = getDomGovernanceController();
    if (domGovernance) {
     const timeUpdateDispatcher = domGovernance.createTimeUpdateDispatcher(() => getUIBridge().updateRemainingTime());
     const triggerUiUpdate = () => timeUpdateDispatcher.trigger();
     videoEventHandlerState.throttledUiUpdate = triggerUiUpdate;
     state.cleanupFunctions.push(() => {
      timeUpdateDispatcher.dispose();
      if (videoEventHandlerState.throttledUiUpdate === triggerUiUpdate) {
       videoEventHandlerState.throttledUiUpdate = null;
      }
     });
    }
    state.cleanupFunctions.push(() => {
     videoEventHandlerState.enforceCount = 0;
     videoEventHandlerState.lastEnforceTime = 0;
     if (!domGovernance) {
      const fallback = videoEventHandlerState.throttledUiUpdate;
      fallback?.cancel?.();
      videoEventHandlerState.throttledUiUpdate = null;
     }
    });
    Object.entries(handlers).forEach(([event, handler]) => {
     videoEl.addEventListener(event, handler, {
      passive: true
     });
     state.cleanupFunctions.push(() => videoEl.removeEventListener(event, handler));
    });
   },
   setupGlobalInputListeners() {
    if (state.globalListenersAttached) return;
    state.globalListenersAttached = true;
    globalInputTeardowns = [ attachTurboInputListeners(), attachNativeSpeedMenuTracking() ];
   },
   cleanupGlobalInputListeners() {
    for (const teardown of globalInputTeardowns) {
     teardown();
    }
    globalInputTeardowns = [];
    state.globalListenersAttached = false;
   },
   async syncPlayerNow() {
    try {
     const domGovernance = getDomGovernanceController();
     await syncPlayerLifecycle({
      cleanupInjectedUI: () => {
       const ui = getUIBridge();
       if (ui.cleanupControls) ui.cleanupControls(); else ui.cleanup();
      },
      cleanupUI: () => Core.cleanup(),
      injectUI: playerControls => getUIBridge().injectUI(playerControls),
      setupVideoEventListeners: videoEl => EventHandlers.setupVideoEventListeners(videoEl),
      syncVideoPresentation: () => getUIBridge().syncVideoPresentation(),
      refreshVideoPresentation: () => getUIBridge().refreshVideoPresentation(),
      updateRemainingTimeVisibility: visible => getUIBridge().updateRemainingTimeVisibility(visible),
      createVideoRefreshDispatcher: domGovernance ? cb => domGovernance.createVideoRefreshDispatcher(cb) : void 0
     });
    } catch (error) {
     Logger.warn("[EventHandlers] Player sync failed:", error);
     if (state.activePlayerControls) Core.cleanup();
    }
   },
   handlePlayerOrVideoChange: debounce(() => {
    void EventHandlers.syncPlayerNow();
   }, CONFIG.ui.debounceRate),
   handleKeyDown(e) {
    handleSettingsMenuKeyDown(e);
   },
   handleClickOutside(event) {
    handleSettingsClickOutside(event);
   }
  };

  function createShortsSection(renderer) {
   return renderer.createCollapsibleGroup(t("SETTINGS.SECTIONS.SHORTS_AND_LIVE"), "shorts", [ renderer.createToggleRow(t("SETTINGS.LABELS.ENABLE_SHORTS"), CONFIG.storageKeys.isShortsEnabled, "isShortsEnabled", t("SETTINGS.DESCRIPTIONS.ENABLE_SHORTS"), () => {
    void EventHandlers.syncPlayerNow();
   }), renderer.createToggleRow(t("SETTINGS.LABELS.SHORTS_AUTO_NEXT"), CONFIG.storageKeys.isShortsAutoNextEnabled, "isShortsAutoNextEnabled", t("SETTINGS.DESCRIPTIONS.SHORTS_AUTO_NEXT"), () => {
    ShortsAutoNext.sync();
    syncShortsControls();
   }), renderer.createToggleRow(t("SETTINGS.LABELS.SHORTS_SEPARATE_SPEED"), CONFIG.storageKeys.isSeparateShortsSpeedEnabled, "isSeparateShortsSpeedEnabled", t("SETTINGS.DESCRIPTIONS.SHORTS_SEPARATE_SPEED"), isChecked => {
    if (isShortsPage() && !playbackConfig.isFixedDefaultSpeedEnabled) {
     const nextSpeed = isChecked ? Storage.loadShortsPlaybackSpeed(1) : Storage.loadPlaybackSpeed(1);
     tryGetCoreBridge()?.applySpeed(nextSpeed, {
      persist: false
     });
    }
   }), renderer.createToggleRow(t("SETTINGS.LABELS.LIVE_REWIND"), CONFIG.storageKeys.isLiveRewindEnabled, "isLiveRewindEnabled", t("SETTINGS.DESCRIPTIONS.LIVE_REWIND"), () => {
    LiveRewind.toggle();
   }) ], true);
  }

  function createEngagementSection({renderer, rows, toggles}) {
   return renderer.createCollapsibleGroup(t("SETTINGS.SECTIONS.PLAYBACK"), "video_ads", [ renderer.createToggleRow(t("SETTINGS.LABELS.CUMULATIVE_SEEK"), CONFIG.storageKeys.isCumulativeSeekEnabled, "isCumulativeSeekEnabled", t("SETTINGS.DESCRIPTIONS.CUMULATIVE_SEEK")), dependsOnMotion(renderer.createToggleRow(t("SETTINGS.LABELS.SEEK_TRAIL"), CONFIG.storageKeys.isSeekTrailEnabled, "isSeekTrailEnabled", t("SETTINGS.DESCRIPTIONS.SEEK_TRAIL")), "seek-trail", {
    isMet: () => playbackConfig.isCumulativeSeekEnabled,
    hint: t("SETTINGS.DESCRIPTIONS.NEEDS_CUMULATIVE_SEEK")
   }), renderer.createToggleRow(t("SETTINGS.LABELS.SOFT_SEEK"), CONFIG.storageKeys.isSoftSeekEnabled, "isSoftSeekEnabled", t("SETTINGS.DESCRIPTIONS.SOFT_SEEK")), renderer.createToggleRow(t("SETTINGS.LABELS.PODCAST_MODE"), null, "isPodcastModeEnabled", t("SETTINGS.DESCRIPTIONS.PODCAST_MODE")), renderer.createToggleRow(t("SETTINGS.LABELS.BG_SAVER"), CONFIG.storageKeys.isAutoPodcastEnabled, "isAutoPodcastEnabled", t("SETTINGS.DESCRIPTIONS.BG_SAVER"), toggles.toggleAutoPodcast), rows.autoPodcastDelayRow ], true);
  }

  function createReviewSection({renderer, rows, toggles}) {
   return renderer.createCollapsibleGroup(t("SETTINGS.SECTIONS.REVIEW"), "review", [ renderer.createToggleRow(t("SETTINGS.LABELS.ENABLE_REVIEW"), CONFIG.storageKeys.isSmartReviewEnabled, "isSmartReviewEnabled", t("SETTINGS.DESCRIPTIONS.ENABLE_REVIEW"), toggles.toggleSmartReview), rows.reviewDurationRow, rows.reviewSpeedRow, rows.reviewScaleRow ], true);
  }

  function createStatRow(label, value, description) {
   return el("div", {
    className: "youtubetempo-settings-row",
    title: description
   }, [ el("span", {
    className: "youtubetempo-settings-label"
   }, label), value ]);
  }

  function createTimeSavedSection(renderer) {
   const thisVideo = el("span", {
    className: "youtubetempo-settings-stat"
   });
   const allTime = el("span", {
    className: "youtubetempo-settings-stat"
   });
   const refresh = () => {
    thisVideo.textContent = UIUtils.formatTime(TimeSaved.getVideoSeconds());
    allTime.textContent = UIUtils.formatTime(TimeSaved.getTotal());
   };
   TimeSaved.onUpdate = refresh;
   refresh();
   const resetRow = el("div", {
    className: "youtubetempo-spatial-reset-row"
   });
   const resetButton = document.createElement("button");
   resetButton.type = "button";
   resetButton.className = "youtubetempo-spatial-reset-btn";
   resetButton.title = t("SETTINGS.DESCRIPTIONS.TIME_SAVED_RESET");
   const resetIcon = document.createElement("span");
   resetIcon.className = "youtubetempo-spatial-reset-icon";
   resetIcon.innerHTML = trustedHTML(sanitizeHTML(ICONS.settingsResetIcon));
   const resetLabel = document.createElement("span");
   resetLabel.className = "youtubetempo-spatial-reset-label";
   resetLabel.textContent = t("SETTINGS.LABELS.TIME_SAVED_RESET");
   resetButton.append(resetIcon, resetLabel);
   resetButton.addEventListener("click", () => {
    TimeSaved.reset();
    renderTimeSavedChip();
   });
   resetRow.appendChild(resetButton);
   return renderer.createCollapsibleGroup(t("SETTINGS.SECTIONS.TIME_SAVED"), "time_saved", [ renderer.createToggleRow(t("SETTINGS.LABELS.TIME_SAVED"), CONFIG.storageKeys.isTimeSavedEnabled, "isTimeSavedEnabled", t("SETTINGS.DESCRIPTIONS.TIME_SAVED")), createStatRow(t("SETTINGS.LABELS.TIME_SAVED_VIDEO"), thisVideo, t("SETTINGS.DESCRIPTIONS.TIME_SAVED_VIDEO")), createStatRow(t("SETTINGS.LABELS.TIME_SAVED_TOTAL"), allTime, t("SETTINGS.DESCRIPTIONS.TIME_SAVED_TOTAL")), resetRow ], true);
  }

  function createToolsPanel(renderer, rows, toggles) {
   const sectionArgs = {
    renderer,
    rows,
    toggles
   };
   return renderer.createTabPanel("tools", t("SETTINGS.SECTIONS.FEATURES"), [ createEngagementSection(sectionArgs), createShortsSection(renderer), createReviewSection(sectionArgs), createTimeSavedSection(renderer) ]);
  }

  function createSettingsPanels({renderer, rows, toggles}) {
   return {
    speed: createSpeedPanel(renderer, rows, toggles),
    audio: createAudioPanel(renderer),
    tools: createToolsPanel(renderer, rows, toggles),
    system: createSystemPanel(renderer)
   };
  }

  const DIALOG_TITLE_ID = "youtubetempo-settings-title-id";

  function createDynamicRows(renderer) {
   return {
    startSpeedRow: renderer.createRow(t("SETTINGS.LABELS.START_SPEED"), null, "fixedDefaultSpeedValue", playbackConfig.minSpeed, playbackConfig.maxSpeed, playbackConfig.speedStep, void 0, t("SETTINGS.DESCRIPTIONS.START_SPEED")),
    trainerIntervalRow: renderer.createRow(t("SETTINGS.LABELS.TRAINER_INTERVAL"), null, "speedTrainerInterval", NUMERIC_SETTING_SPECS.speedTrainerInterval.min, NUMERIC_SETTING_SPECS.speedTrainerInterval.max, NUMERIC_SETTING_SPECS.speedTrainerInterval.step, void 0, t("SETTINGS.DESCRIPTIONS.TRAINER_INTERVAL")),
    trainerStepRow: renderer.createRow(t("SETTINGS.LABELS.TRAINER_STEP"), null, "speedTrainerStep", NUMERIC_SETTING_SPECS.speedTrainerStep.min, NUMERIC_SETTING_SPECS.speedTrainerStep.max, NUMERIC_SETTING_SPECS.speedTrainerStep.step, void 0, t("SETTINGS.DESCRIPTIONS.TRAINER_STEP")),
    turboSpeedRow: renderer.createRow(t("SETTINGS.LABELS.TURBO_SPEED"), null, "turboSpeed", NUMERIC_SETTING_SPECS.turboSpeed.min, NUMERIC_SETTING_SPECS.turboSpeed.max, playbackConfig.speedStep, void 0, t("SETTINGS.DESCRIPTIONS.TURBO_SPEED")),
    reviewDurationRow: renderer.createRow(t("SETTINGS.LABELS.REVIEW_DURATION"), null, "smartReviewDuration", NUMERIC_SETTING_SPECS.smartReviewDuration.min, NUMERIC_SETTING_SPECS.smartReviewDuration.max, NUMERIC_SETTING_SPECS.smartReviewDuration.step, void 0, t("SETTINGS.DESCRIPTIONS.REVIEW_DURATION")),
    reviewSpeedRow: renderer.createRow(t("SETTINGS.LABELS.REVIEW_SPEED"), null, "smartReviewSpeed", playbackConfig.minSpeed, playbackConfig.maxSpeed, playbackConfig.speedStep, void 0, t("SETTINGS.DESCRIPTIONS.REVIEW_SPEED"), value => typeof value === "number" && value >= playbackConfig.minSpeed && value <= playbackConfig.maxSpeed),
    reviewScaleRow: renderer.createToggleRow(t("SETTINGS.LABELS.REVIEW_SCALE"), null, "isScaledReviewDurationEnabled", t("SETTINGS.DESCRIPTIONS.REVIEW_SCALE")),
    autoPodcastDelayRow: renderer.createRow(t("SETTINGS.LABELS.BG_DELAY"), null, "autoPodcastDelay", NUMERIC_SETTING_SPECS.autoPodcastDelay.min, NUMERIC_SETTING_SPECS.autoPodcastDelay.max, NUMERIC_SETTING_SPECS.autoPodcastDelay.step, void 0, t("SETTINGS.DESCRIPTIONS.BG_DELAY"))
   };
  }

  function createToggleHandlers(rows) {
   const toggleFixedStart = isChecked => {
    setRowVisibility(rows.startSpeedRow, isChecked);
   };
   const syncSpeedTrainerRows = isChecked => {
    setRowVisibility(rows.trainerIntervalRow, isChecked);
    setRowVisibility(rows.trainerStepRow, isChecked);
   };
   const toggleSpeedTrainer = isChecked => {
    syncSpeedTrainerRows(isChecked);
    if (isChecked) {
     RampManager.restart();
    } else {
     RampManager.stop();
    }
   };
   const toggleTurbo = isChecked => {
    setRowVisibility(rows.turboSpeedRow, isChecked);
   };
   const toggleSmartReview = isChecked => {
    setRowVisibility(rows.reviewDurationRow, isChecked);
    setRowVisibility(rows.reviewSpeedRow, isChecked);
    setRowVisibility(rows.reviewScaleRow, isChecked);
   };
   const syncAutoPodcastRows = isChecked => {
    setRowVisibility(rows.autoPodcastDelayRow, isChecked);
   };
   const toggleAutoPodcast = isChecked => {
    syncAutoPodcastRows(isChecked);
    if (!isChecked) {
     PodcastManager.clearAutoTimeout();
     if (PodcastManager.isAutoActive) {
      PodcastManager.disable(true);
     }
    } else if (isDocumentHidden()) {
     PodcastManager.handleVisibilityChange();
    }
   };
   toggleFixedStart(playbackConfig.isFixedDefaultSpeedEnabled);
   syncSpeedTrainerRows(playbackConfig.isSpeedTrainerEnabled);
   toggleTurbo(playbackConfig.isTurboEnabled);
   toggleSmartReview(playbackConfig.isSmartReviewEnabled);
   syncAutoPodcastRows(playbackConfig.isAutoPodcastEnabled);
   return {
    toggleAutoPodcast,
    toggleFixedStart,
    toggleSmartReview,
    toggleSpeedTrainer,
    toggleTurbo
   };
  }

  function createSettingsMenu(renderer) {
   const rows = createDynamicRows(renderer);
   const toggles = createToggleHandlers(rows);
   const panels = createSettingsPanels({
    renderer,
    rows,
    toggles
   });
   const contentArea = el("div", {
    className: "ytt-tab-content-area"
   });
   Object.values(panels).forEach(panel2 => contentArea.appendChild(panel2));
   const renderedTabIds = SETTINGS_TABS.map(tab => tab.id);
   const storedTabId = Storage.loadActiveSettingsTab("speed");
   let activeTabId = renderedTabIds.includes(storedTabId) ? storedTabId : renderedTabIds[0];
   const switchTab = id => {
    tabList.querySelectorAll(".ytt-tab-btn").forEach(btn => {
     const isActive = btn.dataset.tab === id;
     btn.classList.toggle("active", isActive);
     btn.setAttribute("aria-selected", String(isActive));
    });
    contentArea.querySelectorAll(".ytt-tab-panel").forEach(panel2 => {
     panel2.classList.toggle("active", panel2.id === `ytt-panel-${id}`);
    });
    tabList.style.setProperty("--ytt-tab-index", String(renderedTabIds.indexOf(id)));
    tabList.dataset.tone = SETTINGS_TAB_TONES[id];
    activeTabId = id;
    Storage.saveActiveSettingsTab(id);
    if (state.isSettingsUIVisible) {
     positionSettingsMenu();
    }
   };
   const tabList = createSettingsTabList((id, icon2, title, shortLabel, onClick) => renderer.createTabBtn(id, icon2, title, shortLabel, onClick), switchTab);
   switchTab(activeTabId);
   const {toolbar} = createSettingsToolbar();
   const settingsInner = el("div", {
    className: "ytt-settings-inner",
    style: "display: flex; flex-direction: column; flex: 1; min-height: 0; overflow: hidden; border-radius: 12px;"
   }, [ el("h2", {
    id: DIALOG_TITLE_ID,
    className: "youtubetempo-sr-only",
    text: t("SETTINGS.TITLE")
   }), renderer.createHeader(), el("div", {
    className: "ytt-tabs-container"
   }, [ contentArea, toolbar, tabList ]) ]);
   state.settingsInnerElement = settingsInner;
   state.settingsMenuElement = el("div", {
    className: "youtubetempo-settings-menu",
    role: "dialog",
    "aria-labelledby": DIALOG_TITLE_ID,
    "aria-modal": "true"
   }, [ settingsInner ]);
   syncSettingsTabsOrder(state.settingsMenuElement, isShortsPage());
   TooltipManager.register(state.settingsMenuElement);
   return state.settingsMenuElement;
  }

  function createCollapsibleGroup(title, id, contentElements, isInitiallyCollapsed = false, tier = "core") {
   const storageKey2 = getSettingsGroupStateStorageKey(id);
   const startsCollapsed = isInitiallyCollapsed || tier === "advanced";
   const storedCollapsed = Storage.load(storageKey2, startsCollapsed);
   let isCollapsed = typeof storedCollapsed === "boolean" ? storedCollapsed : startsCollapsed;
   const contentId = `youtubetempo-group-content-${id}`;
   const look = SETTINGS_GROUP_LOOK[id];
   const group = el("div", {
    className: `youtubetempo-settings-group${isCollapsed ? " youtubetempo-group-collapsed" : ""}`,
    "data-tone": look?.tone
   });
   const setCollapsed = collapsed => {
    if (isCollapsed === collapsed) return;
    isCollapsed = collapsed;
    group.classList.toggle("youtubetempo-group-collapsed", isCollapsed);
    header.setAttribute("aria-expanded", String(!isCollapsed));
    Storage.save(storageKey2, isCollapsed);
   };
   group.collapse = () => setCollapsed(true);
   const headerAttributes = {
    className: "youtubetempo-settings-group-header",
    "aria-expanded": !isCollapsed,
    "aria-controls": contentId,
    onclick: () => {
     if (isCollapsed) {
      const root = group.closest(".ytt-tab-panel") ?? group.getRootNode();
      const allGroups = root.querySelectorAll(".youtubetempo-settings-group");
      allGroups.forEach(otherGroup => {
       if (otherGroup !== group && typeof otherGroup.collapse === "function") {
        otherGroup.collapse();
       }
      });
     }
     setCollapsed(!isCollapsed);
    }
   };
   headerAttributes["data-tier"] = tier;
   const header = el("button", headerAttributes, [ look ? el("span", {
    className: "youtubetempo-group-icon",
    html: ICONS[look.icon],
    "aria-hidden": "true"
   }) : null, el("span", {
    className: "youtubetempo-group-title"
   }, title), el("span", {
    className: "youtubetempo-group-header-arrow",
    html: ICONS.chevron
   }) ]);
   const content = el("div", {
    className: "youtubetempo-settings-group-content",
    id: contentId
   }, [ el("div", {
    className: "youtubetempo-collapse-inner"
   }, contentElements) ]);
   group.append(header, content);
   return group;
  }

  function createCollapsibleSubgroup(title, id, contentElements, isInitiallyCollapsed = true, tier = "core") {
   const storageKey2 = getSettingsSubgroupStateStorageKey(id);
   const storedCollapsed = Storage.load(storageKey2, isInitiallyCollapsed);
   let isCollapsed = typeof storedCollapsed === "boolean" ? storedCollapsed : isInitiallyCollapsed;
   const contentId = `youtubetempo-subgroup-content-${id}`;
   const subgroup = el("div", {
    className: `youtubetempo-settings-subgroup-collapsible${isCollapsed ? " youtubetempo-subgroup-collapsed" : ""}`
   });
   const setCollapsed = collapsed => {
    isCollapsed = collapsed;
    subgroup.classList.toggle("youtubetempo-subgroup-collapsed", isCollapsed);
    header.setAttribute("aria-expanded", String(!isCollapsed));
    Storage.save(storageKey2, isCollapsed);
   };
   const header = el("button", {
    className: "youtubetempo-subgroup-header",
    "aria-expanded": !isCollapsed,
    "aria-controls": contentId,
    "data-tier": tier,
    onclick: () => setCollapsed(!isCollapsed)
   }, [ el("span", {}, title), el("span", {
    className: "youtubetempo-subgroup-header-arrow",
    html: ICONS.chevron
   }) ]);
   const content = el("div", {
    className: "youtubetempo-subgroup-content",
    id: contentId
   }, [ el("div", {
    className: "youtubetempo-collapse-inner"
   }, contentElements) ]);
   subgroup.append(header, content);
   return subgroup;
  }

  function createSubgroup(title, contentElements) {
   return el("div", {
    className: "youtubetempo-settings-subgroup"
   }, [ el("div", {
    className: "youtubetempo-settings-subgroup-header"
   }, title), ...contentElements ]);
  }

  function applySpeedBoundSettings(key, value, baseSpeed2) {
   const bounds = {
    min: playbackConfig.minSpeed,
    max: playbackConfig.maxSpeed
   };
   const invertedBounds = bounds.min > bounds.max ? {
    ...bounds
   } : null;
   const changes = {};
   function commit(field2, next) {
    const previous = playbackConfig[field2];
    if (previous === next) return;
    playbackConfig[field2] = next;
    Storage.saveConfigValue(field2, next);
    changes[field2] = {
     previous,
     value: next
    };
   }
   if (invertedBounds) {
    const counterpart = key === "minSpeed" ? "maxSpeed" : "minSpeed";
    commit(counterpart, value);
    bounds.min = value;
    bounds.max = value;
   }
   const constrain = speed => invertedBounds ? clampSpeed(speed, bounds) : key === "minSpeed" ? Math.max(value, speed) : Math.min(value, speed);
   for (const field2 of [ "smartReviewSpeed", "fixedDefaultSpeedValue" ]) {
    const next = constrain(playbackConfig[field2]);
    if (next !== playbackConfig[field2]) {
     commit(field2, Number(clampSpeed(Number(next.toFixed(2)), bounds).toFixed(4)));
    }
   }
   const nextBase = baseSpeed2 === null ? null : constrain(baseSpeed2);
   return {
    bounds,
    invertedBounds,
    changes,
    playback: baseSpeed2 !== null && nextBase !== null && nextBase !== baseSpeed2 ? {
     previous: baseSpeed2,
     value: nextBase
    } : null
   };
  }

  function findSettingsRow(id) {
   const menu = state.settingsMenuElement;
   if (menu) {
    const found = menu.querySelector(`#${id}`);
    if (found) return found;
   }
   return document.getElementById(id);
  }

  function applySpeedBoundaryEffects(configKey, newValue) {
   if (configKey !== "minSpeed" && configKey !== "maxSpeed") return false;
   const result = applySpeedBoundSettings(configKey, newValue, state.currentVideoElement ? getUserSpeed() : null);
   for (const key of [ "fixedDefaultSpeedValue", "smartReviewSpeed" ]) {
    const input = findSettingsRow(`youtubetempo-input-${key}`);
    if (input) {
     input.min = String(result.bounds.min);
     input.max = String(result.bounds.max);
    }
   }
   for (const key of [ "minSpeed", "maxSpeed", "smartReviewSpeed", "fixedDefaultSpeedValue" ]) {
    const change = result.changes[key];
    if (!change) continue;
    const input = findSettingsRow(`youtubetempo-input-${key}`);
    if (input) setFieldValue(input, change.value);
   }
   if (result.invertedBounds) {
    ErrorHandler.showNotification(t("NOTIFICATIONS.SPEED_BOUNDS_INVERTED", {
     min: result.invertedBounds.min.toFixed(2),
     max: result.invertedBounds.max.toFixed(2)
    }));
   }
   const start = result.changes.fixedDefaultSpeedValue;
   if (start) {
    ErrorHandler.showNotification(t("NOTIFICATIONS.START_SPEED_CLAMPED", {
     old: start.previous.toFixed(2),
     new: start.value.toFixed(2)
    }));
   }
   if (result.playback) {
    if (state.isTrainerSpeedActive) {
     const storedSpeed = Storage.loadPlaybackSpeed();
     const clampedStored = clampSpeed(storedSpeed, result.bounds);
     if (clampedStored !== storedSpeed) {
      Storage.savePlaybackSpeed(clampedStored);
     }
     const storedShortsSpeed = Storage.loadShortsPlaybackSpeed();
     const clampedShortsStored = clampSpeed(storedShortsSpeed, result.bounds);
     if (clampedShortsStored !== storedShortsSpeed) {
      Storage.saveShortsPlaybackSpeed(clampedShortsStored);
     }
     getCoreBridge().applySpeed(result.playback.value, {
      persist: false
     });
    } else {
     getCoreBridge().setPlaybackSpeed(result.playback.value);
    }
    ErrorHandler.showNotification(t(configKey === "minSpeed" ? "NOTIFICATIONS.SPEED_MIN" : "NOTIFICATIONS.SPEED_MAX", {
     old: result.playback.previous.toFixed(2),
     new: result.playback.value.toFixed(2)
    }));
   } else if (getActiveOverrideSource() !== null) {
    reassertEffectiveSpeed();
   }
   return true;
  }

  const SPEED_RELATED_INPUT_IDS = [ "turboSpeed", "minSpeed", "maxSpeed", "fixedDefaultSpeedValue", "smartReviewSpeed" ];

  function attachSpeedStepSync(input) {
   const syncStep = () => {
    const rawStep = parseFieldValue(input.value);
    if (isNaN(rawStep) || rawStep <= 0) {
     return;
    }
    const {min, max} = liveFieldBounds(input, 0, Infinity);
    const newStep = Math.min(max, Math.max(min, rawStep));
    const settingsContainer = input.closest(".youtubetempo-settings-menu");
    if (!settingsContainer) {
     return;
    }
    SPEED_RELATED_INPUT_IDS.forEach(key => {
     const target = settingsContainer.querySelector(`#youtubetempo-input-${key}`);
     if (target) {
      target.step = String(newStep);
     }
    });
   };
   input.addEventListener("input", syncStep);
   input.addEventListener("change", syncStep);
  }

  function applyInputRowEffects(configKey, newValue) {
   applySpeedBoundaryEffects(configKey, newValue);
   if (configKey === "audioBalance") {
    VocalClarity.updateAudioParams();
   }
   if (configKey === "autoPodcastDelay" && isDocumentHidden() && playbackConfig.isAutoPodcastEnabled && !PodcastManager.isAutoActive) {
    PodcastManager.handleVisibilityChange();
   }
   if ([ "minSpeed", "maxSpeed", "speedStep" ].includes(configKey)) {
    getUIBridge().updateSliderSettings();
    if (state.currentVideoElement) {
     getUIBridge().updateSpeedIndicator(state.currentVideoElement.playbackRate);
    }
    if (configKey === "minSpeed" || configKey === "maxSpeed") {
     syncSpeedTrail();
    }
   }
  }

  function createSpinnerButton(label, direction, input, min, max, step) {
   const button = document.createElement("button");
   button.className = `youtubetempo-spinner-btn youtubetempo-spinner-btn--${direction < 0 ? "dec" : "inc"}`;
   button.type = "button";
   button.textContent = label;
   button.setAttribute("aria-label", direction < 0 ? "Decrease value" : "Increase value");
   let spinScope = null;
   function stopSpin() {
    spinScope?.dispose();
    spinScope = null;
   }
   const stepValue = () => {
    if (!input.isConnected || !button.isConnected) {
     stopSpin();
     return;
    }
    const current = parseFieldValue(input.value);
    const currentStep = parseFloat(input.step) || step;
    const bounds = liveFieldBounds(input, min, max);
    const newValue = Math.min(bounds.max, Math.max(bounds.min, Math.round((current + direction * currentStep) * 100) / 100));
    if (!Number.isFinite(newValue) || newValue === current) {
     stopSpin();
     return;
    }
    setFieldValue(input, newValue);
    input.dispatchEvent(new Event("change"));
    if (direction < 0 ? newValue <= bounds.min : newValue >= bounds.max) stopSpin();
   };
   button.addEventListener("mousedown", event => {
    if (event.button !== 0) return;
    stopSpin();
    event.preventDefault();
    const scope = new DisposalScope;
    spinScope = scope;
    for (const type of [ "mouseup", "blur", "pagehide", "pointercancel", "contextmenu", "dragstart" ]) {
     scope.on(window, type, stopSpin, true);
    }
    scope.on(document, "mouseleave", stopSpin);
    scope.on(document, "visibilitychange", () => {
     if (isDocumentHidden()) stopSpin();
    });
    stepValue();
    scope.setTimeout(() => {
     scope.setInterval(stepValue, 100);
    }, 500);
   });
   button.addEventListener("click", event => {
    if (event.detail === 0) stepValue();
   });
   return button;
  }

  function createRow(labelText, storageKey2, configKey, min, max, step, defaultValue, description = null, accepts = null) {
   const inputId = `youtubetempo-input-${configKey}`;
   const fallbackValue = Number(readConfigField(configKey) ?? min);
   const {defaultValue: resolvedDefaultValue, storageKey: resolvedStorageKey} = resolveSchemaBinding(configKey, storageKey2, defaultValue, fallbackValue);
   const loadedValue = loadBoundConfigValue(configKey, {
    storageKey: resolvedStorageKey,
    defaultValue: resolvedDefaultValue,
    fallbackValue: readConfigField(configKey),
    accepts
   });
   const clampedValue = Math.max(min, Math.min(max, loadedValue));
   if (clampedValue !== loadedValue) {
    writeConfigField(configKey, clampedValue);
   }
   const savedValue = clampedValue;
   const input = el("input", {
    id: inputId,
    className: "youtubetempo-settings-input",
    ...numberFieldAttributes(configKey, savedValue, min, max, step),
    onchange: e => {
     const target = e.target;
     let newValue = parseFieldValue(target.value);
     if (isNaN(newValue)) newValue = resolvedDefaultValue;
     const bounds = liveFieldBounds(target, min, max);
     newValue = Math.max(bounds.min, Math.min(bounds.max, newValue));
     newValue = parseFloat(newValue.toFixed(4));
     setFieldValue(target, newValue);
     writeConfigField(configKey, newValue);
     if (resolvedStorageKey) {
      Storage.save(resolvedStorageKey, newValue);
     }
     applyInputRowEffects(configKey, newValue);
    }
   });
   attachArrowStepping(input);
   if (configKey === "speedStep") {
    attachSpeedStepSync(input);
   }
   const resetButton = createResetButton(() => {
    setFieldValue(input, resolvedDefaultValue);
    input.dispatchEvent(new Event("change"));
    ErrorHandler.showNotification(labelText.replace(":", "") + " " + t("NOTIFICATIONS.RESET"));
   });
   const inputWrapper = createInputWrapper([ resetButton, createSpinnerButton("−", -1, input, min, max, step), input, createSpinnerButton("+", 1, input, min, max, step) ]);
   const row = createSettingsRowShell(labelText, inputWrapper, {
    description,
    inputId
   });
   applyWatchOnlyMetadata(row, configKey);
   return row;
  }

  function saveSliderValue(state2, value) {
   state2.slider.value = String(value);
   setSliderProgress(state2.slider);
   setFieldValue(state2.numberInput, value);
   state2.writeConfig(value);
   if (state2.storageKey) {
    Storage.save(state2.storageKey, value);
   }
   if (state2.onChangeCallback) {
    state2.onChangeCallback(value);
   }
   if (state2.onCommitCallback) {
    state2.onCommitCallback(value);
   }
  }

  function normalizeSliderNumberValue(rawValue, min, max, defaultValue) {
   let newValue = parseFieldValue(rawValue);
   if (isNaN(newValue)) {
    newValue = defaultValue;
   }
   return Math.min(Math.max(newValue, min), max);
  }

  function handleSliderInput(state2, value) {
   setSliderProgress(state2.slider);
   setFieldValue(state2.numberInput, value);
   state2.writeConfig(value);
   if (state2.onChangeCallback) {
    state2.onChangeCallback(value);
   }
  }

  function handleSliderCommit(state2, value) {
   saveSliderValue(state2, value);
  }

  function handleSliderReset(state2, labelText) {
   saveSliderValue(state2, state2.defaultValue);
   ErrorHandler.showNotification(labelText.replace(":", "") + " Reset");
  }

  function handleSliderDoubleClick(state2, labelText) {
   saveSliderValue(state2, state2.defaultValue);
   state2.slider.style.cursor = "grabbing";
   setTimeout(() => {
    state2.slider.style.cursor = "grab";
   }, 150);
   ErrorHandler.showNotification(`${labelText.replace(":", "")} -> ${state2.defaultValue}`, "info", 1500);
  }

  function createSliderRow(labelText, storageKey2, configKey, min, max, step, defaultValue, description = null, onChangeCallback = null, onCommitCallback = null) {
   const inputId = `youtubetempo-slider-${configKey}`;
   const numInputId = `youtubetempo-input-${configKey}`;
   const fallbackValue = Number(readConfigField(configKey) ?? min);
   const {defaultValue: resolvedDefaultValue, storageKey: resolvedStorageKey} = resolveSchemaBinding(configKey, storageKey2, defaultValue, fallbackValue);
   const savedValue = loadBoundConfigValue(configKey, {
    storageKey: resolvedStorageKey,
    defaultValue: resolvedDefaultValue,
    fallbackValue: readConfigField(configKey)
   });
   const sliderState = {
    configKey,
    writeConfig: value => writeConfigField(configKey, value),
    defaultValue: resolvedDefaultValue,
    numberInput: null,
    onChangeCallback,
    onCommitCallback,
    slider: null,
    storageKey: resolvedStorageKey
   };
   const slider = el("input", {
    id: inputId,
    className: "youtubetempo-settings-range",
    type: "range",
    min,
    max,
    step,
    value: savedValue,
    oninput: e => {
     const newValue = parseFloat(e.target.value);
     handleSliderInput(sliderState, newValue);
    },
    onchange: e => {
     const newValue = parseFloat(e.target.value);
     handleSliderCommit(sliderState, newValue);
    },
    ondblclick: () => {
     handleSliderDoubleClick(sliderState, labelText);
    }
   });
   const numberInput = el("input", {
    id: numInputId,
    className: "youtubetempo-settings-input",
    ...numberFieldAttributes(configKey, savedValue, min, max, step),
    onchange: e => {
     const target = e.target;
     const newValue = normalizeSliderNumberValue(target.value, min, max, resolvedDefaultValue);
     setFieldValue(target, newValue);
     handleSliderCommit(sliderState, newValue);
    }
   });
   attachArrowStepping(numberInput);
   sliderState.numberInput = numberInput;
   sliderState.slider = slider;
   setSliderProgress(slider);
   const resetButton = createResetButton(() => {
    handleSliderReset(sliderState, labelText);
   }, "Reset");
   const inputWrapper = createInputWrapper([ resetButton, slider, numberInput ]);
   return createSettingsRowShell(labelText, inputWrapper, {
    description,
    inputId
   });
  }

  const NOT_A_BINDING = new Set([ "Control", "Alt", "Shift", "Meta", "AltGraph", "CapsLock", "NumLock", "ScrollLock", "Dead", "Process", "Unidentified" ]);

  const activeCaptureScopes = new Set;

  function disposeShortcutCaptures() {
   for (const scope of [ ...activeCaptureScopes ]) {
    scope.dispose();
   }
   activeCaptureScopes.clear();
  }

  function syncShortcut(configKey, value) {
   const shortcutId = Object.hasOwn(SHORTCUT_ID_BY_CONFIG_KEY, configKey) ? SHORTCUT_ID_BY_CONFIG_KEY[configKey] : void 0;
   if (!shortcutId) return;
   const {key, modifiers} = parseShortcutBinding(value);
   ShortcutManager.updateKey(shortcutId, key, modifiers);
   if (configKey === "shortcutPodcast") {
    syncPodcastOverlay();
   }
  }

  function syncShortcutInputHint(input, binding) {
   const {key, modifiers} = parseShortcutBinding(binding);
   const isBareSingleChar = modifiers.length === 0 && key.length === 1 && /^[a-z0-9]$/i.test(key);
   const hint = isBareSingleChar && !systemConfig.overrideYouTubeShortcuts ? `${t("SETTINGS.LABELS.SC_OVERRIDE")}: ${t("SETTINGS.DESCRIPTIONS.SC_OVERRIDE")}` : "";
   TooltipManager.setText(input, hint);
  }

  function createShortcutRow(labelText, storageKey2, configKey, defaultValue, description = null) {
   const inputId = `youtubetempo-shortcut-${configKey}`;
   const {defaultValue: resolvedDefaultValue, storageKey: resolvedStorageKey} = resolveSchemaBinding(configKey, storageKey2, defaultValue, String(readConfigField(configKey) ?? ""));
   const savedValue = loadBoundConfigValue(configKey, {
    storageKey: resolvedStorageKey,
    defaultValue: resolvedDefaultValue,
    fallbackValue: readConfigField(configKey)
   });
   let captureScope = null;
   const input = el("input", {
    id: inputId,
    className: "youtubetempo-settings-input",
    type: "text",
    value: savedValue,
    onfocus: e => {
     captureScope?.dispose();
     const scope = new DisposalScope;
     captureScope = scope;
     activeCaptureScopes.add(scope);
     scope.add(() => {
      activeCaptureScopes.delete(scope);
      if (captureScope === scope) {
       captureScope = null;
      }
     });
     const target = e.target;
     const cancelCapture = () => {
      scope.dispose();
      target.value = String(readConfigField(configKey) ?? "");
      target.blur();
     };
     scope.on(window, "blur", cancelCapture);
     scope.on(document, "visibilitychange", () => {
      if (isDocumentHidden()) cancelCapture();
     });
     target.value = "Press a key...";
    },
    onblur: e => {
     captureScope?.dispose();
     captureScope = null;
     e.target.value = String(readConfigField(configKey) ?? "");
    },
    onkeydown: e => {
     if (e.isComposing || e.keyCode === 229) {
      return;
     }
     if (e.key === "Tab") {
      return;
     }
     e.preventDefault();
     if (e.key === "Escape") {
      input.value = String(readConfigField(configKey) ?? "");
      input.blur();
      return;
     }
     const pressed = e.key === " " ? "Space" : e.key;
     if (NOT_A_BINDING.has(pressed)) {
      return;
     }
     const altGraph = isAltGraphHeld(e);
     const parts = [];
     if (e.ctrlKey && !altGraph) parts.push("Ctrl");
     if (e.altKey && !altGraph) parts.push("Alt");
     if (e.shiftKey) parts.push("Shift");
     if (e.metaKey) parts.push("Meta");
     const displayKey = pressed.length === 1 ? pressed.toUpperCase() : pressed;
     parts.push(displayKey.toLowerCase() === pressed.toLowerCase() ? displayKey : pressed);
     const binding = parts.join("+");
     input.value = binding;
     writeConfigField(configKey, binding);
     if (resolvedStorageKey) {
      Storage.save(resolvedStorageKey, binding);
     }
     syncShortcut(configKey, binding);
     syncShortcutInputHint(input, binding);
     input.blur();
    }
   });
   syncShortcutInputHint(input, savedValue);
   registerToolbarToggleMirror(`shortcut-hint-${configKey}`, () => {
    syncShortcutInputHint(input, String(readConfigField(configKey) ?? ""));
   });
   const resetButton = createResetButton(() => {
    input.value = resolvedDefaultValue;
    writeConfigField(configKey, resolvedDefaultValue);
    if (resolvedStorageKey) {
     Storage.save(resolvedStorageKey, resolvedDefaultValue);
    }
    syncShortcut(configKey, resolvedDefaultValue);
    syncShortcutInputHint(input, resolvedDefaultValue);
    ErrorHandler.showNotification(labelText.replace(":", "") + " " + t("NOTIFICATIONS.RESET"));
    input.dispatchEvent(new Event("change"));
    input.dispatchEvent(new Event("blur"));
   });
   const inputWrapper = createInputWrapper([ resetButton, input ]);
   return createSettingsRowShell(labelText, inputWrapper, {
    description,
    inputId
   });
  }

  const TOGGLE_SIDE_EFFECTS = {
   isRemainingTimeEnabled: val => getUIBridge().updateRemainingTimeVisibility(val),
   isReduceMotionEnabled: val => {
    applyReduceMotion(val);
    refreshSpeedFrame();
   },
   isSilenceWaveEnabled: () => refreshSpeedFrame(),
   isSpeedTrailEnabled: () => refreshAmbient(),
   isTimeSavedEnabled: () => refreshAmbient(),
   isTimeSavedChipEnabled: () => refreshAmbient(),
   isCompactSettingsEnabled: val => {
    applyCompactSettings(val);
    positionSettingsMenu();
   },
   isSettingsToolbarVisible: val => {
    const toolbar = state.settingsMenuElement?.querySelector(".ytt-toolbar");
    if (toolbar) {
     toolbar.hidden = !val;
    }
    positionSettingsMenu();
   },
   isMonochromeIconsEnabled: val => getUIBridge().toggleMonochromeMode(val),
   isPodcastModeEnabled: val => {
    if (val) {
     PodcastManager.enable();
    } else {
     PodcastManager.disable();
    }
   },
   isSmartReviewEnabled: val => {
    if (!val && ReviewManager.isActive) {
     ReviewManager.cancel("config_disabled");
    }
   },
   isMusicNormalSpeedEnabled: val => {
    if (val) {
     getCoreBridge().applyMusicSpeed?.();
    } else {
     state.isMusicSpeedActive = false;
     getCoreBridge().applyMusicSpeed?.();
    }
    syncSpeedIndicatorTooltip();
   },
   isTurboEnabled: val => document.body.classList.toggle("youtubetempo-turbo-enabled", val),
   useSliderMode: () => getUIBridge().rebuildControls(),
   isVocalClarityEnabled: val => VocalClarity.toggle(val),
   preservePitch: () => syncPreservePitch(),
   audioMaster: () => {
    VocalClarity.checkState();
    syncPreservePitch();
   }
  };

  function applyToggleSideEffect(configKey, isChecked) {
   const effect = TOGGLE_SIDE_EFFECTS[configKey];
   if (effect) {
    effect(isChecked);
   }
  }

  function createToggleRow(labelText, storageKey2, configKey, description = null, onChangeCallback = null) {
   const inputId = `youtubetempo-toggle-${configKey}`;
   const {defaultValue: resolvedDefaultValue, storageKey: resolvedStorageKey} = resolveSchemaBinding(configKey, storageKey2, void 0, Boolean(readConfigField(configKey)));
   const savedValue = Boolean(loadBoundConfigValue(configKey, {
    storageKey: resolvedStorageKey,
    defaultValue: resolvedDefaultValue,
    fallbackValue: readConfigField(configKey)
   }));
   const input = el("input", {
    type: "checkbox",
    id: inputId,
    checked: savedValue,
    onchange: e => {
     const target = e.target;
     const isChecked = target.checked;
     if (tryHandleToggleInterceptor(configKey, resolvedStorageKey, target, isChecked)) {
      return;
     }
     writeConfigField(configKey, isChecked);
     if (configKey !== "isPodcastModeEnabled" && resolvedStorageKey) {
      Storage.save(resolvedStorageKey, isChecked);
     }
     applyToggleSideEffect(configKey, isChecked);
     if (onChangeCallback) {
      onChangeCallback(isChecked);
     }
     updateToolbarIndicators();
    }
   });
   registerToolbarToggleMirror(configKey, () => {
    const next = Boolean(readConfigField(configKey));
    if (input.checked !== next) {
     input.checked = next;
    }
   });
   const switchDiv = el("div", {
    className: "youtubetempo-toggle-switch",
    onclick: e => {
     if (e.target !== input) input.click();
    }
   }, [ input, el("span", {
    className: "youtubetempo-toggle-slider"
   }) ]);
   const row = el("div", {
    className: "youtubetempo-settings-row",
    title: description ?? void 0
   }, [ el("label", {
    className: "youtubetempo-settings-label",
    for: inputId
   }, labelText), switchDiv ]);
   applyWatchOnlyMetadata(row, configKey);
   return row;
  }

  function createTabBtn(_id, icon2, title, shortLabel, onClick) {
   const btn = el("button", {
    className: "ytt-tab-btn",
    title,
    "aria-label": title,
    onclick: onClick
   });
   const iconWrapper = el("span", {
    className: "ytt-tab-icon"
   });
   iconWrapper.innerHTML = trustedHTML(sanitizeHTML(icon2));
   btn.appendChild(iconWrapper);
   const label = el("span", {
    className: "ytt-tab-label"
   }, shortLabel || title);
   btn.appendChild(label);
   return btn;
  }

  function createTabPanel(id, title, contentElements) {
   const headingId = `ytt-panel-${id}-heading`;
   return el("div", {
    className: "ytt-tab-panel",
    id: `ytt-panel-${id}`,
    role: "tabpanel",
    "aria-labelledby": headingId
   }, [ el("span", {
    className: "youtubetempo-sr-only",
    id: headingId
   }, title), el("div", {
    className: "youtubetempo-settings-scroll-container"
   }, contentElements) ]);
  }

  const SettingsRenderer = {
   createHeader,
   createCollapsibleGroup,
   createSubgroup,
   createCollapsibleSubgroup,
   createRow,
   createIconGrid,
   createSegmentedRow,
   createToggleRow,
   createSliderRow,
   createShortcutRow,
   createTabBtn,
   createTabPanel,
   createMenu() {
    return createSettingsMenu(this);
   }
  };

  const FIELD_BY_STORAGE_KEY = (() => {
   const map = new Map;
   for (const field2 of USER_CONFIG_STORAGE_FIELDS) {
    map.set(field2.storageKey, field2);
    for (const legacyKey of field2.legacyStorageKeys ?? []) {
     map.set(legacyKey, field2);
    }
   }
   return map;
  })();

  const SYNCABLE_CONFIG_STORAGE_KEYS = Array.from(FIELD_BY_STORAGE_KEY.keys());

  const AUDIO_CONFIG_KEYS = new Set([ ...Object.keys(DEFAULT_AUDIO_CONFIG), "isNightModeEnabled" ]);

  function resolveCandidateFields(changedStorageKeys, includeDefaults = false) {
   if (!changedStorageKeys || changedStorageKeys.length === 0) {
    return includeDefaults ? USER_CONFIG_STORAGE_FIELDS : USER_CONFIG_STORAGE_FIELDS.filter(field2 => hasStoredConfigValue(field2.configKey));
   }
   const matched = new Map;
   for (const key of changedStorageKeys) {
    const field2 = FIELD_BY_STORAGE_KEY.get(key);
    if (field2) {
     matched.set(field2.configKey, field2);
    }
   }
   if (matched.has("minSpeed") || matched.has("maxSpeed")) {
    for (const dependent of [ "fixedDefaultSpeedValue", "smartReviewSpeed" ]) {
     const field2 = USER_CONFIG_STORAGE_FIELDS.find(entry => entry.configKey === dependent);
     if (field2) matched.set(dependent, field2);
    }
   }
   if (matched.has("videoCodecMode")) {
    const legacyH264 = USER_CONFIG_STORAGE_FIELDS.find(entry => entry.configKey === "isH264OnlyEnabled");
    if (legacyH264) matched.set("isH264OnlyEnabled", legacyH264);
   }
   return Array.from(matched.values());
  }

  function refreshSettingsMenuForSync() {
   const existingMenu = state.settingsMenuElement;
   if (!existingMenu) return;
   const savedScrollTop = existingMenu.querySelector(".ytt-tab-panel.active .youtubetempo-settings-scroll-container")?.scrollTop ?? 0;
   const deepActive = getDeepActiveElement();
   let savedFocusId = null;
   let savedAriaControls = null;
   let savedDataTab = null;
   if (deepActive instanceof HTMLElement && existingMenu.contains(deepActive)) {
    savedFocusId = deepActive.id || null;
    if (!savedFocusId) {
     savedAriaControls = deepActive.getAttribute("aria-controls");
     savedDataTab = deepActive.dataset.tab ?? null;
    }
   }
   TooltipManager.unregister(existingMenu);
   existingMenu.remove();
   state.settingsMenuElement = null;
   state.settingsInnerElement = null;
   if (!state.isSettingsUIVisible || !state.settingsWrapperElement) {
    clearMenuToolbarIndicators();
    TimeSaved.onUpdate = null;
    return;
   }
   const rebuilt = SettingsRenderer.createMenu();
   SettingsSurface.mount(state.settingsWrapperElement, rebuilt);
   rebuilt.style.setProperty("display", "flex", "important");
   positionSettingsMenu();
   const nextScrollContainer = rebuilt.querySelector(".ytt-tab-panel.active .youtubetempo-settings-scroll-container");
   if (nextScrollContainer) {
    nextScrollContainer.scrollTop = savedScrollTop;
   }
   let focusTarget = null;
   if (savedFocusId) {
    const root = rebuilt.getRootNode();
    const byRootId = root instanceof ShadowRoot ? root.getElementById(savedFocusId) : null;
    if (byRootId instanceof HTMLElement && rebuilt.contains(byRootId)) {
     focusTarget = byRootId;
    } else {
     for (const candidate of rebuilt.querySelectorAll("[id]")) {
      if (candidate.id === savedFocusId) {
       focusTarget = candidate;
       break;
      }
     }
    }
   } else if (savedDataTab) {
    for (const candidate of rebuilt.querySelectorAll(".ytt-tab-btn[data-tab]")) {
     if (candidate.dataset.tab === savedDataTab) {
      focusTarget = candidate;
      break;
     }
    }
   } else if (savedAriaControls) {
    for (const candidate of rebuilt.querySelectorAll("[aria-controls]")) {
     if (candidate.getAttribute("aria-controls") === savedAriaControls) {
      focusTarget = candidate;
      break;
     }
    }
   }
   if (focusTarget) {
    TooltipManager.suppressFocusTooltipDuring(() => {
     focusTarget.focus({
      preventScroll: true
     });
    });
   }
  }

  function syncExternalConfigChanges(changedStorageKeys, options = {}) {
   const candidates = resolveCandidateFields(changedStorageKeys, options.includeDefaults);
   if (candidates.length === 0) return;
   const pendingWrites = new Map;
   for (const field2 of candidates) {
    pendingWrites.set(field2.configKey, Storage.loadConfigValue(field2.configKey));
   }
   const nextMin = pendingWrites.get("minSpeed") ?? playbackConfig.minSpeed;
   const nextMax = pendingWrites.get("maxSpeed") ?? playbackConfig.maxSpeed;
   const effectiveMin = Math.min(nextMin, nextMax);
   const effectiveMax = Math.max(nextMin, nextMax);
   if (pendingWrites.has("fixedDefaultSpeedValue")) {
    const val = pendingWrites.get("fixedDefaultSpeedValue");
    pendingWrites.set("fixedDefaultSpeedValue", Math.max(effectiveMin, Math.min(effectiveMax, val)));
   }
   if (pendingWrites.has("smartReviewSpeed")) {
    const val = pendingWrites.get("smartReviewSpeed");
    pendingWrites.set("smartReviewSpeed", Math.max(effectiveMin, Math.min(effectiveMax, val)));
   }
   if (pendingWrites.has("videoCodecMode")) {
    pendingWrites.set("isH264OnlyEnabled", pendingWrites.get("videoCodecMode") === "h264");
   }
   const changedKeys = new Set;
   for (const [configKey, nextValue] of pendingWrites) {
    if (readConfigField(configKey) !== nextValue) {
     writeConfigField(configKey, nextValue);
     changedKeys.add(configKey);
    }
   }
   if (changedKeys.size === 0) return;
   if (changedKeys.has("isNightModeEnabled") && interfaceConfig.isNightModeEnabled) {
    if (migrateLegacyNightMode()) {
     changedKeys.add("eqPreset");
    }
   }
   if (changedKeys.has("isShortsEnabled") && isShortsPage()) {
    EventHandlers.handlePlayerOrVideoChange();
   }
   if (changedKeys.has("isTurboEnabled")) {
    document.body?.classList.toggle("youtubetempo-turbo-enabled", playbackConfig.isTurboEnabled);
    if (!playbackConfig.isTurboEnabled) {
     cancelActiveTurboPress();
    }
   }
   if (changedKeys.has("minSpeed") || changedKeys.has("maxSpeed") || changedKeys.has("speedStep") || changedKeys.has("isFixedDefaultSpeedEnabled") || changedKeys.has("fixedDefaultSpeedValue")) {
    const ui = tryGetUIBridge();
    ui?.updateSliderSettings();
    if (state.currentVideoElement) {
     ui?.updateSpeedIndicator(state.currentVideoElement.playbackRate);
    }
    if (changedKeys.has("minSpeed") || changedKeys.has("maxSpeed") || changedKeys.has("isFixedDefaultSpeedEnabled") || changedKeys.has("fixedDefaultSpeedValue")) {
     syncSpeedTrail();
    }
   }
   if (changedKeys.has("isSpeedTrainerEnabled") || changedKeys.has("speedTrainerInterval") || changedKeys.has("speedTrainerStep")) {
    if (!playbackConfig.isSpeedTrainerEnabled) {
     RampManager.stop();
    } else if (state.currentVideoElement && !state.currentVideoElement.paused) {
     RampManager.start();
    }
   }
   if (changedKeys.has("isSmartReviewEnabled") && !playbackConfig.isSmartReviewEnabled) {
    if (ReviewManager.isActive) {
     ReviewManager.cancel("config_disabled");
    }
   }
   if (changedKeys.has("isAutoPodcastEnabled") || changedKeys.has("autoPodcastDelay")) {
    if (!playbackConfig.isAutoPodcastEnabled) {
     PodcastManager.clearAutoTimeout();
     if (PodcastManager.isAutoActive) {
      PodcastManager.disable(true);
     }
    } else if (isDocumentHidden()) {
     PodcastManager.handleVisibilityChange();
    }
   }
   if (changedKeys.has("isSilenceSkipEnabled")) {
    if (playbackConfig.isSilenceSkipEnabled && isPageEnabled()) {
     SilenceSkipper.init();
    } else {
     SilenceSkipper.cleanup();
    }
   }
   if (changedKeys.has("isLiveRewindEnabled")) {
    if (isPageEnabled()) {
     LiveRewind.toggle();
    } else {
     LiveRewind.cleanup();
    }
   }
   if (changedKeys.has("isMusicNormalSpeedEnabled")) {
    if (!playbackConfig.isMusicNormalSpeedEnabled) {
     state.isMusicSpeedActive = false;
    }
    syncSpeedIndicatorTooltip();
   }
   if (changedKeys.has("isShortsAutoNextEnabled")) {
    ShortsAutoNext.sync();
    syncShortsControls();
   }
   let audioDirty = false;
   for (const key of changedKeys) {
    if (AUDIO_CONFIG_KEYS.has(key)) {
     audioDirty = true;
     break;
    }
   }
   if (audioDirty) {
    if (state.currentVideoElement) {
     setTrackedAudioPlaybackRate(state.currentVideoElement.playbackRate);
    }
    VocalClarity.checkState();
    syncPreservePitch();
   }
   for (const [configKey, shortcutId] of Object.entries(SHORTCUT_ID_BY_CONFIG_KEY)) {
    if (changedKeys.has(configKey)) {
     const binding = String(readConfigField(configKey) ?? "");
     const {key, modifiers} = parseShortcutBinding(binding);
     ShortcutManager.updateKey(shortcutId, key, modifiers);
     if (configKey === "shortcutPodcast") {
      syncPodcastOverlay();
     }
    }
   }
   if (changedKeys.has("iconEffectStyle")) {
    applyFxStyle(interfaceConfig.iconEffectStyle);
   }
   if (changedKeys.has("settingsOpacity")) {
    applySettingsOpacity(interfaceConfig.settingsOpacity);
   }
   if (changedKeys.has("isCompactSettingsEnabled")) {
    applyCompactSettings(interfaceConfig.isCompactSettingsEnabled);
   }
   if (changedKeys.has("isReduceMotionEnabled")) {
    applyReduceMotion(interfaceConfig.isReduceMotionEnabled);
    refreshSpeedFrame();
   }
   if (changedKeys.has("isPerformanceModeEnabled")) {
    syncHighSpeedPerformanceMode(state.currentVideoElement?.playbackRate);
   }
   if (changedKeys.has("isSilenceWaveEnabled")) {
    refreshSpeedFrame();
   }
   if (changedKeys.has("isMonochromeIconsEnabled")) {
    tryGetUIBridge()?.toggleMonochromeMode(interfaceConfig.isMonochromeIconsEnabled);
   }
   if (changedKeys.has("isRemainingTimeEnabled")) {
    tryGetUIBridge()?.updateRemainingTimeVisibility(interfaceConfig.isRemainingTimeEnabled);
   }
   if (changedKeys.has("isSpeedTrailEnabled") || changedKeys.has("isTimeSavedEnabled") || changedKeys.has("isTimeSavedChipEnabled")) {
    refreshAmbient();
   } else if (changedKeys.has("timeSavedTotal")) {
    renderTimeSavedChip();
    TimeSaved.onUpdate?.();
   }
   if (changedKeys.has("useSliderMode")) {
    tryGetUIBridge()?.rebuildControls();
   }
   if (changedKeys.has("isQuickToolsHoverEnabled") && !interfaceConfig.isQuickToolsHoverEnabled) {
    hideQuickTools();
   }
   if (changedKeys.has("isSettingsToolbarVisible")) {
    const toolbar = state.settingsMenuElement?.querySelector(".ytt-toolbar");
    if (toolbar) {
     toolbar.hidden = !interfaceConfig.isSettingsToolbarVisible;
    }
   }
   updateToolbarIndicators();
   const hasNonTimeSavedChange = [ ...changedKeys ].some(key => key !== "timeSavedTotal");
   if (hasNonTimeSavedChange) {
    refreshSettingsMenuForSync();
   }
  }

  function detectToastType(message, type) {
   if (type !== "info") return type;
   const normalized = message.toLowerCase();
   if (normalized.includes("error")) return "error";
   if (normalized.includes("reset")) return "info";
   if (normalized.includes("saved")) return "success";
   if (normalized.includes("warning")) return "warning";
   return type;
  }

  function createToastId(explicitId) {
   return explicitId || `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  }

  function clampProgress(progress) {
   return Math.min(100, Math.max(0, progress));
  }

  const toastIcon = (icon2, color) => icon2.replace("<svg ", `<svg class="youtubetempo-toast-icon-svg" style="color:${color}" `);

  const TOAST_ICONS = {
   success: toastIcon(ICONS.toastSuccess, "rgb(var(--ytt-hue-green))"),
   error: toastIcon(ICONS.toastError, "rgb(var(--ytt-hue-red))"),
   warning: toastIcon(ICONS.toastWarning, "rgb(var(--ytt-hue-amber))"),
   info: toastIcon(ICONS.toastInfo, "rgb(var(--ytt-hue-blue))")
  };

  const TOAST_TONES = {
   success: "green",
   error: "red",
   warning: "amber",
   info: "blue"
  };

  function updateToastElementType(toast, type) {
   const isClosing = toast.classList.contains("youtubetempo-toast-closing");
   toast.className = `youtubetempo-toast youtubetempo-toast-${type}${isClosing ? " youtubetempo-toast-closing" : ""}`;
   toast.dataset.tone = TOAST_TONES[type];
   toast.setAttribute("role", type === "error" ? "alert" : "status");
   toast.setAttribute("aria-live", type === "error" ? "assertive" : "polite");
   const iconSpan = toast.querySelector(".youtubetempo-toast-icon");
   if (iconSpan) {
    iconSpan.innerHTML = trustedHTML(sanitizeHTML(TOAST_ICONS[type]));
   }
  }

  function syncToastContainerPlacement(container) {
   const isCompactViewport = typeof window !== "undefined" && (window.innerWidth > 0 && window.innerWidth <= 480 || window.innerHeight > 0 && window.innerHeight <= 300);
   container.dataset.placement = isShortsPage() && state.isSettingsUIVisible && !document.fullscreenElement || isCompactViewport ? "top" : "corner";
  }

  function ensureToastContainer(existing) {
   const container = existing || el("div", {
    className: "youtubetempo-toast-container"
   });
   syncToastContainerPlacement(container);
   return container;
  }

  function createToastActionButtons(actions, remove) {
   const actionsDiv = el("div", {
    className: "youtubetempo-toast-actions"
   });
   actions.forEach(action => {
    const btn = el("button", {
     type: "button",
     className: `youtubetempo-toast-action youtubetempo-toast-action-${action.style || "secondary"}`,
     onclick: event => {
      event.stopPropagation();
      action.onClick();
      remove();
     }
    }, action.label);
    actionsDiv.appendChild(btn);
   });
   return actionsDiv;
  }

  function createToastElement(toastId, options, detectedType, actualDuration, remove) {
   const toast = el("div", {
    className: `youtubetempo-toast youtubetempo-toast-${detectedType}`,
    "data-toast-id": toastId,
    "data-tone": TOAST_TONES[detectedType],
    role: detectedType === "error" ? "alert" : "status",
    "aria-live": detectedType === "error" ? "assertive" : "polite",
    "aria-atomic": "true"
   });
   const iconSpan = el("span", {
    className: "youtubetempo-toast-icon",
    "aria-hidden": "true",
    html: TOAST_ICONS[detectedType]
   });
   const contentSpan = el("span", {
    className: "youtubetempo-toast-content"
   }, options.message);
   const closeBtn = el("button", {
    type: "button",
    className: "youtubetempo-settings-link-icon youtubetempo-toast-close",
    "aria-label": t("UI.CLOSE"),
    title: t("UI.CLOSE"),
    "data-glyph": "close",
    html: ICONS.close,
    onclick: () => remove()
   });
   toast.appendChild(iconSpan);
   toast.appendChild(contentSpan);
   if (options.actions && options.actions.length > 0) {
    toast.appendChild(createToastActionButtons(options.actions, remove));
   }
   toast.appendChild(closeBtn);
   const progressBar = el("div", {
    className: "youtubetempo-toast-progress",
    style: {
     width: "100%"
    }
   });
   configureToastProgress(progressBar, options.progress, actualDuration);
   toast.appendChild(progressBar);
   return {
    toast,
    progressBar
   };
  }

  function configureToastProgress(progressBar, progress, actualDuration) {
   if (progress !== void 0) {
    progressBar.style.display = "block";
    progressBar.style.width = `${clampProgress(progress)}%`;
    progressBar.style.transition = "width calc(var(--ytt-duration-panel) * var(--ytt-fx-speed, 1)) var(--ytt-ease-standard)";
    return;
   }
   if (actualDuration > 0) {
    progressBar.style.display = "block";
    progressBar.style.width = "100%";
    progressBar.style.transition = `width ${actualDuration}ms linear`;
    requestAnimationFrame(() => {
     requestAnimationFrame(() => {
      progressBar.style.width = "0%";
     });
    });
    return;
   }
   progressBar.style.display = "none";
  }

  function animateToastRemoval(element, immediate, onDone) {
   if (immediate) {
    element.remove();
    onDone();
    return;
   }
   let finished = false;
   const finish = () => {
    if (finished) return;
    finished = true;
    element.remove();
    onDone();
   };
   element.classList.add("youtubetempo-toast-closing");
   element.addEventListener("animationend", finish, {
    once: true
   });
   setTimeout(finish, TIMINGS.TOAST_FADE_OUT);
  }

  const ToastManager = {
   container: null,
   toasts: new Map,
   maxVisible: 5,
   scope: new DisposalScope,
   placementListenersAttached: false,
   onPlacementChange: null,
   syncPlacementListeners() {
    if (typeof window === "undefined" || typeof document === "undefined") return;
    if (this.container && this.container.isConnected) {
     if (!this.placementListenersAttached) {
      const onChange = this.onPlacementChange ??= () => {
       if (this.container && this.container.isConnected) {
        syncToastContainerPlacement(this.container);
       } else {
        this.detachPlacementListeners();
       }
      };
      window.addEventListener("resize", onChange, {
       passive: true
      });
      document.addEventListener("fullscreenchange", onChange);
      this.placementListenersAttached = true;
     }
    } else {
     this.detachPlacementListeners();
    }
   },
   detachPlacementListeners() {
    if (!this.placementListenersAttached || !this.onPlacementChange) return;
    if (typeof window !== "undefined") {
     window.removeEventListener("resize", this.onPlacementChange);
    }
    if (typeof document !== "undefined") {
     document.removeEventListener("fullscreenchange", this.onPlacementChange);
    }
    this.placementListenersAttached = false;
   },
   show(message, type = "info", duration = 3e3) {
    return this.showToast({
     message,
     type,
     duration
    });
   },
   showToast(options) {
    const {message, type = "info", duration = 3e3, persistent = false, progress, id} = options;
    this.container = ensureToastContainer(this.container);
    OverlaySurface.append(this.container);
    TooltipManager.register(this.container);
    this.syncPlacementListeners();
    if (id && this.toasts.has(id)) {
     return this.updateToast(id, options);
    }
    const container = this.container;
    while (container.children.length >= this.maxVisible) {
     const oldest = container.firstElementChild;
     if (!oldest) break;
     const oldestId = oldest.dataset.toastId;
     if (oldestId) {
      this.removeToast(oldestId, true);
     }
     if (oldest.parentNode) {
      oldest.remove();
     }
    }
    if (this.container !== container) {
     this.container = ensureToastContainer(null);
     OverlaySurface.append(this.container);
     TooltipManager.register(this.container);
     this.syncPlacementListeners();
    }
    const detectedType = detectToastType(message, type);
    const toastId = createToastId(id);
    const state2 = {
     element: document.createElement("div"),
     progressBar: null,
     timer: null,
     options,
     removed: false
    };
    const remove = (immediate = false) => {
     if (state2.removed) return;
     state2.removed = true;
     if (state2.timer) {
      this.scope.clearTimeout(state2.timer);
      state2.timer = null;
     }
     this.toasts.delete(toastId);
     animateToastRemoval(state2.element, immediate, () => {
      if (this.container && this.container.children.length === 0) {
       TooltipManager.unregister(this.container);
       this.container.remove();
       this.container = null;
       this.detachPlacementListeners();
      }
     });
    };
    const actualDuration = persistent ? 0 : duration;
    const {toast, progressBar} = createToastElement(toastId, options, detectedType, actualDuration, () => remove());
    state2.element = toast;
    state2.progressBar = progressBar;
    this.container.appendChild(toast);
    this.toasts.set(toastId, state2);
    if (actualDuration > 0 && progress === void 0) {
     state2.timer = this.scope.setTimeout(() => remove(), actualDuration);
    } else if (!persistent && progress !== void 0 && progress >= 100) {
     state2.timer = this.scope.setTimeout(() => remove(), TIMINGS.TOAST_AUTO_DISMISS);
    }
    return toastId;
   },
   updateToast(id, options) {
    const state2 = this.toasts.get(id);
    if (!state2) return null;
    if (options.message) {
     const content = state2.element.querySelector(".youtubetempo-toast-content");
     if (content) content.textContent = options.message;
    }
    if (options.progress !== void 0 && state2.progressBar) {
     configureToastProgress(state2.progressBar, options.progress, 0);
     if (state2.timer) {
      this.scope.clearTimeout(state2.timer);
      state2.timer = null;
     }
     if (options.progress >= 100) {
      state2.timer = this.scope.setTimeout(() => this.removeToast(id), TIMINGS.TOAST_AUTO_DISMISS);
     }
    }
    if (options.type) {
     updateToastElementType(state2.element, options.type);
    }
    return id;
   },
   removeToast(id, immediate = false) {
    const state2 = this.toasts.get(id);
    if (!state2) return;
    state2.removed = true;
    if (state2.timer) {
     this.scope.clearTimeout(state2.timer);
     state2.timer = null;
    }
    this.toasts.delete(id);
    animateToastRemoval(state2.element, immediate, () => {
     if (this.container && this.container.children.length === 0) {
      TooltipManager.unregister(this.container);
      this.container.remove();
      this.container = null;
      this.detachPlacementListeners();
     }
    });
   },
   clearAll() {
    this.toasts.forEach((_state, id) => {
     this.removeToast(id, true);
    });
    this.toasts.clear();
    this.scope.dispose();
    this.scope = new DisposalScope;
    if (this.container) {
     TooltipManager.unregister(this.container);
     this.container.remove();
     this.container = null;
    }
    this.detachPlacementListeners();
   },
   success(message, duration = 3e3) {
    return this.showToast({
     message,
     type: "success",
     duration
    });
   },
   error(message, duration = 5e3) {
    return this.showToast({
     message,
     type: "error",
     duration
    });
   },
   warning(message, duration = 4e3) {
    return this.showToast({
     message,
     type: "warning",
     duration
    });
   },
   info(message, duration = 3e3) {
    return this.showToast({
     message,
     type: "info",
     duration
    });
   },
   persistent(message, type = "info", actions) {
    return this.showToast({
     message,
     type,
     persistent: true,
     actions
    });
   },
   progress(message, progress = 0, type = "info") {
    return this.showToast({
     message,
     type,
     progress,
     persistent: progress < 100
    });
   },
   setMaxVisible(max) {
    this.maxVisible = Math.max(1, max);
   },
   init() {
    ErrorHandler._notifier = (msg, type, duration) => this.show(msg, type, duration);
   }
  };

  const formatTime = totalSeconds => UIUtils.formatTime(totalSeconds);

  function downloadScreenshot(canvas2, currentTime) {
   try {
    canvas2.toBlob(blob => {
     if (!blob) {
      ToastManager.show(t("NOTIFICATIONS.SCREENSHOT_FAILED"), "error", 2e3);
      return;
     }
     const url = URL.createObjectURL(blob);
     const link = document.createElement("a");
     link.href = url;
     link.download = `YouTube_Snapshot_${formatTime(currentTime).replace(/:/g, "-")}.png`;
     document.body.appendChild(link);
     link.click();
     document.body.removeChild(link);
     setTimeout(() => URL.revokeObjectURL(url), 1e3);
     ToastManager.show(t("NOTIFICATIONS.SCREENSHOT_SAVED"), "success", 2e3);
    }, "image/png");
   } catch {
    ToastManager.show(t("NOTIFICATIONS.SCREENSHOT_PROTECTED"), "error", 2e3);
   }
  }

  function takeVideoScreenshot() {
   const video = state.currentVideoElement;
   if (!video) {
    return;
   }
   if (!video.videoWidth || !video.videoHeight) {
    ToastManager.show(t("NOTIFICATIONS.SCREENSHOT_NOT_READY"), "warning", 2e3);
    return;
   }
   const canvas2 = document.createElement("canvas");
   canvas2.width = video.videoWidth;
   canvas2.height = video.videoHeight;
   const ctx = canvas2.getContext("2d");
   if (!ctx) {
    return;
   }
   try {
    ctx.filter = getComputedStyle(video).filter;
   } catch {}
   const capturedTime = video.currentTime;
   try {
    ctx.drawImage(video, 0, 0, canvas2.width, canvas2.height);
   } catch {
    ToastManager.show(t("NOTIFICATIONS.SCREENSHOT_PROTECTED"), "error", 2e3);
    return;
   }
   if ((systemConfig.screenshotMode || "file") === "clipboard") {
    try {
     canvas2.toBlob(async blob => {
      if (!blob) {
       ToastManager.show(t("NOTIFICATIONS.SCREENSHOT_FAILED"), "error", 2e3);
       return;
      }
      try {
       await navigator.clipboard.write([ new ClipboardItem({
        "image/png": blob
       }) ]);
       ToastManager.show(t("NOTIFICATIONS.SCREENSHOT_COPIED"), "success", 2e3);
      } catch {
       downloadScreenshot(canvas2, capturedTime);
      }
     }, "image/png");
    } catch {
     ToastManager.show(t("NOTIFICATIONS.SCREENSHOT_PROTECTED"), "error", 2e3);
    }
    return;
   }
   downloadScreenshot(canvas2, capturedTime);
  }

  const VideoPresentationController = {
   toggleCinemaMode,
   takeScreenshot: takeVideoScreenshot,
   cleanup() {
    cleanupCinemaMode();
   }
  };

  let pendingOpenFrame = null;

  let openGeneration = 0;

  function cancelPendingSettingsOpen() {
   openGeneration += 1;
   if (pendingOpenFrame !== null) cancelAnimationFrame(pendingOpenFrame);
   pendingOpenFrame = null;
  }

  function dismissNativeYouTubeSettingsMenu() {
   const root = state.playerContainer ?? document;
   const nativeMenu = root.querySelector(YOUTUBE_CONTRACT.DOM.SETTINGS_MENU);
   const nativeButton = root.querySelector(YOUTUBE_CONTRACT.DOM.SETTINGS_BUTTON);
   const buttonExpanded = nativeButton?.getAttribute("aria-expanded") === "true";
   const menuVisible = Boolean(nativeMenu && nativeMenu.style.display !== "none" && !nativeMenu.hidden && nativeMenu.getAttribute("aria-hidden") !== "true");
   if (!buttonExpanded && !menuVisible) {
    return;
   }
   if (nativeButton) {
    nativeButton.click();
    return;
   }
   const escapeTarget = nativeMenu ?? document;
   escapeTarget.dispatchEvent(new KeyboardEvent("keydown", {
    key: "Escape",
    code: "Escape",
    keyCode: 27,
    bubbles: true
   }));
  }

  function toggleSettings() {
   cancelPendingSettingsOpen();
   const closing = state.isSettingsUIVisible;
   if (!closing && (!state.speedIndicatorElement || !state.settingsWrapperElement)) {
    return;
   }
   if (!closing) {
    dismissNativeYouTubeSettingsMenu();
   }
   hideQuickTools();
   if (!closing && !state.settingsMenuElement) {
    try {
     SettingsRenderer.createMenu();
    } catch (error) {
     ErrorHandler.handle(error, {
      location: "UIController.toggleSettings",
      category: "dom",
      severity: "high"
     });
     return;
    }
   }
   if (!closing && state.settingsMenuElement && state.settingsWrapperElement) {
    SettingsSurface.mount(state.settingsWrapperElement, state.settingsMenuElement);
   }
   state.isSettingsUIVisible = !state.isSettingsUIVisible;
   const isVisible = state.isSettingsUIVisible;
   state.speedIndicatorElement?.setAttribute("aria-expanded", String(isVisible));
   document.documentElement.classList.toggle("ytt-shorts-settings-open", isVisible && isShortsPage());
   if (isVisible) {
    const menu = state.settingsMenuElement;
    const settingsWrapper = state.settingsWrapperElement;
    if (!menu || !settingsWrapper) {
     return;
    }
    const generation = openGeneration;
    pendingOpenFrame = requestAnimationFrame(() => {
     if (generation !== openGeneration) return;
     pendingOpenFrame = null;
     if (!state.isSettingsUIVisible || state.settingsMenuElement !== menu || state.settingsWrapperElement !== settingsWrapper || !menu.isConnected || !settingsWrapper.isConnected) {
      return;
     }
     menu.style.setProperty("display", "flex", "important");
     positionSettingsMenu();
     watchPlayerSizeWhileMenuOpen();
     const firstFocusable = menu.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"]):not(.youtubetempo-logo-container)');
     if (firstFocusable) {
      TooltipManager.suppressFocusTooltipDuring(() => firstFocusable.focus());
     }
    });
    return;
   }
   stopWatchingPlayerSize();
   const restoreSuppressed = consumeSuppressedSettingsFocusRestore();
   const activeBeforeHide = getDeepActiveElement();
   const shouldRestoreFocus = !activeBeforeHide || activeBeforeHide === document.body || activeBeforeHide === document.documentElement || Boolean(state.settingsMenuElement?.contains(activeBeforeHide)) || Boolean(state.settingsWrapperElement?.contains(activeBeforeHide)) || Boolean(activeBeforeHide.shadowRoot?.contains(state.settingsMenuElement ?? null));
   if (state.settingsMenuElement) {
    if (TooltipManager.activeTarget && state.settingsMenuElement.contains(TooltipManager.activeTarget)) {
     TooltipManager.hide();
    } else if (TooltipManager.pendingTarget && state.settingsMenuElement.contains(TooltipManager.pendingTarget)) {
     TooltipManager.cancelPendingShow();
    }
    state.settingsMenuElement.style.display = "none";
   }
   if (restoreSuppressed || !shouldRestoreFocus) return;
   const player = getPlayerElement();
   if (player) {
    player.focus();
   } else {
    state.speedIndicatorElement?.focus();
   }
  }

  const WAVE_BARS = [ 0, 1, 2, 3, 4, 5 ];

  const stopBubble = e => {
   e.stopPropagation();
  };

  function armBlurOnWindowFocusLoss(target) {
   const cleanup2 = () => {
    window.removeEventListener("blur", onBlur);
    window.removeEventListener("mouseup", cleanup2, true);
   };
   const onBlur = () => {
    cleanup2();
    target.blur();
   };
   window.addEventListener("blur", onBlur);
   window.addEventListener("mouseup", cleanup2, true);
  }

  function createSpeedControlButton(label, iconHtml, className, onClickAction) {
   return el("button", {
    className: `${YOUTUBE_CONTRACT.DOM.BUTTON_COMPAT_CLASS} youtubetempo-button ${className}`,
    title: label,
    "aria-label": label,
    html: iconHtml,
    onmousedown: function(e) {
     e.stopPropagation();
     armBlurOnWindowFocusLoss(this);
    },
    onpointerdown: stopBubble,
    onclick: function(e) {
     e.stopPropagation();
     notifyPlayerControlActivity(e);
     onClickAction(e);
     this.blur();
    }
   });
  }

  function createPlayerButtons() {
   const slowerButton = createSpeedControlButton(t("UI.TOOLTIP_SLOWER"), ICONS.slower, "youtubetempo-slower", () => getCoreBridge().changeSpeed(-playbackConfig.speedStep, "slower"));
   const resetButton = createSpeedControlButton(t("UI.TOOLTIP_RESET"), ICONS.reset, "youtubetempo-reset", () => Core.resetSpeed());
   const fasterButton = createSpeedControlButton(t("UI.TOOLTIP_FASTER"), ICONS.faster, "youtubetempo-faster", () => getCoreBridge().changeSpeed(playbackConfig.speedStep, "faster"));
   state.resetButtonElement = resetButton;
   return {
    fasterButton,
    resetButton,
    slowerButton
   };
  }

  function createSpeedIndicator(toggleSettings2, handleSharedWheelAction2) {
   const {digits, textNode} = createSpeedDigits("1.00 ");
   state.speedTextNode = textNode;
   const initialSpan = el("span", {
    className: "youtubetempo-speed-text",
    "aria-live": "polite",
    "aria-atomic": "true"
   }, [ digits, createSpeedUnit() ]);
   const shorts = isShortsPage();
   state.speedIndicatorElement = el("button", {
    className: "youtubetempo-speed-indicator",
    type: "button",
    title: t("UI.TOOLTIP_SPEED_SETTINGS"),
    "aria-haspopup": "menu",
    "aria-expanded": "false",
    onmousedown: function(e) {
     e.stopPropagation();
     armBlurOnWindowFocusLoss(this);
    },
    onpointerdown: stopBubble,
    onclick: function(e) {
     e.stopPropagation();
     toggleSettings2();
     this.blur();
    }
   }, [ el("span", {
    className: "youtubetempo-speed-fx",
    "aria-hidden": "true"
   }, [ el("span", {
    className: "youtubetempo-speed-sheen"
   }), el("span", {
    className: "youtubetempo-speed-sheen"
   }), el("span", {
    className: "youtubetempo-speed-wave"
   }, WAVE_BARS.map(() => el("i"))) ]), el("span", {
    className: "youtubetempo-speed-beam",
    "aria-hidden": "true"
   }, [ el("i") ]), initialSpan ]);
   if (!shorts) {
    state.speedIndicatorElement.addEventListener("wheel", handleSharedWheelAction2, {
     passive: false
    });
   }
   bindQuickTools(state.speedIndicatorElement);
   const indicator = state.speedIndicatorElement;
   const refreshFrame = () => {
    syncSpeedFrame(indicator, state.currentVideoElement?.playbackRate ?? 1);
   };
   registerToolbarToggleMirror("speed-frame", refreshFrame, "player");
   refreshFrame();
   state.settingsWrapperElement = el("div", {
    className: "youtubetempo-settings-wrapper"
   }, [ state.speedIndicatorElement ]);
  }

  const getSpeedColor = speed => UIUtils.getSpeedColor(speed);

  const CLICK_GESTURE_WINDOW_MS = 400;

  function createSliderControl() {
   const initialSpeed = state.currentVideoElement ? state.currentVideoElement.playbackRate : 1;
   let rafId = null;
   const updateThumbColor = speed => {
    if (rafId) {
     cancelAnimationFrame(rafId);
    }
    rafId = requestAnimationFrame(() => {
     const color = getSpeedColor(state.currentVideoElement ? getUserSpeed() : speed);
     if (state.sliderElement) {
      state.sliderElement.style.setProperty("--thumb-color", color);
      setSliderProgress(state.sliderElement);
     }
     rafId = null;
    });
   };
   let speedBeforeGesture = null;
   let gestureTimer = null;
   let dragScope = null;
   const sliderInput = el("input", {
    type: "range",
    className: "youtubetempo-slider",
    min: String(Math.round(playbackConfig.minSpeed * 100)),
    max: String(Math.round(playbackConfig.maxSpeed * 100)),
    step: "1",
    value: String(Math.round(initialSpeed * 100)),
    role: "slider",
    "aria-label": t("UI.PLAYBACK_SPEED"),
    "aria-valuemin": String(playbackConfig.minSpeed),
    "aria-valuemax": String(playbackConfig.maxSpeed),
    "aria-valuenow": String(initialSpeed),
    "aria-valuetext": `${initialSpeed.toFixed(2)}x`,
    oninput: e => {
     notifyPlayerControlActivity(e);
     const target = e.target;
     const rawVal = parseInt(target.value, 10);
     const minVal = Math.round(playbackConfig.minSpeed * 100);
     const maxVal = Math.round(playbackConfig.maxSpeed * 100);
     const stepVal = Math.round(playbackConfig.speedStep * 100);
     let snappedVal = Math.round(rawVal / stepVal) * stepVal;
     if (Math.abs(rawVal - minVal) < stepVal / 2) {
      snappedVal = minVal;
     }
     if (Math.abs(rawVal - maxVal) < stepVal / 2) {
      snappedVal = maxVal;
     }
     snappedVal = Math.max(minVal, Math.min(maxVal, snappedVal));
     if (Math.abs(rawVal - snappedVal) > 0) {
      target.value = String(snappedVal);
     }
     const targetSpeed = snappedVal / 100;
     const currentSpeed = getUserSpeed();
     const delta = Math.round((targetSpeed - currentSpeed) * 100) / 100;
     if (Math.abs(delta) < .001) {
      updateThumbColor(targetSpeed);
      return;
     }
     const soundType = delta > 0 ? "faster" : "slower";
     getCoreBridge().changeSpeed(delta, soundType, {
      magnet: false
     });
     updateThumbColor(targetSpeed);
    },
    onkeydown: e => {
     const keyEvent = e;
     if (keyEvent.key === "ArrowLeft" || keyEvent.key === "ArrowRight" || keyEvent.key === "ArrowUp" || keyEvent.key === "ArrowDown") {
      keyEvent.preventDefault();
      const isIncrease = keyEvent.key === "ArrowRight" || keyEvent.key === "ArrowUp";
      const delta = isIncrease ? playbackConfig.speedStep : -playbackConfig.speedStep;
      getCoreBridge().changeSpeed(delta, delta > 0 ? "faster" : "slower");
     }
    },
    onpointerdown: e => {
     e.stopPropagation();
    },
    onclick: e => {
     e.stopPropagation();
    },
    onmousedown: e => {
     e.stopPropagation();
     dragScope?.dispose();
     const scope = new DisposalScope;
     dragScope = scope;
     scope.on(window, "blur", () => {
      if (gestureTimer) {
       clearTimeout(gestureTimer);
       gestureTimer = null;
      }
      speedBeforeGesture = null;
      sliderInput.blur();
      scope.dispose();
      if (dragScope === scope) dragScope = null;
     });
     scope.on(window, "mouseup", () => {
      scope.dispose();
      if (dragScope === scope) dragScope = null;
     }, true);
     if (speedBeforeGesture === null) {
      speedBeforeGesture = getUserSpeed();
     }
     if (gestureTimer) {
      clearTimeout(gestureTimer);
     }
     gestureTimer = setTimeout(() => {
      speedBeforeGesture = null;
      gestureTimer = null;
     }, CLICK_GESTURE_WINDOW_MS);
    },
    ondblclick: () => {
     if (gestureTimer) {
      clearTimeout(gestureTimer);
      gestureTimer = null;
     }
     if (speedBeforeGesture !== null) {
      Core.setPlaybackSpeed(speedBeforeGesture);
      speedBeforeGesture = null;
     }
     Core.resetSpeed();
    },
    onmouseup: e => e.target.blur(),
    onkeyup: e => {
     const keyEvent = e;
     if (keyEvent.key === "Escape") {
      keyEvent.target.blur();
     }
    }
   });
   sliderInput.addEventListener("wheel", e => {
    if (!interfaceConfig.isSliderWheelEnabled || e.deltaY === 0) {
     return;
    }
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    notifyPlayerControlActivity(e);
    const delta = e.deltaY < 0 ? playbackConfig.speedStep : -playbackConfig.speedStep;
    getCoreBridge().changeSpeed(delta, delta > 0 ? "faster" : "slower");
   }, {
    passive: false
   });
   state.sliderElement = sliderInput;
   updateThumbColor(initialSpeed);
   const sliderWrapper = el("div", {
    className: "youtubetempo-slider-wrapper"
   }, [ el("span", {
    className: "youtubetempo-slider-trail",
    "aria-hidden": "true"
   }), sliderInput ]);
   return el("div", {
    className: "youtubetempo-slider-container"
   }, [ sliderWrapper ]);
  }

  function drawSliderTrail(slider, next, color) {
   const min = Number(slider.min);
   const span = Number(slider.max) - min;
   const previous = Number(slider.value);
   const parent = slider.parentElement;
   if (!parent || span <= 0 || previous === next || isMotionOff()) {
    return;
   }
   const trail = parent.querySelector(".youtubetempo-slider-trail");
   const from = (Math.min(previous, next) - min) / span * 100;
   const width = Math.abs(next - previous) / span * 100;
   if (trail) {
    trail.style.left = `${from}%`;
    trail.style.width = `${width}%`;
    trail.style.backgroundColor = color;
    trail.animate?.([ {
     opacity: .8
    }, {
     opacity: 0
    } ], {
     duration: TIMINGS.SLIDER_TRAIL,
     easing: "ease-out"
    });
   }
  }

  function updateSlider(speed) {
   if (!state.sliderElement) {
    return;
   }
   drawSliderTrail(state.sliderElement, Math.round(speed * 100), getSpeedColor(speed));
   state.sliderElement.value = String(Math.round(speed * 100));
   state.sliderElement.style.setProperty("--thumb-color", getSpeedColor(speed));
   setSliderProgress(state.sliderElement);
   state.sliderElement.setAttribute("aria-valuenow", String(speed));
   state.sliderElement.setAttribute("aria-valuetext", `${speed.toFixed(2)}x`);
  }

  function updateSliderSettings() {
   if (!state.sliderElement) {
    return;
   }
   state.sliderElement.min = String(Math.round(playbackConfig.minSpeed * 100));
   state.sliderElement.max = String(Math.round(playbackConfig.maxSpeed * 100));
   state.sliderElement.step = "1";
   state.sliderElement.setAttribute("aria-valuemin", String(playbackConfig.minSpeed));
   state.sliderElement.setAttribute("aria-valuemax", String(playbackConfig.maxSpeed));
   if (state.currentVideoElement) {
    updateSlider(state.currentVideoElement.playbackRate);
   }
  }

  const TIME_FONT_SIZE_VAR = "--ytt-yt-time-font-size";

  const MIN_PLAYER_FONT_PX = 9;

  const MAX_PLAYER_FONT_PX = 28;

  let resizeObserver = null;

  let classObserver = null;

  function resolveTypographySource() {
   const player = state.playerContainer;
   const embedControls = state.activePlayerControls?.closest(YOUTUBE_CONTRACT.DOM.EMBED.CONTROLS_HOST_SELECTOR) ?? document.getElementById(YOUTUBE_CONTRACT.DOM.EMBED.CONTROLS_HOST_ID);
   return player?.querySelector(YOUTUBE_CONTRACT.DOM.TIME_DISPLAY) ?? embedControls?.querySelector(YOUTUBE_CONTRACT.DOM.EMBED.TIME_DISPLAY_PILL) ?? document.querySelector(YOUTUBE_CONTRACT.DOM.TIME_DISPLAY) ?? player?.querySelector(YOUTUBE_CONTRACT.DOM.CHROME_CONTROLS) ?? embedControls ?? null;
  }

  function collectTypographyHosts() {
   const hosts = [];
   if (state.playerContainer instanceof HTMLElement) {
    hosts.push(state.playerContainer);
   }
   const embedHost = state.activePlayerControls?.closest(YOUTUBE_CONTRACT.DOM.EMBED.CONTROLS_HOST_SELECTOR) ?? document.getElementById(YOUTUBE_CONTRACT.DOM.EMBED.CONTROLS_HOST_ID);
   if (embedHost && !hosts.includes(embedHost)) {
    hosts.push(embedHost);
   }
   if (state.activePlayerControls && !hosts.includes(state.activePlayerControls)) {
    const insidePlayer = hosts.some(host => host.contains(state.activePlayerControls));
    if (!insidePlayer) {
     hosts.push(state.activePlayerControls);
    }
   }
   return hosts;
  }

  function syncPlayerTypography() {
   if (typeof window === "undefined") {
    return;
   }
   const source2 = resolveTypographySource();
   if (!source2) {
    return;
   }
   const computed = window.getComputedStyle(source2);
   const parsed = parseFloat(computed.fontSize);
   if (!Number.isFinite(parsed) || parsed < MIN_PLAYER_FONT_PX || parsed > MAX_PLAYER_FONT_PX) {
    return;
   }
   const value = `${parsed.toFixed(2)}px`;
   for (const host of collectTypographyHosts()) {
    if (host.style.getPropertyValue(TIME_FONT_SIZE_VAR) !== value) {
     host.style.setProperty(TIME_FONT_SIZE_VAR, value);
    }
   }
  }

  function stopPlayerTypographySync() {
   resizeObserver?.disconnect();
   resizeObserver = null;
   classObserver?.disconnect();
   classObserver = null;
  }

  function startPlayerTypographySync() {
   stopPlayerTypographySync();
   syncPlayerTypography();
   const hosts = collectTypographyHosts();
   if (hosts.length === 0) {
    return;
   }
   if (typeof ResizeObserver === "function") {
    resizeObserver = new ResizeObserver(() => {
     syncPlayerTypography();
    });
    for (const host of hosts) {
     resizeObserver.observe(host);
    }
   }
   if (typeof MutationObserver === "function") {
    classObserver = new MutationObserver(() => {
     syncPlayerTypography();
    });
    for (const host of hosts) {
     classObserver.observe(host, {
      attributes: true,
      attributeFilter: [ "class", "style" ]
     });
    }
   }
  }

  function shouldUseSliderControls() {
   return interfaceConfig.useSliderMode && !isEmbed() && !isShortsPage();
  }

  function rebuildControls(toggleMonochromeMode) {
   document.querySelectorAll(".youtubetempo-button, .youtubetempo-slider-container").forEach(element => element.remove());
   if (TooltipManager.activeTarget && !TooltipManager.activeTarget.isConnected) {
    TooltipManager.hide();
   }
   if (TooltipManager.pendingTarget && !TooltipManager.pendingTarget.isConnected) {
    TooltipManager.cancelPendingShow();
   }
   state.sliderElement = null;
   state.resetButtonElement = null;
   state.lastRenderedSpeed = null;
   if (!state.activePlayerControls || !state.settingsWrapperElement) {
    return;
   }
   if (shouldUseSliderControls()) {
    const sliderControl = createSliderControl();
    if (state.settingsWrapperElement.parentElement === state.activePlayerControls) {
     state.activePlayerControls.insertBefore(sliderControl, state.settingsWrapperElement);
    } else {
     state.activePlayerControls.prepend(sliderControl);
    }
    if (state.currentVideoElement) {
     updateSlider(state.currentVideoElement.playbackRate);
    }
   } else {
    const {fasterButton, resetButton, slowerButton} = createPlayerButtons();
    if (state.settingsWrapperElement.parentElement === state.activePlayerControls) {
     state.activePlayerControls.insertBefore(fasterButton, state.settingsWrapperElement);
     state.activePlayerControls.insertBefore(resetButton, fasterButton);
     state.activePlayerControls.insertBefore(slowerButton, resetButton);
    } else {
     state.activePlayerControls.prepend(slowerButton, resetButton, fasterButton);
    }
   }
   toggleMonochromeMode(interfaceConfig.isMonochromeIconsEnabled);
  }

  function injectUI(playerControlsElement, handlers) {
   if (state.isUIInjecting) {
    return;
   }
   if (playerControlsElement.querySelector(".youtubetempo-button") || playerControlsElement.querySelector(".youtubetempo-slider-container")) {
    return;
   }
   state.isUIInjecting = true;
   try {
    state.activePlayerControls = playerControlsElement;
    state.playerContainer = getPlayerElement();
    createSpeedIndicator(handlers.toggleSettings, handlers.handleSharedWheelAction);
    if (shouldUseSliderControls()) {
     const sliderControl = createSliderControl();
     playerControlsElement.prepend(sliderControl, state.settingsWrapperElement);
    } else {
     const {fasterButton, resetButton, slowerButton} = createPlayerButtons();
     playerControlsElement.prepend(slowerButton, resetButton, fasterButton, state.settingsWrapperElement);
    }
    if (interfaceConfig.isRemainingTimeEnabled) {
     handlers.updateRemainingTimeVisibility(true);
    }
    handlers.toggleMonochromeMode(interfaceConfig.isMonochromeIconsEnabled);
    startPlayerTypographySync();
    mountPodcastOverlay(state.playerContainer);
    handlers.injectVideoTools();
    getCoreBridge().loadAndApplyPersistedSpeed();
    if (audioConfig.isVocalClarityEnabled) {
     VocalClarity.checkState();
    }
    handlers.updateRemainingTime();
   } finally {
    state.isUIInjecting = false;
    TooltipManager.register(playerControlsElement);
   }
  }

  function cleanupUI(keepPageLayers = false) {
   cancelPendingSettingsOpen();
   document.documentElement.classList.remove("ytt-shorts-settings-open", "ytt-shorts-quick-tools-open", "ytt-quick-tools-open");
   hideBezel();
   hideTurboOverlay();
   document.querySelectorAll(".youtubetempo-button, .youtubetempo-remaining-time, .youtubetempo-settings-wrapper, .youtubetempo-settings-menu, .youtubetempo-seek-osd, .youtubetempo-slider-container, .youtubetempo-turbo-overlay, .youtubetempo-warp, .youtubetempo-bezel, .youtubetempo-shorts-times, .youtubetempo-shorts-auto-next" + (keepPageLayers ? "" : ", .youtubetempo-modal-overlay")).forEach(element => element.remove());
   stopWatchingPlayerSize();
   stopPlayerTypographySync();
   disposeShortcutCaptures();
   resetQuickTools();
   clearToolbarIndicators();
   cleanupPodcastOverlay();
   resetSpeedTrailElement();
   resetTimeSavedChip();
   TimeSaved.onUpdate = null;
   document.documentElement.classList.remove("ytt-turbo-active");
   if (keepPageLayers) {
    if (state.activePlayerControls) {
     TooltipManager.unregister(state.activePlayerControls);
    }
    if (state.settingsMenuElement) {
     TooltipManager.unregister(state.settingsMenuElement);
    }
    SettingsSurface.destroy();
    TooltipManager.pruneDisconnected();
   } else {
    document.documentElement.classList.remove(HIGH_SPEED_PERF_ROOT_CLASS);
    applyFxStyle(interfaceConfig.iconEffectStyle);
    TooltipManager.reset();
    SettingsSurface.destroy();
    ModalRenderer.closeAll();
    ToastManager.clearAll();
    OverlaySurface.destroy();
    VideoPresentationController.cleanup();
    resetAdIndicator();
   }
   state.settingsWrapperElement = null;
   state.speedIndicatorElement = null;
   state.speedTextNode = null;
   state.remainingTimeElement = null;
   state.settingsMenuElement = null;
   state.settingsInnerElement = null;
   state.isSettingsUIVisible = false;
   if (state.activePlayerControls) {
    state.activePlayerControls.style.opacity = "";
   }
   state.activePlayerControls = null;
   state.playerContainer = null;
   state.seekOsdElement = null;
   state.sliderElement = null;
   state.lastRenderedSpeed = null;
   state.lastDisplayedSpeed = null;
   state.resetButtonElement = null;
   if (state.turboOverlayElement) {
    state.turboOverlayElement.remove();
   }
   state.turboOverlayElement = null;
   state.isUIInjecting = false;
  }

  const UI = {
   updateSpeedIndicator(speed, label = null) {
    updateSpeedIndicator(speed, nextSpeed => this.updateSlider(nextSpeed), label);
   },
   handleSharedWheelAction(e) {
    handleSharedWheelAction(e);
   },
   updateRemainingTime() {
    updateRemainingTime();
   },
   syncVideoPresentation() {
    this.updateRemainingTime();
   },
   refreshVideoPresentation() {
    this.updateRemainingTime();
   },
   injectVideoTools() {},
   toggleCinemaMode() {
    VideoPresentationController.toggleCinemaMode();
   },
   takeScreenshot() {
    VideoPresentationController.takeScreenshot();
   },
   toggleSettings() {
    toggleSettings();
   },
   createSpeedControlButton(label, iconHtml, className, onClickAction) {
    return createSpeedControlButton(label, iconHtml, className, onClickAction);
   },
   updateRemainingTimeVisibility(shouldBeVisible) {
    updateRemainingTimeVisibility(shouldBeVisible, () => this.updateRemainingTime());
   },
   toggleMonochromeMode(isMonochrome) {
    document.documentElement.classList.toggle(MONOCHROME_ROOT_CLASS, isMonochrome);
    document.querySelectorAll(".youtubetempo-button").forEach(btn => {
     btn.classList.toggle("youtubetempo-monochrome", isMonochrome);
    });
    if (state.sliderElement) {
     state.sliderElement.classList.toggle("youtubetempo-monochrome", isMonochrome);
    }
    if (state.speedIndicatorElement) {
     state.speedIndicatorElement.classList.toggle("youtubetempo-monochrome", isMonochrome);
    }
    if (state.currentVideoElement) this.updateSpeedIndicator(state.currentVideoElement.playbackRate);
   },
   createSliderControl() {
    return createSliderControl();
   },
   updateSlider(speed) {
    updateSlider(speed);
   },
   updateSliderSettings() {
    updateSliderSettings();
   },
   rebuildControls() {
    rebuildControls(isMonochrome => this.toggleMonochromeMode(isMonochrome));
   },
   injectUI(playerControlsElement) {
    injectUI(playerControlsElement, {
     handleSharedWheelAction: e => this.handleSharedWheelAction(e),
     injectVideoTools: () => this.injectVideoTools(),
     toggleMonochromeMode: isMonochrome => this.toggleMonochromeMode(isMonochrome),
     toggleSettings: () => this.toggleSettings(),
     updateRemainingTime: () => this.updateRemainingTime(),
     updateRemainingTimeVisibility: shouldBeVisible => this.updateRemainingTimeVisibility(shouldBeVisible)
    });
   },
   showBezel(type) {
    showBezel(type);
   },
   cleanup() {
    cleanupUI();
   },
   cleanupControls() {
    cleanupUI(true);
   },
   showTurboOverlay(speed) {
    showTurboOverlay(speed);
   },
   hideTurboOverlay() {
    hideTurboOverlay();
   }
  };

  registerUIBridge({
   updateSpeedIndicator: (speed, label) => UI.updateSpeedIndicator(speed, label),
   shakeSpeedReadout: () => shakeReadout(),
   updateRemainingTime: () => UI.updateRemainingTime(),
   updateRemainingTimeVisibility: v => UI.updateRemainingTimeVisibility(v),
   syncVideoPresentation: () => UI.syncVideoPresentation(),
   refreshVideoPresentation: () => UI.refreshVideoPresentation(),
   updateSliderSettings: () => UI.updateSliderSettings(),
   toggleMonochromeMode: m => UI.toggleMonochromeMode(m),
   rebuildControls: () => UI.rebuildControls(),
   toggleSettings: () => UI.toggleSettings(),
   showTurboOverlay: s => UI.showTurboOverlay(s),
   hideTurboOverlay: () => UI.hideTurboOverlay(),
   showBezel: t2 => UI.showBezel(t2),
   injectUI: pc => UI.injectUI(pc),
   cleanup: () => UI.cleanup(),
   cleanupControls: () => UI.cleanupControls(),
   toggleCinemaMode: () => UI.toggleCinemaMode(),
   takeScreenshot: () => UI.takeScreenshot(),
   showToast: (message, type, duration) => {
    ToastManager.show(message, type, duration);
   }
  });

  function checkAndRestoreQuality() {
   const hadExpiredLeases = Storage.consumeExpiredQualityOverrideOwners();
   const wasOverrideActive = Storage.isQualityOverrideActive() || hadExpiredLeases;
   if (wasOverrideActive) {
    const otherTabActive = Storage.hasOtherQualityOverrideOwners();
    const storedQuality = HostStorageService.readYouTubeQualityMemory();
    if (storedQuality !== null && isLowQualityMemoryValue(storedQuality)) {
     HostStorageService.clearYouTubeQualityMemory("[Quality] Restored from dirty state - cleared YouTube quality memory");
    }
    if (!otherTabActive) {
     Storage.setQualityOverrideActive(false);
    }
   }
  }

  let stopSpaRuntime = null;

  let pageshowListenerAttached = false;

  let globalScope = null;

  let bootstrapScope = null;

  function teardownDomRuntime(targetScope, isUnload = false) {
   EventHandlers.handlePlayerOrVideoChange.cancel();
   if (PodcastManager.isActive) {
    PodcastManager.releaseQualityOverrideForUnload();
   }
   ShortcutManager.destroy();
   LiveRewind.cleanup();
   stopSpaRuntime?.();
   stopSpaRuntime = null;
   EventHandlers.cleanupGlobalInputListeners();
   try {
    Core.cleanup();
   } catch (error) {
    if (isUnload) {
     Logger.warn("[Initializer] Core cleanup failed during unload:", error);
    }
   }
   AudioContextManager.cleanup();
   targetScope?.dispose();
   if (targetScope && globalScope === targetScope) {
    globalScope = null;
   }
  }

  async function onDomReady() {
   let activeScope = null;
   try {
    Logger.info("UI Initializing...");
    platformContext.getPlatformAdapter().addStyle(getGlobalStyles());
    applyFxStyle(interfaceConfig.iconEffectStyle);
    applySettingsOpacity(interfaceConfig.settingsOpacity);
    applyCompactSettings(interfaceConfig.isCompactSettingsEnabled);
    applyReduceMotion(interfaceConfig.isReduceMotionEnabled);
    globalScope?.dispose();
    const scope = new DisposalScope;
    activeScope = scope;
    globalScope = scope;
    const runtimeGovernance = startRuntimeGovernance();
    scope.add(() => stopRuntimeGovernance());
    EventHandlers.handlePlayerOrVideoChange();
    let selectorHealthReported = false;
    const reportSelectorHealthOnce = () => {
     if (selectorHealthReported || !getPlayerInjectionTargets().ready) {
      return;
     }
     selectorHealthReported = true;
     const cancelHealth = runtimeGovernance.domController.scheduleSelectorHealthCheck(() => {
      checkSelectorHealth(systemConfig.isDebugModeEnabled);
     });
     scope.add(cancelHealth);
    };
    exposeToConsole("yttDiagnose", diagnoseYouTubeCompatibility);
    if (systemConfig.isDebugModeEnabled) {
     exposeToConsole("yttSelectors", getSelectorReport);
     exposeToConsole("yttInjection", getPlayerInjectionReport);
     exposeToConsole("yttGovernance", getGovernanceDiagnostics);
     Logger.info("Developer Mode commands enabled: debugYTT(), yttSelectors(), yttInjection(), yttGovernance(). yttDiagnose() is always available.");
    }
    stopSpaRuntime?.();
    stopSpaRuntime = startSpaRuntime(() => {
     EventHandlers.handlePlayerOrVideoChange();
     reportSelectorHealthOnce();
    }, {
     createProbeDispatcher: cb => runtimeGovernance.domController.createSpaProbeDispatcher(cb)
    });
    scope.on(document, "click", event => EventHandlers.handleClickOutside(event), true);
    scope.on(document, "keydown", event => EventHandlers.handleKeyDown(event), true);
    const unsubscribeStorage = platformContext.storage.subscribe?.(changedKeys => {
     syncExternalConfigChanges(changedKeys, {
      includeDefaults: changedKeys === void 0
     });
    }, SYNCABLE_CONFIG_STORAGE_KEYS);
    if (unsubscribeStorage) {
     scope.add(unsubscribeStorage);
    }
    onDocumentVisibilityChange(scope, () => {
     const hidden = isDocumentHidden();
     reportDocumentVisibility(hidden);
     flushAmbientPlayback();
     if (hidden) {
      TimeSaved.persist();
      TooltipManager.dismissForBlur();
      hideQuickTools();
      AudioContextManager.suspendSoundContext();
     } else {
      if (!unsubscribeStorage) {
       syncExternalConfigChanges();
      }
      renderTimeSavedChip();
     }
     if (!isPageEnabled()) return;
     if (hidden) {
      cancelActiveTurboPress();
      if (SoftSeekManager.isFading) {
       SoftSeekManager.restoreAndReset();
      }
     }
     PodcastManager.handleVisibilityChange();
     if (!hidden && areControlsMissing()) {
      EventHandlers.handlePlayerOrVideoChange();
     }
     if (!hidden && state.currentVideoElement && !state.currentVideoElement.paused) {
      VocalClarity.resumeContext();
     }
     const listensWhileHidden = (playbackConfig.isPodcastModeEnabled || playbackConfig.isAutoPodcastEnabled) && !isShortsPage();
     if (hidden && playbackConfig.isSilenceSkipEnabled && SilenceSkipper.enabled && !listensWhileHidden) {
      SilenceSkipper.analyzeAudio();
     }
     if (!hidden && playbackConfig.isSilenceSkipEnabled && !SilenceSkipper.analysisTimer) {
      if (systemConfig.isDebugModeEnabled) {
       Logger.info("[SilenceSkipper] Tab visible -> Waking up from Sleep Mode");
      }
      if (!SilenceSkipper.enabled) {
       if (SilenceSkipper.audioRetryTimer === null) {
        SilenceSkipper.audioRetryCount = 0;
        SilenceSkipper.init();
       }
      } else {
       SilenceSkipper.analyzeAudio();
      }
     }
    });
    const watchdogLease = runtimeGovernance.domController.scheduleControlsWatchdog(() => {
     if (areControlsMissing()) {
      EventHandlers.handlePlayerOrVideoChange();
     }
    });
    scope.add(() => watchdogLease.dispose());
    const ambientLease = runtimeGovernance.domController.scheduleAmbientLoop(tickAmbient);
    scope.add(() => ambientLease.dispose());
    ShortcutManager.init({
     logTriggers: systemConfig.isDebugModeEnabled
    });
    ToastManager.init();
    ShortcutManager.registerAll(getAllShortcuts());
    EventHandlers.setupGlobalInputListeners();
    if (isPageEnabled() && playbackConfig.isSilenceSkipEnabled) {
     SilenceSkipper.init();
    }
    if (isPageEnabled() && playbackConfig.isLiveRewindEnabled) {
     LiveRewind.init();
    }
    let cleanedUp = false;
    const cleanupHandler = () => {
     if (cleanedUp) {
      return;
     }
     cleanedUp = true;
     teardownDomRuntime(scope, true);
    };
    scope.on(window, "pagehide", event => {
     const persisted = event.persisted === true;
     settleAmbientPlayback(false);
     TimeSaved.persist();
     if (PodcastManager.isActive) {
      PodcastManager.releaseQualityOverrideForUnload();
     }
     if (persisted) {
      AudioContextManager.suspend();
      return;
     }
     cleanupHandler();
    });
    if (typeof window !== "undefined" && !pageshowListenerAttached) {
     pageshowListenerAttached = true;
     window.addEventListener("pageshow", event => {
      if (event.persisted) {
       if (!globalScope) {
        void onDomReady();
       } else if (PodcastManager.isActive) {
        PodcastManager.reclaimQualityLease();
       }
      }
     });
    }
   } catch (error) {
    teardownDomRuntime(activeScope, false);
    try {
     CodecSpoofer.restore();
    } catch {}
    console.error("[YouTubeTempo] Failed to initialize UI:", error);
   }
  }

  function buildDebugSnapshot() {
   return {
    state: {
     hasVideo: Boolean(state.currentVideoElement),
     hasPlayerContainer: Boolean(state.playerContainer),
     hasControls: Boolean(state.activePlayerControls),
     isSettingsUIVisible: state.isSettingsUIVisible,
     isTurboActive: state.isTurboActive,
     isSeeking: state.isSeeking,
     isTrainerSpeedActive: state.isTrainerSpeedActive,
     isMusicSpeedActive: state.isMusicSpeedActive,
     isSmartReviewActive: state.isSmartReviewActive,
     lastRenderedSpeed: state.lastRenderedSpeed,
     lastDisplayedSpeed: state.lastDisplayedSpeed,
     lastSpeedBeforeReset: state.lastSpeedBeforeReset,
     cleanupCount: state.cleanupFunctions.length
    },
    userConfig: {
     ...playbackConfig,
     ...audioConfig,
     ...interfaceConfig,
     ...systemConfig
    }
   };
  }

  function initialize() {
   const clearBootstrapScope = () => {
    bootstrapScope?.dispose();
    bootstrapScope = null;
   };
   const handleInitError = error => {
    clearBootstrapScope();
    try {
     CodecSpoofer.restore();
    } catch {}
    console.error("[YouTubeTempo] Initialization failed:", error);
   };
   const finishInit = () => {
    Storage.loadUserConfig();
    checkAndRestoreQuality();
    if (systemConfig.isDebugModeEnabled) {
     Logger.info("Developer Mode enabled. Run debugYTT() for state & config snapshot.");
     exposeToConsole("debugYTT", () => {
      const snapshot2 = buildDebugSnapshot();
      Logger.debug("Debug Info:", snapshot2);
      return snapshot2;
     });
    }
    if (playbackConfig.isTurboEnabled) {
     const addTurboClass = () => document.body.classList.add("youtubetempo-turbo-enabled");
     if (document.body) addTurboClass(); else document.addEventListener("DOMContentLoaded", addTurboClass, {
      once: true
     });
    }
    CodecSpoofer.inject();
    if (document.readyState === "loading") {
     clearBootstrapScope();
     const scope = new DisposalScope;
     bootstrapScope = scope;
     scope.on(document, "DOMContentLoaded", () => {
      scope.dispose();
      if (bootstrapScope === scope) {
       bootstrapScope = null;
      }
      void onDomReady();
     }, {
      once: true
     });
     return Promise.resolve();
    }
    return onDomReady();
   };
   try {
    const initResult = platformContext.storage.initialize();
    if (initResult && typeof initResult.then === "function") {
     return Promise.resolve(initResult).then(finishInit).catch(handleInitError);
    }
    return finishInit().catch(handleInitError);
   } catch (error) {
    handleInitError(error);
    return Promise.resolve();
   }
  }

  function unwrapPlayer(element) {
   if (!element) {
    return null;
   }
   const pageElement = element;
   return pageElement.wrappedJSObject ?? pageElement;
  }

  function isExcludedPlayer(element) {
   return Boolean(element?.closest?.(YOUTUBE_CONTRACT.DOM.EXCLUDED_PLAYER_ANCESTORS));
  }

  function resolveYouTubePlayerElement(pageDocument = document) {
   const onShorts = isShortsPage();
   if (onShorts) {
    return unwrapPlayer(getShortsPlayer(pageDocument));
   }
   if (typeof pageDocument.querySelectorAll === "function") {
    let firstCandidate = null;
    for (const selector of YOUTUBE_CONTRACT.DOM.PLAYER_SELECTORS) {
     for (const candidate of pageDocument.querySelectorAll(selector)) {
      if (isExcludedPlayer(candidate)) {
       continue;
      }
      const player = unwrapPlayer(candidate);
      if (!player) {
       continue;
      }
      if (typeof player.getVideoData === "function") {
       return player;
      }
      firstCandidate ??= player;
     }
    }
    if (firstCandidate) {
     return firstCandidate;
    }
   }
   const byId = pageDocument.getElementById(YOUTUBE_CONTRACT.DOM.PLAYER_CONTAINER_ID);
   if (!byId || isExcludedPlayer(byId)) {
    return null;
   }
   return unwrapPlayer(byId);
  }

  function readExpando(player, key) {
   try {
    const fn = player[key];
    if (typeof fn !== "function") {
     return null;
    }
    const value = fn.call(player);
    return value ?? null;
   } catch {
    return null;
   }
  }

  function readDefensive(fn) {
   try {
    return fn();
   } catch {
    return null;
   }
  }

  function readFiniteNumber(value, nonNegativeOnly = false) {
   return typeof value === "number" && Number.isFinite(value) && (!nonNegativeOnly || value >= 0) ? value : null;
  }

  function readLiveHeadLag(progress) {
   const end = progress?.seekableEnd;
   const current = progress?.current;
   return typeof end === "number" && typeof current === "number" && Number.isFinite(end) && Number.isFinite(current) ? Math.max(0, end - current) : null;
  }

  function projectPlayerResponse(raw) {
   if (!raw || typeof raw !== "object") {
    return null;
   }
   const response = raw;
   const projected = {};
   if (response.videoDetails && typeof response.videoDetails === "object") {
    const details = {};
    if (typeof response.videoDetails.videoId === "string") {
     details.videoId = response.videoDetails.videoId;
    }
    if (typeof response.videoDetails.isLiveDvrEnabled === "boolean") {
     details.isLiveDvrEnabled = response.videoDetails.isLiveDvrEnabled;
    }
    if (Object.keys(details).length > 0) {
     projected.videoDetails = details;
    }
   }
   const category = response.microformat?.playerMicroformatRenderer?.category;
   if (typeof category === "string") {
    projected.microformat = {
     playerMicroformatRenderer: {
      category
     }
    };
   }
   const rawTracks = response.captions?.playerCaptionsTracklistRenderer?.captionTracks;
   if (Array.isArray(rawTracks)) {
    const captionTracks = rawTracks.filter(track => Boolean(track) && typeof track === "object" && typeof track.languageCode === "string").map(track => ({
     languageCode: track.languageCode,
     ...typeof track.name === "string" ? {
      name: track.name
     } : {},
     ...typeof track.kind === "string" ? {
      kind: track.kind
     } : {},
     ...typeof track.baseUrl === "string" ? {
      baseUrl: track.baseUrl
     } : {},
     ...typeof track.isDefault === "boolean" ? {
      isDefault: track.isDefault
     } : {}
    }));
    projected.captions = {
     playerCaptionsTracklistRenderer: {
      captionTracks
     }
    };
   }
   return Object.keys(projected).length > 0 ? projected : null;
  }

  function readPlayerApiSnapshotFromPlayer(player, options) {
   if (!player) {
    return null;
   }
   const data = readExpando(player, "getVideoData");
   const rawResponse = readExpando(player, "getPlayerResponse");
   return {
    videoData: data ? readDefensive(() => ({
     videoId: data.video_id ?? null,
     title: data.title ?? null,
     author: data.author ?? null,
     isLive: data.isLive ?? false,
     isPlayable: data.isPlayable ?? true
    })) : null,
    playerResponse: options?.projectResponse ? readDefensive(() => projectPlayerResponse(rawResponse)) : rawResponse ?? null,
    playerState: readFiniteNumber(readExpando(player, "getPlayerState")),
    liveHeadLag: readDefensive(() => readLiveHeadLag(readExpando(player, "getProgressState"))),
    playbackRate: readFiniteNumber(readExpando(player, "getPlaybackRate"), true),
    availablePlaybackRates: readExpando(player, "getAvailablePlaybackRates"),
    availableQualityLevels: readExpando(player, "getAvailableQualityLevels"),
    playbackQuality: readExpando(player, "getPlaybackQuality")
   };
  }

  const PLAYER_API_MUTATORS = {
   setPlaybackRate: (player, args) => {
    if (typeof args[0] === "number" && Number.isFinite(args[0]) && args[0] > 0) {
     player.setPlaybackRate?.(args[0]);
    }
   },
   setPlaybackQuality: (player, args) => {
    if (typeof args[0] === "string") {
     player.setPlaybackQuality?.(args[0]);
    }
   },
   setMinimalDvrMode: (player, args) => {
    if (typeof args[0] === "boolean") {
     player.setMinimalDvrMode?.(args[0]);
    }
   },
   setPlaybackQualityRange: (player, args) => {
    if (typeof args[0] !== "string") {
     return;
    }
    if (typeof args[1] === "string") {
     player.setPlaybackQualityRange?.(args[0], args[1]);
    } else {
     player.setPlaybackQualityRange?.(args[0]);
    }
   }
  };

  function invokePlayerApiMutator(player, method, args) {
   if (!player || !Object.hasOwn(PLAYER_API_MUTATORS, method)) {
    return false;
   }
   try {
    PLAYER_API_MUTATORS[method](player, args);
    return true;
   } catch {
    return false;
   }
  }

  function readDirectPlayerApiSnapshot(pageDocument) {
   return readPlayerApiSnapshotFromPlayer(resolveYouTubePlayerElement(pageDocument));
  }

  function createDirectPlayerApiProvider(pageDocument) {
   return {
    readSnapshot: () => readDirectPlayerApiSnapshot(pageDocument),
    call: (method, args) => {
     invokePlayerApiMutator(resolveYouTubePlayerElement(pageDocument), method, args);
    }
   };
  }

  function installDirectPlayerApiProvider(pageDocument = document) {
   if (getPlayerApiProvider()) {
    return;
   }
   registerPlayerApiProvider(createDirectPlayerApiProvider(pageDocument));
  }

  const gmGlobals = globalThis;

  function resolveAddValueChangeListener() {
   return typeof GM_addValueChangeListener === "function" ? GM_addValueChangeListener : gmGlobals.GM_addValueChangeListener;
  }

  function resolveRemoveValueChangeListener() {
   return typeof GM_removeValueChangeListener === "function" ? GM_removeValueChangeListener : gmGlobals.GM_removeValueChangeListener;
  }

  function resolveAddStyle() {
   return typeof GM_addStyle === "function" ? GM_addStyle : gmGlobals.GM_addStyle;
  }

  function resolveSetValue() {
   return typeof GM_setValue === "function" ? GM_setValue : gmGlobals.GM_setValue;
  }

  function resolveGetValue() {
   return typeof GM_getValue === "function" ? GM_getValue : gmGlobals.GM_getValue;
  }

  function resolveDeleteValue() {
   return typeof GM_deleteValue === "function" ? GM_deleteValue : gmGlobals.GM_deleteValue;
  }

  function resolveListValues() {
   return typeof GM_listValues === "function" ? GM_listValues : gmGlobals.GM_listValues;
  }

  function resolveInfo() {
   return typeof GM_info !== "undefined" ? GM_info : gmGlobals.GM_info;
  }

  const GmApi = {
   isStorageAvailable() {
    return typeof resolveSetValue() === "function" && typeof resolveGetValue() === "function" && typeof resolveDeleteValue() === "function" && typeof resolveListValues() === "function";
   },
   addStyle(css) {
    const addStyle = resolveAddStyle();
    if (typeof addStyle !== "function") {
     throw new Error("GM_addStyle is unavailable in this userscript runtime");
    }
    addStyle(css);
   },
   setValue(key, value) {
    const setValue = resolveSetValue();
    if (typeof setValue !== "function") {
     throw new Error("GM_setValue is unavailable in this userscript runtime");
    }
    setValue(key, value);
   },
   getValue(key, defaultValue) {
    const getValue = resolveGetValue();
    if (typeof getValue !== "function") {
     throw new Error("GM_getValue is unavailable in this userscript runtime");
    }
    return getValue(key, defaultValue);
   },
   deleteValue(key) {
    const deleteValue = resolveDeleteValue();
    if (typeof deleteValue !== "function") {
     throw new Error("GM_deleteValue is unavailable in this userscript runtime");
    }
    deleteValue(key);
   },
   listValues() {
    const listValues = resolveListValues();
    if (typeof listValues !== "function") {
     throw new Error("GM_listValues is unavailable in this userscript runtime");
    }
    return listValues();
   },
   clearAll() {
    const keys = GmApi.listValues();
    if (!Array.isArray(keys)) {
     return;
    }
    for (const key of keys) {
     try {
      GmApi.deleteValue(key);
     } catch {}
    }
   },
   isValueChangeListenerAvailable() {
    return typeof resolveAddValueChangeListener() === "function" && typeof resolveRemoveValueChangeListener() === "function";
   },
   addValueChangeListener(key, callback) {
    const add = resolveAddValueChangeListener();
    if (typeof add !== "function") {
     throw new Error("GM_addValueChangeListener is unavailable in this userscript runtime");
    }
    return add(key, callback);
   },
   removeValueChangeListener(id) {
    const remove = resolveRemoveValueChangeListener();
    if (typeof remove !== "function") {
     throw new Error("GM_removeValueChangeListener is unavailable in this userscript runtime");
    }
    remove(id);
   },
   getScriptVersion() {
    const info = resolveInfo();
    const version = info?.script?.version;
    if (!version) {
     throw new Error("GM_info.script.version is unavailable in this userscript runtime");
    }
    return version;
   }
  };

  const STORAGE_PREFIX = "youtubetempo-";

  let hasWarnedAboutFallback = false;

  let hasWarnedAboutStorageFailure = false;

  function warnFallback(operation) {
   if (hasWarnedAboutFallback) {
    return;
   }
   hasWarnedAboutFallback = true;
   console.warn(`[YouTubeTempo] GM_* storage unavailable during ${operation}; falling back to localStorage`);
  }

  function warnStorageFailure(operation) {
   if (hasWarnedAboutStorageFailure) {
    return;
   }
   hasWarnedAboutStorageFailure = true;
   console.warn(`[YouTubeTempo] localStorage failed during ${operation}; settings will not persist for this session`);
  }

  const GmStorageFallback = {
   save(key, value) {
    warnFallback("save");
    try {
     localStorage.setItem(key, JSON.stringify(value));
    } catch {
     warnStorageFailure("save");
    }
   },
   load(key, defaultValue) {
    warnFallback("load");
    let raw;
    try {
     raw = localStorage.getItem(key);
    } catch {
     warnStorageFailure("load");
     return defaultValue;
    }
    if (raw === null) return defaultValue;
    try {
     return JSON.parse(raw);
    } catch {
     return defaultValue;
    }
   },
   delete(key) {
    warnFallback("delete");
    try {
     localStorage.removeItem(key);
    } catch {
     warnStorageFailure("delete");
    }
   },
   clear() {
    const doomed = [];
    try {
     for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(STORAGE_PREFIX)) doomed.push(key);
     }
    } catch {
     warnStorageFailure("clear");
     return;
    }
    for (const key of doomed) {
     try {
      localStorage.removeItem(key);
     } catch {}
    }
   },
   listKeys(prefix) {
    warnFallback("listKeys");
    const keys = [];
    try {
     for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(STORAGE_PREFIX) && (!prefix || key.startsWith(prefix))) {
       keys.push(key);
      }
     }
    } catch {
     warnStorageFailure("listKeys");
    }
    return keys;
   }
  };

  function isGmStorageAvailable() {
   return GmApi.isStorageAvailable();
  }

  class GmStorageAdapter {
   useFallback=null;
   shouldUseFallback() {
    if (this.useFallback === null) {
     this.useFallback = !isGmStorageAvailable();
    }
    return this.useFallback;
   }
   save(key, value) {
    if (this.shouldUseFallback()) {
     GmStorageFallback.save(key, value);
     return;
    }
    GmApi.setValue(key, value);
   }
   load(key, defaultValue) {
    if (this.shouldUseFallback()) {
     return GmStorageFallback.load(key, defaultValue);
    }
    return GmApi.getValue(key, defaultValue);
   }
   delete(key) {
    if (this.shouldUseFallback()) {
     GmStorageFallback.delete(key);
     return;
    }
    GmApi.deleteValue(key);
   }
   async clear() {
    if (this.shouldUseFallback()) {
     GmStorageFallback.clear();
     return;
    }
    GmApi.clearAll();
   }
   listKeys(prefix) {
    if (this.shouldUseFallback()) {
     return GmStorageFallback.listKeys(prefix);
    }
    const keys = GmApi.listValues();
    if (!Array.isArray(keys)) {
     return [];
    }
    return prefix ? keys.filter(key => key.startsWith(prefix)) : [ ...keys ];
   }
   initialize() {}
   subscribe(listener2, keys) {
    if (this.shouldUseFallback()) {
     if (typeof window === "undefined") {
      return null;
     }
     const onStorage = event => {
      if (event.key === null) {
       listener2(void 0);
       return;
      }
      if (event.key.startsWith("youtubetempo-")) {
       listener2([ event.key ]);
      }
     };
     let disposed2 = false;
     window.addEventListener("storage", onStorage);
     return () => {
      if (disposed2) return;
      disposed2 = true;
      window.removeEventListener("storage", onStorage);
     };
    }
    if (!GmApi.isValueChangeListenerAvailable() || !keys || keys.length === 0) {
     return null;
    }
    const uniqueKeys = [ ...new Set(keys) ];
    const listenerIds = [];
    const removeRegistered = () => {
     for (const id of listenerIds) {
      try {
       GmApi.removeValueChangeListener(id);
      } catch {}
     }
     listenerIds.length = 0;
    };
    try {
     for (const key of uniqueKeys) {
      const id = GmApi.addValueChangeListener(key, (name, _oldValue, _newValue, remote) => {
       if (!remote) return;
       try {
        listener2([ name || key ]);
       } catch {}
      });
      listenerIds.push(id);
     }
    } catch {
     removeRegistered();
     return null;
    }
    let disposed = false;
    return () => {
     if (disposed) return;
     disposed = true;
     removeRegistered();
    };
   }
  }

  class GmPlatformAdapter {
   addStyle(css) {
    try {
     GmApi.addStyle(css);
    } catch {
     const style = document.createElement("style");
     style.textContent = css;
     (document.head || document.documentElement).appendChild(style);
    }
   }
   getScriptVersion() {
    try {
     return GmApi.getScriptVersion();
    } catch {
     return "2.0.0";
    }
   }
  }

  platformContext.registerStorage(new GmStorageAdapter);

  platformContext.registerPlatform(new GmPlatformAdapter);

  registerPageRealm({
   unsafeWindow: typeof unsafeWindow === "undefined" ? void 0 : unsafeWindow,
   exportFunction: typeof exportFunction === "function" ? exportFunction : void 0,
   cloneInto: typeof cloneInto === "function" ? cloneInto : void 0
  });

  installDirectPlayerApiProvider(pageWindow().document);

  if (isDrivableFrame()) {
   initialize();
  }

})();