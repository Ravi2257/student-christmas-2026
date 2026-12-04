/* =====================================================================
   PROGRAM ORDER
   The Program page is sorted by displayOrder (smallest number first).
   Numbers go up in tens so you can slot something in between:
   to put an item between 60 and 70, give it 65.

   Every item:
     id            a short unique name. Never reuse one.
     title         what people see   (leave out for songs, it comes from songs.js)
     category      picks the icon:   anchor | prayer | opening | welcome | conversation |
                   song | carols | testimony | scripture | skit | message | meal | quiz
     participants  optional, who is leading   (for songs, set this in songs.js)
     description   optional, one extra line
     songId        for songs only: the id of the song in songs.js
     anchorId      for time headings only: the id of the time in event.js
     person        optional, shows a photo: the name of someone in SITE.people below
     displayOrder  position in the program
   ===================================================================== */
SITE.schedule = [
  { id: "anchor-breakfast",    category: "anchor",       anchorId: "breakfast",                                            displayOrder: 10 },
  { id: "breakfast-prayer",    category: "prayer",       title: "Breakfast Prayer",      participants: "Paul Czaplicki & Brother Bennedict", displayOrder: 20 },
  { id: "breakfast",           category: "meal",         title: "Breakfast & Fellowship",                                  displayOrder: 30 },

  { id: "anchor-program",      category: "anchor",       anchorId: "program",                                              displayOrder: 40 },
  { id: "opening",             category: "opening",      title: "Opening",               participants: "Anchors",          displayOrder: 50 },
  { id: "opening-prayer",      category: "prayer",       title: "Opening Prayer",        participants: "Bill Ewen",        person: "bill",    displayOrder: 60 },
  { id: "welcome",             category: "welcome",      title: "Welcome",               participants: "Suresh",           displayOrder: 70 },
  { id: "friends",             category: "conversation", title: "Friends’ Conversation",                                   displayOrder: 80 },
  { id: "song-o-come",         category: "song",         songId: "o-come-all-ye",                                          displayOrder: 90 },
  { id: "song-bible-index",    category: "song",         songId: "bible-index-song",                                       displayOrder: 100 },
  { id: "testimony-prayer",    category: "prayer",       title: "Testimony Prayer",      participants: "Paul Czaplicki",   displayOrder: 110 },
  { id: "testimony-1",         category: "testimony",    title: "Testimony",             participants: "Yolanda",          displayOrder: 120 },
  { id: "song-spanish",        category: "song",         songId: "spanish-song",                                           displayOrder: 130 },
  { id: "testimony-2",         category: "testimony",    title: "Testimony",             participants: "Joel Racherlla",   displayOrder: 140 },
  { id: "song-thoorpu",        category: "song",         songId: "thoorpu-dikku",                                          displayOrder: 150 },
  { id: "scripture",           category: "scripture",    title: "Scripture Reading",     participants: "Jonathan Good",    displayOrder: 160 },
  { id: "song-kanyaka",        category: "song",         songId: "kanyaka-garbhamu",                                       displayOrder: 170 },
  { id: "carols",              category: "carols",       songId: "carol-medley",                                           displayOrder: 180 },
  { id: "quiz",                category: "quiz",         title: "Quiz",                                                    displayOrder: 190 },
  { id: "skit-disciples",      category: "skit",         title: "Skit: Disciples",                                         displayOrder: 200 },
  { id: "message-prayer",      category: "prayer",       title: "Message Prayer",        participants: "Gerry Bennett",    displayOrder: 210 },
  { id: "message",             category: "message",      title: "Message",               participants: "Edward Sarabia",   person: "eduardo", displayOrder: 220 },
  { id: "song-farrington",     category: "song",         songId: "farrington-song",                                        displayOrder: 230 },
  { id: "skit-contemporary",   category: "skit",         title: "Contemporary Skit",                                       displayOrder: 240 },
  { id: "song-o-devaa",        category: "song",         songId: "o-devaa",                                                displayOrder: 250 },
  { id: "closing-prayer",      category: "prayer",       title: "Closing Prayer",        participants: "Peter Herndon",    displayOrder: 260 },

  { id: "anchor-lunch",        category: "anchor",       anchorId: "lunch",                                                displayOrder: 270 },
  { id: "lunch-prayer",        category: "prayer",       title: "Lunch Prayer",          participants: "Elmer Gomez",      displayOrder: 280 }
];

/* =====================================================================
   PEOPLE WITH A PHOTO
   Shown on the Home page and next to their part in the Program.
   Link a program item to a person with  person: "bill"  (see above).
     name    what people see
     role    their designation in the church
     photo   a portrait (4:5), face   a small square of the face
   ===================================================================== */
SITE.people = {
  bill:    { name: "Bill Ewen",      role: "Elder", church: "Westville Bible Chapel", photo: "assets/people/bill.webp",    face: "assets/people/bill-face.webp" },
  eduardo: { name: "Edward Sarabia", role: "Elder", church: "Westville Bible Chapel", photo: "assets/people/eduardo.webp", face: "assets/people/eduardo-face.webp" }
};
