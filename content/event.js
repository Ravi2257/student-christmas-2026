/* =====================================================================
   EVENT DETAILS  -  name, date, place, times, welcome message
   Change the text between the "quote marks". Keep the commas.
   ===================================================================== */
SITE.event = {
  name: "Student Christmas Celebration",

  // How the name is drawn in the big heading on the Home page
  titleTop: "Student",
  titleScript: "Christmas",
  titleBottom: "Celebration",

  theme: "Celebrating the Birth of Jesus Christ",

  dateText: "Saturday, December 5, 2026",
  dateISO: "2026-12-05",            // year-month-day, used for the small countdown
  day: "5",
  month: "December",
  weekday: "Saturday",
  year: "2026",

  venueName: "Westville Bible Chapel",
  venueCity: "New Haven, Connecticut",

  verse: "For unto you is born this day in the city of David a Saviour, which is Christ the Lord.",
  verseRef: "Luke 2:11",

  welcomeHeading: "Come, let us rejoice together",
  welcome: "Welcome to a day of joyful fellowship, worship and thanksgiving, as we come together to celebrate the birth of our Lord and Saviour Jesus Christ.",
  invitationLine: "We would be honoured by your presence.",

  // The Home page section with the photos of the people in SITE.people (schedule.js)
  peopleEyebrow: "From our Elders",
  peopleHeading: "Prayer & the Word",

  // The only clock times shown anywhere on the website.
  // The Program page uses these too (see "anchorId" in schedule.js).
  anchors: [
    { id: "breakfast", title: "Breakfast & Fellowship", time: "8:30 AM",              timeNote: "until 9:15 AM" },
    { id: "program",   title: "Program Begins",         time: "9:15 AM",              timeNote: "" },
    { id: "lunch",     title: "Lunch",                  time: "1:00 PM",              timeNote: "" }
  ],

  // Scripture phrases in the moving gold band on the Home page
  marquee: ["Glory to God in the highest", "On earth peace, good will toward men", "Emmanuel, God with us", "Unto us a child is born", "Christ the Lord"],

  // Last line of the website
  footerBrand: "Christ Ambassadors"
};