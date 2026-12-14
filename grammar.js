// Grammar tab: sections (e.g. Tenses) → topics → a short rule box + exercises.
// Exercise types: "choose", "match" (two starts + two endings per group), "boxfill" (fill gaps with phrases from boxes),
// "spot" (tap the mistake: [[wrong words]] in s), "rewrite" (type the sentence; a = accepted answers, (words) = optional),
// "build" (put word cards in order after start; a = accepted answers).
// To add a topic, add an object to GRAMMAR below.
window.GRAMMAR = [
{section: "⏱ Tenses", topics: [
 {id: "pp-simple", title: "Present Perfect Simple",
  rules: [
   {name: "Form", form: "have / has + past participle (V3)",
    table: [["", "I / you / we / they", "he / she / it"],
            ["✔ Positive", "I've (have) finished.", "She's (has) finished."],
            ["✘ Negative", "I haven't finished.", "She hasn't finished."],
            ["? Question", "Have you finished?", "Has she finished?"],
            ["Short answer", "Yes, I have. / No, I haven't.", "Yes, she has. / No, she hasn't."]],
    use: "Regular verbs: <b>-ed</b> (worked, played). Many common verbs are irregular: go → <b>gone</b>, see → <b>seen</b>, eat → <b>eaten</b>, write → <b>written</b>.",
    ex: ["Short answers never use contractions: Yes, I have. (not Yes, I've.)"], keys: ""},
   {name: "Use 1 · From the past until now", form: "for + a period · since + a starting point",
    use: "An action or situation that <b>started in the past and is still true now</b>. Vietnamese often uses the present here, but English uses the Present Perfect.",
    ex: ["I've lived in this town for ten years. (I still live here.)", "We've been friends since Grade 6.", "✘ I live here for ten years. → ✔ I've lived here for ten years."], keys: "for, since, How long…?"},
   {name: "Use 2 · Life experience", form: "no time is given – it's some time in your life",
    use: "What you have or haven't done <b>in your life up to now</b>. When? is not important (or not known).",
    ex: ["I've visited Ha Long Bay three times.", "Have you ever eaten durian? – No, I've never tried it."], keys: "ever (questions), never, before, … times"},
   {name: "Use 3 · Recent action, result now", form: "a past action that matters now",
    use: "Something happened recently and we can see the <b>result now</b>.",
    ex: ["I've lost my keys. (I can't get into the house!)", "She's just finished her test. (She's free now.)", "Have you done your homework yet?"], keys: "just, already (positive), yet (questions and negatives, at the end)"},
  ],
  note: "<b>been</b> or <b>gone</b>? <i>Nam has been to Da Nang</i> = he went and came back. <i>Nam has gone to Da Nang</i> = he is there now.",
  exercises: [
   {type: "choose", title: "1 · for or since?",
    help: "Tap the right word. for + a period of time (six years) · since + a point in time (2019, Monday, I was born).",
    items: [
     {s: "I've lived in this town ___ I was born.", opts: ["for", "since"], a: 1, why: "since + a starting point (when I was born)."},
     {s: "We've had our dog ___ six years.", opts: ["for", "since"], a: 0, why: "for + a period (six years)."},
     {s: "She's been my best friend ___ Grade 6.", opts: ["for", "since"], a: 1, why: "since + a starting point (Grade 6)."},
     {s: "They've known each other ___ a long time.", opts: ["for", "since"], a: 0, why: "for + a period (a long time)."},
     {s: "I haven't eaten anything ___ breakfast.", opts: ["for", "since"], a: 1, why: "since + a point in time (breakfast)."},
     {s: "My uncle has worked in Hanoi ___ ten months.", opts: ["for", "since"], a: 0, why: "for + a period (ten months)."},
     {s: "We haven't seen our cousins ___ Tet.", opts: ["for", "since"], a: 1, why: "since + a point in time (Tet)."},
     {s: "My parents have been married ___ twenty years.", opts: ["for", "since"], a: 0, why: "for + a period (twenty years)."},
    ]},
   {type: "choose", title: "2 · just, already, yet, ever or never?",
    help: "Tap the best word for each sentence.",
    items: [
     {s: "Have you ___ been to Ha Long Bay?", opts: ["ever", "never", "yet"], a: 0, why: "ever in questions about life experience."},
     {s: "I've ___ tried durian – and I don't want to!", opts: ["never", "ever", "yet"], a: 0, why: "never = not at any time in my life."},
     {s: "“Is Lan here?” “No, she's ___ left – you missed her by a minute!”", opts: ["just", "yet", "ever"], a: 0, why: "just = a very short time ago."},
     {s: "Have you finished your homework ___?", opts: ["yet", "already", "just"], a: 0, why: "yet at the end of questions."},
     {s: "Don't tell me the ending – I haven't watched the film ___.", opts: ["yet", "already", "never"], a: 0, why: "yet at the end of negatives."},
     {s: "“Let's buy Mum a birthday present.” “I've ___ bought one!”", opts: ["already", "yet", "ever"], a: 0, why: "already = sooner than expected (positive sentences)."},
     {s: "This is the best phở I've ___ eaten!", opts: ["ever", "never", "just"], a: 0, why: "the best … I've ever …"},
     {s: "We've ___ finished the test, and it's only eight o'clock!", opts: ["already", "yet", "ever"], a: 0, why: "already in positive sentences – earlier than expected."},
    ]},
   {type: "boxfill", title: "3 · Complete the school magazine interview",
    help: "Tap a gap, then tap a phrase. Number 1 is an example.",
    textName: "Interview",
    boxes: [
     {name: "Questions", items: ["Have you ever been", "have you lived", "Have you finished"]},
     {name: "Answers", items: ["haven't", "have visited", "have lived", "have just finished", "haven't done", "have ever done", "have won"]},
    ],
    header: "🎤 <b>Student of the Month</b> – an interview with Hoa, Grade 11",
    text: "Reporter: [[Have you ever been]] abroad, Hoa?\nHoa: No, I [[haven't]], but I [[have visited]] lots of places in Vietnam.\nReporter: How long [[have you lived]] in this town?\nHoa: I [[have lived]] here since I was five.\nReporter: [[Have you finished]] your exams yet?\nHoa: Not yet! I [[have just finished]] Maths, but I [[haven't done]] English yet.\nReporter: What's the best thing you [[have ever done]]?\nHoa: I [[have won]] two English speaking contests – that was amazing!",
    why: {
     "haven't": "Short answer: No, I haven't. (never No, I haven't been.)",
     "have visited": "Life experience – no time is given.",
     "have you lived": "How long…? + Present Perfect: from the past until now.",
     "have lived": "since I was five – she still lives here.",
     "Have you finished": "Question with yet – recent action, result now.",
     "have just finished": "just = a very short time ago.",
     "haven't done": "Negative + yet: it hasn't happened up to now.",
     "have ever done": "the best thing you have ever done – life experience.",
     "have won": "Life experience with a number of times – no time given.",
    }},
  ]},

 {id: "pp-past", title: "Present Perfect vs Past Simple",
  rules: [
   {name: "Past Simple", form: "verb + -ed / 2nd form (went, saw)",
    use: "A <b>finished</b> action at a <b>definite time in the past</b>. The time is over. Questions with <b>When…?</b> use the Past Simple.",
    ex: ["I went to Da Lat in 2023.", "When did you get your phone? – I got it last year."], keys: "yesterday, last week, … ago, in 2019, on 3 April, when I was a child"},
   {name: "Present Perfect", form: "have / has + past participle",
    use: "The action is <b>connected to now</b>: it is still true, it's a life experience (no time given), or it has a result now.",
    ex: ["I've been to Da Lat twice. (in my life)", "I've lost my phone. (I can't call you now.)"], keys: "since, ever, never, just, already, yet, so far, recently"},
   {name: "Compare", form: "same words, different meaning",
    use: "",
    ex: ["I lived in Hue for three years. (I don't live there now.)", "I've lived in Hanoi for three years. (I still live here.)",
         "Conversation: “Have you ever eaten durian?” “Yes, I have.” “When did you eat it?” “I ate it last summer.” – start with the Present Perfect, give details with the Past Simple."], keys: ""},
   {name: "Time expressions", form: "",
    table: [["Past Simple", "Present Perfect"], ["yesterday", "since Monday"], ["last week", "ever / never"], ["three months ago", "just / already / yet"], ["in 2019", "so far / up to now"], ["when I was ten", "this week (not finished)"], ["for two weeks (finished)", "for two weeks (still going on)"]],
    use: "", ex: [], keys: ""},
  ],
  note: "Don't use the Present Perfect with a finished time: ✘ <s>I have seen him yesterday.</s> → ✔ I saw him yesterday.",
  exercises: [
   {type: "choose", title: "1 · Past Simple or Present Perfect?",
    help: "Tap the right verb form. Look for time words!",
    items: [
     {s: "I ___ my phone last night, but I found it this morning.", opts: ["lost", "have lost"], a: 0, why: "last night = finished time → Past Simple."},
     {s: "Oh no! I ___ my phone – I can't find it anywhere.", opts: ["have lost", "lost"], a: 0, why: "Result now (I can't find it) → Present Perfect."},
     {s: "My grandparents ___ in Hue since 1990.", opts: ["have lived", "lived"], a: 0, why: "since 1990 – still true now → Present Perfect."},
     {s: "My grandparents ___ in Hue for ten years, but then they moved to Hanoi.", opts: ["lived", "have lived"], a: 0, why: "Finished – they don't live there now → Past Simple."},
     {s: "When ___ your current phone?", opts: ["did you get", "have you got"], a: 0, why: "When…? asks for a definite time → Past Simple."},
     {s: "We ___ three tests so far this week.", opts: ["have had", "had"], a: 0, why: "so far this week – the week isn't finished → Present Perfect."},
     {s: "The writer Nguyễn Du ___ The Tale of Kiều.", opts: ["wrote", "has written"], a: 0, why: "He lived long ago – a finished life → Past Simple."},
     {s: "My favourite singer ___ three albums – I can't wait for the next one!", opts: ["has made", "made"], a: 0, why: "Up to now, and more may come → Present Perfect."},
     {s: "I ___ to Da Lat two years ago.", opts: ["went", "have gone"], a: 0, why: "two years ago = definite past time → Past Simple."},
     {s: "Kien ___ his homework yet.", opts: ["hasn't done", "didn't do"], a: 0, why: "yet → Present Perfect."},
    ]},
   {type: "match", title: "2 · Match a line in A with a line in B",
    help: "Drag each ending from the box into the gap after the right line (or tap a card, then tap a gap).",
    groups: [
     {a: ["I lived in Hue for three years,", "I've lived in Hanoi for three years,"], b: ["but then we moved to Hanoi.", "and I still love it here."],
      why: ["Past Simple: finished – I don't live in Hue now.", "Present Perfect: still true now."]},
     {a: ["Have you ever eaten durian?", "When did you eat durian?"], b: ["Yes, I have – I love it!", "Last summer, at my grandma's house."],
      why: ["Life experience question → short answer Yes, I have.", "When…? → a definite past time."]},
     {a: ["I've lost my phone.", "I lost my phone last week,"], b: ["Can you call it for me?", "but I found it the next day."],
      why: ["Present Perfect: the result is now – I don't have it.", "Past Simple: last week, and the story is finished."]},
     {a: ["She's been to Da Lat", "She went to Da Lat"], b: ["three times – she loves it.", "in 2023 with her class."],
      why: ["Present Perfect: experience, no time given (three times).", "Past Simple: a definite time (in 2023)."]},
    ]},
   {type: "boxfill", title: "3 · Complete the chat between Mai and Nam",
    help: "Tap a gap, then tap a phrase. Number 1 is an example.",
    textName: "Chat",
    boxes: [
     {name: "Past Simple", items: ["spent", "did you get", "flew", "took", "did they book", "booked"]},
     {name: "Present Perfect", items: ["Have you ever been", "have", "have never flown", "have flown", "have just booked"]},
    ],
    header: "💬 Mai ↔ Nam",
    text: "Mai: [[Have you ever been]] to Phu Quoc?\nNam: Yes, I [[have]]. I [[spent]] a week there last summer with my family.\nMai: Really? How [[did you get]] there?\nNam: We [[flew]] from Hanoi. It [[took]] about two hours.\nMai: Wow! I [[have never flown]] before. I'm a bit scared of planes.\nNam: Don't worry. I [[have flown]] three times now, and it's really safe.\nMai: Guess what – my parents [[have just booked]] a trip to Da Nang for Tet!\nNam: Great! When [[did they book]] it?\nMai: They [[booked]] it yesterday.",
    why: {
     "have": "Short answer to a Present Perfect question: Yes, I have.",
     "spent": "last summer = definite past time → Past Simple.",
     "did you get": "Details about a finished trip → Past Simple question.",
     "flew": "Details of the trip (past) → Past Simple.",
     "took": "Details of the trip (past) → Past Simple.",
     "have never flown": "Life experience: never … before.",
     "have flown": "Experience with a number of times, up to now.",
     "have just booked": "Recent news with a result now → Present Perfect + just.",
     "did they book": "When…? → Past Simple.",
     "booked": "yesterday = definite past time → Past Simple.",
    }},
  ]},

 {id: "pp-ppc", title: "Present Perfect Simple vs Present Perfect Continuous",
  rules: [
   {name: "Present Perfect Simple", form: "have / has + past participle", use: "Focus on the <b>result</b> or <b>how many / how much</b>: the action is finished.",
    ex: ["I've cleaned my room. (It's clean now.)", "She's read four books this month."], keys: "already, yet, just, ever, never, so far, how many / how much"},
   {name: "Present Perfect Continuous", form: "have / has been + verb-ing", use: "Focus on the <b>activity</b> and <b>how long</b>: it may still be going on, or it has just stopped and you can see the effect.",
    ex: ["I've been cleaning my room all morning. (I'm tired!)", "She's been reading that book since Monday."], keys: "for, since, how long, all day, recently, lately"},
  ],
  note: "State verbs (know, like, love, want, believe, own…) normally use the Simple form: <i>I've known her for years</i> (not <s>I've been knowing</s>).",
  exercises: [
   {type: "match", title: "1 · Match a line in A with a line in B",
    help: "Drag each ending from the box into the gap after the right line (or tap a card, then tap a gap). Think: result / how many → Simple; activity / how long → Continuous.",
    groups: [
     {a: ["I've been cleaning my room", "I've cleaned my room,"], b: ["all morning. I'm so tired.", "so now it looks great."],
      why: ["Continuous: the activity and how long (all morning) – that's why I'm tired.", "Simple: the result – the room is clean now."]},
     {a: ["She's been reading that novel", "She's read"], b: ["since Monday – it's really long.", "four novels this month."],
      why: ["Continuous: how long (since Monday), she hasn't finished.", "Simple: how many (four novels) – finished actions."]},
     {a: ["They've been playing football", "They've played"], b: ["for two hours. Look how dirty they are!", "five matches this season and won all of them."],
      why: ["Continuous: the activity for two hours, and we can see the effect (dirty).", "Simple: how many matches – finished results."]},
     {a: ["My brother has been saving money", "He's saved"], b: ["since January because he wants a new bike.", "nearly three million dong already."],
      why: ["Continuous: an activity that started in January and is still going on.", "Simple: how much (three million dong) + already."]},
    ]},
   {type: "boxfill", title: "2 · Complete the email from Linh to her friend Mai with a phrase from the boxes",
    help: "Tap a gap, then tap a phrase. Tap a filled gap to empty it. Number 1 is an example.",
    boxes: [
     {name: "Present Perfect Simple", items: ["haven't written", "has passed", "haven't decided", "has she found", "have sent"]},
     {name: "Present Perfect Continuous", items: ["have you been doing", "have been studying", "has been raining", "has been learning", "has been practising"]},
    ],
    textName: "Email",
    header: "From: linh.tran@mailbox.vn &nbsp;&nbsp; To: mai.nguyen@mailbox.vn<br>Subject: Long time no see!",
    // [[gap]] = a gap; the first gap is the example (already filled)
    text: "Hi Mai,\nHow are you? Sorry I [[haven't written]] to you for so long. What [[have you been doing]] since the summer holidays?\nLife here is really busy. I [[have been studying]] for the end-of-term exams for two weeks, so I'm exhausted! And it [[has been raining]] every day, so I can't even go out to relax.\nGood news about my brother Nam – he [[has passed]] his driving test! Now he wants a motorbike, but my parents [[haven't decided]] yet.\nMy little sister Hoa [[has been learning]] to play the guitar since September. She [[has been practising]] every evening – the neighbours aren't very happy!\nAnd your cousin – [[has she found]] a job in Hanoi yet?\nWrite soon!\nLinh\nPS I [[have sent]] you some photos from our class trip to Sa Pa. Hope you like them!",
    why: {
     "have you been doing": "Continuous question: what activities – over a period (since the summer).",
     "have been studying": "Continuous: an activity + how long (for two weeks) – and the effect: I'm exhausted.",
     "has been raining": "Continuous: an activity that has continued (every day) until now.",
     "has passed": "Simple: a finished action with a result now (he wants a motorbike).",
     "haven't decided": "Simple: the result so far – no decision + yet.",
     "has been learning": "Continuous: an activity + since September, still going on.",
     "has been practising": "Continuous: a repeated activity recently (every evening).",
     "has she found": "Simple question with yet: is the result there?",
     "have sent": "Simple: a finished action – the photos are sent now.",
    }},
  ]},
 {id: "past-perfect", title: "Past Perfect",
  rules: [
   {name: "Form", form: "had + past participle (V3) – the same for every person",
    table: [["", "I / you / he / she / it / we / they"],
            ["✔ Positive", "She'd (had) left."],
            ["✘ Negative", "She hadn't left."],
            ["? Question", "Had she left?"],
            ["Short answer", "Yes, she had. / No, she hadn't."]],
    use: "", ex: [], keys: ""},
   {name: "Use · the earlier past", form: "two past actions – the Past Perfect is the one that happened first",
    use: "When we talk about the past, we use the Past Perfect to go back to something that had <b>already happened before</b> another past moment.",
    ex: ["When we got to the station, the train had already left. (1. the train left → 2. we got there)", "I was nervous because I had never spoken in public before."],
    keys: "already, just, never … before, by the time, when, because, after, before"},
   {name: "Past Simple or Past Perfect?", form: "the order of the actions",
    use: "The Past Simple tells actions <b>in the order they happened</b>. The Past Perfect lets you jump <b>back</b> to an earlier action.",
    ex: ["When I arrived, Lan left. (I arrived first, then she left.)", "When I arrived, Lan had left. (She left first – I didn't see her.)"], keys: ""},
   {name: "Not always needed", form: "after / before make the order clear",
    use: "If <b>after</b> or <b>before</b> already shows which action came first, the Past Simple is also fine.",
    ex: ["We had dinner after Dad came home. ✔", "We had dinner after Dad had come home. ✔"], keys: ""},
  ],
  note: "Don't use the Past Perfect for actions told in order: ✘ <s>I had got up and had eaten breakfast.</s> → ✔ I got up and ate breakfast.",
  exercises: [
   {type: "choose", title: "1 · Past Simple or Past Perfect?",
    help: "Tap the right form. Ask yourself: which action happened first?",
    items: [
     {s: "When we got to the station, the train ___.", opts: ["had already left", "already left"], a: 0, why: "The train left first, before we got there → Past Perfect."},
     {s: "By the time the teacher arrived, we ___ the test.", opts: ["had finished", "finished"], a: 0, why: "by the time + an earlier finished action → Past Perfect."},
     {s: "Mai was nervous because she ___ on a plane before.", opts: ["had never been", "was never"], a: 0, why: "never … before a past moment → Past Perfect."},
     {s: "When I arrived at the party, Lan ___ home, so I didn't see her.", opts: ["had gone", "went"], a: 0, why: "She went home first, before I arrived → Past Perfect."},
     {s: "When I opened the door, everyone ___ “Surprise!”", opts: ["shouted", "had shouted"], a: 0, why: "In order: I opened the door, then they shouted → Past Simple."},
     {s: "I didn't recognise my old classmate – he ___ so much!", opts: ["had changed", "changed"], a: 0, why: "He changed before I saw him → Past Perfect."},
     {s: "First we had dinner, and then we ___ a film.", opts: ["watched", "had watched"], a: 0, why: "Actions told in order → Past Simple."},
     {s: "The film ___ when we got to the cinema, so we missed the beginning.", opts: ["had already started", "already started"], a: 0, why: "It started before we arrived → Past Perfect."},
    ]},
   {type: "match", title: "2 · Match a line in A with a line in B",
    help: "Drag each ending from the box into the gap after the right line (or tap a card, then tap a gap).",
    groups: [
     {a: ["When I got to the bus stop, the bus left –", "When I got to the bus stop, the bus had left –"], b: ["I saw it pull away.", "I had to walk to school."],
      why: ["Past Simple: I arrived, then it left – I saw it go.", "Past Perfect: it left before I arrived – I missed it."]},
     {a: ["Nam felt sick because he", "Nam ate too much cake, and then he"], b: ["had eaten too much cake.", "felt sick."],
      why: ["Past Perfect: the reason happened earlier.", "Past Simple: the story in order – ate, then felt sick."]},
     {a: ["I had never seen snow", "I saw snow for the first time"], b: ["before I went to Sa Pa.", "when I went to Sa Pa in 2024."],
      why: ["Past Perfect: never … before an earlier past moment.", "Past Simple: a definite past time (in 2024)."]},
     {a: ["The film had already started", "The film started"], b: ["when we arrived, so we missed the beginning.", "at eight, and we arrived just in time."],
      why: ["Past Perfect: it started before we arrived.", "Past Simple: a time in the past, told in order."]},
    ]},
   {type: "boxfill", title: "3 · Complete the story: Kien's terrible Monday",
    help: "Tap a gap, then tap a phrase. Number 1 is an example.",
    textName: "Story",
    boxes: [
     {name: "Past Simple", items: ["jumped", "ran", "got", "opened", "was"]},
     {name: "Past Perfect", items: ["had forgotten", "had died", "had already left", "had started", "hadn't packed", "had never forgotten"]},
    ],
    header: "📖 <b>A terrible Monday</b>",
    text: "Last Monday was a terrible day for Kien. When his alarm rang, he realised that he [[had forgotten]] to charge his phone, and it [[had died]] in the night.\nHe [[jumped]] out of bed and [[ran]] to the bus stop, but the bus [[had already left]].\nBy the time he [[got]] to school, the first lesson [[had started]].\nThen he [[opened]] his bag and saw that he [[hadn't packed]] his homework!\nLuckily, his teacher [[was]] kind – Kien [[had never forgotten]] his homework before.",
    why: {
     "had died": "It died during the night, before he woke up → Past Perfect.",
     "jumped": "The story continues in order → Past Simple.",
     "ran": "Next action in the story → Past Simple.",
     "had already left": "The bus left before he arrived → Past Perfect + already.",
     "got": "by the time + Past Simple for the later action.",
     "had started": "The lesson started before he got there → Past Perfect.",
     "opened": "Next action in the story → Past Simple.",
     "hadn't packed": "He didn't pack it earlier, at home → Past Perfect.",
     "was": "A fact at that moment in the story → Past Simple.",
     "had never forgotten": "never … before that day → Past Perfect.",
    }},
  ]},
]},
{section: "🧩 Clauses", topics: [
 {id: "noun-clauses", title: "Noun clauses (mệnh đề danh ngữ)",
  rules: [
   {name: "What is a noun clause?", form: "a clause (subject + verb) that does the job of a noun",
    use: "A noun clause starts with <b>that</b>, <b>whether / if</b>, <b>what</b> or another question word (<b>who, where, when, why, how</b>). It works like a noun, so without it the main sentence is <b>not complete</b>: <i>I believe …</i> what? → <i>I believe <b>that the festival is fun</b>.</i>",
    table: [["Job in the sentence", "Example (noun clause in [ ])"],
            ["1 · Subject", "[That the Arts Festival has opened] makes me excited."],
            ["2 · Object of a verb", "I believe [that the festival is full of joy]."],
            ["3 · Object of a preposition", "We are talking about [whether we should go to the festival]."],
            ["4 · After be (complement)", "The question is [where we should stay in Edinburgh]."],
            ["5 · Explains a noun (appositive)", "The idea [that we will stay overnight at the train station] sounds crazy."]],
    ex: [], keys: ""},
   {name: "that-clauses", form: "that + subject + verb (a fact or an idea)",
    use: "<b>As subject:</b> this sounds very formal, so we usually start with <b>It</b> and put the that-clause at the end.<br><b>As object</b> (after think, believe, know, say, hope…): <b>that</b> is often left out in speaking.<br><b>After a noun</b> like <b>idea, fact, belief, news, report</b>: the that-clause tells us what the idea / fact is.",
    ex: ["[That the night market is a shopping paradise] is certain. = It is certain [that the night market is a shopping paradise].",
         "The trouble is [that I don't have money].",
         "I think [(that) our night market is a special spot for foreign visitors].",
         "The fact [that he couldn't carry a tune] made the judges shake their heads."],
    keys: "It is clear / certain / true / surprising that … · I think / believe / know / hope (that) …"},
   {name: "whether / if (có … hay không)", form: "whether / if + subject + verb – for a yes / no question",
    use: "<b>whether</b> works everywhere. <b>if</b> only works after a verb or after <b>be</b> – not at the start of a sentence and not after a preposition.<br>You can say <b>whether or not</b> / <b>whether … or not</b>, but <b>not</b> ✘ <i>if or not</i>.",
    ex: ["[Whether we will go camping tomorrow (or not)] depends on the weather. = It depends on the weather [whether we will go camping tomorrow].",
         "The problem is [whether / if Tom will propose to Helen].",
         "I don't know [whether / if it will snow at that time].",
         "We talked about [whether we should go]. (✘ about if)"],
    keys: "I wonder / I don't know / I'm not sure / Ask him + whether / if"},
   {name: "what (cái / điều mà)", form: "what = the thing(s) that",
    use: "<b>what</b> already means <i>the thing that</i>, so don't add another noun. A what-clause as subject takes a <b>singular</b> verb: <i>What he said <b>is</b> true.</i>",
    ex: ["[What makes me excited] is the whale-watching activity on the Pacific Ocean.",
         "The Turtle Mountain Island is not [what it was before].",
         "Please tell me [what happened yesterday].",
         "Do you know [what they are talking about]?"],
    keys: "What I need / want / like is … · tell me / ask / know + what"},
   {name: "who, where, when, why, how …", form: "question word + subject + verb (NOT a question!)",
    use: "Inside a noun clause, use <b>normal sentence word order</b>: subject before verb, <b>no do / does / did</b>, and no question mark unless the whole sentence is a question.",
    ex: ["Where does she live? → I don't know [where she lives]. (✘ where does she live)",
         "What time does the film start? → Can you tell me [what time the film starts]?",
         "The question is [where we should stay]. (✘ where should we stay)"],
    keys: "Do you know … / Can you tell me … / I don't remember … / I wonder …"},
  ],
  note: "Noun clause or adverb clause? Take the clause away. If the main sentence is still complete (<i>I was happy [because it was sunny]</i>), it is an adverb clause. If the main sentence is not complete (<i>I believe [that it is true]</i>), it is a noun clause.",
  exercises: [
   {type: "spot", title: "1 · Find the mistake",
    help: "Each sentence has ONE mistake. Tap the wrong word (or one of the wrong words), then press ✔ Check.",
    items: [
     {s: "I don't know where [[does she live]].", fix: "I don't know where she lives.", why: "Inside a noun clause, use sentence word order (subject + verb) – no does."},
     {s: "[[That]] I need now is a cup of coffee.", fix: "What I need now is a cup of coffee.", why: "what = the thing that. 'That' can't mean 'the thing that'."},
     {s: "Can you tell me what time [[does the museum open]]?", fix: "Can you tell me what time the museum opens?", why: "No question word order inside the clause: the museum opens."},
     {s: "[[If]] we will go camping or not depends on the weather.", fix: "Whether we will go camping or not depends on the weather.", why: "At the start of a sentence (as subject), use whether, not if."},
     {s: "I wonder [[if or not]] they will come to the party.", fix: "I wonder whether or not they will come to the party.", why: "We can say whether or not, but never if or not."},
     {s: "What he told us yesterday [[are]] true.", fix: "What he told us yesterday is true.", why: "A noun clause as subject is singular → is."},
     {s: "[[This]] is clear that both children and adults enjoy the festival.", fix: "It is clear that both children and adults enjoy the festival.", why: "Use It (not This) when the that-clause comes at the end: It is clear that …"},
     {s: "We are talking about [[if]] we should go to the festival.", fix: "We are talking about whether we should go to the festival.", why: "After a preposition (about), use whether, not if."},
     {s: "The idea [[what]] we will stay at the train station sounds crazy.", fix: "The idea that we will stay at the train station sounds crazy.", why: "After idea, fact, news, belief… use that to say what the idea is."},
     {s: "The problem is where [[should we park]] our car.", fix: "The problem is where we should park our car.", why: "Sentence word order inside the clause: we should park."},
    ]},
   {type: "rewrite", title: "2 · Rewrite the sentences",
    help: "Rewrite each sentence so it means the same. Start with the words given. Contractions (don't, isn't) are fine.",
    items: [
     {s: "That the night market is a shopping paradise is certain.", start: "It", a: ["It is certain that the night market is a shopping paradise."], why: "That-clause as subject → It is certain that …"},
     {s: "Whether we will go hiking tomorrow or not depends on the weather.", start: "It", a: ["It depends on the weather whether we will go hiking tomorrow (or not).", "It depends on the weather whether or not we will go hiking tomorrow."], why: "It depends on … + whether-clause at the end."},
     {s: "Where does Lan live? I don't know.", start: "I don't know", a: ["I don't know where Lan lives."], why: "Sentence word order: where Lan lives (no does)."},
     {s: "The students will benefit a lot from this activity. I believe it.", start: "I believe", a: ["I believe (that) the students will benefit a lot from this activity."], why: "I believe (that) + subject + verb."},
     {s: "Ask Laura whether she can come or not.", start: "Ask Laura if", a: ["Ask Laura if she can come (or not)."], why: "After a verb, whether can change to if. Never say 'if or not'."},
     {s: "The thing that worries me is the unpredictable weather.", start: "What", a: ["What worries me is the unpredictable weather."], why: "what = the thing that."},
     {s: "He couldn't carry a tune. This fact made the judges shake their heads.", start: "The fact that", a: ["The fact that he couldn't carry a tune made the judges shake their heads."], why: "The fact + that-clause explains the fact."},
     {s: "What time does the film start? Can you tell me?", start: "Can you tell me", a: ["Can you tell me what time the film starts?"], why: "No does inside the clause; starts (he/she/it)."},
     {s: "Will Minh come to the party? I'm not sure.", start: "I'm not sure", a: ["I'm not sure whether Minh will come to the party (or not).", "I'm not sure whether or not Minh will come to the party.", "I'm not sure if Minh will come to the party (or not)."], why: "A yes / no question → whether / if + subject + verb."},
     {s: "That Pamela didn't catch the train this morning was true.", start: "It", a: ["It was true that Pamela didn't catch the train this morning."], why: "It was true that … (keep the past: was)."},
    ]},
   {type: "build", title: "3 · Make sentences",
    help: "Put the cards in the right order after the words given. Tap a card to add it; tap it again in your sentence to take it back.",
    items: [
     {start: "That", w: ["the exhibition", "has opened", "makes", "me", "happy"], a: ["That the exhibition has opened makes me happy."], why: "That-clause (subject) + makes."},
     {start: "It", w: ["surprises", "me", "that", "they have been to", "the exhibition"], a: ["It surprises me that they have been to the exhibition."], why: "It + verb … + that-clause at the end."},
     {start: "I believe", w: ["that", "the fair", "is", "entertaining"], a: ["I believe that the fair is entertaining."], why: "I believe (that) + subject + verb."},
     {start: "We are", w: ["talking about", "what", "we", "should buy", "at the exhibition"], a: ["We are talking about what we should buy at the exhibition."], why: "Preposition (about) + what-clause."},
     {start: "The problem", w: ["is", "where", "we", "can park", "our car"], a: ["The problem is where we can park our car."], why: "be + where-clause; we can park (not can we park)."},
     {start: "Whether", w: ["we will", "go shopping", "or not", "depends on", "the weather"], a: ["Whether we will go shopping or not depends on the weather.", "Whether or not we will go shopping depends on the weather."], why: "Whether-clause as subject + depends on."},
     {start: "What I need", w: ["is", "a good", "night's", "sleep"], a: ["What I need is a good night's sleep."], why: "What-clause (subject) + is."},
     {start: "Do you know", w: ["what", "they", "are", "talking about"], a: ["Do you know what they are talking about?"], why: "Sentence word order inside: they are talking."},
     {start: "Sonia asked Jason", w: ["if", "he", "could", "do her a favour"], a: ["Sonia asked Jason if he could do her a favour."], why: "asked + if + subject + verb."},
     {start: "The news", w: ["that", "our team", "had won", "made", "everyone happy"], a: ["The news that our team had won made everyone happy."], why: "The news + that-clause, then the main verb made."},
    ]},
  ]},
]},
];

// ------------------------------------------------------------------ engine
// Layout: list of topics → one topic: theory on the left, practice on the right.
// When an exercise has a long text (e.g. the email), the text is on the left and the questions on the right.
(function(){
  const root = document.getElementById('grammar'); if(!root || !window.GRAMMAR) return;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const shuffle = a => a.map(x => [Math.random(), x]).sort((p,q) => p[0]-q[0]).map(x => x[1]);
  const topics = GRAMMAR.flatMap(s => s.topics);

  function showList(){
    root.innerHTML = `<h2 class="colh" style="margin-bottom:6px">📐 Grammar</h2>
      <p class="note" style="margin:0 0 14px">Choose a topic. You will see the rules on the left and the exercises on the right.</p>` +
      GRAMMAR.map(sec => `<div class="gsec"><h3 class="gsech">${esc(sec.section)}</h3><div class="gcards">${sec.topics.map(t => `
        <button type="button" class="gcard" data-topic="${esc(t.id)}"><b>${esc(t.title)}</b><span class="gmeta">📘 Rules · ✏️ ${t.exercises.length} exercises</span><span class="go">›</span></button>`).join('')}</div></div>`).join('');
  }
  root.addEventListener('click', e => {
    const c = e.target.closest('.gcard'); if(c){ showTopic(topics.find(t => t.id === c.dataset.topic)); return; }
    if(e.target.closest('.gback')) showList();
  });

  function ruleHTML(r){
    return `<div class="grule"><h4>${esc(r.name)}</h4>${r.form ? `<p class="gform">${esc(r.form)}</p>` : ''}
      ${r.table ? `<div class="gtable-wrap"><table class="gtable">${r.table.map((row,ri) => `<tr>${row.map(c => ri===0 ? `<th>${esc(c)}</th>` : `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table></div>` : ''}
      ${r.use ? `<p>${r.use}</p>` : ''}${r.ex && r.ex.length ? `<ul>${r.ex.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
      ${r.keys ? `<p class="gkeys"><b>Key words:</b> ${esc(r.keys)}</p>` : ''}</div>`;
  }

  function showTopic(t, startEx){
    root.innerHTML = `<div class="gtop"><button type="button" class="btn ghost sm gback">← All topics</button><h2 class="colh" style="margin:0">${esc(t.title)}</h2></div>
      <div class="two-side gtwo">
        <div class="left">
          <div class="ltabs"><button type="button" class="chip" data-l="rules" aria-pressed="true">📘 Rules</button><button type="button" class="chip" data-l="text" aria-pressed="false" hidden>📄 Text</button></div>
          <div class="lpane" data-pane="rules">
            ${t.rules.map(ruleHTML).join('')}
            ${t.note ? `<p class="gnote">⚠ ${t.note}</p>` : ''}
          </div>
          ${t.exercises.map((ex,i) => (ex.text || ex.type === 'match') ? `<div class="lpane" data-pane="text${i}" hidden></div>` : '').join('')}
        </div>
        <div class="right">
          <div class="extabs">${t.exercises.map((ex,i) => `<button type="button" class="chip" data-ex="${i}" aria-pressed="${i===0}">✏️ Exercise ${i+1}</button>`).join('')}</div>
          ${t.exercises.map((ex,i) => `<div class="gex" data-i="${i}"${i?' hidden':''}><h4>${esc(ex.title)}</h4><p class="note" style="margin:0 0 10px">${esc(ex.help)}</p><div class="gexbody"></div>
            <div class="row"><button class="btn" type="button" data-act="check">✔ Check</button><button class="btn ghost" type="button" data-act="reset">↺ Start again</button><span class="score"></span></div><div class="gexafter"></div></div>`).join('')}
        </div>
      </div>`;
    const L = root.querySelector('.left'), R = root.querySelector('.right');
    function leftShow(which){
      L.querySelectorAll('[data-l]').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === (which==='rules'?'rules':'text')));
      L.querySelectorAll('.lpane').forEach(p => p.hidden = p.dataset.pane !== which);
      root.querySelector('.gtwo').classList.toggle('textmode', which !== 'rules');   // phones: keep the cards / phrases pinned on top
    }
    function exShow(i){
      R.querySelectorAll('[data-ex]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.ex === i));
      R.querySelectorAll('.gex').forEach(g => g.hidden = +g.dataset.i !== i);
      const ex = t.exercises[i], hasText = !!ex.text || ex.type === 'match', tb = L.querySelector('[data-l=text]');
      tb.hidden = !hasText;
      if(hasText){ tb.textContent = ex.type === 'match' ? '🧩 A → B' : '📄 ' + (ex.textName || 'Text'); tb.dataset.target = 'text'+i; leftShow('text'+i); } else leftShow('rules');
    }
    L.querySelector('.ltabs').addEventListener('click', e => { const b = e.target.closest('[data-l]'); if(!b) return; leftShow(b.dataset.l==='rules' ? 'rules' : b.dataset.target); });
    R.querySelector('.extabs').addEventListener('click', e => { const b = e.target.closest('[data-ex]'); if(b) exShow(+b.dataset.ex); });
    R.querySelectorAll('.gex').forEach(box => { const i = +box.dataset.i, ex = t.exercises[i]; ex.type === 'match' ? matchEx(box, ex, L.querySelector(`[data-pane=text${i}]`), L) : ex.type === 'choose' ? chooseEx(box, ex) : ex.type === 'spot' ? spotEx(box, ex) : ex.type === 'rewrite' ? rewriteEx(box, ex) : ex.type === 'build' ? buildEx(box, ex) : fillEx(box, ex, L.querySelector(`[data-pane=text${i}]`)); });
    // results of assigned exercises go to the teacher's report
    R.querySelectorAll('.gex').forEach(box => box.addEventListener('scored', e => window.Assign && Assign.report(`grammar:${t.id}:${box.dataset.i}`, e.detail.right, e.detail.total, e.detail.answers)));
    exShow(Math.min(+startEx || 0, t.exercises.length - 1));
    window.scrollTo(0, root.getBoundingClientRect().top + window.scrollY - 10);
  }
  // deep link: #grammar/<topic id>/<exercise number from 0>
  document.addEventListener('partchange', e => {
    const [part, tid, ex] = (e.detail && e.detail.path) || [];
    if(part === 'grammar' && tid){ const t = topics.find(x => x.id === tid); if(t) showTopic(t, ex); }
  });

  // ---------- Choose: tap the right word / form for each sentence ----------
  function chooseEx(box, ex){
    const area = box.querySelector('.gexbody'); let pick, tries;
    function draw(){
      pick = ex.items.map(() => null); tries = 0;
      area.innerHTML = `<ol class="clist">${ex.items.map((it,i) => {
        const order = shuffle(it.opts.map((_,k) => k));
        return `<li class="citem" data-i="${i}"><p class="cs">${esc(it.s).replace('___', '<span class="cgap">_____</span>')}</p>
          <div class="copts">${order.map(k => `<button type="button" class="copt" data-k="${k}">${esc(it.opts[k])}</button>`).join('')}</div><p class="mwhy" hidden></p></li>`; }).join('')}</ol>`;
      box.querySelector('.score').textContent = '';
    }
    area.addEventListener('click', e => {
      const b = e.target.closest('.copt'); if(!b) return;
      const li = b.closest('.citem'), i = +li.dataset.i, k = +b.dataset.k;
      pick[i] = k;
      li.querySelectorAll('.copt').forEach(o => o.setAttribute('aria-pressed', o === b));
      li.querySelector('.cgap').textContent = ex.items[i].opts[k]; li.querySelector('.cgap').classList.add('filled');
      li.classList.remove('ok','no'); li.querySelector('.mwhy').hidden = true;
    });
    box.querySelector('[data-act=check]').onclick = () => {
      tries++; let right = 0;
      area.querySelectorAll('.citem').forEach(li => {
        const i = +li.dataset.i, it = ex.items[i], ok = pick[i] === it.a; if(ok) right++;
        li.classList.toggle('ok', ok); li.classList.toggle('no', !ok && pick[i] !== null);
        const w = li.querySelector('.mwhy'); w.hidden = !(ok || tries >= 2);
        w.innerHTML = ok ? '✓ ' + esc(it.why) : '✗ Answer: <b>' + esc(it.opts[it.a]) + '</b> – ' + esc(it.why);
      });
      box.querySelector('.score').textContent = `${right} / ${ex.items.length}` + (right === ex.items.length ? ' 🎉' : tries < 2 ? ' – fix the red ones and check again' : '');
      const answers = ex.items.map((it,i) => ({q: i+1, s: it.s, a: pick[i] === null ? '' : it.opts[pick[i]], ok: pick[i] === it.a, c: it.opts[it.a]}));
      box.dispatchEvent(new CustomEvent('scored', {detail: {right, total: ex.items.length, answers}}));
    };
    box.querySelector('[data-act=reset]').onclick = draw;
    draw();
  }

  // ---------- Match (drag and drop): drag each ending from the box into the gap after the right start ----------
  // Works with mouse and touch (pointer events). Tap a card, then tap a gap, also works.
  function matchEx(box, ex, pane, leftCol){
    const area = box.querySelector('.gexbody');        // right: the box of cards
    let place, tries, picked = null, order;           // place: slot "g-a" → ending "g-b"
    const slots = ex.groups.flatMap((g,gi) => g.a.map((_,ai) => gi+'-'+ai));
    const endText = id => { const [gi,bi] = id.split('-').map(Number); return ex.groups[gi].b[bi]; };
    const chip = id => `<span class="dchip${picked===id?' picked':''}" data-e="${id}">${esc(endText(id))}</span>`;
    const inside = el => el && (area.contains(el) || pane.contains(el));
    function draw(){
      const used = new Set(Object.values(place));
      const pool = order.filter(id => !used.has(id));
      area.innerHTML = `<p class="note" style="margin:0 0 8px">👈 Drag each card to a gap on the left (A), or tap a card and then tap a gap.</p>
        <div class="dpool" data-zone="pool"><p class="dpoolh">B</p>${pool.length ? pool.map(chip).join('') : '<span class="dempty">All cards are placed – press ✔ Check</span>'}</div>`;
      pane.innerHTML = `<p class="dpoolh" style="margin:0 0 6px">A</p>` + ex.groups.map((g,gi) => `<div class="mgroup" data-g="${gi}"><span class="mnum">${gi+1}</span><div class="mrows">${g.a.map((a,ai) => { const sl = gi+'-'+ai;
          return `<div class="mrow" data-slot-row="${sl}"><span class="mA">${esc(a)}</span><span class="dslot${place[sl]?' full':''}" data-slot="${sl}">${place[sl] ? chip(place[sl]) : '<span class="dhint">drop here</span>'}</span><p class="mwhy" hidden></p></div>`; }).join('')}</div></div>`).join('');
      if(tries) mark(false);
    }
    function reset(){ place = {}; tries = 0; picked = null; order = shuffle(ex.groups.flatMap((g,gi) => g.b.map((_,bi) => gi+'-'+bi))); box.querySelector('.score').textContent = ''; draw(); }
    function move(id, to){
      const from = Object.keys(place).find(k => place[k] === id);
      if(to === 'pool'){ if(from) delete place[from]; }
      else{ const other = place[to]; if(from) delete place[from]; if(other && from) place[from] = other; place[to] = id; }
      picked = null; draw();
    }
    function mark(show){
      let right = 0;
      slots.forEach(sl => {
        const row = pane.querySelector(`[data-slot-row="${sl}"]`), ok = place[sl] === sl, [gi,ai] = sl.split('-').map(Number);
        if(ok) right++;
        row.classList.toggle('ok', ok); row.classList.toggle('no', !ok && !!place[sl]);
        const w = row.querySelector('.mwhy'), why = ex.groups[gi].why[ai];
        w.hidden = !(ok || show);
        w.innerHTML = ok ? '✓ ' + esc(why) : '✗ Answer: <b>' + esc(ex.groups[gi].b[ai]) + '</b> – ' + esc(why);
      });
      return right;
    }
    box.querySelector('[data-act=check]').onclick = () => {
      tries++; const right = mark(tries >= 2), total = slots.length;
      box.querySelector('.score').textContent = `${right} / ${total}` + (right === total ? ' 🎉' : tries < 2 ? ' – move the red ones and check again' : '');
      const answers = slots.map(sl => { const [gi,ai] = sl.split('-').map(Number); return {q: (gi+1) + (ex.groups[gi].a.length > 1 ? 'abcdefgh'[ai] : ''), s: ex.groups[gi].a[ai], a: place[sl] ? endText(place[sl]) : '', ok: place[sl] === sl, c: ex.groups[gi].b[ai]}; });
      box.dispatchEvent(new CustomEvent('scored', {detail: {right, total, answers}}));
    };
    box.querySelector('[data-act=reset]').onclick = reset;

    // ----- dragging with mouse or finger (from the right box to the left gaps, and back) -----
    let drag = null;
    function down(e){
      const c = e.target.closest('.dchip'); if(!c || e.button > 0) return;
      drag = {id: c.dataset.e, el: c, x: e.clientX, y: e.clientY, moving: false, ghost: null, over: null};
      c.setPointerCapture && c.setPointerCapture(e.pointerId);
    }
    function moveEv(e){
      if(!drag) return;
      if(!drag.moving){
        if(Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) return;
        drag.moving = true;
        const r = drag.el.getBoundingClientRect();
        drag.ghost = drag.el.cloneNode(true); drag.ghost.classList.add('dghost');
        drag.ghost.style.width = r.width + 'px'; drag.dx = drag.x - r.left; drag.dy = drag.y - r.top;
        document.body.appendChild(drag.ghost); drag.el.classList.add('dragging');
      }
      e.preventDefault();
      drag.ghost.style.left = (e.clientX - drag.dx) + 'px'; drag.ghost.style.top = (e.clientY - drag.dy) + 'px';
      drag.cx = e.clientX; drag.cy = e.clientY;
      // near an edge: scroll the page – or the left column when it scrolls on its own
      if(!drag.scroller) drag.scroller = setInterval(() => {
        if(!drag) return; const edge = 50, h = window.innerHeight;
        const lr = leftCol.getBoundingClientRect(), inLeft = drag.cx >= lr.left && drag.cx <= lr.right && leftCol.scrollHeight > leftCol.clientHeight + 2;
        if(inLeft){
          const v = drag.cy > lr.bottom - edge ? (drag.cy - (lr.bottom - edge)) / 4 : drag.cy < lr.top + edge ? -((lr.top + edge) - drag.cy) / 4 : 0;
          if(v) leftCol.scrollTop += v;
        }
        const v = drag.cy > h - edge ? (drag.cy - (h - edge)) / 4 : drag.cy < edge ? -(edge - drag.cy) / 4 : 0;
        if(v) window.scrollBy(0, v);
      }, 16);
      const under = document.elementFromPoint(e.clientX, e.clientY);
      const zone = under && (under.closest('.dslot') || under.closest('.dpool'));
      if(drag.over !== zone){ drag.over && drag.over.classList.remove('over'); drag.over = inside(zone) ? zone : null; drag.over && drag.over.classList.add('over'); }
    }
    function up(e, cancel){
      if(!drag) return;
      const d = drag; drag = null; clearInterval(d.scroller);
      if(d.ghost) d.ghost.remove(); d.el.classList.remove('dragging'); d.over && d.over.classList.remove('over');
      if(!d.moving){ picked = picked === d.id ? null : d.id; draw(); return; }
      if(!cancel && d.over) move(d.id, d.over.dataset.slot || 'pool');
    }
    function tap(e){
      if(!picked || e.target.closest('.dchip')) return;
      const zone = e.target.closest('.dslot') || e.target.closest('.dpool');
      if(zone) move(picked, zone.dataset.slot || 'pool');
    }
    [area, pane].forEach(el => {
      el.addEventListener('pointerdown', down); el.addEventListener('pointermove', moveEv);
      el.addEventListener('pointerup', e => up(e, false)); el.addEventListener('pointercancel', e => up(e, true));
      el.addEventListener('click', tap);
    });
    reset();
  }

  // ---------- Fill gaps with phrases from boxes: text (with gaps) on the left, boxes on the right ----------
  function fillEx(box, ex, textPane){
    const area = box.querySelector('.gexbody'), after = box.querySelector('.gexafter');
    const answers = [...ex.text.matchAll(/\[\[(.+?)\]\]/g)].map(m => m[1]);
    let fill, sel, tries;
    function draw(){
      fill = answers.map((a,i) => i === 0 ? a : null); sel = 1; tries = 0;
      area.innerHTML = `<p class="note" style="margin:0 0 8px">👈 The ${esc((ex.textName||'text').toLowerCase())} is on the left. Tap a gap there, then tap a phrase here.</p>
        <div class="fboxes">${ex.boxes.map(bx => `<div class="fbox"><p class="fboxh">${esc(bx.name)}</p><div class="fchips">${shuffle(bx.items).map(it => `<button type="button" class="fchip" data-p="${esc(it)}">${esc(it)}</button>`).join('')}</div></div>`).join('')}</div>`;
      textPane.innerHTML = `<div class="femail"><p class="fhead">${ex.header || ''}</p><div class="ftext"></div></div>`;
      after.innerHTML = ''; drawText(); box.querySelector('.score').textContent = '';
    }
    function drawText(){
      let g = 0;
      const html = esc(ex.text).replace(/\[\[(.+?)\]\]/g, () => { const i = g++; const v = fill[i];
        return `<button type="button" class="fgap${i===0?' ex':''}${i===sel?' sel':''}${v?' filled':''}" data-gap="${i}"><sup>${i+1}</sup>${v ? esc(v) : '&nbsp;'.repeat(14)}</button>`; });
      textPane.querySelector('.ftext').innerHTML = html.split('\n').map(l => `<p>${l}</p>`).join('');
      const used = new Set(fill.filter(Boolean));
      area.querySelectorAll('.fchip').forEach(c => c.disabled = used.has(c.dataset.p));
      if(tries) mark(false);
    }
    function nextEmpty(from){ for(let k=1;k<fill.length;k++){ const i = (from + k - 1) % (fill.length - 1) + 1; if(!fill[i]) return i; } return -1; }
    textPane.addEventListener('click', e => {
      const gap = e.target.closest('.fgap'); if(!gap) return;
      const i = +gap.dataset.gap; if(i === 0) return; if(fill[i]) fill[i] = null; sel = i; drawText();
    });
    area.addEventListener('click', e => {
      const chip = e.target.closest('.fchip'); if(!chip || chip.disabled) return;
      if(sel < 1 || fill[sel]) sel = nextEmpty(1); if(sel < 1) return;
      fill[sel] = chip.dataset.p; sel = nextEmpty(sel); drawText();
    });
    function mark(show){
      textPane.querySelectorAll('.fgap').forEach(b => { const i = +b.dataset.gap; if(i === 0) return; const ok = fill[i] === answers[i];
        b.classList.toggle('ok', ok); b.classList.toggle('no', !!fill[i] && !ok); });
      after.innerHTML = (show || tries >= 2) ? `<ol class="fwhy">${answers.map((a,i) => i===0 ? '' : `<li value="${i+1}" class="${fill[i]===a?'ok':'no'}"><b>${esc(a)}</b> – ${esc(ex.why[a] || '')}</li>`).join('')}</ol>` : '';
    }
    box.querySelector('[data-act=check]').onclick = () => {
      tries++; const right = answers.filter((a,i) => i>0 && fill[i] === a).length, total = answers.length - 1;
      mark(tries >= 2 || right === total);
      box.querySelector('.score').textContent = `${right} / ${total}` + (right === total ? ' 🎉' : tries < 2 ? ' – fix the red ones and check again' : '');
      const sent = answers.map((a,i) => ({q: i+1, a: fill[i] || '', ok: fill[i] === a, c: a})).slice(1);
      box.dispatchEvent(new CustomEvent('scored', {detail: {right, total, answers: sent}}));
    };
    box.querySelector('[data-act=reset]').onclick = draw;
    draw();
  }

  // ---------- shared helpers for sentence exercises ----------
  // compare sentences: ignore case, spaces, punctuation and contractions (don't = do not)
  const CONTR = {"don't":"do not","doesn't":"does not","didn't":"did not","isn't":"is not","aren't":"are not","wasn't":"was not","weren't":"were not",
    "can't":"cannot","couldn't":"could not","won't":"will not","wouldn't":"would not","shouldn't":"should not","haven't":"have not","hasn't":"has not","hadn't":"had not",
    "i'm":"i am","it's":"it is","that's":"that is","they've":"they have","we're":"we are","they're":"they are","you're":"you are","he's":"he is","she's":"she is","we'll":"we will","they'll":"they will","i'll":"i will"};
  const normS = x => String(x).toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').trim().split(/\s+/)
    .map(w => CONTR[w] || w).join(' ').replace(/\bcan not\b/g, 'cannot');
  // "(or not)" = optional words → every version with and without them
  const variants = a => { const m = a.match(/\(([^()]+)\)/); if(!m) return [a]; return [...variants(a.replace(m[0], m[1])), ...variants(a.replace(m[0], ''))]; };
  const accepts = list => new Set(list.flatMap(variants).map(normS));
  const plain = a => a.replace(/\s*\([^()]+\)/g, '');   // model answer shown to students
  function scoreLine(box, right, total, tries){
    box.querySelector('.score').textContent = `${right} / ${total}` + (right === total ? ' 🎉' : tries < 2 ? ' – fix the red ones and check again' : '');
  }

  // ---------- Spot: tap the word that is wrong ----------
  function spotEx(box, ex){
    const area = box.querySelector('.gexbody'); let pick, tries;
    const toks = ex.items.map(it => it.s.split(/(\[\[.+?\]\])/).flatMap(part => {
      const bad = /^\[\[/.test(part), txt = bad ? part.slice(2, -2) : part;
      return txt.split(/\s+/).filter(Boolean).map(w => ({w, bad}));
    }).reduce((out, t) => { if(/^[^\w']+$/.test(t.w) && out.length) out[out.length-1].w += t.w; else out.push(t); return out; }, []));
    function draw(){
      pick = ex.items.map(() => null); tries = 0;
      area.innerHTML = `<ol class="clist">${ex.items.map((it,i) => `<li class="citem" data-i="${i}"><p class="cs spots">${toks[i].map((t,k) =>
        `<button type="button" class="sword" data-k="${k}">${esc(t.w)}</button>`).join(' ')}</p><p class="mwhy" hidden></p></li>`).join('')}</ol>`;
      box.querySelector('.score').textContent = '';
    }
    area.addEventListener('click', e => {
      const b = e.target.closest('.sword'); if(!b) return;
      const li = b.closest('.citem'), i = +li.dataset.i;
      pick[i] = pick[i] === +b.dataset.k ? null : +b.dataset.k;
      li.querySelectorAll('.sword').forEach(o => o.setAttribute('aria-pressed', +o.dataset.k === pick[i]));
      li.classList.remove('ok','no'); li.querySelector('.mwhy').hidden = true;
    });
    box.querySelector('[data-act=check]').onclick = () => {
      tries++; let right = 0;
      const answers = ex.items.map((it,i) => {
        const ok = pick[i] !== null && toks[i][pick[i]].bad; if(ok) right++;
        const li = area.querySelector(`.citem[data-i="${i}"]`);
        li.classList.toggle('ok', ok); li.classList.toggle('no', !ok && pick[i] !== null);
        const w = li.querySelector('.mwhy'); w.hidden = !(ok || tries >= 2);
        const wrong = toks[i].filter(t => t.bad).map(t => t.w).join(' ').replace(/[.,?!]+$/, '');
        w.innerHTML = (ok ? '✓ Correct: ' : '✗ The mistake is <b>' + esc(wrong) + '</b>. Correct: ') + '<b>' + esc(it.fix) + '</b> – ' + esc(it.why);
        return {q: i+1, s: it.s.replace(/\[\[|\]\]/g, ''), a: pick[i] === null ? '' : toks[i][pick[i]].w, ok, c: wrong + ' → ' + it.fix};
      });
      scoreLine(box, right, ex.items.length, tries);
      box.dispatchEvent(new CustomEvent('scored', {detail: {right, total: ex.items.length, answers}}));
    };
    box.querySelector('[data-act=reset]').onclick = draw;
    draw();
  }

  // ---------- Rewrite: type the new sentence (the start is already written) ----------
  function rewriteEx(box, ex){
    const area = box.querySelector('.gexbody'); let tries;
    const ok = ex.items.map(it => accepts(it.a));
    function draw(){
      tries = 0;
      area.innerHTML = `<ol class="clist">${ex.items.map((it,i) => `<li class="citem" data-i="${i}"><p class="cs">${esc(it.s)}</p>
        <textarea class="rwin" rows="2" spellcheck="false" autocapitalize="sentences">${esc(it.start)} </textarea><p class="mwhy" hidden></p></li>`).join('')}</ol>`;
      box.querySelector('.score').textContent = '';
    }
    area.addEventListener('input', e => { const li = e.target.closest('.citem'); if(li){ li.classList.remove('ok','no'); li.querySelector('.mwhy').hidden = true; } });
    box.querySelector('[data-act=check]').onclick = () => {
      tries++; let right = 0;
      const answers = ex.items.map((it,i) => {
        const li = area.querySelector(`.citem[data-i="${i}"]`), v = li.querySelector('.rwin').value.trim();
        const typed = normS(v) !== normS(it.start), good = typed && ok[i].has(normS(v)); if(good) right++;
        li.classList.toggle('ok', good); li.classList.toggle('no', !good && typed);
        const w = li.querySelector('.mwhy'); w.hidden = !(good || tries >= 2);
        w.innerHTML = good ? '✓ ' + esc(it.why) : '✗ Answer: <b>' + esc(plain(it.a[0])) + '</b> – ' + esc(it.why);
        return {q: i+1, s: it.s, a: typed ? v : '', ok: good, c: plain(it.a[0])};
      });
      scoreLine(box, right, ex.items.length, tries);
      box.dispatchEvent(new CustomEvent('scored', {detail: {right, total: ex.items.length, answers}}));
    };
    box.querySelector('[data-act=reset]').onclick = draw;
    draw();
  }

  // ---------- Build: put the word cards in order to make a sentence ----------
  function buildEx(box, ex){
    const area = box.querySelector('.gexbody'); let built, order, tries;
    const ok = ex.items.map(it => accepts(it.a));
    const sentence = i => [ex.items[i].start, ...built[i].map(k => ex.items[i].w[k])].join(' ');
    function drawItem(i){
      const li = area.querySelector(`.citem[data-i="${i}"]`), it = ex.items[i];
      li.querySelector('.bline').innerHTML = `<span class="bstart">${esc(it.start)}</span>` + built[i].map((k,n) => `<button type="button" class="bcard in" data-n="${n}">${esc(it.w[k])}</button>`).join('') + (built[i].length < it.w.length ? '<span class="bdots">…</span>' : '');
      li.querySelector('.bpool').innerHTML = order[i].filter(k => !built[i].includes(k)).map(k => `<button type="button" class="bcard" data-k="${k}">${esc(it.w[k])}</button>`).join('') || '<span class="dempty">✔ All cards used</span>';
    }
    function draw(){
      tries = 0; built = ex.items.map(() => []);
      order = ex.items.map(it => { let o; do o = shuffle(it.w.map((_,k) => k)); while(it.w.length > 1 && o.every((k,n) => k === n)); return o; });
      area.innerHTML = `<ol class="clist">${ex.items.map((it,i) => `<li class="citem" data-i="${i}"><p class="cs bline"></p><div class="bpool"></div><p class="mwhy" hidden></p></li>`).join('')}</ol>`;
      ex.items.forEach((_,i) => drawItem(i));
      box.querySelector('.score').textContent = '';
    }
    area.addEventListener('click', e => {
      const b = e.target.closest('.bcard'); if(!b) return;
      const li = b.closest('.citem'), i = +li.dataset.i;
      if(b.classList.contains('in')) built[i].splice(+b.dataset.n, 1); else built[i].push(+b.dataset.k);
      li.classList.remove('ok','no'); li.querySelector('.mwhy').hidden = true; drawItem(i);
    });
    box.querySelector('[data-act=check]').onclick = () => {
      tries++; let right = 0;
      const answers = ex.items.map((it,i) => {
        const li = area.querySelector(`.citem[data-i="${i}"]`), done = built[i].length > 0, good = done && ok[i].has(normS(sentence(i))); if(good) right++;
        li.classList.toggle('ok', good); li.classList.toggle('no', !good && done);
        const w = li.querySelector('.mwhy'); w.hidden = !(good || tries >= 2);
        w.innerHTML = good ? '✓ ' + esc(it.why) : '✗ Answer: <b>' + esc(plain(it.a[0])) + '</b> – ' + esc(it.why);
        return {q: i+1, s: it.start + ' …', a: done ? sentence(i) : '', ok: good, c: plain(it.a[0])};
      });
      scoreLine(box, right, ex.items.length, tries);
      box.dispatchEvent(new CustomEvent('scored', {detail: {right, total: ex.items.length, answers}}));
    };
    box.querySelector('[data-act=reset]').onclick = draw;
    draw();
  }

  showList();
})();
