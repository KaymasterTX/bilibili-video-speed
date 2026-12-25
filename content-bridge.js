(() => {
  // src/utils/messages.js
  var MESSAGE_TYPES = Object.freeze({
    SET_SPEED: "VSC_SET_SPEED",
    ADJUST_SPEED: "VSC_ADJUST_SPEED",
    RESET_SPEED: "VSC_RESET_SPEED",
    TOGGLE_DISPLAY: "VSC_TOGGLE_DISPLAY",
    TEARDOWN: "VSC_TEARDOWN"
  });
  var COMMAND_PAYLOADS = Object.freeze({
    [MESSAGE_TYPES.SET_SPEED]: "speed",
    [MESSAGE_TYPES.ADJUST_SPEED]: "delta",
    [MESSAGE_TYPES.RESET_SPEED]: null,
    [MESSAGE_TYPES.TOGGLE_DISPLAY]: null
  });
  function readCommand(request) {
    const type = request?.type;
    if (typeof type !== "string" || !Object.hasOwn(COMMAND_PAYLOADS, type)) {
      return null;
    }
    const field = COMMAND_PAYLOADS[type];
    if (!field) {
      return { type };
    }
    const value = request.payload?.[field];
    return typeof value === "number" && Number.isFinite(value) ? { type, payload: { [field]: value } } : null;
  }

  // src/utils/key-maps.js
  var PREDEFINED_CODE_MAP = Object.freeze({
    83: { code: "KeyS", displayKey: "s" },
    // slower
    68: { code: "KeyD", displayKey: "d" },
    // faster
    90: { code: "KeyZ", displayKey: "z" },
    // rewind
    88: { code: "KeyX", displayKey: "x" },
    // advance
    82: { code: "KeyR", displayKey: "r" },
    // reset
    71: { code: "KeyG", displayKey: "g" },
    // fast
    86: { code: "KeyV", displayKey: "v" },
    // display
    77: { code: "KeyM", displayKey: "m" },
    // mark
    74: { code: "KeyJ", displayKey: "j" }
    // jump
  });
  var KEYCODE_TO_CODE = Object.freeze({
    // Control keys
    8: "Backspace",
    13: "Enter",
    // NumpadEnter also produces 13 — we pick main Enter
    27: "Escape",
    32: "Space",
    46: "Delete",
    // Arrow keys
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    // Digit row (top)
    48: "Digit0",
    49: "Digit1",
    50: "Digit2",
    51: "Digit3",
    52: "Digit4",
    53: "Digit5",
    54: "Digit6",
    55: "Digit7",
    56: "Digit8",
    57: "Digit9",
    // Letter keys
    65: "KeyA",
    66: "KeyB",
    67: "KeyC",
    68: "KeyD",
    69: "KeyE",
    70: "KeyF",
    71: "KeyG",
    72: "KeyH",
    73: "KeyI",
    74: "KeyJ",
    75: "KeyK",
    76: "KeyL",
    77: "KeyM",
    78: "KeyN",
    79: "KeyO",
    80: "KeyP",
    81: "KeyQ",
    82: "KeyR",
    83: "KeyS",
    84: "KeyT",
    85: "KeyU",
    86: "KeyV",
    87: "KeyW",
    88: "KeyX",
    89: "KeyY",
    90: "KeyZ",
    // Numpad
    96: "Numpad0",
    97: "Numpad1",
    98: "Numpad2",
    99: "Numpad3",
    100: "Numpad4",
    101: "Numpad5",
    102: "Numpad6",
    103: "Numpad7",
    104: "Numpad8",
    105: "Numpad9",
    106: "NumpadMultiply",
    107: "NumpadAdd",
    109: "NumpadSubtract",
    110: "NumpadDecimal",
    111: "NumpadDivide",
    // Function keys
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    124: "F13",
    125: "F14",
    126: "F15",
    127: "F16",
    128: "F17",
    129: "F18",
    130: "F19",
    131: "F20",
    132: "F21",
    133: "F22",
    134: "F23",
    135: "F24",
    // Lock keys
    144: "NumLock",
    145: "ScrollLock",
    // Punctuation / symbols (US QWERTY positions)
    186: "Semicolon",
    187: "Equal",
    188: "Comma",
    189: "Minus",
    190: "Period",
    191: "Slash",
    192: "Backquote",
    219: "BracketLeft",
    220: "Backslash",
    221: "BracketRight",
    222: "Quote"
  });
  var PREDEFINED_ACTIONS = [
    "slower",
    "faster",
    "rewind",
    "advance",
    "reset",
    "fast",
    "display",
    "mark",
    "jump"
  ];
  var DEFAULT_BINDINGS = Object.freeze({
    slower: { code: "KeyS", key: 83, keyCode: 83, displayKey: "s", value: 0.1 },
    faster: { code: "KeyD", key: 68, keyCode: 68, displayKey: "d", value: 0.1 },
    rewind: { code: "KeyZ", key: 90, keyCode: 90, displayKey: "z", value: 10 },
    advance: { code: "KeyX", key: 88, keyCode: 88, displayKey: "x", value: 10 },
    reset: { code: "KeyR", key: 82, keyCode: 82, displayKey: "r", value: 1 },
    fast: { code: "KeyG", key: 71, keyCode: 71, displayKey: "g", value: 1.8 },
    display: { code: "KeyV", key: 86, keyCode: 86, displayKey: "v", value: 0 },
    mark: { code: "KeyM", key: 77, keyCode: 77, displayKey: "m", value: 0 },
    jump: { code: "KeyJ", key: 74, keyCode: 74, displayKey: "j", value: 0 }
  });
  function defaultKeyBindings() {
    return PREDEFINED_ACTIONS.map((action) => ({
      action,
      ...DEFAULT_BINDINGS[action],
      predefined: true
    }));
  }

  // src/utils/site-pattern.js
  var regStrip = /^[\r\t\f\v ]+|[\r\t\f\v ]+$/gm;
  var regEndsWithFlags = /\/(?!.*(.).*\1)[gimsuy]*$/;
  var escapeRegExp = (str) => str.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&");
  var DEFAULT_SITE_RULES = Object.freeze(
    ["imgur.com", "teams.microsoft.com", "meet.google.com"].map(
      (pattern) => Object.freeze({ pattern, enabled: false, speed: null })
    )
  );
  function compilePattern(raw) {
    const pattern = raw.replace(regStrip, "");
    if (pattern.length === 0) {
      return null;
    }
    if (pattern.startsWith("/")) {
      try {
        const parts = pattern.split("/");
        if (parts.length < 3) {
          return null;
        }
        const hasFlags = regEndsWithFlags.test(pattern);
        const flags = hasFlags ? parts.pop() : "";
        const regex = parts.slice(1, hasFlags ? void 0 : -1).join("/");
        if (!regex) {
          return null;
        }
        return new RegExp(regex, flags);
      } catch {
        return null;
      }
    }
    const escaped = escapeRegExp(pattern);
    const looksLikeDomain = pattern.includes(".") && !pattern.includes("/");
    if (looksLikeDomain) {
      return new RegExp(`(^|\\.|//)${escaped}(\\/|:|$)`);
    }
    return new RegExp(escaped);
  }
  function matchSiteRule(rules, href) {
    if (!rules || !rules.length) {
      return null;
    }
    for (const rule of rules) {
      const regexp = typeof rule?.pattern === "string" ? compilePattern(rule.pattern) : null;
      if (regexp && regexp.test(href)) {
        return rule;
      }
    }
    return null;
  }
  function rulesFromBlacklist(blacklist) {
    return blacklist.split("\n").map((line) => line.replace(regStrip, "")).filter(Boolean).map((pattern) => ({ pattern, enabled: false, speed: null }));
  }
  function selectSiteRules(stored) {
    if (Array.isArray(stored.siteRules)) {
      return stored.siteRules;
    }
    if (typeof stored.blacklist === "string") {
      return rulesFromBlacklist(stored.blacklist);
    }
    return DEFAULT_SITE_RULES;
  }

  // src/utils/runtime-settings.js
  var SPEED_LIMITS = Object.freeze({
    MIN: 0.07,
    // Video min rate per Chromium source
    MAX: 16
    // Maximum playback speed in Chrome per Chromium source
  });
  var DEFAULT_LAST_SPEED = 1;
  var LOG_LEVELS = Object.freeze({
    NONE: 1,
    ERROR: 2,
    WARNING: 3,
    INFO: 4,
    DEBUG: 5,
    VERBOSE: 6
  });
  var readBoolean = (value) => value === void 0 ? void 0 : Boolean(value);
  var readString = (value) => typeof value === "string" ? value : void 0;
  function readNumber(value) {
    const number = typeof value === "string" && value.trim() !== "" ? Number(value) : value;
    return typeof number === "number" && Number.isFinite(number) ? number : void 0;
  }
  function readLogLevel(value) {
    const level = readNumber(value);
    return Object.values(LOG_LEVELS).includes(level) ? level : void 0;
  }
  var BINDING_FIELDS = ["action", "value", "code", "keyCode", "key"];
  var MODIFIERS = ["shift", "ctrl", "alt", "meta"];
  var isPrimitive = (value) => value === null || typeof value !== "object";
  function normalizeModifiers(modifiers) {
    if (!modifiers) {
      return void 0;
    }
    const flags = Object.fromEntries(MODIFIERS.map((name) => [name, Boolean(modifiers[name])]));
    return Object.values(flags).some(Boolean) ? flags : void 0;
  }
  function projectKeyBinding(binding) {
    const projected = {};
    for (const field of BINDING_FIELDS) {
      if (binding[field] !== void 0 && isPrimitive(binding[field])) {
        projected[field] = binding[field];
      }
    }
    const modifiers = normalizeModifiers(binding.modifiers);
    if (modifiers) {
      projected.modifiers = modifiers;
    }
    return projected;
  }
  function readKeyBindings(value) {
    if (!Array.isArray(value)) {
      return void 0;
    }
    const bindings = value.filter((binding) => typeof binding?.action === "string").map(projectKeyBinding);
    return bindings.length > 0 ? bindings : void 0;
  }
  var preference = (fallback, read) => Object.freeze({ fallback, read });
  var DEFAULT_KEY_BINDINGS = Object.freeze(
    readKeyBindings(defaultKeyBindings()).map(Object.freeze)
  );
  var PREFERENCES = Object.freeze({
    rememberSpeed: preference(false, readBoolean),
    exclusiveKeys: preference(false, readBoolean),
    audioBoolean: preference(true, readBoolean),
    // show controllers on audio elements
    startHidden: preference(false, readBoolean),
    controllerOpacity: preference(0.3, readNumber),
    controllerButtonSize: preference(14, readNumber),
    customCSS: preference("", readString),
    // adopted alongside the built-in CSS
    keyBindings: preference(DEFAULT_KEY_BINDINGS, readKeyBindings),
    logLevel: preference(LOG_LEVELS.WARNING, readLogLevel)
  });
  var PREFERENCE_DEFAULTS = Object.freeze(
    Object.fromEntries(Object.entries(PREFERENCES).map(([key, { fallback }]) => [key, fallback]))
  );
  function readPreference(source, key) {
    const { fallback, read } = PREFERENCES[key];
    return read(source[key]) ?? read(fallback);
  }
  function projectPreferences(source) {
    return Object.fromEntries(
      Object.keys(PREFERENCES).map((key) => [key, readPreference(source, key)])
    );
  }
  var isSameValue = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  function preferenceChanges(before, after) {
    const previous = projectPreferences(before);
    const changes = {};
    for (const [key, newValue] of Object.entries(projectPreferences(after))) {
      if (!isSameValue(previous[key], newValue)) {
        changes[key] = { newValue };
      }
    }
    return Object.keys(changes).length > 0 ? changes : null;
  }
  function normalizeSpeed(value) {
    const speed = readNumber(value);
    return speed > 0 ? Math.min(Math.max(speed, SPEED_LIMITS.MIN), SPEED_LIMITS.MAX) : null;
  }
  function normalizeRememberedSpeed(value) {
    const speed = normalizeSpeed(value);
    return speed === null ? null : Number(speed.toFixed(2));
  }
  function resolveRuntimeSettings(stored, href) {
    if (stored.enabled === false) {
      return null;
    }
    const rule = matchSiteRule(selectSiteRules(stored), href);
    if (rule?.enabled === false) {
      return null;
    }
    const preferences = projectPreferences(stored);
    const { lastSpeed = DEFAULT_LAST_SPEED } = stored;
    const remembered = preferences.rememberSpeed ? normalizeRememberedSpeed(lastSpeed) : null;
    return { initialSpeed: normalizeSpeed(rule?.speed) ?? remembered, ...preferences };
  }

  // src/entries/content-bridge.js
  var docEl = document.documentElement;
  var bridgeInitialized = false;
  function dispatch(type, detail) {
    docEl.dispatchEvent(new CustomEvent(type, { detail }));
  }
  function dispatchAbort() {
    dispatch("VSC_SETTINGS_READY", { abort: true });
  }
  function applyChanges(stored, changes) {
    const next = { ...stored };
    for (const [key, { newValue }] of Object.entries(changes)) {
      if (newValue === void 0) {
        delete next[key];
      } else {
        next[key] = newValue;
      }
    }
    return next;
  }
  function init() {
    try {
      if (bridgeInitialized) {
        return;
      }
      bridgeInitialized = true;
      if (location.protocol === "about:") {
        docEl.addEventListener("VSC_REQUEST_SETTINGS", dispatchAbort, { once: true });
        return;
      }
      let stored = null;
      let earlyChanges = [];
      let disabledForDocument = false;
      let bridgeActive = false;
      const storageRead = chrome.storage.sync.get(null).then(
        (snapshot) => {
          stored = earlyChanges.reduce(applyChanges, snapshot);
        },
        (error) => {
          console.error("[VSC] Initial settings load failed:", error);
        }
      ).finally(() => {
        earlyChanges = null;
      });
      docEl.addEventListener(
        "VSC_REQUEST_SETTINGS",
        async () => {
          await storageRead;
          const settings = stored && !disabledForDocument ? resolveRuntimeSettings(stored, location.href) : null;
          if (!settings) {
            dispatchAbort();
            return;
          }
          bridgeActive = true;
          dispatch("VSC_SETTINGS_READY", { settings });
        },
        { once: true }
      );
      chrome.storage.onChanged.addListener((changes, areaName) => {
        if (areaName !== "sync") {
          return;
        }
        const before = stored;
        if (stored) {
          stored = applyChanges(stored, changes);
        } else {
          earlyChanges?.push(changes);
        }
        const enabledChange = changes.enabled;
        if (enabledChange?.oldValue === false || enabledChange?.newValue === false) {
          disabledForDocument = true;
        }
        if (enabledChange?.newValue === false) {
          bridgeActive = false;
          dispatch("VSC_MESSAGE", { type: MESSAGE_TYPES.TEARDOWN });
          return;
        }
        if (!bridgeActive) {
          return;
        }
        const visibleChanges = preferenceChanges(before, stored);
        if (visibleChanges) {
          dispatch("VSC_STORAGE_CHANGED", visibleChanges);
        }
      });
      chrome.runtime.onMessage.addListener((request) => {
        const command = bridgeActive ? readCommand(request) : null;
        if (command) {
          dispatch("VSC_MESSAGE", command);
        }
      });
      const handleWriteStorage = (event) => {
        try {
          if (!bridgeActive || !readPreference(stored, "rememberSpeed")) {
            return;
          }
          const lastSpeed = normalizeRememberedSpeed(event.detail?.lastSpeed);
          if (lastSpeed === null) {
            return;
          }
          chrome.storage.sync.set({ lastSpeed }).catch((error) => {
            console.warn("[VSC] Could not remember speed:", error);
          });
        } catch (err) {
          if (err.message?.includes("Extension context invalidated")) {
            docEl.removeEventListener("VSC_WRITE_STORAGE", handleWriteStorage);
          }
        }
      };
      docEl.addEventListener("VSC_WRITE_STORAGE", handleWriteStorage);
    } catch (error) {
      console.error("[VSC] Bridge init failed:", error);
    }
  }
  init();
})();
