/* =====================================================================
   PROGRAM ORDER
   The Program page is sorted by displayOrder (smallest number first).
   Numbers go up in tens so you can slot something in between:
   to put an item between 60 and 70, give it 65.

   Every item:
     id            a short unique name. Never reuse one.
     title         what people see   (leave out for songs, it comes from songs.js)
     category      picks the icon:   anchor | prayer | opening | welcome | conversation |
                   song | carols | testimony | scripture | skit | message | meal
     participants  optional, who is leading   (for songs, set this in songs.js)
     description   optional, one extra line
     songId        for songs only: the id of the song in songs.js
     anchorId      for time headings only: the id of the time in event.js
     displayOrder  position in the program
   ===================================================================== */
SITE.schedule = [
  { id: "anchor-breakfast",    category: "anchor",       anchorId: "breakfast",                                            displayOrder: 10 },
  { id: "breakfast-prayer",    category: "prayer",       title: "Breakfast Prayer",      participants: "Paul",             displayOrder: 20 },
  { id: "breakfast",           category: "meal",         title: "Breakfast & Fellowship",                                  displayOrder: 30 },

  { id: "anchor-program",      category: "anchor",       anchorId: "program",                                              displayOrder: 40 },
  { id: "opening",             category: "opening",      title: "Opening",               participants: "Anchors",          displayOrder: 50 },
  { id: "opening-prayer",      category: "prayer",       title: "Opening Prayer",        participants: "Brother Bill",     displayOrder: 60 },
  { id: "welcome",             category: "welcome",      title: "Welcome",               participants: "Suresh",           displayOrder: 70 },
  { id: "friends",             category: "conversation", title: "Friends’ Conversation",                                   displayOrder: 80 },
  { id: "song-o-come",         category: "song",         songId: "o-come-all-ye",                                          displayOrder: 90 },
  { id: "testimony-prayer",    category: "prayer",       title: "Testimony Prayer",      participants: "Brother Bennedict", displayOrder: 100 },
  { id: "testimony-1",         category: "testimony",    title: "Testimony",             participants: "Yolanda",          displayOrder: 110 },
  { id: "song-bible-index",    category: "song",         songId: "bible-index-song",                                       displayOrder: 120 },
  { id: "testimony-2",         category: "testimony",    title: "Testimony",             participants: "Joel Racherlla",   displayOrder: 130 },
  { id: "song-spanish",        category: "song",         songId: "spanish-song",                                           displayOrder: 140 },
  { id: "scripture",           category: "scripture",    title: "Scripture Reading",     participants: "Jonathan",         displayOrder: 150 },
  { id: "song-kanyaka",        category: "song",         songId: "kanyaka-garbhamu",                                       displayOrder: 160 },
  { id: "carols",              category: "carols",       songId: "carol-medley",                                           displayOrder: 170 },
  { id: "skit-disciples",      category: "skit",         title: "Skit: Disciples",                                         displayOrder: 180 },
  { id: "message-prayer",      category: "prayer",       title: "Message Prayer",        participants: "Jerry",            displayOrder: 190 },
  { id: "message",             category: "message",      title: "Message",               participants: "Eduardo",          displayOrder: 200 },
  { id: "song-farrington",     category: "song",         songId: "farrington-song",                                        displayOrder: 210 },
  { id: "skit-contemporary",   category: "skit",         title: "Contemporary Skit",                                       displayOrder: 220 },
  { id: "song-thoorpu",        category: "song",         songId: "thoorpu-dikku",                                          displayOrder: 230 },
  { id: "song-o-devaa",        category: "song",         songId: "o-devaa",                                                displayOrder: 240 },
  { id: "closing-prayer",      category: "prayer",       title: "Closing Prayer",        participants: "Brother Peter",    displayOrder: 250 },

  { id: "anchor-lunch",        category: "anchor",       anchorId: "lunch",                                                displayOrder: 260 },
  { id: "lunch-prayer",        category: "prayer",       title: "Lunch Prayer",          participants: "Brother Elmer",    displayOrder: 270 }
];