(() => {
  const DATA = window.STUDIFY_DATA;
  const $ = (s, root=document) => root.querySelector(s);
  const app = $('#app');
  const homeMarkup = app.innerHTML;
  const state = window.StudifyStorage.load();
  let currentQuiz = null;
  let currentQuestionIndex = 0;
  let quizAnswers = [];
  let revealed = false;
  let activeSubject = null;
  let activeLesson = null;

  function save(){ window.StudifyStorage.save(state); updateStats(); }
  function setTheme(theme){ state.theme=theme; document.documentElement.dataset.theme=theme; $('#themeIcon').textContent=theme==='dark'?'☾':'☀'; document.querySelector('meta[name="theme-color"]').content=theme==='dark'?'#080a0c':'#f5f8f6'; save(); }
  document.documentElement.dataset.theme=state.theme || 'dark';
  $('#themeIcon').textContent=(state.theme || 'dark')==='dark'?'☾':'☀';
  document.querySelector('meta[name="theme-color"]').content=(state.theme || 'dark')==='dark'?'#080a0c':'#f5f8f6';
  $('#themeToggle').addEventListener('click',()=>setTheme(state.theme==='dark'?'light':'dark'));
  $('#menuToggle').addEventListener('click',()=>$('#mobileNav').classList.toggle('open'));
  $('#mobileNav').addEventListener('click',e=>{if(e.target.closest('a'))$('#mobileNav').classList.remove('open')});
  window.addEventListener('hashchange', route);

  const questionPools = {
    'lit-forms':[
      q("lit-forms-q01","Which statement best defines literature?",["Written or spoken works expressing human thoughts and ideas","Printed books containing only historical records and dates","Spoken news reports about events happening in society","Scientific papers explaining how the natural world works"],0,"Literature is a collection of written or spoken works that express human thoughts, feelings, experiences and ideas.","Literary Forms and Genres"),
      q("lit-forms-q02","Which of these is NOT a purpose of literature in the lecture?",["To entertain readers of all ages","To advertise products to buyers","To educate people about the world","To preserve a culture’s traditions"],1,"The purposes are to entertain, educate, express feelings, criticize society, preserve culture and develop imagination.","Literary Forms and Genres"),
      q("lit-forms-q03","Passing traditions on to future generations is which purpose?",["To criticize society","To develop imagination","To preserve culture","To express feelings"],2,"To preserve culture.","Literary Forms and Genres"),
      q("lit-forms-q04","Pointing out the faults of a community matches which purpose?",["To entertain","To preserve culture","To educate","To criticize society"],3,"To criticize society.","Literary Forms and Genres"),
      q("lit-forms-q05","Which is listed as an importance of literature?",["It develops critical thinking","It guarantees high exam grades","It replaces history lessons","It removes cultural differences"],0,"It improves language skills, develops critical thinking, teaches about cultures and helps us understand emotions.","Literary Forms and Genres"),
      q("lit-forms-q06","Literature helps us understand human:",["Taxes","Emotions","Machines","Weather"],1,"It helps us understand human emotions.","Literary Forms and Genres"),
      q("lit-forms-q07","Which influence on literature refers to beliefs and values?",["Culture","History","Religion","Politics"],2,"Religion (beliefs and values).","Literary Forms and Genres"),
      q("lit-forms-q08","Which influence refers to power and laws?",["Society","Culture","History","Politics"],3,"Politics (power and laws).","Literary Forms and Genres"),
      q("lit-forms-q09","Which influence refers to events of the past?",["History","Politics","Religion","Personal experiences"],0,"History (events).","Literary Forms and Genres"),
      q("lit-forms-q10","Which influence refers to people and social problems?",["Culture","Society","Religion","Politics"],1,"Society (people and social problems).","Literary Forms and Genres"),
      q("lit-forms-q11","Fiction is based on:",["Real people, facts and dates","Historical documents and records","Imaginary characters and events","Scientific observations and results"],2,"Fiction is based on imaginary characters and events.","Literary Forms and Genres"),
      q("lit-forms-q12","Nonfiction is based on:",["Imaginary characters and plots","Fairy tales and legends only","Invented worlds and creatures","Real people, facts and events"],3,"Nonfiction is based on real people, facts and events.","Literary Forms and Genres"),
      q("lit-forms-q13","Which is an example of nonfiction?",["Memoir","Fairy tale","Short story","Novel"],0,"Nonfiction examples: biography, memoir, essay.","Literary Forms and Genres"),
      q("lit-forms-q14","Which form is ordinary writing in sentences and paragraphs?",["Verse","Prose","Drama","Sonnet"],1,"Prose.","Literary Forms and Genres"),
      q("lit-forms-q15","Which form is written in poetic lines, often with rhythm and rhyme?",["Prose","Drama","Verse","Essay"],2,"Verse.","Literary Forms and Genres"),
      q("lit-forms-q16","Which form is written to be performed?",["Prose","Verse","Biography","Drama"],3,"Drama.","Literary Forms and Genres"),
      q("lit-forms-q17","Which pair are both types of verse?",["Sonnet and ballad","Novel and sonnet","Tragedy and ballad","Essay and free verse"],0,"Verse: sonnet, ballad, free verse, lyric poetry.","Literary Forms and Genres"),
      q("lit-forms-q18","Which of these is a type of drama?",["Lyric poetry","Tragicomedy","Biography","Ballad"],1,"Drama: tragedy, comedy, tragicomedy.","Literary Forms and Genres"),
      q("lit-forms-q19","Which is a main type of prose?",["Free verse","Comedy","Autobiography","Lyric poetry"],2,"Prose: novel, short story, essay, biography, autobiography.","Literary Forms and Genres"),
      q("lit-forms-q20","In the lecture, fiction and nonfiction are called:",["Forms","Purposes","Influences","Genres"],3,"Forms are prose, verse, drama; genres are fiction and nonfiction.","Literary Forms and Genres")
    ],
    'lit-fiction':[
      q("lit-fiction-q01","Which description matches “characters”?",["The time and place where the story happens","People, animals or imaginary beings in a story","The main problem or struggle in the story","The viewpoint from which the story is told"],1,"Characters take part in the story.","Elements of Fiction"),
      q("lit-fiction-q02","Who is the protagonist?",["The opponent","The narrator","The hero","The minor character"],2,"The protagonist is the hero.","Elements of Fiction"),
      q("lit-fiction-q03","Who is the antagonist?",["The hero","The narrator","The reader","The opponent"],3,"The antagonist is the opponent.","Elements of Fiction"),
      q("lit-fiction-q04","A dynamic character is one who:",["Changes","Stays the same","Narrates","Has a small role"],0,"Dynamic characters change.","Elements of Fiction"),
      q("lit-fiction-q05","A static character is one who:",["Changes","Stays the same","Tells the story","Opposes the hero"],1,"Static characters stay the same.","Elements of Fiction"),
      q("lit-fiction-q06","A minor character has:",["The most important role","No role","A smaller role","Only a narrator’s role"],2,"Minor: smaller role.","Elements of Fiction"),
      q("lit-fiction-q07","Setting refers to:",["The people who take part in it","The sequence of events within it","The message that the story gives","The time and place of the story"],3,"Setting is time and place.","Elements of Fiction"),
      q("lit-fiction-q08","Which pair makes up the components of setting?",["Time and place","Hero and opponent","Plot and theme","Problem and solution"],0,"Time: past, present or future. Place: village, city, forest.","Elements of Fiction"),
      q("lit-fiction-q09","Which is an example of “place” in setting?",["The future","A forest","The past","The present"],1,"Place: village, city, forest.","Elements of Fiction"),
      q("lit-fiction-q10","Conflict is:",["The time and place where a story happens","The final message of the whole story","The main problem or struggle in a story","The order of events in a story"],2,"Conflict is the main problem or struggle.","Elements of Fiction"),
      q("lit-fiction-q11","Internal conflict happens:",["Between two characters","Against nature","Against society","Inside the character"],3,"Internal conflict is inside the character.","Elements of Fiction"),
      q("lit-fiction-q12","A hero fighting a storm is which conflict?",["Character vs Nature","Character vs Society","Character vs Technology","Character vs Character"],0,"Character vs Nature is external.","Elements of Fiction"),
      q("lit-fiction-q13","Which is NOT an external conflict type?",["Character vs Character","Character vs Self","Character vs Society","Character vs Technology"],1,"Character vs Self would be internal; the lecture lists four external types.","Elements of Fiction"),
      q("lit-fiction-q14","Plot is:",["The time and place","The narrator’s voice","The sequence of events","The main message"],2,"Plot is the sequence of events.","Elements of Fiction"),
      q("lit-fiction-q15","Which is the correct order of the 5 plot stages?",["Exposition, climax, rising action, falling action, resolution","Rising action, exposition, climax, resolution, falling action","Exposition, rising action, falling action, climax, resolution","Exposition, rising action, climax, falling action, resolution"],3,"Exposition → rising action → climax → falling action → resolution.","Elements of Fiction"),
      q("lit-fiction-q16","Which stage is the turning point?",["Climax","Exposition","Resolution","Falling action"],0,"Climax.","Elements of Fiction"),
      q("lit-fiction-q17","In which stage do problems grow?",["Falling action","Rising action","Exposition","Resolution"],1,"Rising action.","Elements of Fiction"),
      q("lit-fiction-q18","In which stage is the problem solved?",["Rising action","Exposition","Falling action","Climax"],2,"Falling action.","Elements of Fiction"),
      q("lit-fiction-q19","Which stage is the introduction?",["Resolution","Climax","Rising action","Exposition"],3,"Exposition.","Elements of Fiction"),
      q("lit-fiction-q20","Point of view is:",["The perspective from which the story is told","The time and place the story happens in","The main problem or struggle in the story","The sequence of events in the whole story"],0,"Point of view = perspective.","Elements of Fiction"),
      q("lit-fiction-q21","Which point of view uses “I”?",["Second person","First person","Third person","Omniscient"],1,"First person uses “I”.","Elements of Fiction"),
      q("lit-fiction-q22","Which point of view uses “You”?",["First person","Third person","Second person","Limited"],2,"Second person uses “You”.","Elements of Fiction"),
      q("lit-fiction-q23","Third person can be:",["Static or dynamic","Internal or external","Main or minor","Limited or omniscient"],3,"Third person: limited or omniscient.","Elements of Fiction"),
      q("lit-fiction-q24","Theme is:",["The main idea or message","The main problem","The sequence of events","The time and place"],0,"Theme is the message.","Elements of Fiction"),
      q("lit-fiction-q25","Which key question matches Plot?",["Who?","What happens?","When and where?","What is the message?"],1,"Plot: what happens?","Elements of Fiction"),
      q("lit-fiction-q26","Which key question matches Setting?",["Who?","What happens?","When and where?","Who tells the story?"],2,"Setting: when and where?","Elements of Fiction"),
      q("lit-fiction-q27","Which key question matches Point of View?",["What is the problem?","Who?","What is the message?","Who tells the story?"],3,"Point of view: who tells the story?","Elements of Fiction")
    ],
    'lit-short-story':[
      q("lit-short-story-q01","A short story is:",["A long true account of real historical events","A poem written in rhyming lines to be sung","A brief fictional narrative with a focused plot","A play written to be performed by actors"],2,"It is a brief fictional narrative with few characters and a focused plot.","The Short Story"),
      q("lit-short-story-q02","Which story is given as the example?",["“The Raven” by Poe","“The Tell-Tale Heart”","“The Lottery”","“The Gift” by O. Henry"],3,"“The Gift” by O. Henry.","The Short Story"),
      q("lit-short-story-q03","A short story typically has:",["Few characters","Many characters","No characters","Only animals"],0,"Few characters.","The Short Story"),
      q("lit-short-story-q04","How many central conflicts does a short story have?",["Two","One","Three","Many"],1,"One central conflict.","The Short Story"),
      q("lit-short-story-q05","A short story is focused on:",["Several themes","No theme","One theme","Only history"],2,"Focused on one theme.","The Short Story"),
      q("lit-short-story-q06","Which ending is typical?",["Long and slow-moving","Missing from the story","Always unhappy and sad","Surprising or satisfying"],3,"Surprising or satisfying ending.","The Short Story"),
      q("lit-short-story-q07","Which type deals with everyday life?",["Realistic","Fantastic","Detective","Satirical"],0,"Realistic: everyday life.","The Short Story"),
      q("lit-short-story-q08","Which type is supernatural or magical?",["Realistic","Fantastic","Detective","Fictional"],1,"Fantastic.","The Short Story"),
      q("lit-short-story-q09","Which type involves mystery and crime?",["Satirical","Realistic","Detective","Fantastic"],2,"Detective.","The Short Story"),
      q("lit-short-story-q10","Which type is humorous and critical?",["Detective","Fictional","Realistic","Satirical"],3,"Satirical.","The Short Story"),
      q("lit-short-story-q11","Which type is based on imaginary events?",["Fictional","Realistic","Satirical","Detective"],0,"Fictional.","The Short Story"),
      q("lit-short-story-q12","How many elements does a short story have?",["Four","Six","Five","Seven"],1,"Characters, setting, conflict, plot, point of view and theme.","The Short Story"),
      q("lit-short-story-q13","Which is NOT one of the six elements?",["Setting","Conflict","Rhyme","Theme"],2,"Rhyme belongs to verse.","The Short Story"),
      q("lit-short-story-q14","Which plot stage introduces characters, setting and background?",["Rising action","Climax","Resolution","Exposition"],3,"Exposition.","The Short Story"),
      q("lit-short-story-q15","Which stage develops the conflict?",["Rising action","Falling action","Exposition","Climax"],0,"Rising action.","The Short Story"),
      q("lit-short-story-q16","Which stage is the most exciting point?",["Resolution","Climax","Exposition","Falling action"],1,"Climax.","The Short Story"),
      q("lit-short-story-q17","Which stage begins to solve the problem?",["Rising action","Climax","Falling action","Exposition"],2,"Falling action.","The Short Story"),
      q("lit-short-story-q18","In the wallet example, how does the story end?",["The girl keeps the wallet and hides it away","The girl loses the wallet again that same night","The wallet is never found by anybody at all","The girl returns the wallet and it ends happily"],3,"She returns it, and the story ends happily.","The Short Story"),
      q("lit-short-story-q19","“She went to school” is told from which point of view?",["Third person","First person","Second person","Omniscient only"],0,"Third person: He/She/They.","The Short Story"),
      q("lit-short-story-q20","In second person, the narrator addresses:",["The narrator (“I”)","The reader (“You”)","A character (“She”)","The author"],1,"Second person = “You” (the reader).","The Short Story"),
      q("lit-short-story-q21","Which is an example theme?",["Climax","Narrator","Courage","Setting"],2,"Themes: love, courage, friendship, justice, hope.","The Short Story")
    ],
    'lit-figures':[
      q("lit-figures-q01","Figurative language is:",["Plain language stating only literal facts and numbers","Language reserved for scientific and technical reports","Language reserved for legal documents and contracts","Expressive, imaginative language creating vivid pictures"],3,"It creates vivid pictures and emphasizes an idea.","Introduction to Figurative Language"),
      q("lit-figures-q02","In “Her smile was sunshine,” the smile is compared to:",["The sun","A star","The moon","A flower"],0,"It is a comparison, not a real sun.","Introduction to Figurative Language"),
      q("lit-figures-q03","A metaphor is:",["A comparison that uses “like” or “as”","A direct comparison without “like” or “as”","Giving human qualities to non-human things","An extreme exaggeration used for emphasis"],1,"No “like”, no “as”.","Introduction to Figurative Language"),
      q("lit-figures-q04","Which sentence is a metaphor?",["Time flies like an arrow","Time whispered softly","Time is a thief","Time stood still forever"],2,"“Time is a thief” compares directly.","Introduction to Figurative Language"),
      q("lit-figures-q05","A simile is:",["A direct comparison without them","A contradiction of terms","A deliberate understatement","A comparison using “like” or “as”"],3,"Simile = like/as.","Introduction to Figurative Language"),
      q("lit-figures-q06","Which sentence is a simile?",["She is as kind as an angel","She is an angel of kindness","The wind whispered through trees","Bitter sweet memories remained"],0,"“As kind as an angel”.","Introduction to Figurative Language"),
      q("lit-figures-q07","Personification is:",["Comparing two things with “like” or “as”","Giving human qualities to non-human things","Using a part to represent a whole thing","Joining two contradictory terms together"],1,"Human qualities to non-human things.","Introduction to Figurative Language"),
      q("lit-figures-q08","Which is an example of personification?",["Time is a thief","Bitter sweet","The wind whispered","A million times"],2,"“The wind whispered”.","Introduction to Figurative Language"),
      q("lit-figures-q09","An oxymoron is:",["A comparison made with “like” or “as”","An extreme exaggeration made for emphasis","A deliberate understatement made for effect","A combination of contradictory terms"],3,"Contradictory terms.","Introduction to Figurative Language"),
      q("lit-figures-q10","Which is an oxymoron?",["Bitter sweet","Kind as an angel","The wind whispered","All hands on deck"],0,"“Bitter sweet”.","Introduction to Figurative Language"),
      q("lit-figures-q11","Hyperbole is:",["A deliberate understatement for effect","An extreme exaggeration for emphasis","A direct comparison with no “like”","A part used to stand for the whole"],1,"Extreme exaggeration.","Introduction to Figurative Language"),
      q("lit-figures-q12","“I’ve told you a million times!” is:",["Understatement","Simile","Hyperbole","Metaphor"],2,"An exaggeration, not a real number.","Introduction to Figurative Language"),
      q("lit-figures-q13","Understatement is:",["An extreme exaggeration for emphasis","A comparison made with “like” or “as”","A combination of contradictory terms","A deliberate understatement for effect"],3,"It minimizes.","Introduction to Figurative Language"),
      q("lit-figures-q14","“It’s just a little problem” (when it is big) is:",["Understatement","Hyperbole","Oxymoron","Personification"],0,"It is actually a big problem.","Introduction to Figurative Language"),
      q("lit-figures-q15","Synecdoche is:",["Giving human qualities to non-human things","Using a part to represent the whole (or reverse)","Joining two contradictory terms together","Exaggerating something extremely for emphasis"],1,"Part for whole, or whole for part.","Introduction to Figurative Language"),
      q("lit-figures-q16","In “All hands on deck!”, “hands” means:",["Only sailors’ hands","A group of ships","All people","A set of tools"],2,"A part (hands) stands for the whole (people).","Introduction to Figurative Language"),
      q("lit-figures-q17","In “a hundred sails,” “sails” represents:",["The wind","A harbor","A sailor","A ship"],3,"A part represents the whole ship.","Introduction to Figurative Language"),
      q("lit-figures-q18","Which pair is matched correctly?",["Simile – like/as","Metaphor – like/as","Hyperbole – contradiction","Oxymoron – exaggeration"],0,"Metaphor is direct; simile uses like/as.","Introduction to Figurative Language"),
      q("lit-figures-q19","Which figure joins opposites?",["Hyperbole","Oxymoron","Personification","Synecdoche"],1,"Oxymoron.","Introduction to Figurative Language"),
      q("lit-figures-q20","Which figure minimizes?",["Personification","Synecdoche","Understatement","Oxymoron"],2,"Hyperbole exaggerates; understatement minimizes.","Introduction to Figurative Language"),
      q("lit-figures-q21","Which keyword hints at a simile?",["whole","part","million","like"],3,"Key words: like, as.","Introduction to Figurative Language"),
      q("lit-figures-q22","What is a useful tip for spotting figures of speech?",["Ask: is it a comparison or an exaggeration?","Skip the context around the whole sentence","Count the number of words in the passage","Read only the title and the last line"],0,"Look for clues in the context.","Introduction to Figurative Language")
    ],
    'civ-intro':[
      q("civ-intro-q01","The Civilization test is out of 40. What does that mark include?",["Participation","The essay only","Attendance only","Nothing extra"],0,"In all modules the test is out of 40 and includes participation.","Civilization Generally"),
      q("civ-intro-q02","How many marks is the exam worth in all modules?",["40","60","20","100"],1,"The exam is out of 60; the test is out of 40.","Civilization Generally"),
      q("civ-intro-q03","What can lose you marks in the Civilization essay exam?",["Handwriting and page margins","Essay length and paragraph layout","Grammar and spelling mistakes","Citing too many dates and names"],2,"The essay includes deductions for grammar and spelling mistakes.","Civilization Generally"),
      q("civ-intro-q04","What makes languages members of one language family?",["Being spoken within a single country","Using exactly the same alphabet","Having similar numbers of speakers","Common ancestry and shared features"],3,"Language families are related by common ancestry and share structural, phonetic and lexical features.","Civilization Generally"),
      q("civ-intro-q05","Language families are typically classified by similarities in:",["Grammar, vocabulary and sound systems","Alphabet, history and religion of users","Population, climate and trade routes","Writers, poets and novels produced"],0,"Classification is based on grammar, vocabulary and sound systems.","Civilization Generally"),
      q("civ-intro-q06","Into how many sub-families is the Indo-European family divided in the lecture?",["Three","Two","Four","Five"],1,"Anglo-Saxon and Latin (Romance).","Civilization Generally"),
      q("civ-intro-q07","Which of these languages belongs with Dutch in the lecture’s Anglo-Saxon sub-family?",["French","Spanish","Russian","Italian"],2,"English, German, Russian and Dutch are listed under Anglo-Saxon.","Civilization Generally"),
      q("civ-intro-q08","Which language is NOT in the Latin (Romance) sub-family?",["French","Spanish","Italian","German"],3,"Latin/Romance: French, Spanish, Italian.","Civilization Generally"),
      q("civ-intro-q09","Which pair of countries makes up the island of Ireland?",["Northern Ireland and the Republic of Ireland","Scotland, Wales and the Republic of Ireland","England, Wales and Northern Ireland","Great Britain and the Republic of Ireland"],0,"Ireland = Northern Ireland + the Republic of Ireland.","Civilization Generally"),
      q("civ-intro-q10","Which island is the larger one?",["Ireland","Great Britain","The Isle of Man","Northern Ireland"],1,"Great Britain is the larger island; Ireland is the smaller.","Civilization Generally"),
      q("civ-intro-q11","Which country–capital pair is INCORRECT?",["Scotland – Edinburgh","England – London","Wales – Edinburgh","Northern Ireland – Belfast"],2,"Wales’s capital is Cardiff; Edinburgh is Scotland’s.","Civilization Generally"),
      q("civ-intro-q12","Dublin is the capital of:",["Northern Ireland itself","Scotland and Wales","Great Britain overall","The Republic of Ireland"],3,"Dublin is the capital of the Republic of Ireland.","Civilization Generally"),
      q("civ-intro-q13","Which formula is correct?",["UK = Great Britain + Northern Ireland","UK = Great Britain + Republic of Ireland","UK = Ireland + England","UK = England + Scotland + Ireland"],0,"UK = Great Britain + Northern Ireland.","Civilization Generally"),
      q("civ-intro-q14","Which statement about the Republic of Ireland is true?",["It is a region inside the UK","It is a separate country in the EU","It is a country of Great Britain","It left the EU in June 2016"],1,"The Republic of Ireland is separate and part of the EU, unlike the UK.","Civilization Generally"),
      q("civ-intro-q15","On which date did the UK leave the EU?",["23 June 2013","11 May 2016","23 June 2016","23 June 1948"],2,"The UK left the EU on 23 June 2016.","Civilization Generally"),
      q("civ-intro-q16","Why was the UK “the master of the sea”?",["Its army was the largest in Europe","Its alliance with France","Its control over Ireland","Its navy was the best in the world"],3,"The UK’s navy was the best in the world.","Civilization Generally"),
      q("civ-intro-q17","The UK held that power until the outbreak of:",["WW2","WW1","The Marshall Plan","The Cold War"],0,"WW2 shifted power away from the UK and France.","Civilization Generally"),
      q("civ-intro-q18","Power shifted from the UK and France to which two powers?",["France and the Soviet Union","The USA and the Soviet Union","Germany and the Netherlands","Italy and the United States"],1,"Power shifted to the USA and the Soviet Union.","Civilization Generally"),
      q("civ-intro-q19","For how long did the bombing of London last?",["About 2 weeks","Exactly one year","More than 8 months","Over five years"],2,"It lasted more than 8 months, in 1940–1941.","Civilization Generally"),
      q("civ-intro-q20","What was the German bombing campaign against the UK called?",["The Armada","The Raid","The Reich","The Blitz"],3,"The Blitz, 1940–1941.","Civilization Generally"),
      q("civ-intro-q21","Who sponsored the Marshall Plan (1948)?",["America","The Soviet Union","France","Germany"],0,"It was an American-sponsored program.","Civilization Generally"),
      q("civ-intro-q22","How many countries did the Marshall Plan help rehabilitate?",["12","17","27","7"],1,"Seventeen western and southern European countries.","Civilization Generally"),
      q("civ-intro-q23","What did the Marshall Plan countries give in exchange?",["Their land and their ships","Their soldiers and their food","Their gold and their loyalty","Their oil and their timber"],2,"The exchange was their gold and their loyalty.","Civilization Generally"),
      q("civ-intro-q24","Which pair of events explains the UK’s decline in power in the lecture?",["Brexit and the Blitz","The Marshall Plan and Brexit","The Norman Conquest and WW1","The Blitz and the Marshall Plan"],3,"The Blitz (1940–1941) and the Marshall Plan (1948).","Civilization Generally")
    ],
    'civ-celts':[
      q("civ-celts-q01","The Celts occupied Britain between:",["55 BC and 430 AD","700 BC and 43 AD","43 AD and 430 AD","430 AD and 853 AD"],1,"The Celts occupied Britain from 700 BC to 43 AD.","The Celts"),
      q("civ-celts-q02","Where did the Celts come from?",["Northern Europe and Scandinavia","Italy and the Mediterranean coast","Central Europe and Southern Russia","Germany and the Netherlands"],2,"Central Europe and Southern Russia.","The Celts"),
      q("civ-celts-q03","Which description of the Celts’ physical features matches the lecture?",["Dark hair, tanned skin, brown eyes","Blond hair, pale skin, grey eyes","Red hair, dark skin, blue eyes","Red hair, pale skin, blue eyes"],3,"Red hair, pale skin, blue eyes.","The Celts"),
      q("civ-celts-q04","Which set of psychological traits describes the Celts?",["Barbaric, warlike and brave","Gentle, peaceful and shy","Wise, patient and orderly","Cruel, greedy and lazy"],0,"Barbaric, warlike (warriors) and brave.","The Celts"),
      q("civ-celts-q05","Which was NOT a reason for the Celts to invade England?",["Mild climate","Rich gold mines","Fertile land","Transportation"],1,"The reasons were mild climate, fertile land and transportation.","The Celts"),
      q("civ-celts-q06","The Gauls lived in:",["Modern-day Scotland","Ireland","Modern-day France","Wales"],2,"The Gauls lived in modern-day France and were also conquered by the Romans.","The Celts"),
      q("civ-celts-q07","Which tribe was the indigenous Celtic group of Great Britain?",["The Gauls","The Gaelic","The Jutes","The Britons"],3,"The Britons inhabited Great Britain.","The Celts"),
      q("civ-celts-q08","The Gaelic were native to:",["Scotland, Ireland and the Isle of Man","France, Spain and the Balearic Isles","Cornwall, Wales and the Kent coast","Denmark, Norway and the Faroe Isles"],0,"Scotland, Ireland and the Isle of Man.","The Celts"),
      q("civ-celts-q09","How many main Celtic tribes existed?",["2","3","4","5"],1,"Three: the Gauls, the Britons and the Gaelic.","The Celts"),
      q("civ-celts-q10","Which is NOT one of the five vital aspects of a nation’s achievements?",["Religious","Economic","Military","Cultural"],2,"The five are religious, social, economic, political and cultural.","The Celts"),
      q("civ-celts-q11","Which statement about Celtic religion is correct?",["They were Christians","They worshipped Roman gods","They had no religion","They were pagans"],3,"The Celts were pagans.","The Celts"),
      q("civ-celts-q12","Which was a Celtic social achievement?",["Constructing hillforts","Building aqueducts","Building arenas","Founding parliaments"],0,"Hillforts and other defensive structures.","The Celts"),
      q("civ-celts-q13","What were hillforts for?",["Trade markets","Defense","Royal palaces","Burial grounds"],1,"Hillforts were defensive structures.","The Celts"),
      q("civ-celts-q14","Which tradition did the Celts develop?",["A written legal tradition with courts","A public theatre tradition of staged plays","A rich oral tradition and storytelling culture","A scientific tradition of astronomy and maths"],2,"They developed an oral tradition.","The Celts"),
      q("civ-celts-q15","What did the Celts value?",["Wealth","Learning","Obedience","Courage"],3,"They valued courage and were brave.","The Celts"),
      q("civ-celts-q16","What was the Celts’ language situation?",["They did not have one common language","They all spoke Latin as one language","They shared one written alphabet","They spoke Old English across tribes"],0,"The Celts did not have one common language.","The Celts"),
      q("civ-celts-q17","Who were the Druids?",["Celtic tax collectors working for chiefs","High-ranking religious and political members","Common farmers who paid tribute to chiefs","Roman governors appointed over the tribes"],1,"Druids were high-ranking members of Celtic religious and political societies.","The Celts"),
      q("civ-celts-q18","What were the Druids famous for?",["Building hillforts and organizing trade fairs","Making iron tools and organizing hunts","Sacrifice tradition and organizing weddings (feasts)","Leading armies and organizing tribal councils"],2,"Sacrifice tradition and organizing weddings.","The Celts"),
      q("civ-celts-q19","What kind of political system did the Celts have?",["Hierarchical","Feudal","Royal","Tribal"],3,"They had a tribal system, not a hierarchical one.","The Celts"),
      q("civ-celts-q20","Who made up the Celtic council?",["Elders","Warriors","Druids","Merchants"],0,"The council consisted of elders.","The Celts"),
      q("civ-celts-q21","In the Celtic political pyramid, which order runs from top to bottom?",["Council, chief, common people","Chief, council, common people","Common people, council, chief","Chief, common people, council"],1,"Chief, then council of elders, then common people.","The Celts"),
      q("civ-celts-q22","How did the Celtic trade network develop?",["From trade between countries to trade between tribes","From trade in villages to trade in families","From trade between tribes to trade between countries","From trade in iron to trade in gold"],2,"It started between tribes and evolved into trade between countries.","The Celts"),
      q("civ-celts-q23","What was the first use of Celtic ironwork?",["Weapons for hunting animals more easily","Coins to trade between the tribes","Armour for warriors in battle","Tools to help with agriculture"],3,"First tools for agriculture, then weapons for hunting.","The Celts"),
      q("civ-celts-q24","Which material did the Celts use for their own currency?",["Iron","Gold","Silver","Bronze"],0,"They made their own currency of iron.","The Celts"),
      q("civ-celts-q25","Which is NOT a main component of research in the lecture?",["Who / What","Its price","When","Why"],1,"The components are Who/What, When, Where, Why and their aim.","The Celts")
    ],
    'civ-romans':[
      q("civ-romans-q01","The Roman Empire existed from:",["The 1st century BCE to the 3rd century CE","The 5th century BCE to the 3rd century CE","The 3rd century BCE to the 5th century CE","The 3rd century CE to the 5th century CE"],2,"From the 3rd century BCE to the 5th century CE.","The Romans (43–430 AD)"),
      q("civ-romans-q02","Where did the Roman civilization originate?",["The Iberian Peninsula","Gaul","The Balkans","The Italian Peninsula"],3,"It originated on the Italian Peninsula.","The Romans (43–430 AD)"),
      q("civ-romans-q03","What were the Romans known to be?",["Cruel colonizers","Peaceful traders","Gentle rulers","Allies of the Celts"],0,"The Romans were known to be cruel colonizers.","The Romans (43–430 AD)"),
      q("civ-romans-q04","When did Julius Caesar first come to Britain?",["54 BC","55 BC","43 AD","430 AD"],1,"Caesar first came in 55 BC.","The Romans (43–430 AD)"),
      q("civ-romans-q05","How long after Caesar’s first visit did a Roman army actually occupy Britain?",["About a decade","About two centuries","About a century","About a year"],2,"A century later, in 43 AD.","The Romans (43–430 AD)"),
      q("civ-romans-q06","What was the Romans’ main reason for invading?",["The Celts of Britain raided the Roman coast","The Celts refused to pay Roman tribute","The Celts attacked Roman ships","The Celts of Britain helped the Celts of Gaul"],3,"The Celts of Britain gave food and shelter to the Celts of Gaul.","The Romans (43–430 AD)"),
      q("civ-romans-q07","Which was NOT an additional reason for the Roman invasion?",["To spread Christianity","To secure natural resources","To control trade routes","To expand the Empire’s territory"],0,"Christianity came later.","The Romans (43–430 AD)"),
      q("civ-romans-q08","The Romans wanted to pacify a region they perceived as:",["Poor and empty","Wild and savage","Holy and ancient","Rich and peaceful"],1,"They perceived it as wild and savage.","The Romans (43–430 AD)"),
      q("civ-romans-q09","What attracted the Romans?",["Gold mined with iron-tipped picks at depth","Tin carried abroad on Celtic trade ships","Heavy land farmed with cattle-drawn ploughs","Hillforts built of stone and timber logs"],2,"Cattle pulling ploughs meant richer, heavier land could be farmed.","The Romans (43–430 AD)"),
      q("civ-romans-q10","Which was NOT a reason for the Celts’ defeat?",["Lack of unity and coordination","Inferior military tactics","Manipulated tribal rivalries","Their fear of fighting"],3,"The Celts were brave, but bravery and agility were not enough.","The Romans (43–430 AD)"),
      q("civ-romans-q11","Bravery and agility, said the lecture, were:",["Not sufficient to win a battle","Enough to win almost any battle","Rarely found among the Celtic tribes","Unknown to the Celtic warriors"],0,"History made it evident that they were not sufficient.","The Romans (43–430 AD)"),
      q("civ-romans-q12","What is “divide and rule”?",["Splitting Britain into separate Roman provinces","Turning client tribes against other Celtic groups","Dividing farmland into strips for each family","Splitting the Roman army into equal legions"],1,"The Romans undermined the Celts’ ability to unite.","The Romans (43–430 AD)"),
      q("civ-romans-q13","Who led the first Roman attempt, and when?",["Claudius, 55 BC","Julius Caesar, 43 AD","Julius Caesar, 55 BC","Claudius, 54 BC"],2,"Caesar, 55 BC; it failed.","The Romans (43–430 AD)"),
      q("civ-romans-q14","The second attempt came:",["Ten years after the first","A century after the first","Five years after the first","One year after the first"],3,"It was in 54 BC and also failed.","The Romans (43–430 AD)"),
      q("civ-romans-q15","After the second failed attempt, the Romans:",["Lay low for a century","Attacked again the next year","Allied with the Gauls","Made peace with the Celts"],0,"They lay low for a century until Emperor Claudius.","The Romans (43–430 AD)"),
      q("civ-romans-q16","Who led the successful invasion, and when?",["Caesar, 43 AD","Claudius, 43 AD","Claudius, 54 BC","Hadrian, 55 BC"],1,"Claudius in 43 AD.","The Romans (43–430 AD)"),
      q("civ-romans-q17","How many soldiers did Claudius initially deploy?",["3,000","13,000","30,000","300,000"],2,"Thirty thousand, with minimal progress.","The Romans (43–430 AD)"),
      q("civ-romans-q18","When progress was minimal, Claudius:",["Withdrew his army back to Gaul","Asked Caesar to send reinforcements","Built a great wall across the north","Sent four additional legions"],3,"He sent for four additional legions, which did not bring victory.","The Romans (43–430 AD)"),
      q("civ-romans-q19","Which tribes did Claudius turn into client tribes?",["Coastal tribes","Inland tribes","Mountain tribes","Gaulish tribes"],0,"He relied on coastal tribes.","The Romans (43–430 AD)"),
      q("civ-romans-q20","Which town type was peopled by Roman settlers?",["Municipia","Coloniae","Civitas","Manors"],1,"Coloniae.","The Romans (43–430 AD)"),
      q("civ-romans-q21","Which town type gave its whole population Roman citizenship?",["Coloniae","Civitas","Municipia","Shires"],2,"Municipia were large cities of Roman citizens.","The Romans (43–430 AD)"),
      q("civ-romans-q22","Which town type included the old Celtic tribal capitals?",["Coloniae","Municipia","Burghs","Civitas"],3,"Civitas was used to administer the Celtic countryside.","The Romans (43–430 AD)"),
      q("civ-romans-q23","Which structure was built as a military fortification?",["Hadrian’s Wall","The Colosseum","Aqueducts","Burghs"],0,"Hadrian’s Wall.","The Romans (43–430 AD)"),
      q("civ-romans-q24","Which Roman social achievement improved water supplies and sanitation?",["Theaters and public arenas","Aqueducts and public works","Currency reform and denarii","Parliaments and Roman laws"],1,"Public works such as roads, bridges and aqueducts.","The Romans (43–430 AD)"),
      q("civ-romans-q25","What is the Roman social hierarchy from top to bottom?",["Emperor, senators, general governor, common people","General governor, emperor, senators, common people","Emperor, general governor, senators, common people","Emperor, common people, senators, general governor"],2,"Emperor → general governor → deputy or senators → common people.","The Romans (43–430 AD)"),
      q("civ-romans-q26","Which cultural practice did the Romans introduce?",["Mead feasts","Hillfort building","Rune carving","Dress (the toga)"],3,"Dress (toga), diet and entertainment.","The Romans (43–430 AD)"),
      q("civ-romans-q27","What did “Londinium” mean?",["A place of willows","A walled fortress","The land of foreigners","The city of Caesar"],0,"A place of willows.","The Romans (43–430 AD)"),
      q("civ-romans-q28","The Roman currency system was based on the:",["Iron bar","Denarii","Danegeld","Gold crown"],1,"Roman denarii.","The Romans (43–430 AD)"),
      q("civ-romans-q29","Whose beliefs did the citizens’ religion follow?",["The Druids’","The Senate’s","Their emperor’s","The army’s"],2,"Citizens followed their emperor’s beliefs.","The Romans (43–430 AD)"),
      q("civ-romans-q30","Which emperor embraced Christianity in the 4th century AD?",["Claudius the Conqueror","Hadrian the Builder","Julius Caesar the General","Constantine the Great"],3,"Constantine the Great.","The Romans (43–430 AD)"),
      q("civ-romans-q31","Why did the Romans leave Britain?",["Raids on their capital forced them to defend it","Celtic armies slowly drove them out of Britain","Their money ran out after long wars abroad","The Vikings captured Britain before they left"],0,"Raids on the capital made them withdraw, leaving Britain defenseless.","The Romans (43–430 AD)")
    ],
    'civ-anglosaxons':[
      q("civ-anglosaxons-q01","The Anglo-Saxons occupied Britain between:",["43 and 430 AD","700 BC and 43 AD","853 and 1040","430 and 853 AD"],3,"430–853 AD.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q02","Which group is NOT one of the three Anglo-Saxon groups?",["Danes","Angles","Jutes","Saxons"],0,"The groups are Angles, Jutes and Saxons.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q03","Which group came from Germany and the Netherlands?",["The Angles","The Saxons","The Jutes","The Danes"],1,"Saxons: Germany and the Netherlands.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q04","Angles and Jutes came from:",["Germany","The Netherlands","Denmark","Norway"],2,"Denmark.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q05","What were the Anglo-Saxons?",["Sailors and raiders","Priests and scholars","Merchants and sailors","Farmers and warriors"],3,"Farmers and warriors.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q06","What were the two main reasons for the Anglo-Saxon invasion?",["Mild climate and fertile land, and Rome’s decline","Gold and silver, and the Celts’ weakness","Religion and revenge on the Romano-Britons","Trade routes and harbors, and Viking pressure"],0,"They sought a mild climate and fertile land, and the Roman Empire was declining.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q07","In which year did the Romans withdraw, leaving the Romano-Britons defenseless?",["43 AD","430 AD","853 AD","55 BC"],1,"The Romans withdrew in 430 AD.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q08","What happened when the Romano-Britons called for Roman help?",["Rome sent legions","Rome sent gold","It went unheeded","Rome made peace"],2,"Their call for help went unheeded.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q09","Where were the Romano-Britons pushed to defend themselves?",["The southern coastal regions","The eastern farming plains","The central river valleys","The mountainous regions"],3,"They were pushed to the mountainous regions.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q10","Which group settled the south?",["The Jutes","The Angles","The Saxons","The Britons"],0,"Jutes: south.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q11","Which group settled the east and middle?",["The Jutes","The Angles","The Saxons","The Gaelic"],1,"Angles: east + middle.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q12","Which group settled the west and southwest?",["The Jutes","The Angles","The Saxons","The Gauls"],2,"Saxons: west + southwest.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q13","What happened to Romano-Britons who stayed in England?",["They were made earls of the shires","They became kings of small kingdoms","They were sent back to Rome","They were forced into slavery"],3,"They were forced into slavery.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q14","Which place were fleeing Romano-Britons driven to?",["Cornwall","Sussex","Mercia","East Anglia"],0,"Wealas (Wales), Gloucester and Cornwall.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q15","What does Wealas mean in the lecture?",["The land of the willows","The land of the foreigners","The land of the mountains","The land of the Danes"],1,"The land of the foreigners.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q16","What replaced the tribal system?",["Feudalism","Democracy","Kingship","Municipia"],2,"A new system of governance: kingship.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q17","What shift happened in Saxon loyalty?",["Loyalty to family over lord and king","Loyalty to the Church over the lord","Loyalty to the tribe over the king","Loyalty to lord and king over family"],3,"Saxon kings put loyalty to lord and king before family ties.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q18","What is the Anglo-Saxon hierarchy from top to bottom?",["King, lords, soldiers, workers on the land","King, soldiers, lords, workers on the land","Lords, king, soldiers, workers on the land","King, lords, workers on the land, soldiers"],0,"King → lords (ealdormen) → soldiers → workers on the land.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q19","What new Danish name did the ealdormen eventually receive?",["Baron","Earl","Thane","Sheriff"],1,"“Earl”.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q20","Nowadays, ealdormen are:",["High-ranking nobles of the royal court","Royal soldiers fighting in the fyrd","Elected officials in local government","Church leaders appointed by the king"],2,"Earls are high-ranking nobles; ealdormen are elected local officials.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q21","Which pairing of kingdom and ruler is correct?",["Wessex – King Offa","Mercia – King Alfred","Northumbria – King Alfred","Mercia – King Offa"],3,"Mercia: Offa; Wessex: Alfred.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q22","Which is NOT one of the smaller kingdoms?",["Northumbria","Sussex","Middlesex","Essex"],0,"Northumbria is one of the three main kingdoms.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q23","Why were the kingdoms in constant conflict?",["To convert the pagans","To expand their territories","To collect more tribute","To defeat the Romans"],1,"They hoped to expand their territories.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q24","What is a shire?",["A manor house","A village market","A county","A royal council"],2,"A shire is a county: a territorial division within a country.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q25","What did “shire-reeve” later become?",["Earl","Lord of the manor","Ealdorman","Sheriff"],3,"It was shortened to sheriff.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q26","Who was the sheriff?",["The king’s local administrator","The lord of the manor house","The head of the king’s council","A Viking chief of the shire"],0,"The king’s local administrator.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q27","Which was NOT a use of the manor house?",["Gathering and paying taxes","Training sailors for raids","Upholding justice","Recruiting soldiers"],1,"Manors were for taxes, justice, defense, land distribution and recruitment.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q28","Who took on the responsibilities of the manor?",["The sheriff of the shire","The earl of the region","The lord of the manor","The king in his court"],2,"The lord of the manor.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q29","By when did the Witan become formal?",["The 8th century","The 11th century","The 5th century","The 10th century"],3,"By the 10th century.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q30","The informal Witan grew out of:",["Senior warriors and churchmen","The king and his closest sons","Villagers and farmers of the shire","Sheriffs and earls of the realm"],0,"Groups of senior warriors and churchmen.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q31","Which power did the Witan have?",["Collecting harbor tolls","Choosing kings","Building burghs","Naming shires"],1,"It could issue laws, choose kings and agree to the king’s laws.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q32","What did open-field systems lead to?",["Less food and private land ownership","Fewer crops and larger royal manors","More food and collective land ownership","More forests and smaller private farms"],2,"Increased food production and collective ownership.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q33","How was open-field land divided by use?",["Wheat fields, barley fields, oat fields","Forest land, river land, hill land","Lords’ land, church land, village land","Spring crops, autumn crops, animal land"],3,"Spring crops, autumn crops and land for animals.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q34","Why was deforestation practiced?",["To expand agricultural land","To build Viking-style longships","To open new trade roads","To weaken the Celtic tribes"],0,"To expand agricultural land.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q35","The days of the week were named after:",["Roman emperors","Germanic gods","Celtic druids","Viking kings"],1,"Germanic gods.","The Anglo-Saxons (430–853 AD)"),
      q("civ-anglosaxons-q36","Romano-Britons who refused paganism were:",["Assimilated into Anglo-Saxon society","Made earls over small shires","Forced to migrate north and west","Sent to slavery in Rome itself"],2,"Resisters migrated to the northern and western regions.","The Anglo-Saxons (430–853 AD)")
    ],
    'civ-vikings':[
      q("civ-vikings-q01","What did “Viking” probably mean?",["Pirates or people of the sea inlets","Farmers of the northern coastlands","Warriors of the northern forests","Sons of the royal Danish kings"],0,"Pirates / people of the sea inlets.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q02","Where did the Vikings come from?",["Germany and mostly Denmark","Denmark and mostly Norway","Norway and mostly Sweden","France and mostly Normandy"],1,"Denmark and mostly Norway.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q03","Why were they called Danes of the sea?",["They lived on islands","They only attacked Denmark","They were mostly Danish","They fought Danes at sea"],2,"Because they were mostly Danish.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q04","How were the Vikings compared with earlier raiders?",["More chaotic","Weaker","Less numerous","Less chaotic"],3,"They were less chaotic.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q05","Why did the Vikings target Britain?",["They just saw it as a means of food","They wanted its wealth and gold","They wanted revenge on the Saxons","They wanted to spread their religion"],0,"No specific motive; just food.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q06","What attracted the Vikings?",["Britain’s climate","Britain’s wealth","Britain’s religion","Britain’s weakness at sea"],1,"Britain’s wealth tempted them.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q07","What did Step 1 of the Viking invasion consist of?",["Occupying London","Paying the Danegeld","Coastal raids","Signing a treaty"],2,"Raids along the east, west and north coasts.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q08","Which targets did the Viking raids burn?",["Castles and wooden forts","Harbors and merchant ships","Markets and village farms","Churches and monasteries"],3,"Churches and monasteries.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q09","When did the Vikings raid London?",["842 CE","865 CE","878 CE","886 CE"],0,"London was raided in 842 CE.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q10","When was Britain actually invaded?",["842 CE","865 CE","875 CE","878 CE"],1,"865 CE.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q11","What made the Vikings move from raiding to invading?",["The Roman governors had invited them to settle","The Witan had asked them for military help","The quarrelling Anglo-Saxons couldn’t keep them out","King Alfred had allowed them to cross the sea"],2,"Once it was clear the Anglo-Saxons couldn’t keep them out.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q12","What two reasons explain the Vikings’ success?",["Gold and horses from the Normans","Castles and legions from the Romans","Roman help and Celtic support in battle","A great army and Anglo-Saxon disunity"],3,"The Vikings’ great army and the Anglo-Saxons’ disunity.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q13","Which kingdom did the Danes NOT capture before 875?",["Wessex","East Anglia","Mercia","Northumbria"],0,"They captured East Anglia, Mercia and Northumbria.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q14","Where did the Vikings mainly settle?",["The south and west","The north and east","The middle only","The southwest"],1,"Mainly the north and east.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q15","Alfred the Great was king of:",["Mercia","Northumbria","Wessex","East Anglia"],2,"Wessex.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q16","Why was Alfred recognized as king?",["He was the eldest son of the old king","He was chosen by the Church at Winchester","He was a Norman noble loyal to Edward","He was strong enough to defeat the Vikings"],3,"He was strong enough to defeat the Vikings.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q17","When did Alfred win his decisive battle?",["878 CE","842 CE","886 CE","937 CE"],0,"878 CE, after a series of defeats.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q18","How many years after the battle did Alfred recapture London?",["4","8","12","20"],1,"878 → 886 CE.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q19","What did Alfred organize to defend Britain?",["A mounted cavalry","A tax collection system","A fleet of boats","A national council"],2,"A fleet of boats.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q20","What did Alfred’s treaty do?",["Made Alfred the king over all the Danish settlers","Paid the Vikings in gold to leave the whole country","Gave all of Wessex over to the Danish army","Divided the country between Vikings and Anglo-Saxons"],3,"The Vikings held the north and east.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q21","What were burghs?",["Walled settlements against raids","Viking longships used for raiding","Royal tax collectors in each shire","Church schools run by monks"],0,"Walled settlements that later became market places.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q22","What did burghs later become?",["Monasteries","Market places","Royal courts","Military camps"],1,"Market places.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q23","Athelstan succeeded Alfred and died in:",["878 CE","937 CE","924 CE","1035"],2,"He succeeded Alfred in 924 CE.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q24","Athelstan defeated the Danes at:",["Stamford Bridge","Hastings","Wessex","Brunanburh"],3,"The battle of Brunanburh.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q25","Athelstan became the first king to rule over Britain in:",["937 CE","924 CE","886 CE","1066"],0,"937 CE.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q26","Why did the Vikings resume attacks under Edward?",["He was childless","He was weak","He was Norman","He paid them"],1,"Edward’s weakness.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q27","Which king came up with the Danegeld?",["King Edward","King Cnut","Ethelred II","King Alfred"],2,"Ethelred II.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q28","What was the Danegeld?",["A tax charged on every Viking ship","A law code written by Danish kings","A reward given to loyal Danish earls","Money paid to the Vikings to stay away"],3,"Danish gold paid to avoid fighting.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q29","Where did the money for the Danegeld come from?",["Taxing the villagers","Taxing the nobles","Church treasure","Raiding Normandy"],0,"From taxing the villagers.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q30","Which is a PRO of the Danegeld?",["It stopped all Viking attacks forever","It began a tax system financing the army","It made villagers richer","It ended the Witan"],1,"Pros: effective; began a taxing system that financed the army.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q31","Which is a CON of the Danegeld?",["It weakened the king’s Witan council","It destroyed the walled burghs","It financed the Danish troops","It closed churches and monasteries"],2,"Cons: riots, and it financed the Danish troops.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q32","Why did villagers riot against the Danegeld?",["The tax was imposed on everyone","The tax was paid in grain","The Vikings kept raiding","The tax was imposed only on them"],3,"It was imposed only on them and caused financial difficulty.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q33","Cnut was:",["A Danish (Viking) leader","A Norman duke from France","A Saxon earl of Wessex","The grandson of Alfred"],0,"Cnut was a Danish leader.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q34","What did the Witan demand from Cnut?",["Paying the Danegeld every single year","Stopping raids and land confiscation","Building burghs along the whole coast","Converting every Dane to Christianity"],1,"Their condition was stopping the raids and the confiscation of land.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q35","What did Cnut gain from the agreement?",["The throne of Normandy and Norman support","The Danegeld paid yearly by the villagers","Recognition as king and the Witan’s support","A Norman army and ships from Rouen"],2,"Recognition as king and support of the Witan.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q36","Why did the Witan agree to support Cnut?",["They deeply admired the Danish way of life","They were forced to obey by King Alfred","They wanted a Norman duke to rule them","They and everyone else feared disorder"],3,"They feared disorder.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q37","How many realms did Cnut hold?",["Three: Norway, Denmark, England","Two: Denmark and England only","Four: including Normandy and Wessex","One: England alone, under Danish law"],0,"Norway, Denmark and England.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q38","How did Cnut manage England?",["Through shires ruled by Danish sheriffs","Through earldoms ruled by Anglo-Saxon earls","Through manors ruled by Norman lords","Through burghs ruled by Viking warlords"],1,"He delegated power to locals through earldoms.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q39","When did Cnut die?",["1040","1066","1035","1086"],2,"1035; Danish authority ended with him.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q40","What interested Edward the Confessor more than kingship?",["The army","Trade","Hunting","The church"],3,"He was more interested in the church.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q41","What did Edward the Confessor build?",["A church in every village and Westminster Abbey","A burgh in every shire and a royal palace","A castle on every border and a navy","A fleet of ships and a Danish fortress"],0,"A church in every village, and Westminster Abbey.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q42","Why was Edward’s succession a problem?",["He had many sons who quarrelled","He died childless in 1066","He was a Dane by birth","He was only a young child"],1,"He died in 1066 without an obvious heir.","The Viking Invasion of Britain and the Question of Kingship (853–1040)"),
      q("civ-vikings-q43","Why was Westminster Abbey a Norman building?",["Edward ordered Normans to design it for him","Cnut had ordered it built by Norman masons","Edward spent most of his life in Normandy","William paid for it before his invasion"],2,"He spent his life in Normandy; his mother was Norman.","The Viking Invasion of Britain and the Question of Kingship (853–1040)")
    ],
    'civ-norman':[
      q("civ-norman-q01","Who were the Normans?",["Roman settlers who stayed on in northern France","Descendants of Vikings who settled in northern France","Anglo-Saxon exiles who fled to northern France","Celtic tribesmen from Brittany who raided England"],1,"Children and grandchildren of Vikings in northern France.","The Norman Invasion of Britain and the Succession Issue (1040–1066)"),
      q("civ-norman-q02","Which language did the Normans adopt?",["Danish","Latin","French","Old English"],2,"They became French in their language.","The Norman Invasion of Britain and the Succession Issue (1040–1066)"),
      q("civ-norman-q03","Which religion did the Normans follow?",["Paganism","Druidism","Roman gods","Christianity"],3,"Christian in religion.","The Norman Invasion of Britain and the Succession Issue (1040–1066)"),
      q("civ-norman-q04","What were the Normans still known for?",["Their fighting skills","Their trade","Their shipbuilding","Their learning"],0,"Their fighting skills.","The Norman Invasion of Britain and the Succession Issue (1040–1066)"),
      q("civ-norman-q05","When did Cnut’s son die?",["1035","1040","1066","1070"],1,"Shortly after Cnut’s death in 1035: 1040.","The Norman Invasion of Britain and the Succession Issue (1040–1066)"),
      q("civ-norman-q06","What followed the loss of the Viking kings?",["Peace, order and a strong economy","A Roman return and new legions","Uncertainty, deaths and confusion","A Celtic revival across Britain"],2,"An era of uncertainty, deaths and confusion.","The Norman Invasion of Britain and the Succession Issue (1040–1066)"),
      q("civ-norman-q07","Who resolved the issue by ascending the throne?",["Harold of Godwinson","William of Normandy","Athelstan","Edward the Confessor"],3,"Edward the Confessor.","The Norman Invasion of Britain and the Succession Issue (1040–1066)"),
      q("civ-norman-q08","Why did the Witan accept Edward as king?",["They feared chaos","He was popular with soldiers","He was a Dane","He had a son"],0,"They feared chaos.","The Norman Invasion of Britain and the Succession Issue (1040–1066)"),
      q("civ-norman-q09","What was the problem with King Edward?",["He was weak","He was childless","He was Danish","He was pagan"],1,"He was childless, so others lined up for the throne.","The Norman Invasion of Britain and the Succession Issue (1040–1066)"),
      q("civ-norman-q10","Which of these was NOT a main claimant to the throne?",["Harold of Godwinson","William, Duke of Normandy","Cnut","Harold of Hadrada"],2,"The three were Godwinson, William and Hadrada.","The Norman Invasion of Britain and the Succession Issue (1040–1066)"),
      q("civ-norman-q11","Harold of Godwinson came from the earldom of:",["Mercia","Normandy","Northumbria","Wessex"],3,"Wessex.","The Norman Invasion of Britain and the Succession Issue (1040–1066)"),
      q("civ-norman-q12","Harold of Hadrada was king of:",["Norway","Denmark","Normandy","Wessex"],0,"Norway.","The Norman Invasion of Britain and the Succession Issue (1040–1066)"),
      q("civ-norman-q13","What supported Harold of Godwinson’s claim?",["Royal blood through his mother’s line","The Witan’s support and a powerful family","A written promise from King Edward","A Danish army sailing from Norway"],1,"No royal blood, but the Witan’s support.","The Norman Invasion of Britain and the Succession Issue (1040–1066)"),
      q("civ-norman-q14","What did Harold of Godwinson prove?",["His royal blood and ancestry","His wealth in Wessex","His ability and bravery","His loyalty to Normandy"],2,"He had proven his ability and bravery.","The Norman Invasion of Britain and the Succession Issue (1040–1066)"),
      q("civ-norman-q15","How did William claim a link to Edward?",["As his brother","As his son","As his uncle","As his cousin"],3,"He claimed to be Edward’s cousin.","The Norman Invasion of Britain and the Succession Issue (1040–1066)"),
      q("civ-norman-q16","What else did William claim?",["Edward promised him the throne","The Witan had chosen him as king","Cnut had named him as his heir","He already ruled all of Wessex"],0,"Edward promised him the throne.","The Norman Invasion of Britain and the Succession Issue (1040–1066)"),
      q("civ-norman-q17","When did Harold promise William not to take the throne?",["1066","1064","1040","1070"],1,"On his visit to William in 1064.","The Norman Invasion of Britain and the Succession Issue (1040–1066)"),
      q("civ-norman-q18","How did Harold answer William’s claim?",["He denied that Edward had ever promised","He admitted it and agreed to step aside","He said he was forced, so not tied to it","He offered William gold to withdraw"],2,"He said it was made unwillingly.","The Norman Invasion of Britain and the Succession Issue (1040–1066)"),
      q("civ-norman-q19","What did Harold of Hadrada rely on?",["The Witan’s support","Norman knights","A royal promise","The Danes’ support"],3,"He was king and had the Danes’ support.","The Norman Invasion of Britain and the Succession Issue (1040–1066)"),
      q("civ-norman-q20","In 1066 Harold was met by how many dangers?",["Two","One","Three","Four"],0,"Hadrada in the north and William in the south.","The Norman Invasion of Britain and the Succession Issue (1040–1066)"),
      q("civ-norman-q21","Where did Harold defeat Hadrada?",["Sussex coast (Hastings)","Yorkshire (Stamford Bridge)","Northumbria (Brunanburh)","Wessex (Winchester)"],1,"Stamford Bridge in Yorkshire.","The Norman Invasion of Britain and the Succession Issue (1040–1066)"),
      q("civ-norman-q22","What happened to Harold against William?",["He won and was crowned","He fled to Norway","He lost and was killed","He made peace"],2,"He lost and was killed.","The Norman Invasion of Britain and the Succession Issue (1040–1066)"),
      q("civ-norman-q23","Which was NOT a factor in Harold’s defeat?",["The attack was sudden","He didn’t wait for the whole fyrd","Normans were better armed","His army was fresh and rested"],3,"His men were tired.","The Norman Invasion of Britain and the Succession Issue (1040–1066)"),
      q("civ-norman-q24","What was the Anglo-Saxon army called?",["The fyrd","The Witan","The legion","The earldom"],0,"The fyrd.","The Norman Invasion of Britain and the Succession Issue (1040–1066)"),
      q("civ-norman-q25","Why did Harold think he could beat William?",["William had no horses","William’s army was small","William was ill","His army was larger"],1,"He thought William’s army was small.","The Norman Invasion of Britain and the Succession Issue (1040–1066)"),
      q("civ-norman-q26","What advantages did the Normans have?",["Far more soldiers and many more ships","Castles, archers and large stone forts","Better arms, organisation and horses","Gold, food and the Witan’s support"],2,"Better armed, better organised and mounted.","The Norman Invasion of Britain and the Succession Issue (1040–1066)"),
      q("civ-norman-q27","How did London give in to William?",["After a long siege lasting many months","When Harold’s body was shown to the people","After the Norman fleet sailed up the river","When he began burning villages outside it"],3,"London gave in quickly when he burned villages outside.","The Norman Invasion of Britain and the Succession Issue (1040–1066)"),
      q("civ-norman-q28","Where was William crowned?",["Edward’s Westminster Abbey church","The new cathedral at Hastings","The ducal chapel at Rouen","The great minster at York"],0,"In Edward’s Westminster Abbey church.","The Norman Invasion of Britain and the Succession Issue (1040–1066)"),
      q("civ-norman-q29","On which day was William crowned?",["Easter Sunday","Christmas Day","New Year’s Day","Midsummer"],1,"Christmas Day, 1066.","The Norman Invasion of Britain and the Succession Issue (1040–1066)"),
      q("civ-norman-q30","What new era did the Norman invasion launch?",["Peace and shared prosperity","Trade and growing learning","Brutality and absoluteness","Unity and legal equality"],2,"A new era of brutality and absoluteness.","The Norman Invasion of Britain and the Succession Issue (1040–1066)"),
      q("civ-norman-q31","How long did the Anglo-Saxon rebellion last?",["1 year","10 years","20 years","5 years"],3,"Five years, until 1070.","The Norman Invasion of Britain and the Succession Issue (1040–1066)"),
      q("civ-norman-q32","What did the Norman army do during the rebellion?",["Burned down every village","Built new walled market towns","Paid the rebel leaders in gold","Signed peace treaties with rebels"],0,"It burned every village; the whole north was burned.","The Norman Invasion of Britain and the Succession Issue (1040–1066)")
    ],
    'civ-feudalism':[
      q("civ-feudalism-q01","What is feudalism?",["Kings owned land; priests worked it for prayers","Villagers owned land; lords taxed it for gold","Lords owned land; vassals worked it for protection","Knights owned land; kings rented it for coin"],2,"Lords owned land; vassals worked it in exchange for protection and services.","National Policy and the Succession Issue (1066–)"),
      q("civ-feudalism-q02","Who introduced feudalism?",["Alfred the Great","Cnut","Claudius","King William I"],3,"Once William I was crowned.","National Policy and the Succession Issue (1066–)"),
      q("civ-feudalism-q03","Why did William introduce feudalism?",["To get total submission and fight rebellion","To spread Christianity across the whole country","To end the payment of the Danegeld at last","To build a strong navy against the Danes"],0,"Total submission of the people and fighting rebellion.","National Policy and the Succession Issue (1066–)"),
      q("civ-feudalism-q04","What was feudalism based on?",["Land sold to wealthy Saxon villagers for gold","Confiscated native land given to French nobles","Land shared equally in strips among families","Land rented from the Church for forty days"],1,"Land confiscated from natives and given to supporters.","National Policy and the Succession Issue (1066–)"),
      q("civ-feudalism-q05","What share of farmland went to the Norman nobles?",["One quarter","One fifth","One half","One tenth"],2,"1/2.","National Policy and the Succession Issue (1066–)"),
      q("civ-feudalism-q06","What share went to the church?",["One half","One fifth","One third","One quarter"],3,"1/4, to ensure loyalty.","National Policy and the Succession Issue (1066–)"),
      q("civ-feudalism-q07","What share did William keep for himself?",["One fifth","One half","One quarter","One tenth"],0,"1/5.","National Policy and the Succession Issue (1066–)"),
      q("civ-feudalism-q08","Why did William give land to the church?",["To pay the Danegeld","To ensure loyalty","To build Westminster Abbey","To reward knights"],1,"To ensure loyalty.","National Policy and the Succession Issue (1066–)"),
      q("civ-feudalism-q09","Why were nobles’ lands scattered?",["So farming would be easier on every estate","So taxes would be lower for the poor villagers","So they couldn’t easily gather fighting men to rebel","So villeins could move freely between estates"],2,"Nobles couldn’t quickly rebel.","National Policy and the Succession Issue (1066–)"),
      q("civ-feudalism-q10","Where did William place nobles with land in troublesome areas?",["Around London","In the south coast","Inside castles","Along the borders"],3,"He gave them lands in troublesome borders.","National Policy and the Succession Issue (1066–)"),
      q("civ-feudalism-q11","“Feudalism” comes from which word?",["The French word “feu”","The Latin word “feudum”","The Danish word “feld”","The Celtic word “fyrd”"],0,"The French word feu, used by the Normans.","National Policy and the Succession Issue (1066–)"),
      q("civ-feudalism-q12","What was the basis of feudal society?",["Holding of gold","Holding of land","Holding of ships","Holding of slaves"],1,"The holding of land.","National Policy and the Succession Issue (1066–)"),
      q("civ-feudalism-q13","Who owned all the land under feudalism?",["The barons","The church","The King","The villeins"],2,"All land was owned by the King.","National Policy and the Succession Issue (1066–)"),
      q("civ-feudalism-q14","Those who held land from the King were called:",["Villeins","Earls","Sheriffs","Vassals"],3,"Vassals.","National Policy and the Succession Issue (1066–)"),
      q("civ-feudalism-q15","For how long would nobles serve the King in war?",["Up to forty days","One year","Ten days","Three months"],0,"Up to forty days.","National Policy and the Succession Issue (1066–)"),
      q("civ-feudalism-q16","What is the feudal hierarchy from top to bottom?",["King, knights, barons, villeins","King, barons, knights, villeins","Barons, king, knights, villeins","King, barons, villeins, knights"],1,"King → barons → knights → villeins.","National Policy and the Succession Issue (1066–)"),
      q("civ-feudalism-q17","What did barons give the King?",["Food and services","Support and protection","Money and knights","Land and gold"],2,"Money and knights.","National Policy and the Succession Issue (1066–)"),
      q("civ-feudalism-q18","What did knights give barons?",["Money and knights for the king","Food and services for the manor","Land and gold given as tribute","Support and military protection"],3,"Support and military protection.","National Policy and the Succession Issue (1066–)"),
      q("civ-feudalism-q19","What did villeins give knights?",["Food and services","Money and knights","Support and protection","Land and ships"],0,"Food and services.","National Policy and the Succession Issue (1066–)"),
      q("civ-feudalism-q20","What was the first basic principle of feudalism?",["Every man had land","Every man had a lord","Every man had a king","Every man had a vote"],1,"Every man had a lord.","National Policy and the Succession Issue (1066–)"),
      q("civ-feudalism-q21","What was the second basic principle?",["Every lord had an army","Every lord had a castle","Every lord had a land","Every lord had a church"],2,"Every lord had a land.","National Policy and the Succession Issue (1066–)"),
      q("civ-feudalism-q22","What is homage?",["Paying a yearly tax to the king","A survey of all the land","A harvest festival of the village","Pledging loyalty to a lord"],3,"Pledging loyalty to your lord.","National Policy and the Succession Issue (1066–)"),
      q("civ-feudalism-q23","Who did NOT perform homage?",["The King","Barons","Knights","Villeins"],0,"Each level except the King pledged homage.","National Policy and the Succession Issue (1066–)"),
      q("civ-feudalism-q24","How was homage performed?",["Standing with one hand on the lord’s sword","Kneeling with hands clasped between the lord’s","Bowing low with both hands held at the sides","Kneeling with both hands clasped behind the back"],1,"Kneeling, hands clasped between those of the lord.","National Policy and the Succession Issue (1066–)"),
      q("civ-feudalism-q25","What did a noble’s son need to inherit?",["The Witan’s vote and a written royal charter","The church’s blessing and a yearly donation","The King’s permission and a special payment","A victory in battle and a sworn royal oath"],2,"Permission of the King and a special payment.","National Policy and the Succession Issue (1066–)"),
      q("civ-feudalism-q26","If the heir was a child, the King often:",["Gave the whole estate to the church","Sold the estate to the highest bidder","Divided the estate among the other nobles","Took the estate’s produce until he grew up"],3,"He took the produce until the boy could manage the estate.","National Policy and the Succession Issue (1066–)"),
      q("civ-feudalism-q27","Why did William build forts on villages’ land?",["To watch out for raids and rebel revolt","To collect taxes from the local villages","To house his nobles during the winter","To train his soldiers in sword fighting"],0,"To watch out for raids and rebellion.","National Policy and the Succession Issue (1066–)"),
      q("civ-feudalism-q28","Why did William take all measures to protect himself?",["He was old","He was an outsider","He was childless","He was poor"],1,"He was an outsider.","National Policy and the Succession Issue (1066–)"),
      q("civ-feudalism-q29","In what year did William want to know who owned each piece of land?",["1066","1070","1086","1040"],2,"1086.","National Policy and the Succession Issue (1066–)"),
      q("civ-feudalism-q30","Which was NOT something William wanted to know?",["Who owned each piece of land","How much it was worth","How much he could tax","Who fought at Hastings"],3,"He wanted ownership, worth, production and taxation.","National Policy and the Succession Issue (1066–)"),
      q("civ-feudalism-q31","Which survey question was asked at each settlement?",["How many families, ploughs and sheep","How many churches, castles and horses","How many ships, archers and swords","How many Normans, Saxons and Danes"],0,"How much land, who owned it, how many families, ploughs and sheep.","National Policy and the Succession Issue (1066–)"),
      q("civ-feudalism-q32","What was the survey called?",["The Witan Charter","The Domesday Book","The Danegeld Roll","The Feudal Code"],1,"The Domesday Book.","National Policy and the Succession Issue (1066–)"),
      q("civ-feudalism-q33","Why did people find the survey unpopular?",["It taxed only the poorest of the villagers","It was written in a language they didn’t know","It reminded them of judgement day or “doom”","It forbade them from farming on feast days"],2,"It reminded them of doom on church walls.","National Policy and the Succession Issue (1066–)"),
      q("civ-feudalism-q34","What did William replace in the Witan?",["The Witan’s king with a duke","All sheriffs with Danish earls","The bishops with Norman barons","All ealdormen with French nobles"],3,"He replaced all the Witan ealdormen with French nobles from Normandy.","National Policy and the Succession Issue (1066–)")
    ],
    'ttu-intro':[
      q("ttu-intro-q01","Which subject does this course introduce?",["Academic Writing Skills (AWS)","Applied Linguistics Basics (ALB)","Literary Studies Overview (LSO)","Research Methodology (TTU)"],3,"The course introduces Research Methodology (TTU).","Course Introduction and Objectives"),
      q("ttu-intro-q02","Which students is the course for?",["L1 EFL students","L3 EFL students","Master’s students","Doctoral students"],0,"L1 EFL students.","Course Introduction and Objectives"),
      q("ttu-intro-q03","At which university is the course taught?",["University of Algiers","University of Oran 2","University of Annaba","University of Tlemcen"],1,"The university of Oran 2.","Course Introduction and Objectives"),
      q("ttu-intro-q04","In which department?",["French","Arabic","English","Spanish"],2,"The department of English.","Course Introduction and Objectives"),
      q("ttu-intro-q05","What is the main aim of the course?",["To teach students how to write long novels and plays","To prepare students for careers as translators","To train students in confident public speaking","To familiarise students with methods of academic work"],3,"To familiarise students with distinct methods and techniques of academic work.","Course Introduction and Objectives"),
      q("ttu-intro-q06","Which is an objective of the course?",["To foster learners’ autonomy and engagement","To teach students advanced grammar rules","To improve students’ spoken pronunciation","To train students for teaching careers"],0,"Autonomy and engagement.","Course Introduction and Objectives"),
      q("ttu-intro-q07","Which objective concerns “methodological tools”?",["To help students memorize texts","To equip students to conduct research","To teach students foreign languages","To train students for exams"],1,"To equip the students with powerful methodological tools to conduct research.","Course Introduction and Objectives"),
      q("ttu-intro-q08","Which skill does the course help learners hone?",["Rote memorization","Calligraphy skills","Critical thinking","Typing speed"],2,"To help learners hone critical thinking skills.","Course Introduction and Objectives"),
      q("ttu-intro-q09","How many general objectives are listed?",["Two","Four","Five","Three"],3,"Autonomy and engagement, methodological tools, critical thinking.","Course Introduction and Objectives"),
      q("ttu-intro-q10","Which is NOT among the objectives listed?",["To improve oral fluency","To foster autonomy","To provide methodological tools","To hone critical thinking"],0,"Oral fluency is not listed.","Course Introduction and Objectives"),
      q("ttu-intro-q11","“Hone” critical thinking means to:",["Forget it","Sharpen it","Avoid it","Replace it"],1,"To sharpen or improve.","Course Introduction and Objectives"),
      q("ttu-intro-q12","Which course name is abbreviated “TTU” in this lecture?",["Text Translation","Teaching Techniques","Research Methodology","Thesis Training"],2,"The course is Research Methodology (TTU).","Course Introduction and Objectives"),
      q("ttu-intro-q13","“Methods and techniques of academic work” are what the course wants students to be:",["Exempt from","Tested on only","Unaware of","Familiar with"],3,"Familiarised with.","Course Introduction and Objectives"),
      q("ttu-intro-q14","Which describes the course’s approach to learners?",["Fostering autonomy and engagement","Dictating every step of study","Limiting independent work","Avoiding research projects"],0,"Autonomy and engagement.","Course Introduction and Objectives"),
      q("ttu-intro-q15","The course is taught in which academic level?",["Second year (L2)","First year (L1)","Third year (L3)","Master 1"],1,"L1.","Course Introduction and Objectives")
    ],
    'ttu-prerequisites':[
      q("ttu-prerequisites-q01","How many required prerequisites are listed?",["Three","Two","Four","Five"],0,"Working method, basic notions, extracting information.","Prerequisites"),
      q("ttu-prerequisites-q02","Which definition is required as a prerequisite?",["“A research hypothesis” or “a variable”","“A working method” or “a learning technique”","“A literature review” or “a bibliography”","“A citation style” or “a footnote”"],1,"Definition of a working method or a learning technique.","Prerequisites"),
      q("ttu-prerequisites-q03","Which is a required basic notion?",["Hypothesis","Citation","Research","Bibliography"],2,"Research, report, summary, analysis.","Prerequisites"),
      q("ttu-prerequisites-q04","Which is another required basic notion?",["Footnote","Thesis","Plagiarism","Summary"],3,"Research, report, summary, analysis and others.","Prerequisites"),
      q("ttu-prerequisites-q05","Which is another basic notion in the list?",["Analysis","Abstract","Appendix","Interview"],0,"Analysis.","Prerequisites"),
      q("ttu-prerequisites-q06","Which is another basic notion in the list?",["Questionnaire","Report","Survey","Sample"],1,"Report.","Prerequisites"),
      q("ttu-prerequisites-q07","Which skill is required from a document?",["Translation of the whole text","Memorization of the whole text","Extraction of useful information","Copying of the whole text"],2,"Extraction of useful information from a document.","Prerequisites"),
      q("ttu-prerequisites-q08","Extraction of information is done from:",["A speech only","A video only","A song","A document"],3,"From a document.","Prerequisites"),
      q("ttu-prerequisites-q09","A “learning technique” is closely related to which term?",["Working method","Research report","Summary notes","Analysis grid"],0,"Definition of “a working method” or “a learning technique”.","Prerequisites"),
      q("ttu-prerequisites-q10","Which is NOT a listed prerequisite?",["Definition of a working method","Writing a full dissertation","Basic notions such as research","Extracting useful information"],1,"A dissertation is not listed.","Prerequisites"),
      q("ttu-prerequisites-q11","Which statement about prerequisites is correct?",["They are advanced topics taught after the course","They are optional readings with no real value","They are basics students need before the course","They are exam questions given at the end"],2,"They are required knowledge.","Prerequisites"),
      q("ttu-prerequisites-q12","Which basic notions are named in the lecture?",["Survey, sample, variable, graph","Essay, poem, novel, play","Memo, letter, email, agenda","Research, report, summary, analysis"],3,"Research, report, summary, analysis and others.","Prerequisites"),
      q("ttu-prerequisites-q13","“Others” in the list of basic notions means:",["More basic notions exist too","No other notions matter here","Only four notions exist in total","The list is complete and closed"],0,"The list continues beyond the four named.","Prerequisites"),
      q("ttu-prerequisites-q14","What is the first listed prerequisite about?",["A practical skill","A definition","A final exam","A research tool"],1,"Definition of a working method or learning technique.","Prerequisites"),
      q("ttu-prerequisites-q15","What is the third listed prerequisite about?",["Writing a summary of a document","Defining the notion of research","Extracting information from a document","Learning a new working method"],2,"Extraction of useful information from a document.","Prerequisites")
    ],
    'ttu-research':[
      q("ttu-research-q01","Research is an activity that leads researchers to find:",["Old facts within a single branch of study","New facts and ideas in any branch of knowledge","Opinions that need no evidence at all","Entertainment and pleasure for general readers"],1,"It leads to new facts and ideas in any branch of knowledge.","What Is Research?"),
      q("ttu-research-q02","Research is described as a movement from:",["The unknown to the unknown, never back","The past to the future, never back","The known to the unknown and vice versa","Theory to opinion and then to rumor"],2,"From the known to the unknown and vice versa.","What Is Research?"),
      q("ttu-research-q03","Research is a scientific investigation using:",["Personal opinions","Random guesses","Rumors","Scientific methods"],3,"A scientific investigation of a concern using scientific methods.","What Is Research?"),
      q("ttu-research-q04","The word “research” is derived from which language?",["Middle French","Latin","Old English","Greek"],0,"From the Middle French word “recherche”.","What Is Research?"),
      q("ttu-research-q05","Which is the original French word?",["Rechercher","Recherche","Reconnaitre","Recherché"],1,"“Recherche”.","What Is Research?"),
      q("ttu-research-q06","“Recherche” means:",["To write carefully","To count precisely","To go about seeking","To copy faithfully"],2,"“To go about seeking”, “to search closely”, “to search again”.","What Is Research?"),
      q("ttu-research-q07","Which is NOT a meaning of “recherche” in the lecture?",["To go about seeking","To search closely","To search again","To write again"],3,"The three meanings are seeking, searching closely, searching again.","What Is Research?"),
      q("ttu-research-q08","In English, “research” came to include:",["Systematic and methodical inquiry and exploration","Casual reading and storytelling for pleasure only","Quick guessing and the sharing of opinions","Creative writing and imaginative exploration"],0,"Systematic inquiry to gain new knowledge, insights or understanding.","What Is Research?"),
      q("ttu-research-q09","In common sense, research is:",["A random and casual search for any facts at all","An organized, systematic way of finding answers","An informal conversation among close friends","A short summary of several textbooks"],1,"An organized and systematic way of finding answers to questions.","What Is Research?"),
      q("ttu-research-q10","In an academic context, research involves:",["Copying existing work from earlier studies word for word","Writing personal opinions about different topics","Collecting and analyzing data and reaching conclusions","Reading many books without drawing conclusions"],2,"Collecting and analyzing data, studying literature, experiments, reaching conclusions.","What Is Research?"),
      q("ttu-research-q11","According to Creswell (2008), research is:",["An art of scientific investigation and inquiry","An attitude of inquiry and a frame of mind","An original contribution to existing knowledge","A systematic investigation to establish facts"],3,"Creswell (2008).","What Is Research?"),
      q("ttu-research-q12","Who declared “research is an art of scientific investigation”?",["Kara (2012)","Creswell (2008)","Kothari (2004)","Rusk"],0,"Kara, H. (2012).","What Is Research?"),
      q("ttu-research-q13","Which scholar calls research “an endeavour to discover, develop and verify knowledge”?",["Kothari (2004)","Francis Rummel","Creswell (2008)","John W. Best"],1,"Francis Rummel.","What Is Research?"),
      q("ttu-research-q14","Which scholar calls research “an original contribution to the existing stock of knowledge”?",["Creswell (2008)","Best","Kothari (2004)","Robinson"],2,"Kothari (2004).","What Is Research?"),
      q("ttu-research-q15","Which scholar calls research “a point of view, an attitude of inquiry”?",["Best","Kara","Rummel","Rusk"],3,"Rusk.","What Is Research?"),
      q("ttu-research-q16","Which scholar speaks of “the manipulation of things, concepts or symbols”?",["Robinson","Rusk","Best","Kothari"],0,"Robinson.","What Is Research?"),
      q("ttu-research-q17","Which scholar calls research a “more formal, systematic, intensive process”?",["Francis Rummel","John W. Best","Kara (2012)","Kothari (2004)"],1,"John W. Best.","What Is Research?"),
      q("ttu-research-q18","Which statement sums up research according to the lecture?",["A subjective opinion shared among many experts","A quick summary of the existing textbooks","An organized, objective study to gain new knowledge","A personal story told by experts about their lives"],2,"Research is an organized and objective attempt to study a problem for the purpose of gaining new knowledge.","What Is Research?"),
      q("ttu-research-q19","Rummel says research is an intellectual process that has developed over:",["Dozens of years","A single decade","A few months","Hundreds of years"],3,"It has developed over hundreds of years.","What Is Research?"),
      q("ttu-research-q20","Rummel says research is always searching for:",["Truth","Wealth","Fame","Power"],0,"Always searching for truth.","What Is Research?")
    ],
    'ttu-academic':[
      q("ttu-academic-q01","Scientific research is “a set of systematic procedures” aimed at:",["Entertaining the general readers","Copying the results of earlier studies","Solving a scientific problem","Avoiding every problem in society"],2,"The ultimate goal is to solve the problem.","Scientific and Academic Research"),
      q("ttu-academic-q02","What is the priority of scientific research?",["The profit of companies","The fame of scientists","The control of nature","The growth of society"],3,"The growth of society.","Scientific and Academic Research"),
      q("ttu-academic-q03","What is the major aim of scientific research?",["To offer creative solutions others have not touched on","To repeat older solutions that other people already offered","To avoid new ideas that seem too risky for society","To criticize past scientists and the work they published"],0,"Creative solutions to issues that arise in people’s lives.","Scientific and Academic Research"),
      q("ttu-academic-q04","Which is a product of constructive scientific research?",["Poems","Hospitals","Novels","Folktales"],1,"High bridges, highways, airports and hospitals.","Scientific and Academic Research"),
      q("ttu-academic-q05","Which is NOT given as a product of scientific research?",["Highways","Airports","Novels","High bridges"],2,"Novels are not listed.","Scientific and Academic Research"),
      q("ttu-academic-q06","Scientific research allows individuals to:",["Avoid problems and ignore solutions","Memorize facts and repeat old ideas","Reject theories and copy old results","Recognize problems and invent solutions"],3,"Recognize problems, invent solutions, and come up with new ideas.","Scientific and Academic Research"),
      q("ttu-academic-q07","Scientific research uses:",["Models, theories and data collections","Rumors, myths and popular opinions","Legends, stories and personal guesses","Luck, intuition and random choices"],0,"Scientific models, theories and data collections.","Scientific and Academic Research"),
      q("ttu-academic-q08","Which is a way scientific research can be executed?",["Poetry readings, stage plays and storytelling","Experiments, case studies, or a focus group","Street polls, gossip and public rumors","Sermons, speeches and religious meetings"],1,"Experiments, case studies or focus groups.","Scientific and Academic Research"),
      q("ttu-academic-q09","What is the purpose of scientific research?",["To narrow human knowledge","To preserve old traditions","To broaden human knowledge","To entertain society"],2,"To broaden human knowledge.","Scientific and Academic Research"),
      q("ttu-academic-q10","Which domain does scientific research further develop?",["Fashion","Cooking","Tourism","Medicine"],3,"Medicine, biology, chemistry, psychology, etc.","Scientific and Academic Research"),
      q("ttu-academic-q11","Thanks to scientific research, some observations and theories become:",["Practical learning and established facts","Rumors and widely repeated popular myths","Opinions and completely unverified guesses","Fiction and imaginary tales for readers"],0,"They can be transformed into practical learning and established facts.","Scientific and Academic Research"),
      q("ttu-academic-q12","What is the purpose of a university, as stated?",["To grant diplomas and certificates only","To discover new knowledge and insights","To entertain students and their families","To preserve old customs and traditions"],1,"The purpose of university is to discover new knowledge and insights.","Scientific and Academic Research"),
      q("ttu-academic-q13","Academic research is often conducted within:",["Private homes of wealthy local families","Shopping centers and local markets","Universities and research institutions","Government prisons and army camps"],2,"Universities, research institutions or other academic settings.","Scientific and Academic Research"),
      q("ttu-academic-q14","Academic research may be funded by:",["Students’ families and their close relatives","Newspapers and local television stations","Tourists and international visiting travelers","Government agencies and private foundations"],3,"Government agencies, private foundations or other supporting organizations.","Scientific and Academic Research"),
      q("ttu-academic-q15","Academic research is typically subject to:",["Peer review","Public voting","Street surveys","Advertising"],0,"A rigorous process of peer review for validity and reliability.","Scientific and Academic Research"),
      q("ttu-academic-q16","Which methods may academic research use?",["Novels, poems, short stories and plays","Surveys, experiments and observational studies","Rumors, opinions, gossip and public debates","Speeches, sermons, interviews and lectures"],1,"Surveys, experiments, observational studies.","Scientific and Academic Research"),
      q("ttu-academic-q17","Academic research results are communicated through:",["Social media posts and short online videos","Radio advertisements and roadside signs","Journals, books and conference proceedings","Posters, leaflets and shop window notices"],2,"Scholarly publications.","Scientific and Academic Research"),
      q("ttu-academic-q18","Why is academic research called a “catch-all term”?",["It excludes all universities and schools","It always uses one single method only","It has no purpose beyond making money","It can be done at or under an institution"],3,"It is not necessarily distinct from research in other milieux.","Scientific and Academic Research"),
      q("ttu-academic-q19","What skills does academic research train students in?",["Critical thinking and analytical skills","Memorization and exact copying skills","Typing and technical drawing skills","Public speaking and stage acting skills"],0,"It fosters critical thinking and analytical skills.","Scientific and Academic Research")
    ],
    'ttu-aims':[
      q("ttu-aims-q01","What is the purpose of research?",["To confirm the popular opinions of society","To avoid investigating difficult problems","To repeat the earlier studies of others","To find out hidden facts about a phenomenon"],3,"The purpose is to find out the hidden facts.","Aims and Characteristics of Research"),
      q("ttu-aims-q02","What is the first and foremost objective of any study?",["To understand an issue","To create new ideas","To enhance the quality","To find causes"],0,"Comprehend, analyze and explore a concern.","Aims and Characteristics of Research"),
      q("ttu-aims-q03","Which objective studies variables involved in a study?",["To understand and explore an issue or concern","To identify the cause and effect relationship","To create new ideas and new concepts","To enhance the quality of the work"],1,"Cause and effect between variables.","Aims and Characteristics of Research"),
      q("ttu-aims-q04","Which objective adds knowledge to the state of the art?",["To enhance the quality","To understand an issue","To create new ideas","To identify cause and effect"],2,"Research invokes new concepts, theories and ideas.","Aims and Characteristics of Research"),
      q("ttu-aims-q05","Which objective is achieved through systematic, detailed, critical investigation?",["To understand an issue","To create new ideas","To identify cause and effect","To enhance the quality"],3,"To enhance the quality.","Aims and Characteristics of Research"),
      q("ttu-aims-q06","How many objectives of research are listed?",["Four","Three","Five","Six"],0,"Understand, cause and effect, new ideas, enhance quality.","Aims and Characteristics of Research"),
      q("ttu-aims-q07","“Systematic” research means:",["Random steps","Well-defined, linked steps","Unplanned steps","Steps based on opinion"],1,"Each step is linked with another in an orderly sequence.","Aims and Characteristics of Research"),
      q("ttu-aims-q08","“Logical” research is guided by:",["Personal feelings and emotions","Popular opinion in society","Rules of logical reasoning","Random choices and luck"],2,"Logical reasoning, inductive and deductive.","Aims and Characteristics of Research"),
      q("ttu-aims-q09","Logical research includes which methods?",["Poetic and dramatic","Informal and casual","Historical and mythical","Inductive and deductive"],3,"Both inductive and deductive methods.","Aims and Characteristics of Research"),
      q("ttu-aims-q10","“Empirical” research accepts only:",["What is verified by observation or experience","What the researcher personally feels is true","What the majority of people strongly believe","What is already written in old textbooks"],0,"Verified by direct experience or observation.","Aims and Characteristics of Research"),
      q("ttu-aims-q11","“Objective” means:",["Based on personal experiences","Faithful to facts and free from bias","Based on value judgements","Based on preconceived notions"],1,"Impartial; not influenced by personal experiences.","Aims and Characteristics of Research"),
      q("ttu-aims-q12","What is bias?",["A fair and balanced comparison of all the facts","A systematic and well-organized procedure for study","An unfair tendency to prefer one thing or group","A reliable and consistent research result overall"],2,"Bias is an unfair tendency to prefer one over another.","Aims and Characteristics of Research"),
      q("ttu-aims-q13","Research “directed towards the solution of the problem” means it:",["Avoids specific questions whenever possible","Only describes the problem without solving","Ignores the problem and studies something else","Always seeks a solution to specific queries"],3,"It examines each aspect and tries to find solutions.","Aims and Characteristics of Research"),
      q("ttu-aims-q14","“Valid” research yields:",["Acceptable and reliable data","Biased and unverified data","Random and unplanned data","Incomplete and missing data"],0,"Valid: appropriate instruments and conditions.","Aims and Characteristics of Research"),
      q("ttu-aims-q15","“Reliable” concerns:",["How quickly the study can be completed","How consistent and stable the results are","How cheaply the study can be carried out","How popular the study is with readers"],1,"Reliability is the degree of consistency of a measure.","Aims and Characteristics of Research"),
      q("ttu-aims-q16","How many characteristics of research are listed?",["Five","Six","Seven","Eight"],2,"Systematic, logical, empirical, objective, directed, valid, reliable.","Aims and Characteristics of Research"),
      q("ttu-aims-q17","Which is NOT a listed characteristic?",["Systematic","Logical","Empirical","Entertaining"],3,"Entertaining is not a characteristic.","Aims and Characteristics of Research"),
      q("ttu-aims-q18","Bad research is often:",["Fraudulent and based on personal opinion","Based on data and solid factual evidence","Clear, purposeful and very well detailed","Systematic and fully objective in method"],0,"Bad research is biased and subjective.","Aims and Characteristics of Research"),
      q("ttu-aims-q19","Which result can bad research lead to?",["Reliable and well-supported recommendations","Plagiarised work and misguided decisions","Valid and trustworthy conclusions","Improved quality of the studied topic"],1,"It can lead to plagiarism, misrepresented data and misguided decisions.","Aims and Characteristics of Research"),
      q("ttu-aims-q20","Why does bad research end with erroneous conclusions?",["It answers all of the research questions","It uses far too many available resources","It fails to answer the research questions","It is far too objective and systematic"],2,"It fails to answer the research question(s).","Aims and Characteristics of Research"),
      q("ttu-aims-q21","Good research is based on:",["Personal opinion","Rumor","Imagination","Data and evidence"],3,"Good research is based on data and evidence.","Aims and Characteristics of Research"),
      q("ttu-aims-q22","Good research starts with:",["A broad inquiry and finishes with useful recommendations","A narrow guess and finishes with personal opinions","Recommendations and ends with a broad general inquiry","A final conclusion and ends with a fresh new question"],0,"It starts broad and ends with useful recommendations.","Aims and Characteristics of Research")
    ],
    'ttu-types':[
      q("ttu-types-q01","Research is the process of arriving at:",["A dependable solution to a problem","A personal opinion about a topic","A summary of several old books","A list of facts without analysis"],0,"Through planned gathering, analysis and interpretation of data.","Types of Research"),
      q("ttu-types-q02","Research is described as a systematic and:",["Random process","Replicable process","Personal process","Emotional process"],1,"Systematic and replicable.","Types of Research"),
      q("ttu-types-q03","A well-designed research method is used to gather data and then:",["Keep the findings private from readers","Replace the data with personal opinions","Analyse the findings and disseminate results","Skip analysis and write conclusions"],2,"It employs a well-designed method, analyses the findings and disseminates the results.","Types of Research"),
      q("ttu-types-q04","Descriptive research describes the features of:",["Only numbers collected from very large samples","Only the past events of ancient history","Only theories created by great scientists","A population, situation, phenomenon or subject"],3,"It describes features of the subject under investigation.","Types of Research"),
      q("ttu-types-q05","Descriptive research focuses more on:",["The “what” than the “why”","The “why” than the “what”","The “how” than the “who”","The “who” than the “when”"],0,"The “what” of the research subject.","Types of Research"),
      q("ttu-types-q06","Analytical research examines:",["Only the surface features","Components and relationships","Only the personal opinions","Only the events of the past"],1,"It examines components and relationships of complex phenomena.","Types of Research"),
      q("ttu-types-q07","Analytical research often uses techniques such as:",["Role play and drama","Debates and speeches","Statistical analysis","Storytelling and poetry"],2,"Statistical analysis to uncover underlying principles.","Types of Research"),
      q("ttu-types-q08","Applied research is:",["Theory and principles oriented","Opinion and belief oriented","Story and narrative oriented","Action or solution oriented"],3,"It aims for an immediate, specific and practical solution.","Types of Research"),
      q("ttu-types-q09","The main goal of applied research is:",["An immediate, specific, practical solution","A long-term general theory of principles","A general principle valid everywhere","A numerical description of a population"],0,"An immediate, specific and practical solution.","Types of Research"),
      q("ttu-types-q10","Applied research is often referred to as:",["A literary method of storytelling","A scientific method of inquiry","A casual method of observation","A historical method of dating"],1,"It applies scientific methods to day-to-day problems.","Types of Research"),
      q("ttu-types-q11","Fundamental research is also known as:",["Applied research","Qualitative research","Pure or basic research","Empirical research"],2,"Pure or basic research.","Types of Research"),
      q("ttu-types-q12","Fundamental research is concerned with:",["Immediate practical solutions for everyday problems","Numerical data collected from very large samples","Personal opinions and individual life experiences","Theory formulation and generalization of principles"],3,"Formulation of theory and generalizations of principles.","Types of Research"),
      q("ttu-types-q13","Fundamental research draws:",["Long-term conclusions","Immediate solutions","Personal opinions","Random conclusions"],0,"It may not suggest immediate solutions but long-term conclusions.","Types of Research"),
      q("ttu-types-q14","Quantitative research collects and analyzes:",["Opinions only","Numerical data","Stories only","Experiences only"],1,"Numerical data to describe, predict or control variables.","Types of Research"),
      q("ttu-types-q15","Quantitative data analysis employs:",["Narrative interviews only","Observation notes only","Statistical techniques","Informal conversations only"],2,"Statistical techniques.","Types of Research"),
      q("ttu-types-q16","Qualitative research is the opposite of:",["Descriptive research","Empirical research","Applied research","Quantitative research"],3,"It collects non-numerical data.","Types of Research"),
      q("ttu-types-q17","Qualitative research collects data to understand:",["Concepts, opinions or experiences","Numbers, formulas and equations","Statistics and large samples","Laws and legal procedures"],0,"Non-numerical data about concepts, opinions or experiences.","Types of Research"),
      q("ttu-types-q18","Empirical research is based on:",["Opinion and strong personal belief","Observation and experimentation","Tradition and long-held local custom","Rumor and storytelling"],1,"Observation and experimentation.","Types of Research"),
      q("ttu-types-q19","Empirical research is used to:",["Avoid every theory completely","Replace observations with opinions","Prove a theory or test a hypothesis","Describe personal feelings only"],2,"To prove any theory or test a given hypothesis.","Types of Research"),
      q("ttu-types-q20","How many types of research does the lecture list?",["Five","Six","Eight","Seven"],3,"Descriptive, analytical, applied, fundamental, quantitative, qualitative, empirical.","Types of Research")
    ],
    'ttu-sources':[
      q("ttu-sources-q01","Data collection is the process of:",["Writing the final report of the whole study","Collecting information about a specific subject","Choosing the topic for the entire research","Publishing the results of the whole study"],1,"Collecting information about a specific subject.","Sources of Data Collection"),
      q("ttu-sources-q02","To answer the research problem, the researcher gathers:",["Opinions and feelings from his friends","Stories and tales from famous novels","Evidence (facts) from various sources","Guesses and predictions from experts"],2,"Evidence (facts).","Sources of Data Collection"),
      q("ttu-sources-q03","Into how many categories are sources classified?",["Three","Four","Five","Two"],3,"Primary and secondary.","Sources of Data Collection"),
      q("ttu-sources-q04","Primary sources are:",["Authentic first-hand accounts","Second-hand commentaries","Summaries of other sources","Opinions of critics"],0,"Authentic, first-hand accounts of the topic.","Sources of Data Collection"),
      q("ttu-sources-q05","Primary source data are generated from:",["A published commentary","An original material","A school textbook","A general encyclopedia"],1,"Directly from an original material.","Sources of Data Collection"),
      q("ttu-sources-q06","Which is an example of a primary source?",["A textbook","A dictionary","A diary","A newspaper commentary"],2,"Letters, diaries, memoirs.","Sources of Data Collection"),
      q("ttu-sources-q07","Which is another primary source example?",["An encyclopedia","A biography","A criticism","A birth certificate"],3,"Birth certificate, trial transcript.","Sources of Data Collection"),
      q("ttu-sources-q08","Which of these is a primary source?",["An interview","A textbook","A criticism","An encyclopedia"],0,"Surveys, questionnaires, interviews, speeches.","Sources of Data Collection"),
      q("ttu-sources-q09","Which is a primary source?",["A dictionary","An audio recording","A political commentary","A magazine article"],1,"Audio or video recordings, maps, photos.","Sources of Data Collection"),
      q("ttu-sources-q10","Which is a primary source?",["A biography of an artist","A school textbook","A creative art work","A critic’s review"],2,"Creative art works.","Sources of Data Collection"),
      q("ttu-sources-q11","Secondary sources are:",["First-hand accounts of an event","Original raw materials of an event","Unprocessed data from a survey","Second-hand commentaries on a topic"],3,"Created (second-hand) information.","Sources of Data Collection"),
      q("ttu-sources-q12","Secondary sources often attempt to:",["Describe, analyse, explain and interpret primary sources","Replace the primary sources with new opinions entirely","Record raw data directly from the participants","Ignore the primary sources of the topic completely"],0,"They synthesise, evaluate and interpret primary sources.","Sources of Data Collection"),
      q("ttu-sources-q13","Which is a secondary source?",["A diary","A textbook","A trial transcript","A letter"],1,"Commentaries, criticisms, textbooks.","Sources of Data Collection"),
      q("ttu-sources-q14","Which is a secondary source?",["A birth certificate","A questionnaire","A dictionary","A photograph"],2,"Dictionaries, encyclopedias.","Sources of Data Collection"),
      q("ttu-sources-q15","Which is a secondary source?",["A public speech","A personal memoir","A hand-drawn map","A newspaper article"],3,"Magazine and newspaper articles.","Sources of Data Collection"),
      q("ttu-sources-q16","Which is a secondary source?",["A biography","A diary","A recording","A survey"],0,"Biographies.","Sources of Data Collection")
    ],
    "linguistics-01":[
      q("linguistics-01-q01", "Which hypothesis presents language as a gift from God to humans?", ["The Divine Theory", "The Nature Hypothesis", "The Convention Hypothesis", "The Natural Evolution Hypothesis"], 0, "The Divine Theory presents language as a gift from God to humans.", "Human Language"),
      q("linguistics-01-q02", "Which hypothesis links the beginning of language to the imitation of naturally occurring sounds?", ["The Nature Hypothesis", "The Divine Theory", "The Convention Hypothesis", "The Natural Evolution Hypothesis"], 0, "The Nature Hypothesis describes language as beginning through human mimicry of natural sounds.", "Human Language"),
      q("linguistics-01-q03", "According to Sapir’s definition, language is a method of communicating ideas, emotions, and desires by means of what?", ["Voluntarily produced symbols", "Inherited physical characteristics", "Written rules alone", "Instinctive animal signals"], 0, "Sapir describes language as a purely human and non-instinctive method using voluntarily produced symbols.", "Human Language")
    ],
    "linguistics-02":[
      q("linguistics-02-q01", "Which property refers to the creative capacity to produce and understand an unlimited number of utterances?", ["Productivity", "Displacement", "Discreteness", "Cultural transmission"], 0, "Productivity is the creative capacity to produce and understand an infinite number of utterances and sentences.", "Human Language Properties"),
      q("linguistics-02-q02", "Which property allows speakers to refer to past, present, future, and imaginary situations?", ["Displacement", "Vocalisation", "Systematicity", "Duality"], 0, "Displacement allows language to refer to contexts different from the immediate situation.", "Human Language Properties"),
      q("linguistics-02-q03", "What does duality refer to?", ["Two levels of structure", "Two speakers in a conversation", "Two dialects in one language", "Two meanings in every word"], 0, "Duality, or double articulation, refers to a lower level of meaningless sounds and a higher level of meaningful units.", "Human Language Properties")
    ],
    "linguistics-03":[
      q("linguistics-03-q01", "What is the main aim of descriptive linguistics?", ["To describe how language is actually used", "To prescribe rules for how people should speak", "To eliminate informal language", "To focus only on written language"], 0, "Descriptive linguistics objectively analyses and describes actual language use.", "Basic Concepts in Linguistics"),
      q("linguistics-03-q02", "Which approach studies language across time?", ["Diachronic linguistics", "Synchronic linguistics", "Descriptive linguistics", "Prescriptive linguistics"], 0, "Diachronic means across-time and refers to the historical study of language.", "Basic Concepts in Linguistics"),
      q("linguistics-03-q03", "Which approach studies a language at a particular point in time?", ["Synchronic linguistics", "Diachronic linguistics", "Historical comparison", "Prescriptive grammar"], 0, "Synchronic linguistics studies language at a particular point in time.", "Basic Concepts in Linguistics")
    ],
    "linguistics-04":[
      q("linguistics-04-q01", "Which quality requires explicit and understandable terminology?", ["Clarity", "Impersonality", "Completeness", "Usefulness"], 0, "Clarity requires explicitness in terminology.", "Linguistics as a Science"),
      q("linguistics-04-q02", "Which quality requires linguists to abandon personal feelings and subjective judgements?", ["Impersonality", "Exactness", "Organisation", "Usefulness"], 0, "Impersonality requires an objective approach based on observations and verifiable conclusions.", "Linguistics as a Science"),
      q("linguistics-04-q03", "According to the lecture, which quality means that linguistic studies must have a purpose?", ["Usefulness", "Completeness", "Exactness", "Logicality"], 0, "The lecture states that linguistic studies must be pertinent and have a purpose.", "Linguistics as a Science")
    ],
    "linguistics-05":[
      q("linguistics-05-q01", "What is a morpheme?", ["The smallest grammatical unit that carries meaning", "A complete sentence with a subject and predicate", "A sound that has no linguistic function", "A group of words arranged in a phrase"], 0, "A morpheme is the smallest grammatical unit in a language that carries meaning.", "Morphology"),
      q("linguistics-05-q02", "Which type of morpheme can stand alone as a word?", ["Free morpheme", "Bound morpheme", "Inflectional morpheme only", "Derivational morpheme only"], 0, "Free morphemes are independent and can stand alone as words.", "Morphology"),
      q("linguistics-05-q03", "What is the main function of derivational morphemes?", ["They can create new words or change grammatical category", "They only mark plural number", "They only indicate past tense", "They arrange words into sentences"], 0, "Derivational morphemes are added to roots and can change meaning or grammatical category.", "Morphology")
    ],
    "linguistics-06":[
      q("linguistics-06-q01", "What does syntax study?", ["The arrangement of words into phrases, clauses, and sentences", "The smallest meaningful units in words", "The literal meaning of expressions", "The relationship between language and society"], 0, "Syntax studies the arrangement of words and morphemes in larger structures.", "Syntax"),
      q("linguistics-06-q02", "In Immediate Constituent Analysis, a sentence is initially divided into which two constituents?", ["Noun Phrase and Verb Phrase", "Subject and object", "Root and affix", "Onset and coda"], 0, "The lecture explains that ICA initially divides a sentence into NP and VP.", "Syntax"),
      q("linguistics-06-q03", "Which structure is described as a preposition followed by a noun phrase?", ["Prepositional phrase", "Adverbial phrase", "Noun phrase", "Verb phrase"], 0, "A prepositional phrase (PP) is preposition + noun phrase.", "Syntax")
    ],
    "linguistics-07":[
      q("linguistics-07-q01", "What does semantics study?", ["Linguistic meaning, especially literal meaning without context", "How speech sounds are physically produced", "How language varies across social groups", "How speakers take turns in conversation"], 0, "Semantics studies linguistic meaning and focuses on literal meaning regardless of context.", "Semantics"),
      q("linguistics-07-q02", "In Saussure’s theory of the sign, what is the signified?", ["The concept or meaning represented", "The physical word or image", "The sound wave produced by speech", "The grammatical form of a sentence"], 0, "The signified is the concept behind the object, word, image, or action being represented.", "Semantics"),
      q("linguistics-07-q03", "Which type of meaning is the literal or core sense of a word?", ["Conceptual meaning", "Connotative meaning", "Affective meaning", "Social meaning"], 0, "Conceptual meaning is the literal or core sense of a word.", "Semantics")
    ],
    "linguistics-08":[
      q("linguistics-08-q01", "What is pragmatics mainly concerned with?", ["Language in use and the contexts in which it is used", "The written form of language only", "The formation of words from morphemes", "The classification of consonants"], 0, "Pragmatics deals with language in use and the contexts in which it is used.", "Pragmatics"),
      q("linguistics-08-q02", "In the example “Can you pass the salt?”, what is the pragmatic function?", ["A request", "A question about physical ability only", "A statement about salt", "A greeting"], 0, "The lecture explains that pragmatically the utterance functions as a request.", "Pragmatics"),
      q("linguistics-08-q03", "Which type of context concerns when and where a conversation takes place?", ["Physical context", "Social context", "Cultural context", "Historical context"], 0, "Physical context concerns when and where the conversation takes place.", "Pragmatics")
    ],
    "linguistics-09":[
      q("linguistics-09-q01", "What does sociolinguistics study?", ["The relationship between language and society", "The physical production of speech sounds", "The structure of syllables", "The meaning of words without context"], 0, "Sociolinguistics is the scientific study of the relationship between language and society.", "Sociolinguistics"),
      q("linguistics-09-q02", "What is the difference between dialect and accent in the lecture?", ["Dialect involves vocabulary and grammar; accent concerns pronunciation", "Dialect concerns pronunciation; accent involves vocabulary and grammar", "Both refer only to word stress", "Both refer only to writing systems"], 0, "The lesson says dialect refers to vocabulary and grammar variation, while accent describes pronunciation.", "Sociolinguistics"),
      q("linguistics-09-q03", "What is code-switching?", ["Alternating between two or more languages or varieties in a conversation", "Using only one language in all situations", "Changing the spelling of a word", "Speaking with a regional accent"], 0, "Code-switching occurs when a speaker alternates between languages or varieties in one conversation or situation.", "Sociolinguistics")
    ],
    "phonetics-01":[
      q("phonetics-01-q01", "Which accent is the primary focus language of the course?", ["Received Pronunciation (RP)", "General American", "Cockney", "Estuary English"], 0, "The course states that it focuses on English, specifically Received Pronunciation (RP).", "Varieties of English"),
      q("phonetics-01-q02", "What is a dialect?", ["A variety of language associated with vocabulary and grammar differences", "A pronunciation difference only", "A system of phonetic symbols", "A type of word stress"], 0, "The course distinguishes dialect from accent; dialect includes vocabulary and grammar variation.", "Varieties of English"),
      q("phonetics-01-q03", "Which term describes whether an accent pronounces /r/ after a vowel in words such as car?", ["Rhoticity", "Productivity", "Displacement", "Duality"], 0, "The course includes rhotic and non-rhotic accents and the history and status of ‘r’.", "Varieties of English")
    ],
    "phonetics-02":[
      q("phonetics-02-q01", "What does phonetics primarily study?", ["The physical manifestation of language in sound waves", "The social variation of language", "The structure of written paragraphs", "The historical development of grammar"], 0, "The course describes phonetics as concerned with the physical manifestation of language in sound waves.", "Phonetics and Phonology"),
      q("phonetics-02-q02", "What does phonology study?", ["The sound system of a particular language", "The history of written literature", "The structure of phrases and clauses", "The social classes of language users"], 0, "Phonology studies the sound system and how sounds are organized in a particular language.", "Phonetics and Phonology"),
      q("phonetics-02-q03", "What is a minimal pair?", ["Two words differing in one sound and having distinct meanings", "Two words with identical spelling and meaning", "Two words that contain the same number of syllables", "Two words with different stress patterns only"], 0, "The Linguistics lesson defines minimal pairs as words that differ in only one phonological element and have distinct meaning.", "Phonetics and Phonology")
    ],
    "phonetics-03":[
      q("phonetics-03-q01", "Which process provides the airflow energy for speech production?", ["Initiation or respiration", "Phonation", "Oro-nasal process", "Articulation"], 0, "The lungs provide the energy source in the initiation or respiration process.", "Speech Production"),
      q("phonetics-03-q02", "Which process involves the vocal folds converting energy into an audible sound?", ["Phonation", "Articulation", "Resonation", "Transcription"], 0, "The phonation process involves the vocal folds.", "Speech Production"),
      q("phonetics-03-q03", "Which process transforms sound through the organs of speech into intelligible speech?", ["Articulation", "Respiration", "Phonation", "Resonation"], 0, "Articulation is the process in which the organs of speech transform sound.", "Speech Production")
    ],
    "phonetics-04":[
      q("phonetics-04-q01", "What is a homophone?", ["A word that sounds the same as another word but has a different meaning or spelling", "A word with two syllables", "A word whose spelling always matches its pronunciation", "A silent letter in a word"], 0, "The course includes homophones as part of the relationship between writing and pronunciation.", "Writing and Pronunciation"),
      q("phonetics-04-q02", "Which example illustrates a silent letter?", ["The final e in rate", "The first sound in fish", "The vowel in cat", "The consonant in dog"], 0, "The course gives rate /reɪt/ as an example when discussing silent vowels and spelling.", "Writing and Pronunciation"),
      q("phonetics-04-q03", "Why can English spelling be difficult for pronunciation?", ["Letters and sounds do not always correspond one-to-one", "Every letter represents exactly one sound", "English has no silent letters", "Every sound has only one possible spelling"], 0, "The course discusses many sounds to one letter, many letters to one sound, and silent and double letters.", "Writing and Pronunciation")
    ],
    "phonetics-05":[
      q("phonetics-05-q01", "What does IPA stand for?", ["International Phonetic Alphabet", "International Pronunciation Association", "Integrated Phonology Analysis", "International Phoneme Arrangement"], 0, "IPA stands for the International Phonetic Alphabet.", "IPA and Transcription"),
      q("phonetics-05-q02", "What is the purpose of phonetic transcription?", ["To represent speech sounds with phonetic symbols", "To translate words into another language", "To show grammatical word order", "To identify the social class of a speaker"], 0, "The course introduces phonetic transcription and the English phonemic chart.", "IPA and Transcription"),
      q("phonetics-05-q03", "Which two broad sound classes are introduced in this section?", ["Vowels and consonants", "Nouns and verbs", "Roots and affixes", "Onsets and codas"], 0, "The section introduces sound classes: vowels and consonants.", "IPA and Transcription")
    ],
    "phonetics-06":[
      q("phonetics-06-q01", "Which three dimensions are used to classify consonants in this course?", ["Voicing, place, and manner of articulation", "Pitch, rhythm, and stress", "Height, backness, and lip shape", "Onset, nucleus, and coda"], 0, "The course covers voicing, place of articulation, and manners of articulation.", "Consonant Classification"),
      q("phonetics-06-q02", "Which manner of articulation is also called a stop?", ["Plosive", "Fricative", "Nasal", "Approximant"], 0, "The course identifies plosives as also called stops.", "Consonant Classification"),
      q("phonetics-06-q03", "Which sound is listed as a nasal in the consonant classification?", ["/m/", "/s/", "/h/", "/tʃ/"], 0, "The course lists /m/, /n/, and /ŋ/ as nasals.", "Consonant Classification")
    ],
    "phonetics-07":[
      q("phonetics-07-q01", "Which three features are used to describe English pure vowels in the course?", ["Tongue height, tongue advancement, and lip shape", "Voicing, place, and manner", "Onset, nucleus, and coda", "Stress, pitch, and loudness"], 0, "The course describes vowels through tongue height, advancement, lip shape, and also discusses tenseness and length.", "Vowel Classification"),
      q("phonetics-07-q02", "What is a monophthong?", ["A pure vowel sound", "A sequence of three vowel glides", "A consonant produced with complete closure", "A syllable without a nucleus"], 0, "The course labels English pure vowels as monophthongs.", "Vowel Classification"),
      q("phonetics-07-q03", "How many vowel sounds are involved in a diphthong?", ["A glide between two vowel qualities within one syllable", "Three separate consonants", "Two syllables with identical vowels", "A single consonant followed by a silent letter"], 0, "A diphthong involves a glide from one vowel quality toward another within one syllable.", "Vowel Classification")
    ],
    "phonetics-08":[
      q("phonetics-08-q01", "Which three components make up the syllable structure described in the course?", ["Onset, nucleus, and coda", "Subject, verb, and object", "Prefix, root, and suffix", "Voicing, place, and manner"], 0, "The course identifies onset, nucleus, and coda as components of syllable structure.", "Syllable Structure"),
      q("phonetics-08-q02", "Which component is the central part of the syllable?", ["Nucleus", "Onset", "Coda", "Affix"], 0, "The nucleus is the central component of the syllable.", "Syllable Structure"),
      q("phonetics-08-q03", "According to the course, how can students estimate the number of syllables in a word?", ["Count the vowel sounds", "Count the written letters", "Count the consonant clusters", "Count the morphemes only"], 0, "The course advises counting vowel sounds; diphthongs count as one vowel sound.", "Syllable Structure")
    ],
    "phonetics-09":[
      q("phonetics-09-q01", "What does word stress concern?", ["The prominence given to a syllable in a word", "The spelling of a word", "The number of letters in a word", "The grammatical role of a sentence"], 0, "The section studies word stress and its placement.", "Word Stress"),
      q("phonetics-09-q02", "Which feature is associated with stressed syllables in the course comparison table?", ["Greater loudness", "Lower pitch only", "Shorter vowel length", "Weaker vowel quality"], 0, "The course table contrasts stressed syllables as louder, longer, stronger in vowel quality, and higher in pitch.", "Word Stress"),
      q("phonetics-09-q03", "What is stress shift?", ["A change in the placement of stress", "A change in spelling without sound change", "A change from consonant to vowel", "A change in syllable count only"], 0, "The final section includes stress shift as a topic.", "Word Stress")
    ],
    "civ-poly-s1-01":[
      q("civ-poly-s1-01-q01", "Which river is London situated on?", ["The River Thames", "The River Severn", "The River Clyde", "The River Mersey"], 0, "London is situated on the tidal River Thames in southeastern England.", "United Kingdom"),
      q("civ-poly-s1-01-q02", "Which is identified as the United Kingdom’s only land border?", ["The Irish Republic", "France", "Belgium", "Norway"], 0, "The Irish Republic is the United Kingdom’s only land border.", "United Kingdom")
    ],
    "civ-poly-s1-02":[
      q("civ-poly-s1-02-q01", "Where did the Iberians originally come from?", ["The Iberian Peninsula", "Scandinavia", "Central Europe", "North Africa"], 0, "The Iberians originally came from the Iberian Peninsula, nowadays Spain and Portugal.", "Earliest Settlers"),
      q("civ-poly-s1-02-q02", "Which Roman emperor led the successful invasion of Britain in 43 AD?", ["Claudius", "Julius Caesar", "Hadrian", "Augustus"], 0, "The actual successful Roman invasion was held by Emperor Claudius in 43 AD.", "Earliest Settlers")
    ],
    "civ-poly-s1-03":[
      q("civ-poly-s1-03-q01", "Which groups are named as arriving in Britain as Germanic-speaking invaders?", ["Angles, Saxons, Jutes, and Frisians", "Gauls, Gaels, and Britons", "Picts, Scots, and Normans", "Danes, Normans, and Romans"], 0, "The Germanic-speaking invaders included the Angles, Saxons, Jutes, and Frisians.", "Anglo-Saxons"),
      q("civ-poly-s1-03-q02", "What was the name of the seven separate Anglo-Saxon kingdoms?", ["The Heptarchy", "The Danelaw", "The Commonwealth", "The Witan"], 0, "The seven kingdoms were called the Heptarchy.", "Anglo-Saxons")
    ],
    "civ-poly-s1-04":[
      q("civ-poly-s1-04-q01", "In which year did the Viking Age in Britain begin according to the lecture title?", ["793", "410", "1066", "1485"], 0, "The lecture title gives the Viking invasion period as 793–1066.", "Vikings"),
      q("civ-poly-s1-04-q02", "What was the area ruled by the Vikings known as?", ["Danelaw", "Wessex", "Mercia", "Northumbria"], 0, "The Viking-ruled area was known as the Danelaw.", "Vikings")
    ],
    "civ-poly-s1-05":[
      q("civ-poly-s1-05-q01", "In which year did the Norman invasion of Britain take place?", ["1066", "793", "1215", "1485"], 0, "The lecture title identifies the Norman invasion as 1066.", "Normans"),
      q("civ-poly-s1-05-q02", "Which system is discussed as part of the Norman impact on Britain?", ["Feudalism", "The Heptarchy", "The Commonwealth", "The New England Way"], 0, "The lecture includes the feudal system or feudalism in Britain.", "Normans")
    ],
    "civ-poly-s1-06":[
      q("civ-poly-s1-06-q01", "Which event is dated 1349 in the lecture outline?", ["Black Death", "Peasants’ Revolt", "Wars of the Roses", "Hundred Years’ War"], 0, "The table of contents lists Black Death 1349.", "Late Middle Ages"),
      q("civ-poly-s1-06-q02", "What period is given for the Wars of the Roses?", ["1455–1485", "1337–1453", "1349–1381", "1485–1603"], 0, "The lecture outline dates the Wars of the Roses to 1455–1485.", "Late Middle Ages")
    ],
    "civ-poly-s1-07":[
      q("civ-poly-s1-07-q01", "Which monarch is associated with the period 1485–1509?", ["Henry VII", "Henry VIII", "Edward VI", "Elizabeth I"], 0, "The lecture outline lists Henry VII (1485–1509).", "Tudor House"),
      q("civ-poly-s1-07-q02", "Which queen ruled from 1558 to 1603?", ["Queen Elizabeth I", "Mary Tudor", "Queen Anne", "Mary II"], 0, "The lecture outline gives Queen Elizabeth I’s reign as 1558–1603.", "Tudor House")
    ],
    "civ-poly-s1-08":[
      q("civ-poly-s1-08-q01", "Which monarch began the Stuart dynasty period in 1603?", ["James I", "Charles I", "Charles II", "James II"], 0, "The lecture outline begins with James I (1603–1625).", "Stuart Dynasty"),
      q("civ-poly-s1-08-q02", "In which year did the Restoration take place?", ["1660", "1642", "1688", "1714"], 0, "The lecture outline lists the Restoration in 1660.", "Stuart Dynasty")
    ],
    "civ-poly-s2-01":[
      q("civ-poly-s2-01-q01", "Which topic is included in the first lecture of Semester 2?", ["Geography and climate of the United States", "The Norman Conquest", "The Tudor House", "The Viking Danelaw"], 0, "The second-semester outline includes Geography and Climate.", "United States"),
      q("civ-poly-s2-01-q02", "Which peoples are explicitly included in the first lecture outline?", ["Indigenous peoples of the Americas", "The Anglo-Saxons", "The Celts", "The Normans"], 0, "The outline includes Indigenous peoples of the Americas.", "United States")
    ],
    "civ-poly-s2-02":[
      q("civ-poly-s2-02-q01", "Which explorer is the focus of the lecture on the discovery of America?", ["Christopher Columbus", "William Bradford", "John Winthrop", "James Oglethorpe"], 0, "The lecture includes Christopher Columbus and the Discovery of America.", "Discovery of America"),
      q("civ-poly-s2-02-q02", "Which groups are mentioned as possible earlier discoverers in the outline?", ["Vikings and Chinese", "Romans and Normans", "Celts and Saxons", "Spanish and French only"], 0, "The outline includes Vikings and Chinese as separate subsections.", "Discovery of America")
    ],
    "civ-poly-s2-03":[
      q("civ-poly-s2-03-q01", "Which colony is the focus of American First Settlements (Part One)?", ["Jamestown Colony", "Plymouth Colony", "Georgia Colony", "Pennsylvania Colony"], 0, "Part One covers the settlement of Jamestown Colony.", "American Settlements"),
      q("civ-poly-s2-03-q02", "Which topic is included in the Jamestown lecture?", ["Relations with Native Americans", "The Mayflower Compact", "The Danelaw", "The Civil War"], 0, "The outline includes life in Jamestown and relations with Native Americans.", "American Settlements")
    ],
    "civ-poly-s2-04":[
      q("civ-poly-s2-04-q01", "Which document is associated with the Pilgrim Fathers in Part Two?", ["The Mayflower Compact", "The Magna Carta", "The Bill of Rights", "The Act of Uniformity"], 0, "The outline includes the Mayflower Compact.", "American Settlements"),
      q("civ-poly-s2-04-q02", "In which year does the outline date the founding of Pennsylvania?", ["1681", "1620", "1732", "1776"], 0, "The outline lists the founding of Pennsylvania in 1681.", "American Settlements")
    ],
    "civ-poly-s2-05":[
      q("civ-poly-s2-05-q01", "How is slavery characterized?", ["A form of human exploitation", "A system of voluntary employment", "A type of colonial government", "A form of land ownership only"], 0, "Slavery is a form of human exploitation.", "Slavery"),
      q("civ-poly-s2-05-q02", "Which type of slavery is listed in the lecture outline?", ["Chattel slavery", "Feudal service", "Indentured monarchy", "The Danelaw"], 0, "The outline includes Chattel Slavery among the types of slavery.", "Slavery")
    ],
    "civ-poly-s2-06":[
      q("civ-poly-s2-06-q01", "Which topic is included in the study of the historical development of the slave trade?", ["Atlantic travel", "The Stuart Restoration", "The Norman origins", "The Wars of the Roses"], 0, "The outline includes Atlantic Travel.", "Slave Trade"),
      q("civ-poly-s2-06-q02", "Which two topics appear after the causes in the lecture outline?", ["Effects and Conclusion", "Geography and Climate", "Government and Independence", "Plymouth and Jamestown"], 0, "The outline lists Effects followed by Conclusion.", "Slave Trade")
    ],
    "ling-supp-what-is":[
      q("ling-supp-what-is-q01", "What is linguistics?", ["The scientific study of language", "The study of literature only", "The prescription of correct writing", "The study of historical events"], 0, "Linguistics is defined as the scientific study of language.", "What is Linguistics?"),
      q("ling-supp-what-is-q02", "Which three criteria are named for scientific linguistic research?", ["Empiricism, exactness, and objectivity", "Grammar, syntax, and phonetics", "Speech, writing, and reading", "Observation, memory, and translation"], 0, "The three criteria are empiricism, exactness, and objectivity.", "What is Linguistics?")
    ],
    "ling-supp-modern":[
      q("ling-supp-modern-q01", "Modern linguistics mainly adopts which approach?", ["Descriptive", "Prescriptive", "Literary", "Historical only"], 0, "Modern linguistics observes how language operates rather than prescribing usage.", "Modern Linguistics"),
      q("ling-supp-modern-q02", "Who is widely acknowledged as a key founding figure of modern linguistics?", ["Ferdinand de Saussure", "Aristotle", "Dionysius Thrax", "Abraham Maslow"], 0, "Ferdinand de Saussure is identified as a key figure in modern linguistics.", "Modern Linguistics")
    ],
    "ling-supp-tls":[
      q("ling-supp-tls-q01", "Which four types of grammatical study are included in Traditional Language Studies?", ["Classical, medieval, pedagogical, and comparative", "Phonetic, semantic, pragmatic, and social", "Modern, structural, generative, and applied", "Written, spoken, visual, and literary"], 0, "The lecture lists classical, medieval, pedagogical, and comparative grammar.", "Traditional Language Studies"),
      q("ling-supp-tls-q02", "Which language was central to many medieval theological and scholarly works?", ["Latin", "English", "Arabic", "Sanskrit"], 0, "The medieval section describes the prevalence of Latin.", "Traditional Language Studies")
    ],
    "ling-supp-communication":[
      q("ling-supp-communication-q01", "What does communication generally involve?", ["An exchange of ideas, views, facts, and feelings", "Only the written transmission of rules", "The study of word formation", "The classification of speech sounds"], 0, "Communication is described as an exchange that creates common understanding.", "Language as a Means of Communication"),
      q("ling-supp-communication-q02", "In the sender–receiver model, information is transmitted from:", ["A source to a goal", "A listener to a dictionary", "A word to a morpheme", "A sentence to a phoneme"], 0, "The source is the sender and the goal is the receiver.", "Language as a Means of Communication")
    ],
    "ling-supp-morphology":[
      q("ling-supp-morphology-q01", "What is the smallest meaningful part of a word?", ["A morpheme", "A phoneme", "A syllable", "A phrase"], 0, "The smallest meaningful part of a word is called a morpheme.", "Language as Form: Morphology"),
      q("ling-supp-morphology-q02", "What does morphology study?", ["Word structure and word formation", "The physical production of speech sounds", "Meaning in social context only", "The order of historical events"], 0, "Morphology studies word structure and word formation.", "Language as Form: Morphology")
    ],
    "ling-supp-morphemes":[
      q("ling-supp-morphemes-q01", "What do inflectional morphemes typically mark?", ["Grammatical categories such as number and tense", "The creation of completely unrelated sentences", "Only changes in pronunciation", "The social context of an utterance"], 0, "Inflectional morphology deals with markers such as case, number, tense, and aspect.", "Morphemes and Other Morphological Building Blocks"),
      q("ling-supp-morphemes-q02", "Which type of morpheme can create a new word or change its grammatical category?", ["Derivational", "Inflectional", "Phonemic", "Syllabic"], 0, "Derivational morphology is concerned with creating new words and can change word category.", "Morphemes and Other Morphological Building Blocks")
    ]

  };

  // Source-based question banks added for the supplied Semester 1 files.
  questionPools['we-sentence'] = [
    q('we-sentence-q01',"How many letters are in the English alphabet?", ["24", "25", "26", "28"], 2, "The English alphabet consists of 26 letters.", "Introduction to the Sentence"),
    q('we-sentence-q02',"Which group contains the vowels?", ["A, E, I, O, U", "A, E, I, O, Y", "All letters except consonants", "A, I, U only"], 0, "The five vowels listed are A, E, I, O, U.", "Introduction to the Sentence"),
    q('we-sentence-q03',"What is a word?", ["A complete paragraph", "A meaningful combination of letters", "A group of clauses", "A punctuation mark"], 1, "A meaningful combination of letters is called a word.", "Introduction to the Sentence"),
    q('we-sentence-q04',"What is a sentence?", ["Any group of letters", "A group of words conveying a complete thought", "A single verb", "A group without meaning"], 1, "A sentence conveys a complete thought or makes complete sense.", "Introduction to the Sentence"),
    q('we-sentence-q05',"What does the subject indicate?", ["The action only", "The person or thing about which something is said", "The punctuation", "The sentence tense"], 1, "The subject indicates the person or thing about which something is said.", "Introduction to the Sentence"),
    q('we-sentence-q06',"In “Birds fly”, what is the subject?", ["fly", "Birds", "Birds fly", "None"], 1, "“Birds” is the subject.", "Introduction to the Sentence"),
    q('we-sentence-q07',"What does the predicate tell us?", ["Something about the subject", "The title of a text", "The number of words", "The speaker’s identity"], 0, "The predicate is the part that tells something about the subject.", "Introduction to the Sentence"),
    q('we-sentence-q08',"In “Joe is playing with toys”, which is the predicate?", ["Joe", "is playing with toys", "toys", "playing"], 1, "The predicate is “is playing with toys”.", "Introduction to the Sentence"),
  ];
  questionPools['we-types'] = [
    q('we-types-q01',"Which sentence communicates a command?", ["I am studying.", "Go away.", "What time is it?", "I’m so excited!"], 1, "“Go away” is a command.", "Types of Sentences"),
    q('we-types-q02',"Which sentence type asks for information?", ["Statement", "Command", "Question", "Exclamation"], 2, "A question asks something.", "Types of Sentences"),
    q('we-types-q03',"What two elements does a clause contain?", ["A noun and adjective", "A subject and a verb", "Two verbs", "A phrase and a sentence"], 1, "A clause contains both a subject and a verb.", "Types of Sentences"),
    q('we-types-q04',"An independent clause is:", ["An incomplete thought", "A complete thought that can stand alone", "A phrase without a verb", "A subordinating conjunction"], 1, "An independent clause can stand alone as a sentence.", "Types of Sentences"),
    q('we-types-q05',"Which is a dependent clause?", ["I usually buy popcorn.", "They went home.", "When I go to the movies.", "She likes English."], 2, "“When I go to the movies” is incomplete on its own.", "Types of Sentences"),
    q('we-types-q06',"Which word is a subordinating conjunction?", ["Although", "Book", "Quickly", "And"], 0, "Although is listed among subordinating conjunctions.", "Types of Sentences"),
    q('we-types-q07',"Which sentence combines a dependent and independent clause?", ["When I go to the movies, I usually buy popcorn.", "When I go to the movies.", "I usually buy popcorn.", "Popcorn and movies."], 0, "The first clause is dependent; the second is independent.", "Types of Sentences"),
    q('we-types-q08',"Which conjunction expresses a condition?", ["Because", "If", "Although", "Before"], 1, "If introduces a condition.", "Types of Sentences"),
  ];
  questionPools['we-phrases-clauses'] = [
    q('we-phrases-clauses-q01',"What must a clause contain?", ["A subject-verb unit", "Only a noun", "No verb", "A preposition only"], 0, "A clause is a group of words with a subject-verb unit.", "Phrases vs. Clauses"),
    q('we-phrases-clauses-q02',"A phrase is a group of words:", ["With a subject-verb unit", "Without a subject-verb unit", "That always has two clauses", "That must be a sentence"], 1, "A phrase does not contain a subject-verb unit.", "Phrases vs. Clauses"),
    q('we-phrases-clauses-q03',"Which is a clause?", ["The bus to Eastmont Mall", "The bus goes to Eastmont Mall", "In the blue jacket", "After the movie"], 1, "“The bus goes…” contains a subject and verb.", "Phrases vs. Clauses"),
    q('we-phrases-clauses-q04',"Which question helps identify the subject?", ["Where is the comma?", "Who or what does the action of the verb?", "How many syllables?", "What is the adjective?"], 1, "Ask who or what does the action of the verb.", "Phrases vs. Clauses"),
    q('we-phrases-clauses-q05',"An -ing phrase requires what to become a clause in the notes?", ["A form of “to be”", "A modal verb", "A plural noun", "A conjunction only"], 0, "The notes state that -ing phrases require a form of “to be”.", "Phrases vs. Clauses"),
    q('we-phrases-clauses-q06',"Relative pronoun phrases begin with:", ["because, although, if", "who, which, that", "and, but, or", "is, am, are"], 1, "They begin with who, which or that.", "Phrases vs. Clauses"),
    q('we-phrases-clauses-q07',"In “People who are happy…”, “who are happy” is presented as:", ["A relative pronoun phrase", "An independent clause", "A complete sentence", "A coordinating conjunction"], 0, "The notes classify it as a relative pronoun phrase.", "Phrases vs. Clauses"),
    q('we-phrases-clauses-q08',"The “Is it true that” test is used to distinguish:", ["Tenses", "Phrases and clauses", "Nouns and verbs", "Questions and commands"], 1, "The test helps identify whether a group is a clause or phrase.", "Phrases vs. Clauses"),
  ];
  questionPools['we-independent-dependent'] = [
    q('we-independent-dependent-q01',"Which clause can stand alone?", ["Dependent", "Independent", "Relative phrase", "Prepositional phrase"], 1, "An independent clause expresses a complete thought.", "Independent vs. Dependent Clauses"),
    q('we-independent-dependent-q02',"A dependent clause contains:", ["No subject or verb", "A subject and verb but an incomplete thought", "Only a noun", "Two independent clauses"], 1, "It has a subject and verb but does not express a complete thought.", "Independent vs. Dependent Clauses"),
    q('we-independent-dependent-q03',"Which is dependent?", ["Mary broke my cellphone.", "I bought a new phone.", "Because Mary broke my cellphone.", "The phone is new."], 2, "The “Because…” clause needs an independent clause.", "Independent vs. Dependent Clauses"),
    q('we-independent-dependent-q04',"What makes a clause dependent?", ["A subordinating word", "A capital letter", "A full stop", "A direct object"], 0, "Subordinating words make clauses dependent.", "Independent vs. Dependent Clauses"),
    q('we-independent-dependent-q05',"Which sentence is correctly complete?", ["Because I was tired.", "Although she studied hard.", "When the teacher arrived.", "Because I was tired, I went to bed early."], 3, "The final example attaches the dependent clause to an independent clause.", "Independent vs. Dependent Clauses"),
    q('we-independent-dependent-q06',"Where can a dependent clause appear?", ["Only at the end", "Before or after an independent clause", "Only as a title", "It cannot be combined"], 1, "Both dependent + independent and independent + dependent structures are shown.", "Independent vs. Dependent Clauses"),
    q('we-independent-dependent-q07',"Which word can introduce a dependent clause?", ["Although", "Book", "Quickly", "Very"], 0, "Although is a subordinator.", "Independent vs. Dependent Clauses"),
    q('we-independent-dependent-q08',"What is the role of the independent clause?", ["Complete the thought", "Make the sentence incomplete", "Remove the subject", "Replace the verb"], 0, "It provides the complete thought.", "Independent vs. Dependent Clauses"),
  ];
  questionPools['we-sentence-structures'] = [
    q('we-sentence-structures-q01',"A simple sentence contains:", ["One independent clause", "Two independent clauses", "Only dependent clauses", "Two dependent clauses"], 0, "A simple sentence contains one independent clause.", "Types of Sentences: Structures and Functions"),
    q('we-sentence-structures-q02',"A compound sentence contains:", ["One dependent clause", "Two independent clauses linked by a coordinating conjunction", "One independent clause only", "No clauses"], 1, "Compound sentences link two independent clauses.", "Types of Sentences: Structures and Functions"),
    q('we-sentence-structures-q03',"Which list contains FANBOYS?", ["For, and, nor, but, or, yet, so", "If, when, because, although", "Who, which, that", "Is, am, are, was"], 0, "FANBOYS are for, and, nor, but, or, yet, so.", "Types of Sentences: Structures and Functions"),
    q('we-sentence-structures-q04',"A complex sentence contains:", ["Two independent clauses only", "One independent and one or more dependent clauses", "Only phrases", "No conjunctions"], 1, "That is the definition given for a complex sentence.", "Types of Sentences: Structures and Functions"),
    q('we-sentence-structures-q05',"A compound-complex sentence contains:", ["One independent clause only", "One or more independent and one or more dependent clauses", "Only dependent clauses", "A phrase and a word"], 1, "It contains both independent and dependent clauses.", "Types of Sentences: Structures and Functions"),
    q('we-sentence-structures-q06',"Which is a complex sentence?", ["Bill rode his bike to school.", "She went to class even though she was sick.", "I like apples, but my sister loves bananas.", "Birds sing."], 1, "It contains an independent clause and a dependent clause.", "Types of Sentences: Structures and Functions"),
    q('we-sentence-structures-q07',"Which function combines similar ideas?", ["Combining similar ideas", "Giving a command only", "Listing nouns", "Asking a question"], 0, "The notes list combining similar ideas as a function.", "Types of Sentences: Structures and Functions"),
    q('we-sentence-structures-q08',"Which conjunction is coordinating?", ["Because", "Although", "Yet", "Unless"], 2, "Yet is one of the FANBOYS.", "Types of Sentences: Structures and Functions"),
  ];
  questionPools['we-sentence-patterns'] = [
    q('we-sentence-patterns-q01',"Which pattern is Subject + Verb?", ["SV", "SVDO", "SVOO", "SVC"], 0, "Pattern 1 is SV.", "Sentence Patterns"),
    q('we-sentence-patterns-q02',"“Dogs chase cats” follows which pattern?", ["SV", "SVDO", "SVOO", "SVC"], 1, "Dogs = subject, chase = verb, cats = direct object.", "Sentence Patterns"),
    q('we-sentence-patterns-q03',"Which pattern includes an indirect and a direct object?", ["SV", "SVDO", "SVOO", "SVC"], 2, "Pattern 3 is SVOO.", "Sentence Patterns"),
    q('we-sentence-patterns-q04',"“She is a doctor” follows which pattern?", ["SV", "SVDO", "SVOO", "SVC"], 3, "“A doctor” is the complement.", "Sentence Patterns"),
    q('we-sentence-patterns-q05',"Which sentence is SV?", ["Birds sing.", "She reads books.", "She gave him a gift.", "The soup smells delicious."], 0, "Birds (subject) + sing (verb).", "Sentence Patterns"),
    q('we-sentence-patterns-q06',"Which sentence is SVOO?", ["The baby sleeps.", "Tom sent Mary a letter.", "He became angry.", "Dogs chase cats."], 1, "Mary is the indirect object; a letter is the direct object.", "Sentence Patterns"),
    q('we-sentence-patterns-q07',"In SVC, C stands for:", ["Conjunction", "Complement", "Clause", "Condition"], 1, "C stands for complement.", "Sentence Patterns"),
    q('we-sentence-patterns-q08',"Which pattern is “The weather is cold”?", ["SV", "SVDO", "SVOO", "SVC"], 3, "“Cold” is a complement.", "Sentence Patterns"),
  ];
  questionPools['gr-parts-speech'] = [
    q('gr-parts-speech-q01',"How many main parts of speech are noted?", ["6", "7", "8", "10"], 2, "The notes state that English has 8 main parts of speech.", "Parts of Speech"),
    q('gr-parts-speech-q02',"Which is a proper noun?", ["city", "London", "water", "advice"], 1, "London is the proper noun example.", "Parts of Speech"),
    q('gr-parts-speech-q03',"Which is an uncountable noun?", ["chair", "chairs", "water", "book"], 2, "Water, advice and information are given as uncountable examples.", "Parts of Speech"),
    q('gr-parts-speech-q04',"Which is an auxiliary verb?", ["Believe", "Have", "Quickly", "Careful"], 1, "Be, do and have are listed as auxiliary verbs.", "Parts of Speech"),
    q('gr-parts-speech-q05',"Which is a modal verb?", ["Study", "Must", "Eat", "Know"], 1, "Can, must, should and will are modal verbs.", "Parts of Speech"),
    q('gr-parts-speech-q06',"In “He is a careful driver”, careful is:", ["An adverb", "An adjective", "A noun", "A preposition"], 1, "Careful describes the noun driver.", "Parts of Speech"),
    q('gr-parts-speech-q07',"In “He drives carefully”, carefully is:", ["An adjective", "A noun", "An adverb", "A conjunction"], 2, "Carefully modifies the verb drives.", "Parts of Speech"),
    q('gr-parts-speech-q08',"Why must a word be considered in its sentence?", ["One word can have different jobs", "Words never change roles", "Every word is a noun", "Sentence context is irrelevant"], 0, "The notes show “book” as both a verb and a noun.", "Parts of Speech"),
  ];
  questionPools['gr-present-tenses'] = [
    q('gr-present-tenses-q01',"Which tense uses V/V+s?", ["Present simple", "Present continuous", "Present perfect", "Present perfect continuous"], 0, "Present simple uses V/V+s.", "Present Tenses"),
    q('gr-present-tenses-q02',"Which form makes the present continuous?", ["have + V3", "am/is/are + V-ing", "had + V3", "will + V"], 1, "Present continuous uses am/is/are + V-ing.", "Present Tenses"),
    q('gr-present-tenses-q03',"Which tense links a past action to now?", ["Past simple", "Present perfect", "Future simple", "Present continuous"], 1, "Present perfect is used for a past action linked to now.", "Present Tenses"),
    q('gr-present-tenses-q04',"Which form is present perfect continuous?", ["have/has been + V-ing", "have/has + V3", "am/is/are + V-ing", "had been + V-ing"], 0, "That is the form in the notes.", "Present Tenses"),
    q('gr-present-tenses-q05',"“She studies every day” illustrates:", ["Present simple", "Present continuous", "Present perfect", "Present perfect continuous"], 0, "It describes a habit.", "Present Tenses"),
    q('gr-present-tenses-q06',"Which word pairs with a starting point?", ["For", "Since", "During", "While"], 1, "Since is used with a starting point such as Monday.", "Present Tenses"),
    q('gr-present-tenses-q07',"“For three days” uses:", ["Since", "For", "At", "By"], 1, "For is used with a period.", "Present Tenses"),
    q('gr-present-tenses-q08',"“She has finished her homework” is:", ["Present simple", "Present continuous", "Present perfect", "Past perfect"], 2, "Have/has + V3 is present perfect.", "Present Tenses"),
  ];
  questionPools['gr-past-tenses'] = [
    q('gr-past-tenses-q01',"Which form is past simple?", ["V2", "have + V3", "will + V", "be + V3"], 0, "Past simple uses V2.", "Past Tenses"),
    q('gr-past-tenses-q02',"Past continuous uses:", ["had + V3", "was/were + V-ing", "will have + V3", "have been + V-ing"], 1, "That is the stated form.", "Past Tenses"),
    q('gr-past-tenses-q03',"Which tense describes an action before another past action?", ["Past simple", "Past continuous", "Past perfect", "Future perfect"], 2, "Past perfect uses had + V3.", "Past Tenses"),
    q('gr-past-tenses-q04',"Past perfect continuous uses:", ["had been + V-ing", "had + V3", "was + V-ing", "will be + V-ing"], 0, "That is the form in the notes.", "Past Tenses"),
    q('gr-past-tenses-q05',"In “The train had left before I arrived”, the first action uses:", ["Past simple", "Past perfect", "Past continuous", "Present perfect"], 1, "The train had left earlier.", "Past Tenses"),
    q('gr-past-tenses-q06',"V3 means:", ["Third person singular", "Past participle", "Past simple", "Present form"], 1, "V3 is the past participle.", "Past Tenses"),
    q('gr-past-tenses-q07',"Which sequence is correct?", ["go, gone, went", "go, went, gone", "went, go, gone", "gone, went, go"], 1, "The notes give go, went, gone.", "Past Tenses"),
    q('gr-past-tenses-q08',"“I was reading when he called” illustrates:", ["Past continuous", "Past perfect", "Past simple only", "Future continuous"], 0, "Was reading is past continuous.", "Past Tenses"),
  ];
  questionPools['gr-future-forms'] = [
    q('gr-future-forms-q01',"Future simple uses:", ["will + V", "will be + V-ing", "will have + V3", "had + V3"], 0, "Future simple uses will + V.", "Future Forms"),
    q('gr-future-forms-q02',"Which form describes an action in progress at a future moment?", ["Future simple", "Future continuous", "Future perfect", "Past continuous"], 1, "Future continuous uses will be + V-ing.", "Future Forms"),
    q('gr-future-forms-q03',"Future perfect uses:", ["will + V", "will have + V3", "will have been + V-ing", "be + V3"], 1, "That is the stated form.", "Future Forms"),
    q('gr-future-forms-q04',"Which form expresses duration up to a future time?", ["Future simple", "Future continuous", "Future perfect continuous", "Past perfect"], 2, "Future perfect continuous uses will have been + V-ing.", "Future Forms"),
    q('gr-future-forms-q05',"“I will help you” is an example of:", ["Future simple", "Future perfect", "Future continuous", "Past simple"], 0, "Will + V is future simple.", "Future Forms"),
    q('gr-future-forms-q06',"Which expression is used for plans in the notes?", ["used to", "be going to", "had better", "would rather"], 1, "For plans, use be going to.", "Future Forms"),
    q('gr-future-forms-q07',"“By June, I will have graduated” is:", ["Future continuous", "Future perfect", "Future simple", "Present perfect"], 1, "It describes completion before a future time.", "Future Forms"),
    q('gr-future-forms-q08',"Which form is correct for future continuous?", ["will be working", "will have worked", "will work", "worked"], 0, "Will be + V-ing.", "Future Forms"),
  ];
  questionPools['gr-sentence-structure'] = [
    q('gr-sentence-structure-q01',"Usual English word order is:", ["Verb + Subject + Object", "Subject + Verb + Object", "Object + Verb + Subject", "Subject + Object + Verb"], 1, "The notes state Subject + Verb + Object.", "Sentence Structure"),
    q('gr-sentence-structure-q02',"In “Ali reads a book”, “Ali” is:", ["Object", "Verb", "Subject", "Adverbial"], 2, "Ali is the subject.", "Sentence Structure"),
    q('gr-sentence-structure-q03',"What does C stand for in the patterns?", ["Conjunction", "Complement", "Condition", "Clause"], 1, "C = complement.", "Sentence Structure"),
    q('gr-sentence-structure-q04',"What does A stand for?", ["Adverbial", "Adjective", "Article", "Auxiliary"], 0, "A = adverbial.", "Sentence Structure"),
    q('gr-sentence-structure-q05',"Which is the question pattern shown?", ["Subject + verb + not", "Wh- + auxiliary + subject + verb", "Verb + object + subject", "Object + subject + auxiliary"], 1, "The notes give (Wh-) + auxiliary + subject + verb.", "Sentence Structure"),
    q('gr-sentence-structure-q06',"Which is a negative sentence?", ["Where do you live?", "He does not like coffee.", "Ali reads a book.", "We painted the wall white."], 1, "It uses auxiliary + not + verb.", "Sentence Structure"),
    q('gr-sentence-structure-q07',"“We painted the wall white” includes:", ["A complement", "No object", "Only a subject", "No verb"], 0, "White functions as a complement.", "Sentence Structure"),
    q('gr-sentence-structure-q08',"In “I put the keys on the table”, the final phrase is:", ["Subject", "Verb", "Adverbial", "Direct object"], 2, "The notes label this as A, an adverbial.", "Sentence Structure"),
  ];
  questionPools['gr-passive-voice'] = [
    q('gr-passive-voice-q01',"When is the passive used?", ["When the action is more important than who does it", "Only when there is no verb", "Only in questions", "When the subject is unknown in every case"], 0, "The action is more important than the agent.", "Passive Voice"),
    q('gr-passive-voice-q02',"What is the passive form?", ["have + V3", "be + past participle", "will + V", "do + V-ing"], 1, "Passive = be + past participle (V3).", "Passive Voice"),
    q('gr-passive-voice-q03',"What happens to the object in passive transformation?", ["It disappears", "It becomes the subject", "It becomes the verb", "It becomes an adverb"], 1, "The object becomes the subject.", "Passive Voice"),
    q('gr-passive-voice-q04',"What tense should “be” take?", ["Always present", "The same tense as the active verb", "Always past", "Future only"], 1, "Put be in the same tense, then add V3.", "Passive Voice"),
    q('gr-passive-voice-q05',"When should “by + agent” be added?", ["Always", "Only if useful", "Never", "Only in questions"], 1, "Add by + agent only if it is useful.", "Passive Voice"),
    q('gr-passive-voice-q06',"Which is the passive of “Tom wrote the letter”?", ["Tom was written by the letter.", "The letter was written by Tom.", "The letter wrote Tom.", "The letter is writing Tom."], 1, "The object “the letter” becomes the subject.", "Passive Voice"),
    q('gr-passive-voice-q07',"Which verb has no passive according to the notes?", ["Write", "Sleep", "Build", "Make"], 1, "Sleep is an intransitive verb with no object.", "Passive Voice"),
    q('gr-passive-voice-q08',"Which is the past participle in “was written”?", ["was", "written", "the", "by"], 1, "Written is V3.", "Passive Voice"),
  ];
  questionPools['gr-conditionals'] = [
    q('gr-conditionals-q01',"A conditional has which two parts?", ["Subject and predicate", "If-clause and main clause", "Noun and adjective", "Two phrases"], 1, "The if-clause is the condition and the main clause is the result.", "Conditionals"),
    q('gr-conditionals-q02',"Which is a zero conditional example?", ["If I have time, I will call you.", "If you heat ice, it melts.", "If I were rich, I would travel.", "If she had studied, she would have passed."], 1, "The zero conditional example expresses a general result.", "Conditionals"),
    q('gr-conditionals-q03',"Which form is used in the first conditional example?", ["If + present, will + V", "If + past, would + V", "If + past perfect, would have + V3", "If + present, present continuous"], 0, "If I have time, I will call you.", "Conditionals"),
    q('gr-conditionals-q04',"Second conditional is illustrated by:", ["If you heat ice, it melts.", "If I were rich, I would travel.", "If she had studied, she would have passed.", "If I have time, I will call you."], 1, "The example uses past simple + would + V.", "Conditionals"),
    q('gr-conditionals-q05',"Third conditional example:", ["If you heat ice, it melts.", "If I were rich, I would travel.", "If she had studied, she would have passed.", "If I had slept well, I would not be tired now."], 2, "The third conditional refers to an unreal past condition.", "Conditionals"),
    q('gr-conditionals-q06',"Unless means:", ["Because", "If not", "Although", "When"], 1, "Unless = if not.", "Conditionals"),
    q('gr-conditionals-q07',"Which is the common mistake to avoid?", ["Using a comma", "Putting will after if for a simple future condition", "Using an if-clause", "Having a main clause"], 1, "Do not put will after “if” for a simple future condition.", "Conditionals"),
    q('gr-conditionals-q08',"When is a comma used in the note?", ["When the if-clause comes first", "Only in the main clause", "Never", "After every verb"], 0, "Use a comma when the if-clause comes first.", "Conditionals"),
  ];
  questionPools['gr-sentence-types'] = [
    q('gr-sentence-types-q01',"A simple sentence has:", ["One independent clause", "Two independent clauses", "One dependent clause only", "Two dependent clauses"], 0, "One independent clause.", "Types of Sentences"),
    q('gr-sentence-types-q02',"A compound sentence has:", ["One independent clause", "Two independent clauses", "One dependent clause", "No clause"], 1, "Two independent clauses.", "Types of Sentences"),
    q('gr-sentence-types-q03',"A complex sentence has:", ["One independent and one dependent clause", "Two independent clauses only", "No independent clause", "Only phrases"], 0, "One independent + one dependent clause.", "Types of Sentences"),
    q('gr-sentence-types-q04',"A compound-complex sentence has:", ["One independent clause only", "Two or more independent and one or more dependent clauses", "One dependent clause only", "No clauses"], 1, "That is the definition in the notes.", "Types of Sentences"),
    q('gr-sentence-types-q05',"What does FANBOYS stand for?", ["For, and, nor, but, or, yet, so", "If, when, because, although", "Who, which, that", "Be, do, have, can"], 0, "FANBOYS are coordinating conjunctions.", "Types of Sentences"),
    q('gr-sentence-types-q06',"Which is a sentence fragment risk in the example?", ["I was tired, but I finished my work.", "Because it was raining.", "The sun is shining.", "We left when the bell rang."], 1, "A dependent clause cannot stand alone.", "Types of Sentences"),
    q('gr-sentence-types-q07',"“I stayed home because it was raining” is:", ["Simple", "Compound", "Complex", "Compound-complex"], 2, "It has one independent clause and one dependent clause.", "Types of Sentences"),
    q('gr-sentence-types-q08',"Which is compound?", ["The sun is shining.", "I was tired, but I finished my work.", "I stayed home because it was raining.", "Because I was tired."], 1, "It joins two independent clauses with but.", "Types of Sentences"),
  ];
  questionPools['lp-source-language'] = [
    q('lp-source-language-q01',"Linguistics is the scientific study of:", ["Language", "Literature only", "History", "Translation only"], 0, "Linguistics studies language.", "Language and Linguistics"),
    q('lp-source-language-q02',"Language is described as:", ["A system of arbitrary symbols used to communicate", "A list of grammar rules only", "A written alphabet only", "A single accent"], 0, "The notes define language as a system of arbitrary symbols.", "Language and Linguistics"),
    q('lp-source-language-q03',"Who is called the father of modern linguistics?", ["Noam Chomsky", "Ferdinand de Saussure", "Edward Sapir", "Leonard Bloomfield"], 1, "Ferdinand de Saussure is called the father of modern linguistics.", "Language and Linguistics"),
    q('lp-source-language-q04',"A dialect is:", ["Only pronunciation", "A regional or social variety of a language", "The human ability to speak", "A writing system"], 1, "That is the distinction in the notebook.", "Language and Linguistics"),
    q('lp-source-language-q05',"An accent concerns:", ["Word meaning", "The way of pronouncing", "Sentence structure", "Word formation"], 1, "An accent is only the way of pronouncing.", "Language and Linguistics"),
    q('lp-source-language-q06',"Who defined language as a system of signs that express ideas?", ["Saussure", "Sapir", "Chomsky", "Hockett"], 0, "Saussure (1916).", "Language and Linguistics"),
    q('lp-source-language-q07',"Who described language as a set of sentences built from finite elements?", ["Sapir", "Chomsky", "Saussure", "Hockett"], 1, "Chomsky (1957).", "Language and Linguistics"),
    q('lp-source-language-q08',"Linguists primarily:", ["Judge language", "Describe how language works", "Correct all dialects", "Study only spelling"], 1, "The notes say linguists describe language; they do not judge it.", "Language and Linguistics"),
  ];
  questionPools['lp-branches'] = [
    q('lp-branches-q01',"Micro-linguistics studies:", ["Language itself", "Language and society only", "The brain only", "Teaching only"], 0, "Micro-linguistics studies language itself.", "Branches of Linguistics"),
    q('lp-branches-q02',"Macro-linguistics studies:", ["Only phonemes", "Language with another field", "Only syntax", "Only spelling"], 1, "Macro-linguistics connects language with another field.", "Branches of Linguistics"),
    q('lp-branches-q03',"Which branch studies word structure?", ["Syntax", "Morphology", "Phonetics", "Pragmatics"], 1, "Morphology studies word structure.", "Branches of Linguistics"),
    q('lp-branches-q04',"Which branch studies sentence structure?", ["Syntax", "Semantics", "Phonology", "Sociolinguistics"], 0, "Syntax studies sentence structure.", "Branches of Linguistics"),
    q('lp-branches-q05',"Sociolinguistics relates language to:", ["Society", "Brain", "Sound waves", "Word endings"], 0, "Sociolinguistics focuses on society.", "Branches of Linguistics"),
    q('lp-branches-q06',"Psycholinguistics relates language to:", ["Society", "Mind", "Teaching", "Culture only"], 1, "Psycholinguistics focuses on the mind.", "Branches of Linguistics"),
    q('lp-branches-q07',"Which level studies how people mean something in context?", ["Phonetics", "Pragmatics", "Morphology", "Syntax"], 1, "Pragmatics concerns speaker meaning in context.", "Branches of Linguistics"),
    q('lp-branches-q08',"Which branch studies speech sounds themselves?", ["Phonetics", "Semantics", "Morphology", "Syntax"], 0, "Phonetics studies sounds themselves.", "Branches of Linguistics"),
  ];
  questionPools['lp-morphology'] = [
    q('lp-morphology-q01',"Morphology studies:", ["The structure of words", "The structure of society", "Pitch movement", "Sentence meaning only"], 0, "Morphology is the study of word structure.", "Morphology and Morphemes"),
    q('lp-morphology-q02',"A morpheme is:", ["The smallest meaningful or grammatical unit", "A syllable", "A sentence", "A phonetic symbol only"], 0, "That is the definition in the notebook.", "Morphology and Morphemes"),
    q('lp-morphology-q03',"How many morphemes are in “cats”?", ["One", "Two", "Three", "Four"], 1, "Cat + s are two morphemes.", "Morphology and Morphemes"),
    q('lp-morphology-q04',"How many morphemes are in “elephant” according to the notes?", ["One", "Two", "Three", "Four"], 0, "The notes say elephant has three syllables but one morpheme.", "Morphology and Morphemes"),
    q('lp-morphology-q05',"A free morpheme:", ["Must attach to another form", "Can stand alone", "Is always a suffix", "Has no meaning"], 1, "Free morphemes can stand alone.", "Morphology and Morphemes"),
    q('lp-morphology-q06',"A prefix appears:", ["After the root", "Before the root", "Inside the root", "At the end of a sentence"], 1, "A prefix comes before the root.", "Morphology and Morphemes"),
    q('lp-morphology-q07',"An infix appears:", ["Before the root", "After the root", "Inside the root", "Between sentences"], 2, "An infix is inserted inside the root.", "Morphology and Morphemes"),
    q('lp-morphology-q08',"The root is:", ["The centre that cannot be divided", "Any suffix", "The final inflection", "A whole sentence"], 0, "The root is the indivisible centre.", "Morphology and Morphemes"),
  ];
  questionPools['lp-word-formation'] = [
    q('lp-word-formation-q01',"Derivation generally:", ["Creates a new word", "Only marks tense", "Never changes meaning", "Adds punctuation"], 0, "Derivation forms a new word.", "Word Formation, Inflection and Allomorphs"),
    q('lp-word-formation-q02',"Inflection:", ["Changes word class every time", "Does not change word class", "Creates a new root", "Removes all affixes"], 1, "The notes contrast inflection with derivation.", "Word Formation, Inflection and Allomorphs"),
    q('lp-word-formation-q03',"An allomorph is:", ["A variant of the same morpheme", "A complete sentence", "A vowel chart", "A type of clause"], 0, "That is the definition in the notes.", "Word Formation, Inflection and Allomorphs"),
    q('lp-word-formation-q04',"In “disagreements”, dis- is:", ["Inflectional", "Derivational", "The root", "A free suffix"], 1, "The notes label dis- derivational.", "Word Formation, Inflection and Allomorphs"),
    q('lp-word-formation-q05',"In “disagreements”, agree is:", ["The free root", "An inflection", "A prefix", "A suffix"], 0, "Agree is the root.", "Word Formation, Inflection and Allomorphs"),
    q('lp-word-formation-q06',"Which suffix is inflectional in “disagreements”?", ["dis-", "-ment", "-s", "agree"], 2, "The plural -s is inflectional.", "Word Formation, Inflection and Allomorphs"),
    q('lp-word-formation-q07',"The /ɪz/ allomorph is used after:", ["Hissing sounds", "All vowels", "Only /m/", "Only /l/"], 0, "The notebook lists s, z, sh and ch.", "Word Formation, Inflection and Allomorphs"),
    q('lp-word-formation-q08',"Which ending has a special /ɪd/ form?", ["-s", "-ed", "-ing", "-ness"], 1, "The notes show /ɪd/ after /t/ and /d/.", "Word Formation, Inflection and Allomorphs"),
  ];
  questionPools['lp-ipa'] = [
    q('lp-ipa-q01',"What does IPA stand for?", ["International Phonetic Alphabet", "International Pronunciation Association", "Integrated Phonology Alphabet", "International Phoneme Analysis"], 0, "IPA stands for International Phonetic Alphabet.", "The International Phonetic Alphabet"),
    q('lp-ipa-q02',"When was it first published according to the notes?", ["1888", "1916", "1921", "1957"], 0, "The notes give 1888.", "The International Phonetic Alphabet"),
    q('lp-ipa-q03',"A phoneme is:", ["A sound that can change meaning", "A spelling rule", "A syllable", "A word class"], 0, "That is the definition in the notebook.", "The International Phonetic Alphabet"),
    q('lp-ipa-q04',"A minimal pair differs in:", ["A sound that changes meaning", "Number of letters only", "Punctuation", "Stress only"], 0, "Pin and bin are the example minimal pair.", "The International Phonetic Alphabet"),
    q('lp-ipa-q05',"Which brackets indicate broad phonemic transcription?", ["[ ]", "/ /", "( )", "{ }"], 1, "Slashes indicate phonemic (broad) transcription.", "The International Phonetic Alphabet"),
    q('lp-ipa-q06',"Which brackets indicate narrow phonetic transcription?", ["[ ]", "/ /", "< >", "{ }"], 0, "Square brackets indicate phonetic (narrow) transcription.", "The International Phonetic Alphabet"),
    q('lp-ipa-q07',"RP is noted as having how many phonemes?", ["24", "40", "44", "48"], 2, "The notes state 44 phonemes.", "The International Phonetic Alphabet"),
    q('lp-ipa-q08',"How many vowels in RP are stated?", ["12", "20", "24", "44"], 1, "20 vowels and 24 consonants.", "The International Phonetic Alphabet"),
  ];
  questionPools['lp-speech-organs'] = [
    q('lp-speech-organs-q01',"Phonetics studies:", ["How speech sounds are produced, travel and heard", "Only spelling", "Only sentence meaning", "Only word history"], 0, "The notes name articulatory, acoustic and auditory phonetics.", "Organs of Speech and Sound Production"),
    q('lp-speech-organs-q02',"Which system sends air from the lungs?", ["Phonatory", "Respiratory", "Articulatory", "Auditory"], 1, "The respiratory system sends out air.", "Organs of Speech and Sound Production"),
    q('lp-speech-organs-q03',"Which system gives voice through the larynx and vocal folds?", ["Respiratory", "Phonatory", "Articulatory", "Acoustic"], 1, "The phonatory system gives voice.", "Organs of Speech and Sound Production"),
    q('lp-speech-organs-q04',"Which system shapes sounds using the mouth and nose?", ["Articulatory", "Respiratory", "Phonatory", "Auditory"], 0, "The articulatory system shapes the sound.", "Organs of Speech and Sound Production"),
    q('lp-speech-organs-q05',"Speech organs are also called:", ["Morphemes", "Articulators", "Phonemes", "Allophones"], 1, "Speech organs are called articulators.", "Organs of Speech and Sound Production"),
    q('lp-speech-organs-q06',"Which is an active articulator?", ["Tongue", "Upper teeth", "Hard palate", "Alveolar ridge"], 0, "The tongue moves; it is active.", "Organs of Speech and Sound Production"),
    q('lp-speech-organs-q07',"Which is passive in the notes?", ["Lower lip", "Tongue", "Upper teeth", "Jaw"], 2, "Upper teeth are listed as passive.", "Organs of Speech and Sound Production"),
    q('lp-speech-organs-q08',"Acoustic phonetics concerns:", ["How sounds travel", "How sounds are heard", "How sounds are produced", "How words are built"], 0, "Acoustic phonetics studies how sounds travel.", "Organs of Speech and Sound Production"),
  ];
  questionPools['lp-vowels'] = [
    q('lp-vowels-q01',"A vowel is produced:", ["With no blockage of the air", "With complete blockage", "Only through the nose", "Without voicing"], 0, "A vowel is a voiced sound made with no blockage of air.", "Vowels"),
    q('lp-vowels-q02',"Which is used to describe vowel tongue position?", ["Front, central, back", "Voiced, voiceless", "Stop, fricative", "Past, present, future"], 0, "Tongue position is front, central or back.", "Vowels"),
    q('lp-vowels-q03',"Which is NOT one of the vowel description dimensions listed?", ["Tongue height", "Tongue position", "Lip shape", "Sentence length"], 3, "The notes list height, position and lip shape.", "Vowels"),
    q('lp-vowels-q04',"The notebook chart presents how many pure vowels?", ["8", "10", "12", "20"], 2, "It labels the chart as 12 pure vowels.", "Vowels"),
    q('lp-vowels-q05',"Close, mid and open refer to:", ["Tongue height", "Voicing", "Manner", "Stress"], 0, "These are tongue-height categories.", "Vowels"),
    q('lp-vowels-q06',"Front, central and back refer to:", ["Tongue position", "Lip shape", "Voicing", "Intonation"], 0, "These are tongue-position categories.", "Vowels"),
    q('lp-vowels-q07',"A vowel is described as:", ["Voiced", "Always voiceless", "Blocked", "A consonant"], 0, "The definition specifies a voiced sound.", "Vowels"),
    q('lp-vowels-q08',"Lip shape is used to describe:", ["Vowels", "Sentence types", "Morphemes", "Clauses"], 0, "Lip shape is one of the vowel dimensions.", "Vowels"),
  ];
  questionPools['lp-consonants'] = [
    q('lp-consonants-q01',"A consonant is made when air is:", ["Blocked or narrowed", "Never moved", "Unvoiced only", "Released without shaping"], 0, "The definition says air is blocked or narrowed.", "Consonants"),
    q('lp-consonants-q02',"Which three features classify consonants?", ["Voicing, place, manner", "Height, position, lip shape", "Subject, verb, object", "Stress, tone, pitch"], 0, "The notes give voicing, place and manner.", "Consonants"),
    q('lp-consonants-q03',"Which is a voiceless example?", ["/b/", "/z/", "/p/", "/m/"], 2, "/p/ is listed among voiceless consonants.", "Consonants"),
    q('lp-consonants-q04',"Which is voiced?", ["/s/", "/t/", "/k/", "/b/"], 3, "/b/ is listed among voiced consonants.", "Consonants"),
    q('lp-consonants-q05',"How can you test voicing?", ["Touch your throat and say /s/ then /z/", "Count syllables", "Whisper both words", "Look at spelling"], 0, "The notebook suggests this throat test.", "Consonants"),
    q('lp-consonants-q06',"The example /z/ is described as:", ["Voiced alveolar fricative", "Voiceless bilabial stop", "Voiced velar stop", "Voiceless dental fricative"], 0, "That is the example shown in the notebook.", "Consonants"),
    q('lp-consonants-q07',"Place of articulation concerns:", ["Where the constriction occurs", "How long a word is", "The meaning of a sentence", "The spelling of a vowel"], 0, "Place describes where the sound is articulated.", "Consonants"),
    q('lp-consonants-q08',"Manner of articulation concerns:", ["How airflow is restricted", "The word meaning", "The spelling", "The number of syllables"], 0, "Manner describes how the airflow is modified.", "Consonants"),
  ];
  questionPools['lp-stress'] = [
    q('lp-stress-q01',"Stress is:", ["Extra force on a syllable", "A rise in sentence meaning", "A consonant type", "A word ending"], 0, "Stress makes a syllable louder, longer and often higher.", "Stress"),
    q('lp-stress-q02',"Which mark is placed before the stressed syllable in IPA?", ["ˈ", "/", "[", ":"], 0, "The primary stress mark is placed before the stressed syllable.", "Stress"),
    q('lp-stress-q03',"Two-syllable nouns and adjectives often stress:", ["The first syllable", "The second syllable", "The last letter", "Both equally"], 0, "The notes give TAble and HAPpy.", "Stress"),
    q('lp-stress-q04',"Many two-syllable verbs often stress:", ["The first syllable", "The second syllable", "The final consonant only", "No syllable"], 1, "Examples include reLAX and deCIDE.", "Stress"),
    q('lp-stress-q05',"The suffix -tion often has stress on:", ["The syllable before it", "The first letter", "The suffix only", "The final word"], 0, "The notes show inforMAtion.", "Stress"),
    q('lp-stress-q06',"Content words are usually:", ["Stressed", "Always silent", "Unstressed", "Pronounced as schwa"], 0, "Nouns, main verbs, adjectives and adverbs are usually stressed.", "Stress"),
    q('lp-stress-q07',"Function words are usually:", ["Weak", "Always stressed", "Longer", "Louder"], 0, "Function words are usually weak.", "Stress"),
    q('lp-stress-q08',"The example sentence for sentence stress is:", ["I WANT to GO to the SHOP.", "I am a student.", "Where do you live?", "Tea and milk."], 0, "That is the example in the notebook.", "Stress"),
  ];
  questionPools['lp-intonation'] = [
    q('lp-intonation-q01',"Intonation is:", ["The rise and fall of voice pitch", "The spelling of words", "The structure of morphemes", "The length of a paragraph"], 0, "That is the definition in the notes.", "Intonation"),
    q('lp-intonation-q02',"Falling tone is used for:", ["Statements, wh-questions and orders", "Yes/no questions only", "Unfinished ideas only", "Doubt only"], 0, "The notes associate falling tone with statements, wh-questions and orders.", "Intonation"),
    q('lp-intonation-q03',"Rising tone is used for:", ["Statements only", "Yes/no questions and unfinished ideas", "Orders only", "Strong surprise only"], 1, "The notes give yes/no questions and unfinished ideas.", "Intonation"),
    q('lp-intonation-q04',"Fall-rise can express:", ["Doubt, reservation and politeness", "Only anger", "Only commands", "Certainty only"], 0, "Those are the meanings listed.", "Intonation"),
    q('lp-intonation-q05',"Rise-fall can express:", ["Surprise and strong feeling", "Doubt only", "A neutral statement", "An unfinished idea"], 0, "The notes associate it with surprise and strong feeling.", "Intonation"),
    q('lp-intonation-q06',"A tone unit has one main stressed syllable called:", ["The nucleus", "The onset", "The coda", "The phoneme"], 0, "The nucleus is where pitch changes.", "Intonation"),
    q('lp-intonation-q07',"In a list, the pattern shown is:", ["Rise, rise, then fall", "Fall, fall, then rise", "Only rising", "Only falling"], 0, "The notebook shows rise, rise, then fall.", "Intonation"),
    q('lp-intonation-q08',"Intonation can show:", ["Grammar, attitude and feelings", "Only spelling", "Only word class", "Only tense"], 0, "The notes say it shows grammar, attitude and feelings.", "Intonation"),
  ];
  questionPools['hist-byzantine'] = [
    q('hist-byzantine-q01',"من قاد البيزنطيين لاستعادة أملاك روما؟", ["بيليساريوس ثم سليمان الخصي", "موسى بن نصير", "حسان بن النعمان", "جرجير"], 0, "تذكر المحاضرة بيليساريوس ثم سليمان الخصي.", "الاحتلالات والمقاومات"),
    q('hist-byzantine-q02',"ما المذهب الذي سعوا إلى نشره؟", ["المذهب التثليثي", "المذهب الإباضي", "المذهب الحنفي", "المذهب المالكي"], 0, "ورد في النص نشر مذهبهم التثليثي.", "الاحتلالات والمقاومات"),
    q('hist-byzantine-q03',"أين اقتصر سلطانهم الفعلي؟", ["بعض المراكز الساحلية والنقاط المحصنة", "كل بلاد المغرب", "الأندلس فقط", "الصحراء الكبرى فقط"], 0, "اقتصر نفوذهم على مراكز ساحلية ونقاط محصنة.", "الاحتلالات والمقاومات"),
    q('hist-byzantine-q04',"من قاوم البيزنطيين منذ البداية؟", ["الأمازيغ", "الرومان", "الوندال", "الفرس"], 0, "واجه الأمازيغ البيزنطيين منذ البداية.", "الاحتلالات والمقاومات"),
    q('hist-byzantine-q05',"في أي سنة برزت ثورة قطزيناس؟", ["535 م", "597 م", "647 م", "711 م"], 0, "وردت ثورة قطزيناس سنة 535 م.", "الاحتلالات والمقاومات"),
    q('hist-byzantine-q06',"من هو الوالي الأخير المذكور؟", ["جرجير", "بيليساريوس", "قطزيناس", "أرثياس"], 0, "جرجير هو الوالي الأخير المذكور.", "الاحتلالات والمقاومات"),
    q('hist-byzantine-q07',"في أي سنة بدأ الفتح الإسلامي المذكور؟", ["535 م", "597 م", "647 م", "750 م"], 2, "تذكر المحاضرة الفتح الإسلامي عام 647 م.", "الاحتلالات والمقاومات"),
    q('hist-byzantine-q08',"أين قضى الفتح الإسلامي على دويلة جرجير؟", ["سبيطلة", "القيروان", "طنجة", "تلمسان"], 0, "قضى على دويلته في سبيطلة.", "الاحتلالات والمقاومات"),
  ];
  questionPools['hist-islamic-conquests'] = [
    q('hist-islamic-conquests-q01',"ما المدينة التي أصبحت مركز الولاية بعد الاستقلال عن مصر؟", ["القيروان", "طنجة", "تلمسان", "سجلماسة"], 0, "استقل المغرب بولاية مركزها القيروان.", "الفتوحات الإسلامية والتنظيم الإداري"),
    q('hist-islamic-conquests-q02',"من قام بالتنظيم الإداري والمالي والمعماري المذكور؟", ["حسان بن النعمان", "موسى بن نصير", "جرجير", "بيليساريوس"], 0, "ينسب النص هذه الأعمال إلى حسان بن النعمان.", "الفتوحات الإسلامية والتنظيم الإداري"),
    q('hist-islamic-conquests-q03',"أي ديوان ورد في النص؟", ["ديوان الجند", "ديوان الشعر", "ديوان التجارة البحرية فقط", "ديوان القضاء"], 0, "ورد ديوان الجند ضمن الدواوين الأساسية.", "الفتوحات الإسلامية والتنظيم الإداري"),
    q('hist-islamic-conquests-q04',"من أسس مدينة تونس وفق النص؟", ["حسان بن النعمان", "موسى بن نصير", "قطزيناس", "جرجير"], 0, "ينسب النص تأسيس مدينة تونس إلى حسان بن النعمان.", "الفتوحات الإسلامية والتنظيم الإداري"),
    q('hist-islamic-conquests-q05',"من قسّم بلدان المغرب إلى ولايات مستقلة؟", ["موسى بن نصير", "حسان بن النعمان", "بيليساريوس", "سليمان الخصي"], 0, "ينسب النص التقسيم إلى موسى بن نصير.", "الفتوحات الإسلامية والتنظيم الإداري"),
    q('hist-islamic-conquests-q06',"ما عاصمة المغرب الأقصى؟", ["طنجة", "تلمسان", "القيروان", "برقة"], 0, "عاصمة المغرب الأقصى هي طنجة.", "الفتوحات الإسلامية والتنظيم الإداري"),
    q('hist-islamic-conquests-q07',"ما عاصمة غربي المغرب الأوسط؟", ["طنجة", "تلمسان", "القيروان", "سجلماسة"], 1, "عاصمته تلمسان.", "الفتوحات الإسلامية والتنظيم الإداري"),
    q('hist-islamic-conquests-q08',"ما عاصمة شرقي المغرب الأوسط؟", ["القيروان", "طنجة", "سجلماسة", "تلمسان"], 0, "عاصمته القيروان.", "الفتوحات الإسلامية والتنظيم الإداري"),
  ];
  questionPools['lit-source-intro'] = [
    q('lit-source-intro-q01',"The word literature comes etymologically from which Latin word meaning ‘letter’?", ["littera", "literātus", "lingua", "litterae"], 0, "Littera means letter.", "Introducing Literature — Ikram Bouziane"),
    q('lit-source-intro-q02',"Which quality is listed as distinguishing literature?", ["Originality", "Only factual accuracy", "Short length", "Use of technical terms"], 0, "The source lists excellence, originality and artistic merit.", "Introducing Literature — Ikram Bouziane"),
    q('lit-source-intro-q03',"Literature can be:", ["Only written", "Only oral", "Oral or written", "Only performed"], 2, "The source states it can be oral or written.", "Introducing Literature — Ikram Bouziane"),
    q('lit-source-intro-q04',"Which is listed as a characteristic of literature?", ["Timeless, permanent and universal", "Always anonymous", "Always fictional", "Always written in verse"], 0, "The source lists literature as timeless, permanent and universal.", "Introducing Literature — Ikram Bouziane"),
    q('lit-source-intro-q05',"Which is an importance of literature?", ["Enhancing grammar, vocabulary and sentence structure", "Replacing all academic research", "Avoiding cultural issues", "Removing critical thinking"], 0, "It enhances language skills.", "Introducing Literature — Ikram Bouziane"),
    q('lit-source-intro-q06',"Which function highlights social and political issues?", ["Social and Political", "Moral", "Historical", "Entertainment"], 0, "The social and political function highlights these issues.", "Introducing Literature — Ikram Bouziane"),
    q('lit-source-intro-q07',"Which function preserves and spreads cultural heritage?", ["Ideological", "Cultural", "Linguistic", "Educational"], 1, "The cultural function preserves and spreads cultural heritage.", "Introducing Literature — Ikram Bouziane"),
    q('lit-source-intro-q08',"How many functions of literature are listed in this source lesson?", ["6", "7", "8", "11"], 2, "The source lists eight functions.", "Introducing Literature — Ikram Bouziane"),
  ];
  questionPools['lit-source-genres'] = [
    q('lit-source-genres-q01',"Fiction refers to:", ["Invented stories", "Only factual records", "Academic essays only", "News reports"], 0, "Fiction refers to invented stories.", "Literary Genres — Ikram Bouziane"),
    q('lit-source-genres-q02',"A novel is described as a lengthy prose work of over:", ["10,000 words", "25,000 words", "50,000 words", "100,000 words"], 2, "The source specifies over 50,000 words.", "Literary Genres — Ikram Bouziane"),
    q('lit-source-genres-q03',"A novella is:", ["Shorter than a short story", "Shorter than a novel but longer than a short story", "A poem for performance", "A factual biography"], 1, "That is the definition in the source.", "Literary Genres — Ikram Bouziane"),
    q('lit-source-genres-q04',"A short story typically focuses on:", ["Many unrelated events", "A single event with few characters", "A full life history", "A political argument"], 1, "The source describes it as a brief prose narrative.", "Literary Genres — Ikram Bouziane"),
    q('lit-source-genres-q05',"Folktales are often:", ["Passed down orally", "Written only for academic research", "Nonfiction reports", "Stage directions"], 0, "Folktales are passed down orally.", "Literary Genres — Ikram Bouziane"),
    q('lit-source-genres-q06',"Lyric poetry expresses:", ["Feelings or thoughts from a single speaker", "Only historical events", "A stage performance", "A long chain of events"], 0, "That is the source definition.", "Literary Genres — Ikram Bouziane"),
    q('lit-source-genres-q07',"Verse drama is intended for:", ["A newspaper", "Performance on stage", "A biography", "A short story collection"], 1, "Verse drama is poetry intended for performance on stage.", "Literary Genres — Ikram Bouziane"),
    q('lit-source-genres-q08',"Drama involves actors portraying characters for:", ["An audience", "A single reader only", "A dictionary", "A research survey"], 0, "Drama involves performances for an audience.", "Literary Genres — Ikram Bouziane"),
  ];

  questionPools['lit-source-elements'] = [
    q('lit-source-elements-q01','What is characterization?', ['How writers reveal characters','The time and place of a story','The central message','The sequence of events'],0,'Writers reveal characters through description, actions and interactions.','Elements of Literature — Ikram Bouziane'),
    q('lit-source-elements-q02','Which type of irony contrasts what a character believes with what the reader knows?', ['Verbal','Situational','Dramatic','Structural'],2,'Dramatic irony is the difference between a character’s belief and the reader’s knowledge.','Elements of Literature — Ikram Bouziane'),
    q('lit-source-elements-q03','Which is the correct plot sequence given in the source?', ['Climax, exposition, resolution, rising action','Exposition, rising action, climax, resolution','Resolution, climax, exposition, rising action','Setting, tone, theme, plot'],1,'The source lists exposition, rising action, climax and resolution.','Elements of Literature — Ikram Bouziane'),
    q('lit-source-elements-q04','What does setting include?', ['Time, place and social context','Only the narrator','Only the plot','The writer’s attitude only'],0,'Setting includes time, place and social context.','Elements of Literature — Ikram Bouziane'),
    q('lit-source-elements-q05','What is the central idea or message of a story?', ['Tone','Style','Theme','Symbolism'],2,'Theme is the central idea or message.','Elements of Literature — Ikram Bouziane'),
    q('lit-source-elements-q06','Alliteration is the repetition of:', ['Vowel sounds','Consonant sounds, often at word beginnings','Whole sentences','Rhythmic pauses'],1,'Alliteration repeats consonant sounds, often at the beginning of words.','Elements of Literature — Ikram Bouziane'),
    q('lit-source-elements-q07','Which term describes descriptive language appealing to the senses?', ['Imagery','Rhyme','Stanza','Caesura'],0,'Imagery appeals to sight, sound, touch, taste and smell.','Elements of Literature — Ikram Bouziane'),
    q('lit-source-elements-q08','What are stage directions?', ['Instructions for actors’ movements, expressions and actions','The audience’s reaction','The poem’s rhyme scheme','The central theme'],0,'Stage directions guide actors’ movements, expressions and actions.','Elements of Literature — Ikram Bouziane')
  ];
  function q(id,text,options,answer,explanation,lesson){return {id,text,options,answer,explanation,lesson};}

  // Build a lesson-specific recall bank from the exact course text. Correct answers
  // are verbatim source statements; distractors are statements from other lessons
  // in the same subject, so each question checks whether the learner remembers
  // which material belongs to the current lecture.
  function sourceFacts(lesson){
    const chunks=[];
    const add=v=>{if(typeof v==='string'&&v.trim())chunks.push(v.trim());};
    (Array.isArray(lesson.text)?lesson.text:[lesson.text||'']).forEach(add);
    (lesson.sections||[]).forEach(sec=>{
      add(sec.heading); add(sec.body); (sec.bullets||[]).forEach(add);
      (sec.blocks||[]).forEach(b=>{add(b.h);add(b.p);(b.ol||[]).forEach(add);if(b.table){(b.table.headers||[]).forEach(add);(b.table.rows||[]).forEach(r=>r.forEach(add));}});
      if(sec.comparison){(sec.comparison.headers||[]).forEach(add);(sec.comparison.rows||[]).forEach(r=>r.forEach(add));}
    });
    const out=[];
    chunks.forEach(chunk=>{
      String(chunk).split(/\r?\n+/).forEach(line=>{
        line=line.replace(/^\s*(?:[•*–—-]|\d+[.)]|[A-Z][.)])\s*/,'').trim();
        if(!line||/^(source|references?|activities|exercises?|answers?|correction)\s*:?$/i.test(line))return;
        // Split long paragraphs into independently testable source statements.
        (line.match(/[^.!?؟؛]+[.!?؟؛]?/gu)||[line]).forEach(part=>{
          part=part.trim().replace(/^[:;,\s]+|[:;,\s]+$/g,'');
          if(part.length>=15&&part.length<=320&&!/^https?:/i.test(part)&&!/^source\s*:/i.test(part))out.push(part);
          // Preserve compact list entries and definitions that are separated by colons.
          else if(part.length>320){part.split(/;\s+|,\s+(?=[A-Z])/).forEach(x=>{x=x.trim();if(x.length>=15&&x.length<=320)out.push(x);});}
        });
      });
    });
    // Short technical lectures often present compact comma-separated feature
    // lists. Keep those source phrases as separate recall units when they are
    // independently meaningful; no new course facts are introduced.
    out.slice().forEach(statement=>{
      statement.split(/,\s+|;\s+|:\s+/).forEach(fragment=>{
        fragment=fragment.trim().replace(/[.;:,]+$/,'');
        if(fragment.length>=15&&fragment.length<=140)out.push(fragment);
      });
    });
    return [...new Set(out)];
  }
  function installLectureQuizBanks(){
    const randomOrder=arr=>{const copy=arr.slice();for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}return copy;};
    const legacyMap={
      literature:{'s1-lit-1':['lit-forms'],'s1-lit-2':['lit-fiction','lit-short-story'],'s1-lit-3':['lit-figures']},
      lingpho:{'s1-li-1':['linguistics-01'],'s1-li-2':['linguistics-02'],'s1-li-3':['linguistics-03'],'s1-ph-1':['phonetics-01'],'s1-ph-2':['phonetics-02'],'s1-ph-3':['phonetics-03'],'s1-ph-4':['phonetics-04'],'s1-ph-5':['phonetics-05'],'s1-ph-6':['phonetics-06']},
      civilization:{'civ-intro':['civ-intro'],'civ-celts':['civ-celts'],'civ-romans':['civ-romans'],'civ-anglosaxons':['civ-anglosaxons'],'civ-vikings':['civ-vikings'],'civ-norman':['civ-norman'],'civ-feudalism':['civ-feudalism']},
      ttu:{'ttu-intro':['ttu-intro'],'ttu-prerequisites':['ttu-prerequisites'],'ttu-research':['ttu-research'],'ttu-academic':['ttu-academic'],'ttu-aims':['ttu-aims'],'ttu-types':['ttu-types'],'ttu-sources':['ttu-sources']},
      'written-expression':{'s1-we-1':['we-sentence'],'s1-we-2':['we-types'],'s1-we-3':['we-phrases-clauses'],'s1-we-4':['we-independent-dependent'],'s1-we-5':['we-sentence-structures'],'s1-we-6':['we-sentence-patterns']},
      grammar:{'s1-gr-parts':['gr-parts-speech'],'s1-gr-tenses':['gr-present-tenses','s1-gr-tenses'],'s1-gr-structure':['gr-sentence-structure'],'s1-gr-cond':['gr-conditionals'],'s1-gr-passive':['gr-passive-voice']},
      'algerian-history':{'s1-alg-3':['hist-byzantine'],'s1-alg-5':['hist-islamic-conquests']}
    };
    DATA.subjects.forEach(sub=>{
      const mappings=legacyMap[sub.id]||{};
      sub.lessons.forEach(l=>{if(!(questionPools[l.id]||[]).length){const mapped=(mappings[l.id]||[]).flatMap(k=>questionPools[k]||[]);if(mapped.length)questionPools[l.id]=mapped;}});
      const lectureItems=sub.lessons.filter(l=>!l.supplementary && (l.section||'Lectures')!=='Exercises' && !/^(exercise|practice|test|correction|revision)$/i.test(l.displayType||''));
      const allFacts=lectureItems.map(l=>({lesson:l,facts:sourceFacts(l)}));
      allFacts.forEach(({lesson:l,facts},idx)=>{
        const pool=questionPools[l.id]||[];
        const usable=[...pool];
        const otherFacts=allFacts.filter(x=>x.lesson.id!==l.id).flatMap(x=>x.facts.map(f=>({text:f,lesson:x.lesson.title})));
        const uniqueFacts=facts.slice();
        // A lecture must have a full practice set. For compact source notes, use
        // separately stated list items/definitions first; never fabricate facts.
        const target=Math.max(15,usable.length);
        const generated=[];
        const stems=[
          `Which statement is specifically supported by “${l.title}”?`,
          `According to “${l.title}”, which of the following is accurate?`,
          `Which detail belongs to the lecture “${l.title}”?`,
          `Choose the statement that correctly reflects “${l.title}”.`,
          `Which point should be remembered from “${l.title}”?`
        ];
        const seen=new Set(usable.map(x=>x.text));
        for(let i=0;i<uniqueFacts.length&&usable.length+generated.length<target;i++){
          const fact=uniqueFacts[i];
          if(seen.has(fact))continue;
          const distractors=[];
          for(let j=0;j<otherFacts.length&&distractors.length<3;j++){
            const candidate=otherFacts[(i*7+j*11+idx)%otherFacts.length];
            if(candidate.text!==fact&&!distractors.includes(candidate.text)&&candidate.text.length<=320)distractors.push(candidate.text);
          }
          if(distractors.length<3)continue;
          const options=randomOrder([fact,...distractors]);
          generated.push(q(`${l.id}-recall-${String(generated.length+1).padStart(2,'0')}`,stems[(i+idx)%stems.length],options,options.indexOf(fact),`This statement is taken directly from the source material for “${l.title}”. Review the related paragraph or section to reinforce the detail.`,l.title));
          seen.add(fact);
        }
        questionPools[l.id]=usable.concat(generated);
      });
    });
  }
  installLectureQuizBanks();

  function renderHome(){ app.innerHTML = homeMarkup; renderSubjects(); updateStats(); window.scrollTo(0,0); }
  function renderSubjects(){ const grid=$('#subjectGrid'); if(!grid)return; grid.innerHTML=DATA.subjects.map((s,i)=>`<a class="subject-card ${s.tone}" href="#subject/${s.id}"><div class="subject-card-head"><span class="subject-icon">${s.icon}</span><span class="subject-index">0${i+1}</span></div><div><span class="subject-semester">Semestre 1 · Semestre 2</span><h3>${s.name}</h3><p>${s.description}</p></div><div class="subject-card-foot"><span>Explore subject</span><span class="arrow">↗</span></div></a>`).join(''); }
  function updateStats(){const attempts=state.attempts.length, answered=state.answeredIds.length, history=Object.values(state.questionHistory), totalResponses=history.reduce((n,h)=>n+h.count,0), correct=history.reduce((n,h)=>n+h.correct,0); const a=$('#statAttempts'),b=$('#statAnswered'),c=$('#statAccuracy'); if(a)a.textContent=attempts; if(b)b.textContent=answered; if(c)c.textContent=totalResponses?Math.round(correct/totalResponses*100)+'%':'—'; const queue=$('#revisionQueue'); if(queue){const missed=Object.entries(state.questionHistory).filter(([,h])=>h.incorrect>0).sort((a,b)=>(b[1].last||0)-(a[1].last||0)).slice(0,5);const revisionItems=(state.revision||[]).filter(r=>r.nextIndex<r.dueDates.length).sort((a,b)=>a.dueDates[a.nextIndex].localeCompare(b.dueDates[b.nextIndex])).slice(0,5);queue.innerHTML=`<div class="queue-head"><div><div class="eyebrow">YOUR REVISION LIST</div><h3>${missed.length?'Worth another look.':'Keep your learning fresh.'}</h3></div><span>${missed.length} questions · ${revisionItems.length} lessons</span></div>${missed.map(([id,h])=>{const q=Object.values(questionPools).flat().find(item=>item.id===(h.questionId||id.split('::').pop()));return `<div class="queue-row"><span class="queue-mark">↻</span><div><b>${q?q.text:'Question to revisit'}</b><small>${h.lesson} · ${h.incorrect} incorrect ${h.incorrect===1?'answer':'answers'}</small></div><a href="#subject/${h.subject}">Review →</a></div>`}).join('')}${revisionItems.map(r=>{const due=r.dueDates[r.nextIndex];const dueLabel=new Date(due+'T00:00:00').toLocaleDateString(undefined,{day:'numeric',month:'short'});return `<div class="queue-row"><span class="queue-mark">◷</span><div><b>${r.title}</b><small>${r.subjectName} · Suggested review ${dueLabel}</small></div><a href="#lesson/${r.subject}/${r.lesson}">Open lesson →</a></div>`}).join('')}${!missed.length&&!revisionItems.length?'<div class="queue-empty"><span>✦</span><div><b>Your revision list is clear.</b><small>Questions you get wrong and lessons to revisit will appear here.</small></div></div>':''}`;}}
  function subject(id){return DATA.subjects.find(s=>s.id===id)}

  function lesson(sub,id){return sub?.lessons.find(l=>l.id===id)}
  function route(){ const hash=location.hash||'#home'; state.lastRoute=hash; save(); const bits=hash.replace(/^#/,'').split('/'); if(bits[0]==='subject'&&bits[1])return renderSubject(bits[1]); if(bits[0]==='lesson'&&bits[1]&&bits[2])return renderLesson(bits[1],bits[2]); if(bits[0]==='quiz'&&bits[1])return renderQuizSetup(bits[1],bits[2]); if(bits[0]==='practice'&&bits[1]&&bits[2])return renderPractice(bits[1],bits[2]); if((bits[0]==='cheats'||bits[0]==='revision-sheets')&&bits[1])return renderCheats(bits[1]); if(bits[0]==='exercises'&&bits[1])return renderExercises(bits[1]); if(bits[0]==='results')return renderResults(); if(bits[0]==='credits')return renderCredits(); if(['subjects','how','revision'].includes(bits[0])){renderHome();setTimeout(()=>document.getElementById(bits[0])?.scrollIntoView({behavior:'smooth'}),30);return;} if(bits[0]==='home'||!bits[0]){renderHome(); return;} renderNotFound(); }
  function shell(content){app.innerHTML=`<div class="page-shell"><div class="page-top"><a class="back-link" href="#home">← Home</a><span class="page-brand">studify <i>✦</i></span></div>${content}</div>`; window.scrollTo(0,0)}
  function renderSubject(id){
    const s=subject(id);if(!s)return renderNotFound();activeSubject=s;
    const sems=[{id:'1',label:'Semestre 1'},{id:'2',label:'Semestre 2'}];
    const lessonRow=(l,i)=>`<a class="lesson-row lesson-row-link" href="#lesson/${s.id}/${l.id}" aria-label="Open ${l.title}"><div class="lesson-num">${l.supplementary?'↗':String(l.lectureNumber||i+1).padStart(2,'0')}</div><div class="lesson-row-main"><span class="lesson-tag">${l.tag||'LECTURE'}</span><h3>${l.supplementary?'Additional topic: ':''}${l.title}</h3></div><span class="row-arrow" aria-hidden="true">↗</span></a>`;
    const plannedRow=p=>p.missing?`<article class="lesson-row missing-lecture"><div class="lesson-num">${String(p.lectureNumber||'—').padStart(2,'0')}</div><div class="lesson-row-main"><span class="missing-badge">MISSING</span><h3>${p.title||'Lecture '+p.lectureNumber}</h3><p>${p.note}</p></div><span class="missing-symbol">—</span></article>`:`<article class="lesson-row planned-lecture"><div class="lesson-num">—</div><div class="lesson-row-main"><span class="lesson-tag">NOT AVAILABLE YET</span><h3>${p.title}</h3><p>${p.note}</p></div><span class="missing-symbol">—</span></article>`;
    const semHtml=sems.map(sem=>{
      const lessons=s.lessons.filter(l=>String(l.semester||'1')===sem.id);
      const planned=(s.planned||[]).filter(p=>(s.id==='literature'&&p.title==='Poetry')?sem.id==='2':sem.id==='1');
      const sections=[...new Set(lessons.map(l=>l.section||'Lectures'))];
      const usedPlanned=new Set();
      const body=sections.map(section=>{
        const group=lessons.filter(l=>(l.section||'Lectures')===section);
        const groupPlanned=(section==='Lectures'||sections.length===1)?planned.filter(p=>!usedPlanned.has(p)&&p.title!=='Poetry'): [];
        groupPlanned.forEach(p=>usedPlanned.add(p));
        const items=[...group.map(l=>({kind:'lesson',item:l})),...groupPlanned.map(p=>({kind:'planned',item:p}))].sort((a,b)=>(a.item.lectureNumber||999)-(b.item.lectureNumber||999));
        return `<div class="semester-subsection"><div class="content-heading"><div><div class="eyebrow">SECTION</div><h3>${section}</h3>${s.sectionNotes?.[section]?`<p class="section-note">${s.sectionNotes[section]}</p>`:''}</div><span class="muted">${group.filter(x=>!x.supplementary).length} course items${group.some(x=>x.supplementary)?` · ${group.filter(x=>x.supplementary).length} additional topics`:''}</span></div><div class="lesson-list">${items.map((x,i)=>x.kind==='planned'?plannedRow(x.item):lessonRow(x.item,i)).join('')}</div></div>`;
      }).join('');
      const remainingPlanned=planned.filter(p=>!usedPlanned.has(p));
      const extra=remainingPlanned.length?`<div class="semester-subsection"><div class="content-heading"><div><div class="eyebrow">COURSE SEQUENCE</div><h3>Planned material</h3></div></div><div class="lesson-list">${remainingPlanned.map(plannedRow).join('')}</div></div>`:'';
      return `<section class="semester-panel"><div class="content-heading"><div><div class="eyebrow">YOUR COURSE</div><h2>${sem.label}</h2></div><span class="muted">${lessons.filter(x=>!x.supplementary).length} course items</span></div>${body}${extra}${!lessons.length&&!remainingPlanned.length?`<div class="semester-empty"><span>✦</span><div><b>Content coming later</b><p>This semester has been reserved and will be added when its course materials are available.</p></div></div>`:''}</section>`;
    }).join('');
    shell(`<div class="page-intro"><div class="eyebrow">${s.code} · FIRST YEAR</div><h1>${s.name}<span class="heading-period">.</span></h1><p>${s.description}</p></div><div class="subject-tools"><a class="tool-tile" href="#revision-sheets/${s.id}"><span>✧</span><b>Revision Sheets</b><small>Quick lesson refreshers</small></a><a class="tool-tile" href="#exercises/${s.id}"><span>✎</span><b>Quizzes &amp; exercises</b><small>Test and apply your knowledge</small></a><a class="tool-tile" href="#quiz/${s.id}/final"><span>✳</span><b>Final subject quiz</b><small>Questions across available lessons</small></a></div>${semHtml}<div class="subject-footer-actions"><a class="button primary" href="#quiz/${s.id}/final">Take final quiz <span>→</span></a><a class="button quiet" href="#practice/${s.id}/${s.lessons[0]?.id||''}">Written practice</a></div>`);
  }
  function studyTip(sec){const h=sec.heading.toLowerCase();if(/plot structure|five stages|5 stages/.test(h))return 'Remember the order: E–R–C–F–R — Exposition, Rising action, Climax, Falling action, Resolution.';if(/point of view/.test(h))return 'Quick clue: I = first person, you = second person, he/she/they = third person.';if(/setting/.test(h))return 'Ask two questions: WHEN does it happen? WHERE does it happen?';if(/conflict/.test(h))return 'Internal = inside the character. External = outside the character.';if(/protagonist|antagonist|characters/.test(h))return 'Protagonist = the central character. Antagonist = the opposing force.';if(/metaphor/.test(h))return 'Metaphor = direct comparison. No “like” or “as”.';if(/simile/.test(h))return 'Simile gives you a comparison clue: look for “like” or “as”.';if(/personification/.test(h))return 'Personification: imagine a non-human thing behaving like a person.';if(/oxymoron/.test(h))return 'Oxymoron = two opposite ideas placed together, such as “bitter sweet”.';if(/hyperbole/.test(h))return 'Hyperbole = an exaggeration, not a literal statement.';if(/understatement/.test(h))return 'Understatement makes something sound smaller or less serious than it really is.';if(/synecdoche/.test(h))return 'Synecdoche: a part stands for the whole, or the whole stands for a part.';if(/fiction|non-fiction/.test(h))return 'Fiction = imagined. Non-fiction = factual.';if(/^what is|definition|the theme|theme/.test(h))return 'Try to explain the idea in one clear sentence, then give one example.';return '';}

  /* Civilization: underline dates so they are easy to spot. Text is never altered, only wrapped. */
  const DATE_RE=/\b(?:\d{3,4}\s*[–-]\s*\d{3,4}\s*(?:BC|AD|BCE|CE)|\d{1,4}\s+to\s+\d{1,4}\s*(?:BC|AD|BCE|CE)|\d{1,4}\s*(?:BC|AD|BCE|CE)|\d{1,2}(?:st|nd|rd|th)\s+century(?:\s+(?:BC|AD|BCE|CE))?|\d{3,4}\s*[–-]\s*\d{3,4}|1\d{3}|20\d{2}|[5-9]\d{2})\b/g;
  function markDates(text){return typeof text==='string'?text.replace(DATE_RE,m=>'<span class="date-mark">'+m+'</span>'):text}
  /* Hierarchy diagram: stacked pyramid tiers (names inside), optional arrows between tiers, then a short explanation. */
  function diagramHtml(d){const n=d.tiers.length,HT=60,HC=d.links?50:3,T=n*HT+(n-1)*HC,TOP=.24;let y=0;const rows=[];
    d.tiers.forEach((name,i)=>{const w0=TOP+(1-TOP)*y/T,w1=TOP+(1-TOP)*(y+HT)/T,l0=(1-w0)*50,l1=(1-w1)*50,r0=100-l0,r1=100-l1,mid=((l0+l1)/2).toFixed(2),mix=n>1?Math.round(38-i*(28/(n-1))):30;
      rows.push('<li class="hier-tier" style="--mix:'+mix+'%;padding:0 '+mid+'%;clip-path:polygon('+l0.toFixed(2)+'% 0,'+r0.toFixed(2)+'% 0,'+r1.toFixed(2)+'% 100%,'+l1.toFixed(2)+'% 100%)"><span>'+name+'</span></li>');
      y+=HT;
      if(i<n-1){y+=HC;rows.push(d.links?'<li class="hier-link"><span class="hier-chip down"><i aria-hidden="true">↓</i>'+d.links[i].down+'</span><span class="hier-chip up"><i aria-hidden="true">↑</i>'+d.links[i].up+'</span></li>':'<li class="hier-gap" aria-hidden="true"></li>')}});
    return '<figure class="hier-diagram"><figcaption class="hier-title">'+d.title+'</figcaption><div class="hier-body'+(d.axis?' has-axis':'')+'">'+(d.axis?'<div class="hier-axis" aria-hidden="true"><span>'+d.axis+'</span></div>':'')+'<ol class="hier-tiers" aria-label="'+d.title+', from top to bottom">'+rows.join('')+'</ol></div></figure><p class="hier-explain">'+d.explain+'</p>'}
  function listHtml(items,src){return `<ol class="numbered-list${src?' source-numbered':''}">${items.map(it=>typeof it==='string'?`<li>${it}</li>`:`<li>${it.t}<ol class="numbered-list">${it.sub.map(x=>`<li>${x}</li>`).join('')}</ol></li>`).join('')}</ol>`}
  function blocksHtml(blocks){return blocks.map(b=>b.p!==undefined?`<p class="course-paragraph">${b.p}</p>`:b.h!==undefined?`<h3 class="source-sub">${b.h}</h3>`:b.ol?listHtml(b.ol,b.src):b.table?`<div class="comparison-block"><div class="comparison-scroll"><table class="comparison-table"><thead><tr>${b.table.headers.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${b.table.rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`:'').join('')}
  function groupCourseBlocks(blocks){const groups=[];let current={title:'Introduction',blocks:[]};blocks.forEach(b=>{if(b.h!==undefined){if(current.blocks.length||current.title!=='Introduction')groups.push(current);current={title:b.h,blocks:[]};}else current.blocks.push(b);});if(current.blocks.length||!groups.length)groups.push(current);return groups;}

  // Compact, non-collapsing lesson presentation. Course wording stays intact;
  // paragraphs are only divided at sentence boundaries for easier reading.
  function cleanSourceText(text){
    return String(text).replace(/Briney,\s*Amanda\.\s*\(2022,\s*June\s*2\)\.\s*Geography of the United States of America\.\s*Retrieved from\s+https?:\/\/\S+/gi,'').replace(/\s*—\s*An Illustrated History of Britain/gi,'').replace(/https?:\/\/\S+/g,'').trim();
  }
  function compactParagraph(text){
    const cleaned=cleanSourceText(text);
    if(!cleaned)return '';
    const parts=cleaned.split(/(?<=[.!?])\s+(?=[A-Z0-9“‘(])/);
    return parts.map(part=>`<p class="course-paragraph">${part}</p>`).join('');
  }
  function compactBlocks(blocks){
    return blocks.filter(b=>{
      if(typeof b.p!=='string') return true;
      const t=b.p.trim();
      if(/^\s*source\s*:/i.test(t)) return false;
      if(/^(Celtic Tribe[’']s Houses|Celtic Warriors)$/i.test(t)) return false;
      if(/^https?:\/\//i.test(t)) return false;
      if(/^Daniel Jones pronouncing the cardinal vowels:/i.test(t)) return false;
      if(/^Carr,\s*Ph\.\s*2008\./i.test(t)) return false;
      return true;
    }).map(b=>b.p!==undefined?compactParagraph(b.p):b.h!==undefined?`<h3 class="source-sub">${b.h}</h3>`:b.ol?listHtml(b.ol,b.src):b.table?`<div class="comparison-block"><div class="comparison-scroll"><table class="comparison-table"><thead><tr>${b.table.headers.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${b.table.rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`:'').join('');
  }
  function aidCardHtml(x){return `${x.comparison?`<div class="comparison-block"><h3>${x.comparison.title}</h3><div class="comparison-scroll"><table class="comparison-table"><thead><tr>${x.comparison.headers.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${x.comparison.rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`:''}${x.example?`<div class="example-card"><span class="example-label">${x.example.title}</span><p>${x.example.text}</p></div>`:''}${x.memoryTip?`<div class="memory-card"><span class="memory-icon">✳</span><div><b>Memory trick</b><p>${x.memoryTip}</p></div></div>`:''}${x.note?`<div class="lecture-note">${x.note}</div>`:''}`}
  function aidScore(a,hay){const words=[a.example?.title,a.example?.text,a.memoryTip,a.note,a.comparison?.title].filter(Boolean).join(' ').toLowerCase().match(/[a-z]{4,}/g)||[];return words.reduce((n,w)=>n+(hay.includes(w)?1:0),0)}
  function contextualStudyAid(text,sid,seen){
    const t=text.toLowerCase();const kind=sid==='civilization'?(/celtic invasion|iberian|successive waves/.test(t)?'celtic-invasion':/roundhouse|celtic.*house|houses/.test(t)?'celtic-house':/claudius|julius caesar|hadrian|roman invasion/.test(t)?'roman-events':/anglo.saxon/.test(t)?'anglo-saxon':/norman|william the conqueror/.test(t)?'norman':/slave|triangular trade/.test(t)?'slave-trade':''):sid==='lingpho'?(/phoneme|allophone|minimal pair/.test(t)?'phoneme':/morpholog|morpheme|prefix|suffix/.test(t)?'morphology':/syntax|sentence|phrase|clause/.test(t)?'syntax':/semantics/.test(t)?'semantics':/pragmatics|context|speech act/.test(t)?'pragmatics':/sociolingu|dialect|accent|register/.test(t)?'sociolinguistics':/phonetic|articulation|vocal tract|vowel|consonant/.test(t)?'phonetics':''):'';if(!kind||(seen&&seen.has(kind)))return '';if(seen)seen.add(kind);let example='',memory='';
    if(sid==='civilization'){
      if(/celtic invasion|iberian|successive waves/.test(t)){example='The lecture describes a chain: the Celts arrived in successive waves, displaced the Iberians, and later mixed and co-existed with them.';memory='Remember the sequence: arrival → conflict → settlement → cultural mixing.';}
      else if(/roundhouse|celtic.*house|houses/.test(t)){example='When revising a Celtic roundhouse, connect its round shape with the thatched roof and walls made from local materials.';memory='House = shape + roof + wall material.';}
      else if(/claudius|julius caesar|hadrian|roman invasion/.test(t)){example='Keep Caesar’s expeditions in 55 and 54 BC separate from Claudius’ successful invasion in 43 AD.';memory='Caesar tried first; Claudius completed the successful invasion.';}
      else if(/anglo.saxon/.test(t)){example='Use the lecture’s dates and named groups to distinguish the Anglo-Saxon period from the Roman period.';memory='Anchor each historical period to its dates before memorizing its events.';}
      else if(/norman|william the conqueror/.test(t)){memory='For a conquest lecture, revise the cause, the event, the main actors, and the consequences in that order.';}
      else if(/slave|triangular trade/.test(t)){memory='For the trade topic, organize revision around its stages, causes, and effects as listed in the lecture.';}
    }
    if(sid==='lingpho'){
      if(/phoneme|allophone|minimal pair/.test(t)){example='A minimal-pair example: “pat” and “bat” differ by one speech sound, /p/ and /b/.';memory='Phoneme = sound that can distinguish meaning; allophone = a pronunciation variant of a phoneme.';}
      else if(/morpholog|morpheme|prefix|suffix/.test(t)){example='In “unhelpful”, un- is a prefix, help is the root, and -ful is a suffix.';memory='Break a word into meaningful parts: prefix + root + suffix.';}
      else if(/syntax|sentence|phrase|clause/.test(t)){example='In “The student reads a book”, “The student” is the subject and “reads a book” is the predicate.';memory='For sentence analysis, find the main verb first, then identify its subject.';}
      else if(/semantics/.test(t)){example='Semantics focuses on the meaning expressed by words and sentences.';memory='Semantics: meaning in the linguistic expression.';}
      else if(/pragmatics|context|speech act/.test(t)){example='“It is cold here” can describe the temperature, but in context it may function as a request to close a window.';memory='Pragmatics: interpret the utterance together with its context.';}
      else if(/sociolingu|dialect|accent|register/.test(t)){example='The same language may be used differently across regions, social groups, and situations.';memory='Sociolinguistics connects language with society.';}
      else if(/phonetic|articulation|vocal tract|vowel|consonant/.test(t)){memory='For each speech sound, revise its place of articulation, manner of articulation, and voicing when those features are part of the lecture.';}
    }
    if(!example&&!memory)return '';
    return `${example?`<div class="example-card"><span class="example-label">Study example</span><p>${example}</p></div>`:''}${memory?`<div class="memory-card"><span class="memory-icon">✳</span><div><b>Memory trick</b><p>${memory}</p></div></div>`:''}`;
  }

  questionPools['s1-gr-tenses']=[
    q('s1-gr-tenses-q1',"Form of the past simple?",["had + V3", "V2", "was / were + V-ing", "have / has + V3"],1,"Official page answer: V2",'Tenses'),
    q('s1-gr-tenses-q2',"Which tense shows an action in progress at a past moment?",["Past simple", "Past perfect", "Past continuous", "Present continuous"],2,"Official page answer: Past continuous",'Tenses'),
    q('s1-gr-tenses-q3',"\"The train had left before I arrived.\" uses the\u2026",["past simple", "past continuous", "present perfect", "past perfect"],3,"Official page answer: past perfect",'Tenses'),
    q('s1-gr-tenses-q4',"Form of the past perfect continuous?",["had been + V-ing", "have been + V-ing", "will have been + V-ing", "was + V3"],0,"Official page answer: had been + V-ing",'Tenses'),
    q('s1-gr-tenses-q5',"Use of the present simple?",["Happening now", "Habits and facts", "Before another past action", "Predictions"],1,"Official page answer: Habits and facts",'Tenses'),
    q('s1-gr-tenses-q6',"\"She is studying now.\" is\u2026",["present simple", "present perfect", "present continuous", "future continuous"],2,"Official page answer: present continuous",'Tenses'),
    q('s1-gr-tenses-q7',"Form of the present perfect?",["had + V3", "am / is / are + V-ing", "will + V", "have / has + V3"],3,"Official page answer: have / has + V3",'Tenses'),
    q('s1-gr-tenses-q8',"Which present tense is used for something that started before and is still going on?",["Present perfect continuous", "Present simple", "Present continuous", "Past continuous"],0,"Official page answer: Present perfect continuous",'Tenses'),
    q('s1-gr-tenses-q9',"\"since\" is followed by\u2026",["a period", "a starting point", "a past participle", "an agent"],1,"Official page answer: a starting point",'Tenses'),
    q('s1-gr-tenses-q10',"Which phrase takes \"for\"?",["Monday", "last Monday", "3 days", "2020"],2,"Official page answer: 3 days",'Tenses'),
    q('s1-gr-tenses-q11',"Form of the future continuous?",["will + V", "will have + V3", "am + V-ing", "will be + V-ing"],3,"Official page answer: will be + V-ing",'Tenses'),
    q('s1-gr-tenses-q12',"\"By June, I will have graduated.\" is\u2026",["future perfect", "future simple", "future continuous", "present perfect"],0,"Official page answer: future perfect",'Tenses'),
    q('s1-gr-tenses-q13',"Which is a use of the future simple?",["Duration up to a past moment", "Decisions now, predictions, promises", "Habits and facts", "Finished action at a past time"],1,"Official page answer: Decisions now, predictions, promises",'Tenses'),
    q('s1-gr-tenses-q14',"For plans, the lesson says to use\u2026",["will have been", "had been", "be going to", "used to"],2,"Official page answer: be going to",'Tenses'),
    q('s1-gr-tenses-q15',"V3 means the\u2026",["past form", "present form", "-ing form", "past participle"],3,"Official page answer: past participle",'Tenses'),
  ];
  function textPages(l){
    const x=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    const box='border:1px solid;border-radius:12px;padding:12px;margin:14px 0';let h='',rows=[],open=false;
    const table=()=>{if(rows.length){h+='<div style="overflow-x:auto"><table style="border-collapse:collapse;width:100%">'+rows.map((r,n)=>'<tr>'+r.split('|').map(c=>`<td style="border:1px solid #8886;padding:8px;${n?'':'font-weight:700'}">${x(c)}</td>`).join('')+'</tr>').join('')+'</table></div>';rows=[];}};
    const close=()=>{table();if(open){h+='</div>';open=false;}};
    if(l.trick)h+=`<div style="${box}"><b>Memory tricks (study aid)</b><ul>${l.trick.map(v=>`<li>${x(v)}</li>`).join('')}</ul></div>`;
    const lines=l.text.join('\n').split('\n').reduce((o,v)=>{const p=o[o.length-1]||'';if(p.length>40&&!/[.:?!|)]$/.test(p)&&/^[a-z(]|^[A-Z][a-z]+[ ,]/.test(v)&&!/^(## |\d)/.test(p))o[o.length-1]=p+' '+v;else o.push(v);return o;},[]);
    lines.forEach(raw=>{const s=raw.trim();if(!s)return;if(s.includes('|'))return rows.push(s);table();let m;
      const clean=s.replace(/^##\s*/, '').replace(/^[-–]\s*/, '');
      const markdownHeading=s.startsWith('## '), alphaHeading=/^[A-Z]\.\s+/.test(s), numberedHeading=/^(\d+\.)+\d*\s+[A-Z][^.]{0,55}$/.test(s);
      const colonHeading=/^[^•\-–].{1,68}:$/.test(clean) && !/^https?:/i.test(clean);
      const labelHeading=/^(Objectives?|Introduction|General introduction|Definition|Conclusion|Examples?|Types?|Characteristics|Importance|Functions|Uses|Notes|Summary|Practice|Exercise|Activity|Remember|Key idea|Main points|Warm[- ]?up|Pre[- ]?writing|While[- ]?writing|Post[- ]?writing)\s*:?$/i.test(clean);
      if(markdownHeading||alphaHeading||numberedHeading||colonHeading||labelHeading){
        close();const t=clean.replace(/:$/,'');
        if(/^(Remember|Key Idea|Careful|Example|Common mistake)/i.test(t)){h+=`<div style="${box}"><b>${x(t)}</b>`;open=true;}
        else h+=`<h3 class="source-sub" style="margin:22px 0 9px;padding-bottom:7px;border-bottom:1px solid #8884">${x(t)}</h3>`;
      }else if(m=s.match(/^(\d{1,2})[.)]\s*(.+)/))h+=`<div style="display:flex;gap:10px;margin:8px 0"><b style="min-width:26px;height:26px;border:1px solid;border-radius:50%;text-align:center">${m[1]}</b><span>${x(m[2])}</span></div>`;
      else if(m=s.match(/^[•–✓\-]\s*(.+)/))h+=`<div style="display:flex;gap:10px;margin:6px 0 6px 6px"><b>•</b><span>${x(m[1])}</span></div>`;
      else h+=`<p style="margin:8px 0;line-height:1.75;overflow-wrap:anywhere">${x(s)}</p>`;
    });close();return `<div dir="${l.rtl?'rtl':'ltr'}" class="source-text-lesson">${h}</div>`;
  }
  function verbatimSections(l,sid,aidSeen){
    const aids=(l.aids||[]).slice(),used=new Set();
    const body=l.sections.map((sec,i)=>{
      const groups=groupCourseBlocks(sec.blocks);let content=groups.map(g=>{
        const groupText=g.title+' '+g.blocks.map(b=>b.p||b.h||'').join(' ');
        const support=[];aids.forEach((a,ai)=>{if(!used.has(ai)&&aidScore(a,groupText)>=1){used.add(ai);support.push(aidCardHtml(a));}});
        const contextAid=contextualStudyAid(groupText,sid,aidSeen);
        return `${g.title==='Introduction'?'':`<h3 class="source-sub">${g.title}</h3>`}${compactBlocks(g.blocks)}${support.join('')}${contextAid}`;
      }).join('');
      // Place unmatched learning aids in this lecture's middle section, never in a separate appendix.
      if(i===Math.floor(l.sections.length/2)){aids.forEach((a,ai)=>{if(!used.has(ai)){used.add(ai);content+=aidCardHtml(a);}});}
      return `<section class="lecture-section"><span class="section-count">${String(i+1).padStart(2,'0')}</span><div><h2>${sec.heading}</h2>${content}</div></section>`;
    }).join('');
    return body;
  }
  function renderLesson(sid,lid){
    const s=subject(sid),l=lesson(s,lid);if(!s||!l)return renderNotFound();activeSubject=s;activeLesson=l;
    const md=s.id==='civilization'?markDates:x=>x;
    const aidSeen=new Set();
    const sectionHtml=l.text?textPages(l):l.pages?l.pages.map((p,i)=>`<figure style="margin:0 0 16px"><img src="${p}" loading="lazy" alt="${l.title}, page ${i+1}" style="width:100%;height:auto"></figure>`).join(''):l.verbatim?verbatimSections(l,sid,aidSeen):l.sections.map((sec,i)=>{
      const h=sec.heading.toLowerCase();const body=sec.body||'';
      const blockGroups=sec.blocks?groupCourseBlocks(sec.blocks):[];
      const blockContent=blockGroups.map(g=>{const text=g.title+' '+g.blocks.map(b=>b.p||b.h||'').join(' ');return `${g.title==='Introduction'?'':`<h3 class="source-sub">${g.title}</h3>`}${compactBlocks(g.blocks)}${contextualStudyAid(text,sid,aidSeen)}`;}).join('');
      const aids=(l.aids||[]);const related=aids.filter(a=>aidScore(a,(sec.heading+' '+body).toLowerCase())>=1);
      const support=related.map(a=>aidCardHtml(a)).join('');const contextAid=body?contextualStudyAid(sec.heading+' '+body,sid,aidSeen):'';
      const bodyContent=body?`${/what is|definition|the plot|the conflict|the setting|the theme|point of view|metaphor|simile|personification|oxymoron|hyperbole|understatement|synecdoche|characters|protagonist|antagonist/.test(h)?`<div class="definition-card"><span class="callout-label">KEY IDEA</span><p>${md(body)}</p></div>`:`<p class="course-paragraph">${md(body)}</p>`}${sec.bullets?`<ol class="numbered-list">${sec.bullets.map(b=>`<li>${md(b)}</li>`).join('')}</ol>`:''}${sec.comparison?`<div class="comparison-block"><h3>${sec.comparison.title}</h3><div class="comparison-scroll"><table class="comparison-table"><thead><tr>${sec.comparison.headers.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${sec.comparison.rows.map(row=>`<tr>${row.map(cell=>`<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`:''}${sec.example?`<div class="example-card"><span class="example-label">${sec.example.title}</span><p>${md(sec.example.text)}</p></div>`:''}${sec.memoryTip?`<div class="memory-card"><span class="memory-icon">✳</span><div><b>Memory tip</b><p>${sec.memoryTip}</p></div></div>`:''}${sec.note?`<div class="lecture-note">${md(cleanSourceText(sec.note))}</div>`:''}${sec.diagram?diagramHtml(sec.diagram):''}${support}${contextAid}`:'';
      return `<section class="lecture-section"><span class="section-count">${String(i+1).padStart(2,'0')}</span><div><h2>${sec.heading}</h2>${bodyContent}${blockContent}</div></section>`;
    }).join('');
    const itemType=l.displayType||'Lecture';const hasQuiz=!!(questionPools[lid]&&questionPools[lid].length);const hasPractice=!!(l.practice&&l.practice.length);
    const sequence=s.lessons.filter(x=>!x.supplementary&&String(x.semester||'1')===String(l.semester||'1')&&(x.section||'Lectures')===(l.section||'Lectures')).sort((a,b)=>(a.lectureNumber||999)-(b.lectureNumber||999));
    const idx=sequence.findIndex(x=>x.id===lid),next=sequence[idx+1];
    const nextBlock=next?`<div class="next-lecture"><a class="button primary" href="#lesson/${sid}/${next.id}">Continue to Next ${itemType} <span>→</span></a><small>${next.displayType||'Lecture'} ${next.lectureNumber||idx+2}: ${next.title}</small></div>`:`<div class="next-lecture"><a class="button primary" href="#subject/${sid}">Back to ${s.name} <span>→</span></a></div>`;
    shell(`<div class="breadcrumb"><a href="#subject/${sid}">${s.name}</a><span>/</span><span>${l.title}</span></div><div class="page-intro lecture-intro"><div class="eyebrow">${l.supplementary?'ADDITIONAL TOPIC':`${itemType.toUpperCase()} ${String(l.lectureNumber||1).padStart(2,'0')}`} · ${String(l.semester||'1')==='2'?'SEMESTRE 2':'SEMESTRE 1'} · ${l.section||l.tag}</div><h1>${l.supplementary?l.title:`${itemType} ${l.lectureNumber||1}: ${l.title}`}</h1>${l.subtitle?`<p>${l.subtitle}</p>`:''}</div>${hasQuiz?`<div class="lecture-actions"><a class="button primary" href="#quiz/${sid}/${lid}">Take this ${itemType.toLowerCase()}’s quiz <span>→</span></a>${hasPractice?`<a class="button quiet" href="#practice/${sid}/${lid}">Written practice</a>`:''}<a class="button quiet" href="#revision-sheets/${sid}">Revision Sheets</a></div>`:`<div class="lecture-actions"><a class="button quiet" href="#revision-sheets/${sid}">Revision Sheets</a></div>`}<div class="lecture-body">${sectionHtml}</div>${hasQuiz?`<div class="lecture-actions bottom-quiz"><a class="button primary" href="#quiz/${sid}/${lid}">Test your understanding <span>→</span></a></div>`:''}${nextBlock}`);
  }
  function renderCheats(sid){
    const s=subject(sid);if(!s)return renderNotFound();
    const sems=[{id:'1',label:'Semestre 1'},{id:'2',label:'Semestre 2'}];
    const html=sems.map(sem=>{
      const ls=s.lessons.filter(l=>String(l.semester||'1')===sem.id);
      if(!ls.length)return `<section class="semester-panel"><div class="content-heading"><h2>${sem.label}</h2></div><div class="semester-empty"><span>✦</span><div><b>Content coming later</b><p>Revision material for this semester will appear here when the lectures are added.</p></div></div></section>`;
      const sections=[...new Set(ls.map(l=>l.section||'Lectures'))];
      return `<section class="semester-panel semester-master-sheet"><div class="content-heading"><h2>${sem.label} · Complete subject review</h2></div><p class="revision-intro">A single revision sheet covering every lecture available in this semester. Use it for a fast final review before a test or examination.</p>${sections.map(section=>`<div class="semester-subsection"><div class="content-heading"><h3>${section}</h3></div>${ls.filter(l=>(l.section||'Lectures')===section).map(l=>{const topics=[];const recap=[];(l.sections||[]).forEach(sec=>{topics.push(sec.heading);(sec.blocks||[]).filter(b=>b.h&&!/^source/i.test(b.h)).forEach(b=>topics.push(b.h));const bits=(sec.blocks||[]).filter(b=>typeof b.p==='string'&&!/^\s*source\s*:/i.test(b.p)).map(b=>b.p).concat(sec.body?[sec.body]:[],(sec.blocks||[]).flatMap(b=>b.ol||[]));const text=bits.join(' ').replace(/\s+/g,' ').trim();if(text){const sentences=text.match(/[^.!?]+[.!?]+|[^.!?]+$/g)||[text];recap.push({heading:sec.heading,text:sentences.slice(0,2).join(' ').trim()});}});const points=l.cheat||[];return `<section class="cheat-card"><div class="cheat-card-head"><span class="lesson-tag">${l.tag||section}</span><h2>${l.supplementary?l.title:`${l.displayType||'Lecture'} ${l.lectureNumber||1}: ${l.title}`}</h2></div>${topics.length?`<div class="revision-topics"><b>Topics covered</b><p>${topics.join(' · ')}</p></div>`:''}${recap.length?`<div class="revision-recap"><b>Lecture recap</b>${recap.map(r=>`<p><strong>${r.heading}</strong> ${r.text}</p>`).join('')}</div>`:''}<ul class="cheat-list">${points.map(x=>`<li><span>✓</span>${x}</li>`).join('')}${!points.length?'<li><span>•</span>Review every topic listed above in the full lecture.</li>':''}</ul><a class="text-link" href="#lesson/${sid}/${l.id}">Open full lecture →</a></section>`}).join('')}</div>`).join('')}</section>`;
    }).join('');
    shell(`<div class="page-intro"><div class="eyebrow">${s.name.toUpperCase()} · QUICK REVISION</div><h1>Revision Sheets<span class="heading-period">.</span></h1><p>One complete semester review for last-minute revision, with every lecture and its key topics in one place.</p></div>${html}`);
  }
  function renderExercises(sid){const s=subject(sid);if(!s)return renderNotFound();const exercises=s.exercises||[],sets=s.exerciseSets||[];const esc=t=>String(t||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');const sourceSets=sets.map((set,i)=>`<article class="exercise-card exercise-source-card"><div class="lesson-tag">COURSE EXERCISE ${String(i+1).padStart(2,'0')}</div><h2>${esc(set.title)}</h2><div class="exercise-source-text" style="white-space:pre-wrap;line-height:1.8">${esc(set.content)}</div></article>`).join('');shell(`<div class="page-intro"><div class="eyebrow">${s.name.toUpperCase()} · APPLY WHAT YOU KNOW</div><h1>Quizzes &amp; exercises<span class="heading-period">.</span></h1><p>Practice tasks, activities, tests and quizzes kept separately from lecture notes.</p></div>${sourceSets}<div class="exercise-list">${exercises.map((ex,i)=>`<article class="exercise-card" data-exercise="${ex.id}"><div class="lesson-tag">EXERCISE ${String(i+1).padStart(2,'0')}</div><h2>${ex.title}</h2><p>${ex.prompt}</p><div class="exercise-options">${ex.options.map((opt,j)=>`<button class="exercise-option" data-answer="${j}"><span>${String.fromCharCode(65+j)}</span>${opt}</button>`).join('')}</div><div class="exercise-feedback hidden"></div><button class="button secondary exercise-check" disabled>Check answer →</button></article>`).join('')}</div>`);app.querySelectorAll('[data-exercise]').forEach(card=>{let selected=null;const check=card.querySelector('.exercise-check');card.querySelectorAll('[data-answer]').forEach(btn=>btn.addEventListener('click',()=>{if(check.dataset.checked)return;selected=Number(btn.dataset.answer);card.querySelectorAll('[data-answer]').forEach(x=>x.classList.remove('selected'));btn.classList.add('selected');check.disabled=false;}));check.addEventListener('click',()=>{const ex=exercises.find(x=>x.id===card.dataset.exercise);if(!check.dataset.checked){const ok=selected===ex.answer;const fb=card.querySelector('.exercise-feedback');fb.classList.remove('hidden');fb.innerHTML=`<b class="${ok?'correct':'incorrect'}">${ok?'Correct.':'Not quite.'}</b><p>${ex.explanation}</p>`;card.querySelectorAll('[data-answer]').forEach((b,j)=>{b.disabled=true;if(j===ex.answer)b.classList.add('is-correct');if(j===selected&&!ok)b.classList.add('is-wrong')});check.dataset.checked='1';check.textContent='Completed ✓';}});});}
  function renderPractice(sid,lid){const s=subject(sid),l=lesson(s,lid);if(!s||!l)return renderNotFound();activeSubject=s;activeLesson=l;const practices=l.practice||[];shell(`<div class="page-intro"><div class="eyebrow">${s.name.toUpperCase()} · WRITTEN PRACTICE</div><h1>Put it into words.</h1><p>Answer on paper first. When you are ready, reveal the model answer and compare.</p></div><div class="practice-instructions"><span>01</span><p>Write a complete answer on paper before revealing the model answer. Studify will not ask you to type it here.</p></div>${practices.map((p,i)=>`<article class="practice-card"><div class="practice-meta">QUESTION ${String(i+1).padStart(2,'0')}</div><h2>${p.question||`Define ${p.term} and give a suitable example.`}</h2><div class="practice-prompt">Take a moment to write your answer in your notebook.</div><button class="button secondary reveal-button" data-reveal="${i}">Reveal model answer <span>↓</span></button><div class="model-answer hidden" id="model-${i}"><div class="answer-part"><span>TERM</span><b>${p.term}</b></div><div class="answer-part"><span>DEFINITION</span><p>${p.definition}</p></div><div class="answer-part"><span>EXAMPLE</span><p>${p.example}</p></div><div class="self-check"><b>Compare your answer</b><label><input type="checkbox"> Did I identify the correct term?</label><label><input type="checkbox"> Did I provide a complete definition?</label><label><input type="checkbox"> Did I include a suitable example?</label></div></div></article>`).join('')}<a class="text-link" href="#subject/${sid}">← Back to ${s.name}</a>`);app.querySelectorAll('[data-reveal]').forEach(btn=>btn.addEventListener('click',()=>{const box=$('#model-'+btn.dataset.reveal);box.classList.toggle('hidden');btn.innerHTML=box.classList.contains('hidden')?'Reveal model answer <span>↓</span>':'Hide model answer <span>↑</span>';}));}
  function renderQuizSetup(sid,lid){const s=subject(sid);if(!s)return renderNotFound();const isFinal=lid==='final';const lessons=isFinal?s.lessons:[lesson(s,lid)].filter(Boolean);if(!lessons.length)return renderNotFound();const pool=lessons.flatMap(l=>questionPools[l.id]||[]);const quizSize=isFinal?20:15;const maxUnique=Math.floor(pool.length/quizSize);shell(`<div class="page-intro"><div class="eyebrow">${s.name.toUpperCase()} · ${isFinal?'COMPREHENSIVE QUIZ':`${(lessons[0].displayType||'Lecture').toUpperCase()} QUIZ`}</div><h1>${isFinal?s.name+' Final Quiz':`${lessons[0].displayType||'Lecture'} ${lessons[0].lectureNumber||1}: ${lessons[0].title} Quiz`}</h1><p>${isFinal?'A mixed review of all currently available course material.':'Questions based on the content of this course item.'}</p></div><div class="quiz-start-card"><div class="quiz-start-icon">✳</div><h2>Ready when you are.</h2><p>Each lecture attempt contains 15 questions; the final subject quiz contains 20. Questions are randomized, and questions you have not seen will be prioritized. Your history is saved on this device.</p><div class="quiz-facts"><div><b>${pool.length}</b><span>Questions in this pool</span></div><div><b>${Math.min(quizSize,pool.length)}</b><span>Questions per attempt</span></div><div><b>${maxUnique}</b><span>Full unseen attempts at current pool size</span></div></div><button class="button primary" id="beginQuiz">Start quiz <span>→</span></button></div>`);$('#beginQuiz').addEventListener('click',()=>startQuiz(sid,lid));}
  const shuffle=arr=>{const x=arr.slice();for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]]}return x};
  function selectQuestions(pool,key,size){const hist=state.questionHistory;const historyKey=q=>`${key}::${q.id}`;const unseen=shuffle(pool.filter(q=>!hist[historyKey(q)]));const sortedSeen=pool.filter(q=>hist[historyKey(q)]).sort((a,b)=>(hist[historyKey(a)].last||0)-(hist[historyKey(b)].last||0));let selected=unseen.slice(0,size);if(selected.length<size)selected=selected.concat(sortedSeen.slice(0,size-selected.length));return shuffle(selected).map(q=>{const order=shuffle(q.options.map((_,i)=>i));return {...q,options:order.map(i=>q.options[i]),answer:order.indexOf(q.answer)}});}
  function startQuiz(sid,lid){const s=subject(sid),ls=lid==='final'?s.lessons:[lesson(s,lid)];const pool=ls.flatMap(l=>questionPools[l.id]||[]);const questions=selectQuestions(pool,`${sid}/${lid}`,lid==='final'?20:15);if(!questions.length)return renderNotFound();currentQuiz={sid,lid,questions,correct:0,attemptId:Date.now()};currentQuestionIndex=0;quizAnswers=[];renderQuestion();}
  function renderQuestion(){const qn=currentQuiz.questions[currentQuestionIndex];const total=currentQuiz.questions.length;const previous=quizAnswers[currentQuestionIndex];shell(`<div class="quiz-progress-top"><a href="#subject/${currentQuiz.sid}" class="back-link">× Exit quiz</a><span>QUESTION ${currentQuestionIndex+1} OF ${total}</span></div><div class="quiz-progress"><i style="width:${(currentQuestionIndex/total)*100}%"></i></div><div class="quiz-question-wrap"><div class="eyebrow">${qn.lesson}</div><h1>${qn.text}</h1><div class="answer-options">${qn.options.map((opt,i)=>`<button class="answer-option ${previous===i?'selected':''}" data-option="${i}"><span class="option-letter">${String.fromCharCode(65+i)}</span><span>${opt}</span><span class="option-check">${previous===i?'✓':''}</span></button>`).join('')}</div><div class="quiz-feedback hidden" id="quizFeedback"></div><div class="quiz-controls"><span class="muted">Choose one answer</span><button class="button primary" id="checkAnswer" ${previous===undefined?'disabled':''}>${previous===undefined?'Check answer':'Continue'} <span>→</span></button></div></div>`);app.querySelectorAll('[data-option]').forEach(b=>b.addEventListener('click',()=>{if(quizAnswers[currentQuestionIndex]!==undefined)return;app.querySelectorAll('.answer-option').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');b.querySelector('.option-check').textContent='✓';$('#checkAnswer').disabled=false;}));$('#checkAnswer').addEventListener('click',()=>{if(quizAnswers[currentQuestionIndex]===undefined){const selected=app.querySelector('.answer-option.selected');if(!selected)return;quizAnswers[currentQuestionIndex]=Number(selected.dataset.option);showFeedback(qn);}else{if(currentQuestionIndex<total-1){currentQuestionIndex++;renderQuestion();}else finishQuiz();}});if(previous!==undefined)showFeedback(qn);}
  function showFeedback(qn){const chosen=quizAnswers[currentQuestionIndex],correct=chosen===qn.answer;const feedback=$('#quizFeedback');feedback.classList.remove('hidden');feedback.innerHTML=`<div class="feedback-title ${correct?'correct':'incorrect'}">${correct?'Correct.':'Not quite.'}</div><p><b>Correct answer:</b> ${qn.options[qn.answer]}</p><p>${qn.explanation}</p>`;app.querySelectorAll('.answer-option').forEach((b,i)=>{b.disabled=true;if(i===qn.answer)b.classList.add('is-correct');if(i===chosen&&i!==qn.answer)b.classList.add('is-wrong')});$('#checkAnswer').disabled=false;$('#checkAnswer').innerHTML=(currentQuestionIndex<currentQuiz.questions.length-1?'Next question':'See results')+' <span>→</span>';}
  function finishQuiz(){let correct=0;currentQuiz.questions.forEach((q,i)=>{const chosen=quizAnswers[i];const ok=chosen===q.answer;if(ok)correct++;state.answeredIds.push(q.id);state.answeredIds=[...new Set(state.answeredIds)];const historyKey=`${currentQuiz.sid}/${currentQuiz.lid}::${q.id}`;const h=state.questionHistory[historyKey]||{questionId:q.id,quiz:currentQuiz.lid,count:0,correct:0,incorrect:0,subject:currentQuiz.sid,lesson:q.lesson,attempts:[]};h.count++;h.last=Date.now();h.correct+=ok?1:0;h.incorrect+=ok?0:1;h.attempts.push({date:new Date().toISOString(),correct:ok});state.questionHistory[historyKey]=h;});const attempt={id:currentQuiz.attemptId,subject:currentQuiz.sid,quiz:currentQuiz.lid,correct,total:currentQuiz.questions.length,date:new Date().toISOString(),answers:currentQuiz.questions.map((q,i)=>({id:q.id,chosen:quizAnswers[i],correct:quizAnswers[i]===q.answer}))};state.attempts.push(attempt);const scheduleSubject=subject(currentQuiz.sid);const scheduledLessons=currentQuiz.lid==='final'?scheduleSubject.lessons:[lesson(scheduleSubject,currentQuiz.lid)].filter(Boolean);state.revision=state.revision||[];scheduledLessons.forEach(l=>{const key=`${currentQuiz.sid}/${l.id}`;const completed=new Date();const dueDates=[1,3,7].map(days=>{const d=new Date(completed);d.setDate(d.getDate()+days);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`});const record={subject:currentQuiz.sid,subjectName:scheduleSubject.name,lesson:l.id,title:l.title,completedAt:completed.toISOString(),dueDates,nextIndex:0};const oldIndex=state.revision.findIndex(r=>r.subject===record.subject&&r.lesson===record.lesson);if(oldIndex>=0)state.revision[oldIndex]=record;else state.revision.push(record);});state.lastResult={...attempt,questions:currentQuiz.questions.map((q,i)=>({...q,chosen:quizAnswers[i]}))};save();location.hash='#results';}
  function renderResults(){const r=state.lastResult;if(!r)return renderNotFound();const s=subject(r.subject),pct=Math.round(r.correct/r.total*100);shell(`<div class="results-wrap"><div class="eyebrow">QUIZ COMPLETE · ${s.name.toUpperCase()}</div><div class="score-ring" style="--score:${pct}%"><div><strong>${pct}%</strong><span>YOUR SCORE</span></div></div><h1>${pct>=80?'Nicely done.':pct>=50?'Good effort.':'Keep building.'}</h1><p class="results-lede">${r.correct} correct out of ${r.total} questions. Review the explanations below and revisit anything that felt difficult.</p><div class="results-stats"><div><b>${r.correct}</b><span>Correct</span></div><div><b>${r.total-r.correct}</b><span>To revisit</span></div><div><b>${r.total}</b><span>Answered</span></div></div><div class="review-list"><h2>Review your answers</h2>${r.questions.map((q,i)=>`<article class="review-item"><div class="review-status ${q.chosen===q.answer?'correct':'incorrect'}">${q.chosen===q.answer?'✓':'×'}</div><div><b>${q.text}</b><p>Your answer: ${q.options[q.chosen]}</p>${q.chosen!==q.answer?`<p>Correct answer: <strong>${q.options[q.answer]}</strong></p>`:''}<small>${q.explanation}</small></div></article>`).join('')}</div><div class="results-actions"><a class="button primary" href="#quiz/${r.subject}/${r.quiz}">Try another attempt <span>→</span></a><a class="button quiet" href="#subject/${r.subject}">Back to subject</a></div></div>`)}

  function renderCredits(){shell(`<div class="credits-page"><div class="eyebrow">ABOUT STUDIFY</div><div class="credits-mark">✦</div><h1>A little about<br/><em>Studify.</em></h1><p class="credits-lede">Made by a student, for other students.</p><div class="credits-copy"><p>Studify is an independent project for First-Year English Language students in Algeria. It is not an official university website, and its materials are not published or endorsed by a university or teacher.</p><p>The available university programmes and study materials have been gathered and organized into lectures, summaries, quizzes and exercises.</p><p>The idea is simple: instead of searching through different documents and trying to piece everything together, students can find useful revision materials in one place.</p><p>Everything here is free to use. I hope it makes studying a little easier.</p><strong>Good luck with your studies!</strong></div><div class="credits-signoff"><span>FIRST YEAR · ENGLISH STUDIES · ALGERIA</span><a href="#home">Back to Studify ↗</a></div></div>`) }
  function renderNotFound(){shell('<div class="page-intro"><div class="eyebrow">NOT FOUND</div><h1>That page isn’t here.</h1><p>Try returning to your subjects.</p><a class="button primary" href="#home">Go home →</a></div>')}
  function init(){renderSubjects();updateStats();if(location.hash&&location.hash!=='#home')route();}
  init();

  // Progressive Web App installation prompt; native APK/EXE packages are not published yet.
  let deferredInstallPrompt = null;
  const installButton = document.getElementById('installStudify');
  const installFeedback = document.getElementById('installFeedback');
  const isAppleMobile = /iphone|ipad|ipod/i.test(navigator.userAgent);
  window.addEventListener('beforeinstallprompt', event => { event.preventDefault(); deferredInstallPrompt = event; });
  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    if (installButton) installButton.textContent = 'Studify installed ✓';
    if (installFeedback) installFeedback.textContent = 'Studify is now installed on this device.';
  });
  if (installButton) installButton.addEventListener('click', async () => {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      const choice = await deferredInstallPrompt.userChoice;
      if (installFeedback) installFeedback.textContent = choice.outcome === 'accepted' ? 'Installation accepted. Follow your browser’s instructions to finish.' : 'No problem — you can install Studify whenever you like.';
      deferredInstallPrompt = null;
    } else if (isAppleMobile) {
      if (installFeedback) installFeedback.textContent = 'In Safari, tap Share, choose “Add to Home Screen”, then tap Add.';
    } else if (window.matchMedia('(display-mode: standalone)').matches || navigator.standalone) {
      if (installFeedback) installFeedback.textContent = 'Studify is already running as an installed app.';
    } else if (installFeedback) {
      installFeedback.textContent = 'Open this page in Chrome or Edge and use “Install app” from the address bar or browser menu.';
    }
  });

  if('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('./sw.js').catch(()=>{});

  if('serviceWorker' in navigator && location.protocol.startsWith('http')){
    window.addEventListener('load',()=>{
      let reloading=false; const hadController=!!navigator.serviceWorker.controller;
      navigator.serviceWorker.register('./sw.js').then(reg=>reg.update()).catch(err=>console.warn('Studify service worker not registered',err));
      navigator.serviceWorker.addEventListener('controllerchange',()=>{ if(reloading||!hadController)return; reloading=true; location.reload(); });
    });
  }
})();
