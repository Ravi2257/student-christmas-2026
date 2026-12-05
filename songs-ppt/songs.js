// Song data. Each song: title, lang, parts: [{label, lines:[...]}] or bilingual parts: {label, pairs:[[te,en],...]}
// "repeat: 'Chorus'" reuses a named part.
module.exports = [
  {
    title: "O Come, All Ye Faithful", lang: "English",
    parts: [
      { label: "Verse 1", lines: ["O come, all ye faithful,", "joyful and triumphant;", "O come ye, O come ye to Bethlehem;", "Come and behold Him,", "born the King of angels:"] },
      { label: "Chorus", name: "chorus", lines: ["O come, let us adore Him,", "O come, let us adore Him,", "O come, let us adore Him,", "Christ, the Lord."] },
      { label: "Verse 2", lines: ["Sing, choirs of angels,", "sing in exultation;", "Sing, all ye citizens of heav'n above;", "Glory to God,", "all glory in the highest:"] },
      { repeat: "chorus" },
      { label: "Verse 3", lines: ["Yea, Lord, we greet Thee,", "born this happy morning;", "Jesus, to Thee be all glory giv'n;", "Word of the Father,", "now in flesh appearing:"] },
      { repeat: "chorus" },
    ],
  },
  {
    title: "Books of the Bible", lang: "Sunday School Song",
    parts: [
      { label: "Old Testament", lines: ["Genesis, Exodus, Leviticus, Numbers,", "Deuteronomy, Joshua, Judges, Ruth,", "First and Second Samuel,", "First and Second Kings,", "First and Second Chronicles."] },
      { label: "Old Testament", lines: ["Ezra, Nehemiah, Esther, Job,", "Psalms, Proverbs, Ecclesiastes,", "Song of Songs,", "Isaiah, Jeremiah,", "Lamentations, Ezekiel."] },
      { label: "Old Testament", lines: ["Daniel, Hosea, Joel, Amos,", "Obadiah, Jonah, Micah, Nahum,", "Habakkuk,", "Zephaniah, Haggai,", "Zechariah, Malachi."] },
      { label: "New Testament", lines: ["Matthew, Mark, Luke, and John,", "Acts, Romans, First and Second Corinthians,", "Galatians, Ephesians,", "Philippians, Colossians,", "First and Second Thessalonians."] },
      { label: "New Testament", lines: ["First and Second Timothy, Titus, Philemon,", "Hebrews, James, and First and Second Peter,", "First John, Second John,", "Third John, Jude,", "It all ends up with Revelation!"] },
    ],
  },
  {
    title: "Alto, Escúchame", lang: "Spanish · Español",
    parts: [
      { label: "Verso 1", lines: ["Alto, escúchame,", "no sigas caminando más.", "Hoy vengo a decirte", "lo que hizo Dios en mí."] },
      { label: "Verso 1", lines: ["Tienes que saber que un día", "yo acepté al Señor;", "soy un hombre nuevo", "y ahora vivo para Él."] },
      { label: "Coro", name: "coroA", lines: ["¡Qué alegría es ser", "un testigo de Dios!", "Es tenerle por fe", "en el corazón."] },
      { label: "Coro", name: "coroB", lines: ["Y aunque todos me digan:", "“eso no es verdad”,", "yo lo siento en mi vida", "aún más."] },
      { label: "Verso 2", lines: ["Dios te quiere a ti,", "eres importante para Él;", "tienes que aceptarle", "ahora mismo por la fe."] },
      { label: "Verso 2", lines: ["Aunque tengas dudas,", "Él después te las aclarará.", "Deja el conformismo de este mundo", "y ¡síguele!"] },
      { repeat: "coroA" },
      { repeat: "coroB" },
    ],
  },
  {
    title: "Thoorpu Diku Chukka Butte", te: "తూర్పు దిక్కు చుక్క బుట్టె", lang: "Telugu · తెలుగు",
    parts: [
      { label: "Chorus", name: "chorus", pairs: [
        ["తూర్పు దిక్కు చుక్క బుట్టె", "Thoorpu Diku Chukka Butte"],
        ["మేరమ్మా – ఓ మరియమ్మా (2)", "Merammaa – O Mariyamma (2)"],
        ["చుక్కను జూచి మేము వచ్చినాము", "Chukkanu Joochi Memu Vachchinaamu"],
        ["మొక్కి పోవుటకు (2)", "Mokki Povutaku (2)"]] },
      { label: "Verse 1", pairs: [
        ["బెత్లెహేము పురము లోని బాలుడమ్మా", "Bethlehemu Puramu Loni Baaludamma"],
        ["గొప్ప బాలుడమ్మా (2)", "Goppa Baaludamma (2)"],
        ["మన పాపముల బాప పుట్టెనమ్మా", "Mana Paapamula Baapa Puttenamma"],
        ["మహిమవంతుడమ్మా (2)", "Mahimavanthudamma (2)"]] },
      { repeat: "chorus" },
      { label: "Verse 2", pairs: [
        ["పశువుల పాకలోని బాలుడమ్మా", "Pashuvula Paakaloni Baaludamma"],
        ["పాపరహితుడమ్మా (2)", "Paaparahithudamma (2)"],
        ["పాపంబు బాపను పుట్టెనమ్మా", "Paapambu Baapanu Puttenamma"],
        ["సత్యవంతుడమ్మా (2)", "Sathyavanthudamma (2)"]] },
      { repeat: "chorus" },
      { label: "Verse 3", pairs: [
        ["బంగారం సాంబ్రాణి బోళం తెచ్చినాము", "Bangaaram Saambraani Bolam Thechchinaamu"],
        ["బాల యేసు నొద్దకు (2)", "Baala Yesu Noddaku (2)"],
        ["బంగారు పాదముల మ్రొక్కెదము", "Bangaaru Paadamula Mrokkedamu"],
        ["బహుగ పాడెదము (2)", "Bahuga Paadedamu (2)"]] },
      { repeat: "chorus" },
    ],
  },
  {
    title: "Kanyaka Garbhamu", te: "కన్యక గర్భము", lang: "Telugu · తెలుగు",
    parts: [
      { label: "Intro", pairs: [
        ["కన్యక గర్భము ధరించుననుమాట ప్రవచనము", "Kanyaka garbhamu dharinchunanumaata pravachanamu"],
        ["ఓ కన్యక దానికి అంగీకరించుట సాహసము", "O kanyaka daaniki angeekarinchuta saahasamu"],
        ["జ్ఞానులు తారలు పరిశీలించుట శాస్త్రము", "Gnanulu taralu parisilinchuta sastramu"],
        ["ఆ తార జ్ఞానులకు దారిని చూపుట అద్భుతము", "Aa tara gnanulaku darini chuputa adbhutamu"]] },
      { label: "Intro", pairs: [
        ["గొఱ్ఱెల కాపరులు పొందిన దర్శనము", "Gorrela kaaparulu pondina darsanamu"],
        ["దేవదూతల సువార్తమానము", "Devadutala suvaartamaanamu"],
        ["రాజు పన్నిన కపటోపాయము", "Raaju pannina kapatopaayamu"],
        ["పసిపిల్లల వధ జరుగుట ఘోరము", "Pasipillala vadha jaruguta ghoramu"]] },
      { label: "Chorus", name: "chorus", pairs: [
        ["తరములు యుగములు ఘనముగ", "Taramulu yugamulu ghanamuga"],
        ["పలికిన క్రీస్తు జననసుధ", "Palikina kreestu jananasudha"],
        ["నిశిగల బ్రతుకుల శశికళలొసగిన", "Nisigala bratukula sasikalalosagina"],
        ["రారాజు ఆత్మకథ", "Raaraaju aatma katha"]] },
      { label: "Verse 1", pairs: [
        ["కలిగినవన్నియు ఆయన లేకుండా కలుగలేదట", "Kaliginavanniyu aayana lekunda kalugaledata"],
        ["అయినా సత్రమున చోటు దొరుకుట సాధ్యపడలేదట", "Ayinaa satramuna chotu dorukuta saadhyapadaledata"],
        ["ఆకాశములను పరచిన వానికి ఆయన తనయుడట", "Aakaasamulanu parachina vaaniki aayana thanayudata"],
        ["పశువుల తొట్టిలో శిశువైపరుండుట ఎంత దీనమట", "Pasuvula thottilo sisuvai parunduta yentha deenamata"]] },
      { label: "Verse 1", pairs: [
        ["కాలాతీతుడు కాలవశుడిగా మారిన వైనమట", "Kaalaateetudu kaalavasudigaa maarina vainamata"],
        ["సత్యము గూర్చి సాక్ష్యమిచ్చుటకు పుట్టినాడట", "Satyamunu goorchi saakshyamichutaku puttinaadata"],
        ["మన కొరకే శిశువు పుట్టెను అనుమాట ప్రవచనము", "Mana korake sisuvu puttenanumaata pravachanamu"],
        ["ఆ ప్రభువే శిశువై జన్మించడం మన అదృష్టము", "Aa prabhuve sisuvai janminchadam mana adrushtamu"]] },
      { label: "Refrain", name: "vinta", pairs: [
        ["వింత వింత ఎంత వింత క్రీస్తు శాంతిసుధ", "Vinta vinta yentha vinta kreestu saantisudha"],
        ["వింత వింత ఎంతో వింత యేసు కీర్తిప్రధ", "Vinta vinta yentho vinta Yesu keerthipradha"]] },
      { repeat: "chorus" },
      { label: "Verse 2", pairs: [
        ["అంతములేని ఆయన రాజ్యము రక్షణ శృంగమట", "Antamuleni aayana raajyamu rakshana srungamata"],
        ["రిక్తునిగా మారి శక్తిని విడనాడి నరునిగా పుట్టేనట", "Riktunigaa maari sakthini vidanaadi narunigaa puttenata"],
        ["సృష్టిని మొత్తం చెక్కినశిల్పి జ్ఞానపుగని ఇచ్చట", "Srushtini motham chekkina silpi gnanapugani icchata"],
        ["వడ్లవానిగా బీదల ఇంటిలో కాలము గడిపెనట", "Vadlavaaniga beedala intilo kaalamu gadipenata"]] },
      { label: "Verse 2", pairs: [
        ["రత్నవర్ణుడు రక్తమివ్వగా దేహము పొందేనట", "Ratnavarnudu rakthamivvagaa dehamu pondenata"],
        ["గొఱ్ఱెపిల్లగా లోకపాపము మోసుకు పోయేనట", "Gorre pillaga loka paapamu mosuku poyenata"],
        ["ఇమ్మానుయేలని పేరు పెట్టుటయే ప్రవచనము", "Immaanuyelu ani peru pettutaye pravachanamu"],
        ["ఆ దేవుడు మనకు తోడు అని దాని భావము", "Aa devudu manaku thodu ani dhani bhaavamu"]] },
      { repeat: "vinta" },
      { repeat: "chorus" },
    ],
  },
  {
    title: "What Can I Give Him?", lang: "English",
    parts: [
      { label: "", lines: ["What can I give Him?", "As small as I am", "If I were a shepherd", "I'd give Him a lamb"] },
      { label: "", lines: ["If I were a wise man", "I'd do my part", "I know what I'll give Him", "I'll give Him my heart"] },
      { label: "", lines: ["What can I give Him?", "To show Him my love", "Jesus my Saviour", "From heaven above"] },
      { label: "", lines: ["What can I give Him?", "'Tho I am so small", "Here's what I'll give Him", "I'll give Him my all"] },
      { label: "", lines: ["I know what I give Him", "For my special part", "To show that I love Him", "I'll give Him my heart"] },
      { label: "", lines: ["I'll fill it with love", "For Jesus my King", "Here is my present", "My gift that I bring"] },
    ],
  },
  {
    title: "O Deva", te: "ఓ దేవా", lang: "Telugu · తెలుగు",
    parts: [
      { label: "Chorus", name: "chorus", pairs: [
        ["ఓ దేవా దయ చూపుమయ్యా", "O Deva daya chupumayya"],
        ["దేశాన్ని బాగుచేయుమయ్యా", "Deshanni bagu cheyumayya"],
        ["నీ ప్రజల మొరను అలకించుమా", "Nee prajala moranu alakinchuma"],
        ["నీ కృపలో మమ్మును నడిపించుమా", "Nee krupalo mammunu nadipinchuma"],
        ["మన్నించి బ్రతికించు – ఉజ్జీవం రగిలించు", "Manninchi brathikinchu – Ujjeevam ragilinchu"]] },
      { label: "Verse 1", pairs: [
        ["సర్వలోక రక్షకా – కరుణించుమయ్యా", "Sarvaloka rakshaka – Karuninchumayya"],
        ["నీ వాక్య శక్తిని – కనుపరచుమయ్యా", "Nee vakya shaktini – Kanuparachumayya"],
        ["అంధకార ప్రజలను – వెలిగించుమయ్యా", "Andhakaara prajalanu – Veliginchumayya"],
        ["పునరుత్థాన శక్తితో – విడిపించుమయ్యా", "Punarutthana shakthitho – Vidipinchumayya"]] },
      { label: "Verse 1", pairs: [
        ["ఒకసారి చూడు – ఈ పాప లోకం", "Okasari chudu – Ee papa lokam"],
        ["నీ రక్తంతో కడిగి – పరిశుద్ధపరచు", "Nee raktamtho kadigi – Parishuddha parachu"],
        ["దేశాన్ని క్షమియించు – ప్రేమతో రక్షించు", "Deshanni kshamiyinchu – Prematho rakshinchu"]] },
      { repeat: "chorus" },
      { label: "Verse 2", pairs: [
        ["సర్వలోక కారకా – రక్షించుమయ్యా", "Sarvaloka Kaarakaa – Rakshinchumayyaa"],
        ["ఈ యుద్ధ భూమిని – కరుణించుమయ్యా", "Ee Yuddha Bhoomini – Karuninchumayyaa"],
        ["పరిశుద్ధాత్మ శక్తితో – విడిపించుమయ్యా", "Parishuddhaathma Shakthitho – Vidipinchumayyaa"],
        ["నీ ప్రేమ జల్లుతో – చల్లార్చుమయ్యా", "Nee Prema Jallutho – Challaarchumayyaa"]] },
      { label: "Verse 2", pairs: [
        ["ఒకసారి చూడు – ఈ రక్త పాతం", "Okasaari Choodu – Ee Raktha Paatham"],
        ["నీ దయతో దేశాల్ని – ఐక్యపరచు", "Nee Dayatho Deshaalni – Aikyaparachu"],
        ["మన్నించి క్షమియించు – ప్రేమతో రక్షించు", "Manninchi Kshamiyinchu – Prematho Rakshinchu"]] },
      { repeat: "chorus" },
    ],
  },
  { divider: "Christmas Carols" },
  {
    title: "Gabrielinte Darshana Saaphalyamaayi", lang: "Malayalam",
    parts: [
      { label: "Chorus", name: "chorus", lines: ["Gabrielinte Darshana Saaphalyamaayi", "Sarva Lokarkkum Nanmayekum Kaarunyamaai", "Bethlaheminte Maariloraaromal", "Unnipirannallo…"] },
      { label: "Verse", lines: ["Vinnil Thaarakal Pulki Thookie…", "Mannil Thoriya Naadangal Paadi…", "Avan Pallikacha Aninjittu", "Kannum Chimmi Thurannittu", "Kunji kaali tadikukayaai…", "Ennum Aakhosham Unarukayaayi…"] },
      { repeat: "chorus" },
    ],
  },
  {
    title: "Shor Duniya Mei", lang: "Hindi",
    parts: [
      { label: "Intro (Slow)", lines: ["Shor duniya mei ye ho gaya (2)", "Aaj paida Masih ho gaya", "Aaj paida Masih ho gaya"] },
      { label: "Chorus", name: "chorus", lines: ["Shor duniya mei, shor duniya mei", "Shor duniya mei ye ho gaya (2)", "Aaj paida… Aaj paida…", "Aaj paida Masih ho gaya", "Aaj paida Masih ho gaya"] },
      { label: "Verse 1", lines: ["Gadariye raat mein", "bhedon ko charaa rahe the (4)", "Doot sandesh unhe de gaya (2)", "Aaj paida Masih ho gaya", "Aaj paida Masih ho gaya"] },
      { repeat: "chorus" },
    ],
  },
  {
    title: "Illalona Panduganta", te: "ఇళ్లలోన పండుగంట", lang: "Telugu · తెలుగు",
    parts: [
      { label: "Chorus", name: "chorusA", pairs: [
        ["ఇళ్లలోన పండుగంట కళ్ళలోన కాంతులంట", "Illalona pandugaanta kallalona kaanthulanta"],
        ["ఎందుకో ఎందుకే కోయిలా", "Endhuko endhuke koyilaa"],
        ["చెప్పవే చెప్పవే కోయిలా", "Cheppave cheppave koyilaa"]] },
      { label: "Chorus", pairs: [
        ["మల్లెపూల మంచు జల్లు మందిరాన కురిసె నేడు", "Mallepoola manchu jallu mandhiraana kurise nedu"],
        ["ఎందుకో ఎందుకే కోయిలా", "Endhuko endhuke koyilaa"],
        ["చెప్పవే చెప్పవే కోయిలా", "Cheppave cheppave koyilaa"]] },
      { label: "Verse", pairs: [
        ["ఆ… అర్దరాత్రి కాలమందు వెన్నెల… ఆహా", "Aa… ardharaathri kaalamandhu vennela… aahaa"],
        ["ఆశ్చర్యకరుడంట వెన్నెల… ఆహా (2)", "Aascharyakarudanta vennela… aahaa (2)"],
        ["జన్మించినాడంట వెన్నెలా", "Janminchinaadanta vennelaa"],
        ["ఈ అవనిలోనంట వెన్నెలా (2)", "Ee avanilonanta vennelaa (2)"]] },
      { repeat: "chorusA" },
    ],
  },
  {
    title: "Joy to the World", lang: "English",
    parts: [
      { label: "Verse 1", lines: ["He rules the world with truth and grace", "And makes the nations prove", "The glories of His righteousness", "And wonders of His love", "And wonders of His love", "And wonders, wonders of His love"] },
      { label: "Verse 2", lines: ["Joy to the world! The Lord is come;", "Let earth receive her King;", "Let every heart prepare Him room,", "And heaven and nature sing,", "And heaven and nature sing,", "And heaven, and heaven, and nature sing."] },
    ],
  },
  {
    title: "Feliz Navidad", lang: "Spanish · English",
    parts: [
      { label: "Sing 2×", lines: ["Feliz Navidad", "Feliz Navidad", "Feliz Navidad", "Próspero año y felicidad"] },
      { label: "Chorus", lines: ["I wanna wish you a merry Christmas", "I wanna wish you a merry Christmas", "I wanna wish you a merry Christmas", "From the bottom of my heart"] },
      { label: "Chorus", lines: ["We wanna wish you a merry Christmas", "We wanna wish you a merry Christmas", "We wanna wish you a merry Christmas", "From the bottom of our heart"] },
    ],
  },
  {
    title: "Nuvvu Boye Darilo", te: "నువ్వు బోయే దారిలో", lang: "Telugu · తెలుగు",
    parts: [
      { label: "Slow", pairs: [
        ["నువ్వు బోయే దారిలో యెరూషలేం గుడికాడ", "Nuvvu boye darilo Yerushalem gudikaada"],
        ["అచ్చ కలువ పూల తోటో యేసయ్య (2)", "Achha kaluvapoola thoto Yesayya (2)"]] },
      { label: "Chorus", name: "main", pairs: [
        ["నువ్వు బోయే దారిలో యెరూషలేం గుడికాడ (2)", "Nuvvu boye darilo Yerushalem gudikaada (2)"],
        ["అచ్చ కలువ పూల తోట యేసయ్య (2)", "Achha kaluvapoola tota Yesayya (2)"]] },
      { label: "Verse 1", pairs: [
        ["సన్న సన్న బైబిల్లు సంచుల్లో పెట్టుకొని (4)", "Sanna sanna Bible-lu sanchullo pettukoni (4)"],
        ["సారోలె బయలెల్లినారె యేసయ్య (2)", "Saarole bayalellinaare Yesayya (2)"],
        ["పాపములు బాపినారె యేసయ్య (2)", "Paapamulu baapinaare Yesayya (2)"]] },
      { repeat: "main" },
      { label: "Verse 2", pairs: [
        ["దోడు దొడ్డు బైబిల్లు దోసిల్లో పెట్టుకొని (4)", "Dodu doddu Bible-lu dosillo pettukoni (4)"],
        ["దొరోల్లే బయలెల్లినారె యేసయ్య (2)", "Dorolle bayalellinaare Yesayya (2)"],
        ["దోషములను బాపినారె యేసయ్య (2)", "Doshamulanu baapinaare Yesayya (2)"]] },
      { repeat: "main" },
    ],
  },
];
