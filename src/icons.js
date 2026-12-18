/* Ium AAC — original pictogram set.
   Every icon is drawn for this project on a 24×24 grid with a single
   round-join stroke so it stays legible at any tile size and inherits the
   high-contrast / colour-safe text colour. No third-party icon assets. */
(function () {
  var I = {};
  var F = ' fill="currentColor" stroke="none"';

  // ── Core words ──────────────────────────────────────────────────────────
  I.me = '<circle cx="12" cy="8" r="3.2"/><path d="M5.5 20c.6-3.5 3.3-5.5 6.5-5.5s5.9 2 6.5 5.5"/>';
  I.you = '<circle cx="9" cy="8" r="3"/><path d="M3 20c.5-3.2 2.9-5 6-5 1.3 0 2.5.3 3.5.9"/><path d="M15.5 9.5h5M18 7l2.5 2.5L18 12"/>';
  I.us = '<circle cx="8" cy="8" r="2.8"/><circle cx="16" cy="8" r="2.8"/><path d="M2.5 20c.5-3 2.6-4.8 5.5-4.8s5 1.8 5.5 4.8M13.5 16.5c.8-.8 1.7-1.3 2.5-1.3 2.9 0 5 1.8 5.5 4.8"/>';
  I.yes = '<circle cx="12" cy="12" r="9"/><path d="M7.5 12.5l3 3 6-7"/>';
  I.no = '<circle cx="12" cy="12" r="9"/><path d="M8.5 8.5l7 7M15.5 8.5l-7 7"/>';
  I.good = '<path d="M7 11v9H4v-9h3zm0 0l4.2-7.2c.8-1.4 2.8-.9 2.9.7l.2 3.3H19a2 2 0 0 1 2 2.4l-1.1 6.4A2.5 2.5 0 0 1 17.4 20H7"/>';
  I.bad = '<path d="M17 13V4h3v9h-3zm0 0l-4.2 7.2c-.8 1.4-2.8.9-2.9-.7l-.2-3.3H5a2 2 0 0 1-2-2.4l1.1-6.4A2.5 2.5 0 0 1 6.6 4H17"/>';
  I.more = '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>';
  I.stop = '<path d="M8 3h8l5 5v8l-5 5H8l-5-5V8z"/><rect x="8.5" y="8.5" width="7" height="7" rx="1.5"/>';
  I.help = '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v5M12 16v5M3 12h5M16 12h5"/>';
  I.ok = '<path d="M20 7L10 17l-5-5"/>';
  I.dunno = '<circle cx="12" cy="12" r="9"/><path d="M9 9.2a3 3 0 1 1 4.6 2.5c-1 .7-1.6 1.2-1.6 2.4"/><circle cx="12" cy="17" r="1"' + F + '/>';
  I.slow = '<path d="M5 15a7 7 0 0 1 14 0z"/><path d="M5 15h14M8 15v4M16 15v4"/><path d="M19 13.2a1.9 1.9 0 1 0 2.4 2.6"/>';
  I.here = '<path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>';
  I.there = '<path d="M4 12h14M13 6l6 6-6 6"/>';
  I.who = '<circle cx="12" cy="12" r="9"/><circle cx="9.6" cy="9.5" r="2.1"/><path d="M6.1 16.6c.6-2 2.5-3.2 5-3.2"/><path d="M15.4 8.3a1.7 1.7 0 1 1 2.6 1.5c-.6.4-1 .7-1 1.5"/><circle cx="17" cy="14.4" r=".9"' + F + '/>';
  I.what = '<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M10 9.2a2.2 2.2 0 1 1 3.4 1.8c-.8.5-1.2.9-1.2 1.7"/><circle cx="12.2" cy="14.6" r=".8"' + F + '/>';
  I.why = '<circle cx="12" cy="12" r="9"/><path d="M9 9.4a3.1 3.1 0 1 1 4.8 2.5c-1 .7-1.8 1.3-1.8 2.6"/><circle cx="12" cy="17.2" r="1"' + F + '/>';
  I.when = '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M8 3.5v3M16 3.5v3"/><circle cx="12" cy="14.7" r="2.6"/><path d="M12 13.3v1.6l1.1.7"/>';
  I.where = '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2.1 5-4.9 2 2.1-5z"/>';

  // ── People ──────────────────────────────────────────────────────────────
  I.mom = '<circle cx="12" cy="8.6" r="3.2"/><circle cx="12" cy="4.3" r="1.4"/><path d="M8.4 8.9c-.2-3.8 7.4-3.8 7.2 0M5.5 20c.6-3.5 3.3-5.5 6.5-5.5s5.9 2 6.5 5.5"/>';
  I.dad = '<circle cx="12" cy="8.6" r="3.2"/><path d="M8.7 6.6c1.4-1.7 6.5-1.7 6.6.2M5.5 20c.6-3.5 3.3-5.5 6.5-5.5s5.9 2 6.5 5.5"/>';
  I.family = '<circle cx="7" cy="9" r="2.5"/><circle cx="17" cy="9" r="2.5"/><circle cx="12" cy="12" r="2"/><path d="M2.5 20c.4-3 2.2-4.8 4.5-4.8 1.5 0 2.7.6 3.5 1.7.8-1.1 2-1.7 3.5-1.7 2.3 0 4.1 1.8 4.5 4.8H2.5z"/>';
  I.friends = '<circle cx="8" cy="8" r="3"/><circle cx="16.5" cy="8" r="3"/><path d="M2.5 20c.4-3.3 2.5-5.2 5.5-5.2 1.4 0 2.6.4 3.5 1.2.9-.8 2.1-1.2 3.5-1.2 3 0 5.1 1.9 5.5 5.2"/>';
  I.teacher = '<rect x="2.5" y="4" width="10" height="8" rx="1.5"/><path d="M5.5 8h4"/><circle cx="17" cy="9.5" r="2.4"/><path d="M12.5 20c.4-2.8 2.2-4.4 4.5-4.4s4.1 1.6 4.5 4.4"/>';
  I.doctor = '<path d="M6 4v5a4 4 0 0 0 8 0V4"/><path d="M6 4h2M12 4h2M10 13v2.5a4 4 0 0 0 8 0V13"/><circle cx="18" cy="11" r="2"/>';
  I.nurse = '<circle cx="10.5" cy="8" r="3"/><path d="M4.5 20c.5-3.2 2.9-5 6-5 1.5 0 2.8.4 3.8 1.1"/><path d="M18.5 4v4.5M16.3 6.3h4.5"/>';
  I.caregiver = '<path d="M12 19.5s-6-3.7-6-8.2A3.4 3.4 0 0 1 12 8.5a3.4 3.4 0 0 1 6 2.8c0 4.5-6 8.2-6 8.2z"/><path d="M2.5 18.5c2.3-.4 4.1-1.6 5.5-3.6M21.5 18.5c-2.3-.4-4.1-1.6-5.5-3.6"/>';
  I.sibling = '<circle cx="9" cy="7.5" r="3"/><path d="M3.5 18c.5-3 2.7-4.8 5.5-4.8s5 1.8 5.5 4.8"/><circle cx="17.5" cy="11.5" r="2.2"/><path d="M14 20c.4-2.2 1.6-3.4 3.5-3.4s3.1 1.2 3.5 3.4"/>';
  I.grandma = '<circle cx="12" cy="9.4" r="3.4"/><circle cx="12" cy="4.8" r="1.4"/><circle cx="10" cy="9.6" r="1.2"/><circle cx="14" cy="9.6" r="1.2"/><path d="M5.5 20c.6-3.5 3.3-5.3 6.5-5.3s5.9 1.8 6.5 5.3"/>';
  I.grandpa = '<circle cx="12" cy="9.4" r="3.4"/><path d="M9.4 5.9c1.5-.7 3.7-.7 5.2 0"/><circle cx="10" cy="9.6" r="1.2"/><circle cx="14" cy="9.6" r="1.2"/><path d="M5.5 20c.6-3.5 3.3-5.3 6.5-5.3s5.9 1.8 6.5 5.3"/>';
  I.person = I.me;

  // ── Feelings ────────────────────────────────────────────────────────────
  I.happy = '<circle cx="12" cy="12" r="9"/><circle cx="9" cy="9.8" r=".9"' + F + '/><circle cx="15" cy="9.8" r=".9"' + F + '/><path d="M7.6 13.4c1.2 2.1 3 3.1 4.4 3.1s3.2-1 4.4-3.1"/>';
  I.sad = '<circle cx="12" cy="12" r="9"/><circle cx="9" cy="10.4" r=".9"' + F + '/><circle cx="15" cy="10.4" r=".9"' + F + '/><path d="M7.8 16.4c1-1.9 2.6-2.8 4.2-2.8s3.2.9 4.2 2.8M7.4 7.6l2.6 1M16.6 7.6l-2.6 1"/>';
  I.angry = '<circle cx="12" cy="12" r="9"/><path d="M7.4 8.3l3 1.5M16.6 8.3l-3 1.5"/><circle cx="9.2" cy="11.4" r=".9"' + F + '/><circle cx="14.8" cy="11.4" r=".9"' + F + '/><path d="M8 17c1.2-2 2.5-2.9 4-2.9s2.8.9 4 2.9"/>';
  I.scared = '<circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r="1.5"/><circle cx="15" cy="10" r="1.5"/><ellipse cx="12" cy="16" rx="2.2" ry="2.6"/>';
  I.anxious = '<circle cx="12" cy="12" r="9"/><path d="M7.4 8.6l2.8 1M16.6 8.6l-2.8 1"/><circle cx="9.2" cy="10.9" r=".9"' + F + '/><circle cx="14.8" cy="10.9" r=".9"' + F + '/><path d="M7.6 15.6c1 .8 1.9.8 2.6 0s1.7-.8 2.6 0 1.7.8 2.7 0"/>';
  I.sleepy = '<circle cx="12" cy="12" r="9"/><path d="M7.8 10.2c.9.9 1.7.9 2.5 0M13.7 10.2c.9.9 1.7.9 2.5 0"/><path d="M10 15.2c1.3.9 2.7.9 4 0"/><path d="M15.5 4.6h3l-3 3h3M19 9h2l-2 2h2"/>';
  I.tired = '<rect x="2.5" y="8" width="17" height="8" rx="2"/><path d="M21.5 11v2"/><rect x="5" y="10.3" width="3" height="3.4" rx=".8"' + F + '/>';
  I.bored = '<circle cx="12" cy="12" r="9"/><path d="M8 10h2.5M13.5 10H16M8.5 15.5h7"/>';
  I.fun = '<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6-4.5-4.2 6.1-.7z"/>';
  I.missing = '<path d="M12 19.5s-6-3.7-6-8.2A3.4 3.4 0 0 1 12 8.5a3.4 3.4 0 0 1 6 2.8c0 4.5-6 8.2-6 8.2z"/><circle cx="5" cy="5" r="1"' + F + '/><circle cx="9" cy="3.5" r=".8"' + F + '/><circle cx="19" cy="4.5" r="1"' + F + '/>';
  I.thankful = '<rect x="4" y="8.5" width="16" height="4" rx="1"/><path d="M6 12.5h12V20H6zM12 8.5V20M12 8.5c-1.5-3.2-5-3.2-5-1s3.5 1 5 1c1.5 0 5 1.2 5-1s-3.5-2.2-5 1z"/>';
  I.sorry = '<circle cx="12" cy="8.5" r="2.8"/><path d="M5.5 20c.6-3.5 3.3-5.5 6.5-5.5s5.9 2 6.5 5.5"/><path d="M12 2v2.5M10.2 3.2L12 4.7l1.8-1.5"/>';
  I.love = '<path d="M12 20.5s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7.5 2.9c0 5.4-7.5 10-7.5 10z"/>';
  I.shy = '<circle cx="12" cy="12" r="9"/><circle cx="9" cy="9.6" r=".9"' + F + '/><circle cx="15" cy="9.6" r=".9"' + F + '/><path d="M8.5 14.2c1.1 1.3 2.3 1.9 3.5 1.9s2.4-.6 3.5-1.9"/>' +
    '<circle cx="6.8" cy="12.6" r="1.3"' + F + ' opacity=".35"/><circle cx="17.2" cy="12.6" r="1.3"' + F + ' opacity=".35"/>';

  // ── Food & drink ────────────────────────────────────────────────────────
  I.water = '<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/><path d="M9 14.5a3 3 0 0 0 3 3"/>';
  I.milk = '<path d="M7.5 8l2-4h5l2 4v12h-9z"/><path d="M7.5 8h9M10 4l-2.5 4"/><rect x="10" y="12" width="4" height="3.2" rx=".5"/>';
  I.juice = '<path d="M7 8h10l-1.2 12H8.2z"/><path d="M12 8l2-5M9.2 12.5h5.6"/>';
  I.coffee = '<path d="M5 8h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z"/><path d="M16 10h2a2.5 2.5 0 0 1 0 5h-2M8.5 5c0-1 .8-1 .8-2M12 5c0-1 .8-1 .8-2"/>';
  I.tea = '<path d="M5 10h12v4a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z"/><path d="M3 20h18M17 11h2a2 2 0 0 1 0 4h-2M11 10V6M11 6l3-2"/>';
  I.rice = '<path d="M4 12h16a8 8 0 0 1-16 0z"/><path d="M7 12c0-3 2.2-5 5-5s5 2 5 5M9 5.5c-.6.8.6 1.4 0 2.3M14 5.5c-.6.8.6 1.4 0 2.3"/>';
  I.bread = '<path d="M5 12c0-3 3-6 7-6s7 3 7 6v5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 17z"/><path d="M9.5 9.5v6M13 9v7M16 10v5"/>';
  I.noodles = '<path d="M4 12h16a8 8 0 0 1-16 0z"/><path d="M8 9c0-2 1-3 1-4.5M12 9c0-2 .5-3 .5-4.5M16 9c0-2-.5-3-.5-4.5M3 20h18"/>';
  I.fruit = '<path d="M12 8c-2-1.5-5-1-5 2.5 0 3.8 2.6 8.5 5 8.5s5-4.7 5-8.5C17 7 14 6.5 12 8z"/><path d="M12 8V4M12 5c2-2 4-2 5-1.5-.5 2-2.5 3-5 2z"/>';
  I.snack = '<circle cx="12" cy="12" r="8.5"/><circle cx="9" cy="9" r="1"' + F + '/><circle cx="14.5" cy="10" r="1"' + F + '/><circle cx="10.5" cy="14.5" r="1"' + F + '/><circle cx="15" cy="15" r="1"' + F + '/>';
  I.soup = '<path d="M4 11h16a8 8 0 0 1-16 0z"/><path d="M3 20h18M9 6.5c-.8 1.2.8 2.2 0 3.5M14 6.5c-.8 1.2.8 2.2 0 3.5"/>';
  I.meat = '<circle cx="15" cy="8.5" r="4.5"/><path d="M11.5 12L5 18.5a2.2 2.2 0 0 0 3 3l6.5-6.5"/>';
  I.pill = '<path d="M9.5 14.5l5-5a3.2 3.2 0 0 1 4.5 4.5l-5 5a3.2 3.2 0 0 1-4.5-4.5z"/><path d="M12 12l3 3"/>';
  I.eat = '<path d="M7 3v7a2 2 0 0 0 4 0V3M9 3v18M16 3c-1.5 2-2 4-2 7 0 1.5.8 2.5 2 2.5V21"/>';
  I.drink = '<path d="M7 7h10l-1.2 13H8.2z"/><path d="M8.5 12h7"/>';
  I.hungry = '<path d="M7 6c-1 2-2 4-2 7a7 7 0 0 0 14 0c0-3-1-5-2-7"/><path d="M9 12c1 1 2 1 3 0s2-1 3 0"/>';
  I.thirsty = '<path d="M12 4s5.5 6.5 5.5 10a5.5 5.5 0 0 1-11 0C6.5 10.5 12 4 12 4z"/><path d="M4 4l2 2M20 4l-2 2M12 2v1"/>';

  // ── Body & symptoms ─────────────────────────────────────────────────────
  I.pain = '<circle cx="12" cy="12" r="9"/><path d="M13 6l-4 6h3l-1.5 6 4.5-6.5h-3z"/>';
  I.head = '<circle cx="12" cy="9.5" r="5"/><path d="M10 14.5v2M14 14.5v2M7 21c.5-2 2.5-3.5 5-3.5s4.5 1.5 5 3.5"/>';
  I.belly = '<path d="M8 5h8v4a6 6 0 0 1-4 11 6 6 0 0 1-4-11z"/><path d="M10.5 14.5c1 .8 2 .8 3 0"/>';
  I.chest = '<path d="M12 20s-7-4.3-7-9.5A4 4 0 0 1 12 7a4 4 0 0 1 7 3.5c0 5.2-7 9.5-7 9.5z"/><path d="M5 12h4l1.5-2 2 4 1.5-2h5"/>';
  I.throat = '<path d="M9 3h6v5a3 3 0 0 1-6 0z"/><path d="M12 11v3M8 15c1 2 2.5 3 4 3s3-1 4-3"/>';
  I.back = '<path d="M8 4c0 3-1 5-1 8a5 5 0 0 0 10 0c0-3-1-5-1-8z"/><path d="M12 6v12M9.5 9h5M9.5 12h5"/>';
  I.waist = '<path d="M8 4c0 3-1 4-1 8a5 5 0 0 0 10 0c0-4-1-5-1-8z"/><path d="M7 14h10M8 16.5h8"/>';
  I.arm = '<path d="M5 6c2-2 5-1 6 2l2 5 4-3a2 2 0 0 1 3 3l-6 5a3 3 0 0 1-4-1L7 10"/><circle cx="5.5" cy="5.5" r="1.8"/>';
  I.leg = '<path d="M9 3c0 5-1 8-2 11l-1 7h3.5l2-9 2 9H17l-1-7c-1-3-2-6-2-11z"/>';
  I.hand = '<path d="M7 13V6a1.5 1.5 0 0 1 3 0v4M10 10V4.5a1.5 1.5 0 0 1 3 0V10M13 10V5.5a1.5 1.5 0 0 1 3 0V11M16 11V7a1.5 1.5 0 0 1 3 0v7a6 6 0 0 1-6 7h-1a5 5 0 0 1-4.2-2.3L5 14.5a1.7 1.7 0 0 1 2.7-2L9 14"/>';
  I.foot = '<path d="M10 3c2.2 0 3.5 2 3.5 5 0 2.5-.8 4-.8 6 0 2.5-1.2 4-3.2 4S6 16.5 6 14c0-2-2-2.5-2-5.5C4 5 6.5 3 10 3z"/><circle cx="16" cy="6" r="1"' + F + '/><circle cx="18" cy="9" r="1"' + F + '/><circle cx="18.5" cy="12.5" r="1"' + F + '/>';
  I.eye = '<path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="2.8"/>';
  I.ear = '<path d="M7 9a5 5 0 0 1 10 0c0 2.5-1.5 3.5-2.8 4.8-1 1-1.2 2-1.2 3.2a2.5 2.5 0 0 1-5 0"/><path d="M10 9a2.2 2.2 0 0 1 4 1c0 1.5-1.5 2-2 3"/>';
  I.tooth = '<path d="M6 5c1.5-1.5 3.5-.5 6 0 2.5-.5 4.5-1.5 6 0 2 2 1.5 5 1 7.5-.4 2-.6 4-1.4 6-.6 1.6-2.5 1.4-2.8-.2L14 15c-.3-1.5-3.7-1.5-4 0l-.8 3.3c-.3 1.6-2.2 1.8-2.8.2-.8-2-1-4-1.4-6C4.5 10 4 7 6 5z"/>';
  I.shoulder = '<circle cx="12" cy="7.5" r="2.8"/><path d="M5 20c.5-3.5 3-5.5 7-5.5s6.5 2 7 5.5"/><path d="M16.3 11a2.6 2.6 0 1 1-3.8 2.4"/>';
  I.toilet = '<path d="M7 4h10v5a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3z"/><path d="M9 12v8h6v-8M6 20h12M17 4h3v8h-3"/>';
  I.sleep = '<path d="M20 14.5A8 8 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5z"/><path d="M16 5h3l-3 3h3"/>';
  I.breath = '<path d="M3 8h10a2.5 2.5 0 1 0-2.5-2.5M3 12h16a2.5 2.5 0 1 1-2.5 2.5M3 16h6"/>';
  I.dizzy = '<path d="M12 12a1 1 0 0 1 1 1 2 2 0 0 1-2 2 3 3 0 0 1-3-3 4 4 0 0 1 4-4 5 5 0 0 1 5 5 6 6 0 0 1-6 6 7 7 0 0 1-7-7"/>';
  I.nausea = '<circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r=".9"' + F + '/><circle cx="15" cy="10" r=".9"' + F + '/><path d="M8 15.2c1.2-.8 2-.8 2.7 0s1.7.8 2.6 0 1.7-.8 2.7 0"/><path d="M17.5 3.5c1 1 1 2 0 3"/>';
  I.bodyx = '<circle cx="12" cy="5" r="2.4"/><path d="M12 8v7M8 11l4-1 4 1M9 21l3-6 3 6"/><circle cx="12" cy="13" r="6.2" stroke-dasharray="3 2.5"/>';

  // ── Places ──────────────────────────────────────────────────────────────
  I.home = '<path d="M4 11l8-7 8 7v9h-5v-5h-6v5H4z"/>';
  I.school = '<path d="M3 10l9-5 9 5-9 5z"/><path d="M6 12.5V18c2 1.5 10 1.5 12 0v-5.5M21 10v5"/>';
  I.hospital = '<path d="M4 21V8l8-4 8 4v13"/><path d="M9 21v-6h6v6M12 8v4M10 10h4"/>';
  I.room = '<path d="M3 18v-7h13a4 4 0 0 1 4 4v3M3 18h18M3 11V7"/><rect x="5.5" y="9.3" width="4" height="1.7" rx=".8"/>';
  I.kitchen = '<rect x="5" y="9" width="14" height="7" rx="1.5"/><path d="M3 12.5h2M19 12.5h2M9 6c0-1 .8-1 .8-2M13 6c0-1 .8-1 .8-2"/>';
  I.outside = '<path d="M5 21V4h9v17"/><path d="M14 12h7M18 9l3 3-3 3"/>';
  I.car = '<path d="M4 16v-4l2-5h12l2 5v4"/><path d="M2.5 16h19M7 11h10"/><circle cx="7.5" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/>';
  I.bus = '<rect x="4" y="4" width="16" height="14" rx="2"/><path d="M4 11h16M8 15h.01M16 15h.01"/><circle cx="8" cy="19.5" r="1.5"/><circle cx="16" cy="19.5" r="1.5"/>';
  I.shop = '<path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M9 20v-6h6v6M4 9c0 1.5 1.2 2.5 2.7 2.5S9.4 10.5 9.4 9c0 1.5 1.2 2.5 2.6 2.5s2.6-1 2.6-2.5c0 1.5 1.2 2.5 2.7 2.5S20 10.5 20 9"/>';
  I.park = '<path d="M12 3l5 7h-3l4 5H6l4-5H7z"/><path d="M12 15v6"/>';
  I.restaurant = '<circle cx="12" cy="13" r="7"/><circle cx="12" cy="13" r="3"/><path d="M8 3v4M6.5 3v4a1.5 1.5 0 0 0 3 0V3M15.5 3v18M15.5 3c2 1.5 2.5 3.5 2.5 6h-2.5"/>';
  I.library = '<path d="M4 4h4v16H4zM10 4h4v16h-4zM16 5l4 15-3 1-4-15z"/>';
  I.cafe = '<path d="M5 9h11v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z"/><path d="M16 11h2a2 2 0 0 1 0 4h-2M4 21h14M8.5 6c0-1 .8-1 .8-2M12 6c0-1 .8-1 .8-2"/>';

  // ── Activities ──────────────────────────────────────────────────────────
  I.go = '<path d="M4 12h14M13 6l6 6-6 6"/>';
  I.come = '<path d="M20 12H6M11 6l-6 6 6 6"/>';
  I.sit = '<path d="M7 4v9h11l2 4M7 13v7M7 17h11"/>';
  I.stand = '<circle cx="12" cy="5" r="2.3"/><path d="M12 8v7M8 10l4-1 4 1M9 21l3-6 3 6"/>';
  I.wash = '<path d="M12 3v4M6 10a6 6 0 0 1 12 0z"/><path d="M8 13v2M12 13v2M16 13v2M10 17v2M14 17v2"/>';
  I.clothes = '<path d="M8 4l-4 3 2 3 2-1v11h8V9l2 1 2-3-4-3a4 4 0 0 1-8 0z"/>';
  I.play = '<circle cx="12" cy="12" r="8"/><path d="M12 4c3 2.5 3 13.5 0 16M4.3 10c4.5 1.3 11 1.3 15.4 0M5 15.5c4.2-1.2 9.8-1.2 14 0"/>';
  I.study = '<path d="M4 5h5a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-5a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h5z"/><path d="M14.5 10.5l4-4"/>';
  I.see = I.eye;
  I.hear = I.ear;
  I.read = '<path d="M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z"/>';
  I.write = '<path d="M4 20l1-4L17 4l3 3L8 19z"/><path d="M14 7l3 3"/>';
  I.wait = '<path d="M7 3h10M7 21h10M8 3v4l4 5-4 5v4M16 3v4l-4 5 4 5v4"/>';
  I.call = '<path d="M6 3h3l2 5-2.5 1.5a11 11 0 0 0 5 5L15 12l5 2v3a2 2 0 0 1-2 2A15 15 0 0 1 4 5a2 2 0 0 1 2-2z"/>';
  I.walk = '<circle cx="13" cy="4" r="2.2"/><path d="M13 7l-3 5 3 3-1 6M10 12l-4 2M13 15l4 2M14 9l4 1"/>';
  I.music = '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3.5" y="14" width="4" height="6" rx="1.5"/><rect x="16.5" y="14" width="4" height="6" rx="1.5"/>';
  I.exercise = '<path d="M6 9v6M4 10v4M18 9v6M20 10v4M6 12h12"/>';
  I.rest = '<path d="M4 12v-2a2 2 0 0 1 4 0v2M16 12v-2a2 2 0 0 1 4 0v2M4 12h16v5H4zM4 17v2M20 17v2"/>';
  I.wakeup = '<circle cx="12" cy="12" r="4"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8"/>';

  // ── Help & emergency ────────────────────────────────────────────────────
  I.siren = '<path d="M12 4a6 6 0 0 0-6 6v5h12v-5a6 6 0 0 0-6-6z"/><path d="M3.5 19h17M12 4V2M6.3 5.3L4.8 3.8M17.7 5.3l1.5-1.5"/>';
  I.hospitalgo = '<path d="M4 21V9l7-4 7 4v3"/><path d="M9 21v-6h4v6M12 8.5v3.5M10.3 10.3h3.5M17 15h5M19.5 12.5L22 15l-2.5 2.5"/>';
  I.toiletgo = '<path d="M5 4h9v5a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z"/><path d="M7 12v8h5v-8M4.5 20h10M14 4h2.5v8H14"/><path d="M18.5 12h3.5M20.3 10.3l1.7 1.7-1.7 1.7"/>';
  I.repeat = '<path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4"/>';
  I.askyn = '<path d="M3.5 4h9v7H8l-3 3v-3H3.5z"/><path d="M12 13h8.5v6h-2v3l-3-3H12z"/><path d="M7 7.5h2.2M5.8 6h4.4" stroke-width="1.4"/>';
  I.understood = '<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8.5 10.5l2.5 2.5 4.5-5"/>';
  I.notunderstood = '<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M10 8.8a2.2 2.2 0 1 1 3.4 1.8c-.8.5-1.2.9-1.2 1.7"/><circle cx="12.2" cy="14.2" r=".8"' + F + '/>';
  I.later = '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>';
  I.together = I.us;
  I.bell = '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>';

  // ── Time & connectors ───────────────────────────────────────────────────
  I.now = '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/><circle cx="12" cy="12" r="1"' + F + '/>';
  I.today = '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M8 3.5v3M16 3.5v3"/><circle cx="12" cy="14.8" r="1.8"' + F + '/>';
  I.tomorrow = '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M8 3.5v3M16 3.5v3M9 15h6M13 13l2 2-2 2"/>';
  I.earlier = '<path d="M4 5v4h4"/><path d="M4.6 9A8 8 0 1 1 4 13"/><path d="M12 8v4l-2.5 1.8"/>';
  I.first = '<path d="M6 21V4M6 5h11l-2 4 2 4H6"/>';
  I.again = I.repeat;
  I.and = '<path d="M12 5v14M5 12h14"/>';
  I.but = '<path d="M5 8h12M14 5l3 3-3 3M19 16H7M10 13l-3 3 3 3"/>';
  I.so = '<path d="M4 8h5a4 4 0 0 1 4 4v4M9 13l4 4 4-4"/>';
  I.alittle = '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.2"' + F + '/>';
  I.alot = '<path d="M12 3v14M7 8l5-5 5 5M5 20h14"/>';
  I.all = '<path d="M4 6l2 2 3-3M4 12l2 2 3-3M4 18l2 2 3-3M13 7h7M13 13h7M13 19h7"/>';

  window.IUM = window.IUM || {};
  window.IUM.ICONS = I;
})();
