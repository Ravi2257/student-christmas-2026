(function () {
  const s = d => '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + d + "</svg>";
  window.ICON = {
    star: '<svg class="star" viewBox="0 0 40 40" aria-hidden="true"><path fill="currentColor" d="M20 0l1.9 16.1L28 12l-4.1 6.1L40 20l-16.1 1.9L28 28l-6.1-4.1L20 40l-1.9-16.1L12 28l4.1-6.1L0 20l16.1-1.9L12 12l6.1 4.1z"/></svg>',
    prayer: s('<path d="M12 3.500v12.500M12 3.500L8.500 11.500 5 15v5.500h3.500L12 16l3.500 4.500H19V15l-3.500-3.500z"/>'),
    opening: s('<path d="M4 20V5c3-1 5-1 8 1 3-2 5-2 8-1v15c-3-1-5-1-8 1-3-2-5-2-8-1zM12 6v15"/>'),
    welcome: s('<path d="M5 21V4.500A1.500 1.500 0 0 1 6.500 3h11A1.500 1.500 0 0 1 19 4.500V21M3 21h18M15 12.500v.01"/>'),
    conversation: s('<path d="M4 5h11v8H9l-3 3v-3H4zM18 9h2v8h-1.500v2.500L16 17h-4v-1"/>'),
    song: s('<path d="M9 18V6l10-2v11"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="15" r="2.500"/>'),
    carols: s('<path d="M12 4a5 5 0 0 1 5 5c0 5 2 6 2 7H5c0-1 2-2 2-7a5 5 0 0 1 5-5zM12 2.500V4M10 19a2 2 0 0 0 4 0"/>'),
    testimony: s('<path d="M12 20s-7-4.300-7-9.500A3.900 3.900 0 0 1 12 8a3.900 3.900 0 0 1 7 2.500C19 15.700 12 20 12 20z"/>'),
    scripture: s('<path d="M6 3h11a1 1 0 0 1 1 1v16H7a2 2 0 0 1-2-2V4a1 1 0 0 1 1-1zM5 18a2 2 0 0 1 2-2h11M11.500 6v6M9.500 8h4"/>'),
    skit: s('<path d="M4 5c3 1 6 1 9 0v6c0 3-2 5-4.500 6C6 16 4 14 4 11zM15 8c2 .5 3.500.4 5 0v5c0 3-1.800 4.700-4 5.500-1-.3-1.800-.8-2.500-1.500M6.500 9.500h1M9.500 9.500h1M7 13c1 .8 2 .8 3 0"/>'),
    message: s('<path d="M7 21h10M12 21v-5M6 16h12l1.500-8h-15zM12 8V3M10 5h4"/>'),
    quiz: s('<circle cx="12" cy="12" r="8.500"/><path d="M9.600 9.500a2.500 2.500 0 1 1 3.400 2.300c-.700.300-1 .800-1 1.500v.400M12 16.500v.01"/>'),
    meal: s('<path d="M5 10h11v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 11h1.500a2.500 2.500 0 0 1 0 5H16M8 3c-1 1.500 1 2.500 0 4M12 3c-1 1.500 1 2.500 0 4"/>'),
    pin: s('<path d="M12 21s7-6.300 7-11.500a7 7 0 0 0-14 0C5 14.700 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>'),
    phone: s('<path d="M6 3h3l1.500 5-2 1.500a12 12 0 0 0 6 6l1.500-2 5 1.500v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z"/>'),
    instagram: s('<rect x="4" y="4" width="16" height="16" rx="4.500"/><circle cx="12" cy="12" r="3.700"/><path d="M16.600 7.400v.01"/>'),
    calendar: s('<path d="M4 6h16v14H4zM4 10h16M8 3.500V7M16 3.500V7"/>'),
    sun: s('<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M18.700 5.300l-1.400 1.400M6.700 17.300l-1.400 1.400"/>'),
    expand: s('<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>'),
    shrink: s('<path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/>'),
    lock: s('<path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3"/>'),
    arrow: '<span class="arr" aria-hidden="true">→</span>',
    back: '<span class="arr back" aria-hidden="true">←</span>'
  };
})();