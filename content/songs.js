/* =====================================================================
   SONGS  -  titles, languages, singers   (the words are in lyrics.js)

   The Songs page follows the PROGRAM order automatically and numbers the
   songs 1, 2, 3... for you. Move a song in schedule.js and it moves here.
   Change a title here and it changes everywhere.

     id            unique, never change it once it is in use
     title         what people see
     subtitle      optional, a second line
     language      shown next to the title
     participants  who is singing. Use the name of a group below, or type names
     singAlong     true  = everyone sings ("View Lyrics")
                   false = a special item by one group ("Special song")
     numbered      false = no song number (used for the carol medley)
     show          false = keep the song in the file but hide it on the website
     displayOrder  only used for songs that are not in the program
   ===================================================================== */

// Name lists used by several songs. Edit a list once and it updates everywhere.
SITE.groups = {
  singers: "Moses, Suresh, Wesley, Blessy, Nissy, Achsah, Shravya, Dhanya, Surya, Buela, Ravi"
};

SITE.songs = [
  { id: "o-come-all-ye",    title: "O Come, Ye All",   subtitle: "O Come, All Ye Faithful", language: "English",
    participants: "singers", singAlong: true, show: true, displayOrder: 10 },

  { id: "bible-index-song", title: "Bible Index Song", subtitle: "Sunday School Song", language: "English",
    participants: "Sunday School Kids", singAlong: false, show: true, displayOrder: 20 },

  { id: "spanish-song",     title: "Alto, Escúchame",  subtitle: "", language: "Spanish",
    participants: "Spanish Team", singAlong: false, show: true, displayOrder: 30 },

  { id: "thoorpu-dikku",    title: "Thoorpu Dikku",    subtitle: "తూర్పు దిక్కు చుక్క బుట్టె", language: "Telugu",
    participants: "singers", singAlong: true, show: true, displayOrder: 40 },

  { id: "kanyaka-garbhamu", title: "Kanyaka Garbhamu", subtitle: "కన్యక గర్భము", language: "Telugu",
    participants: "singers", singAlong: true, show: true, displayOrder: 50 },

  { id: "carol-medley",     title: "Carols",           subtitle: "", language: "Malayalam, Hindi, Telugu, English, Spanish",
    participants: "Coordinated by Suresh, with the Spanish group", singAlong: true, numbered: false, show: true, displayOrder: 60 },

  { id: "farrington-song",  title: "What Can I Give Him?", subtitle: "", language: "English",
    participants: "Farrington Family", singAlong: false, show: true, displayOrder: 70 },

  { id: "o-devaa",          title: "O Devaa",          subtitle: "ఓ దేవా", language: "Telugu",
    participants: "singers", singAlong: true, show: true, displayOrder: 80 },

  // Was in the earlier schedule, not in the final one. Change show to true to bring it back.
  { id: "hark-the-herald",  title: "Hark the Herald",  subtitle: "Hark! The Herald Angels Sing", language: "English",
    participants: "", singAlong: true, show: false, displayOrder: 90 }
];
