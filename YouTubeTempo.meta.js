// ==UserScript==
// @name         YouTubeTempo - Ultimate Playback Speed Controller
// @namespace    https://github.com/hasanbeder/YouTubeTempo
// @version      2.0.0
// @author       hasanbeder
// @description  Master your YouTube experience with precision speed controls, Silence Skipper, Turbo Mode, Smart Review, EQ & Spatial Audio, Podcast Mode, Live Rewind, and Shorts/Embed support.
// @license      GPL-3.0
// @icon         data:image/png;base64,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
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
