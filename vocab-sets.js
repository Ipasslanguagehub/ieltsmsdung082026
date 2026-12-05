// Word lists for the vocabulary games (games.html).
// To add a game for a new lesson or topic, copy one block below, give it a new id and fill in the words.
// Nothing else has to change: the games page, the home page card and the teacher's assignment list read this file.
//
// Each word: {w: the word as students see it,
//             vi: Vietnamese meaning,
//             ex: an example sentence that contains the word (used for "fill the gap" questions) – optional,
//             en: a short English meaning – optional,
//             a: the spelling to type in Word Builder, only if it differs from w (e.g. w:"to celebrate", a:"celebrate")}
window.VOCAB_SETS = [
  {
    id: 'lesson1', group: 'Lessons', title: 'Lesson 1 – Festivals', icon: '🎉', page: 'festival_practice%20(1).html',
    words: [
      {w:'to celebrate', a:'celebrate', vi:'ăn mừng, kỷ niệm', en:'to do something fun on a special day', ex:'We are planning a party to celebrate my mother’s 80th birthday.'},
      {w:'celebration', vi:'lễ kỷ niệm, buổi ăn mừng', en:'a party or special event for an important day', ex:'The whole town joins the New Year celebration.'},
      {w:'celebrator', vi:'người ăn mừng', en:'a person who celebrates a special day', ex:'Every celebrator at the party got a small gift.'},
      {w:'costume', vi:'trang phục hóa trang', en:'special clothes that make you look like someone else', ex:'My sister wore a dragon costume at the festival.'},
      {w:'parade', vi:'cuộc diễu hành', en:'a line of people and cars moving down a street on a special day', ex:'Thousands of people watched the parade down the main street.'},
      {w:'to harvest', a:'harvest', vi:'thu hoạch', en:'to pick crops when they are ready', ex:'Farmers harvest rice in the autumn.'},
      {w:'harvest (n)', a:'harvest', vi:'vụ thu hoạch, mùa gặt', en:'the time when farmers pick their crops', ex:'This year’s harvest was big, so the farmers were happy.'},
      {w:'marching band', vi:'ban nhạc diễu hành', en:'a group of people who walk and play music together', ex:'The marching band played loud music and marched down the street.'},
      {w:'float (n)', a:'float', vi:'xe hoa (xe diễu hành)', en:'a big decorated truck in a parade', ex:'The biggest float in the parade was a giant dragon covered with flowers.'},
      {w:'treasure hunt', vi:'trò chơi truy tìm kho báu', en:'a game where you follow clues to find a hidden prize', ex:'The children followed clues in a treasure hunt and found a box of candy.'},
    ]
  },
  {
    id: 'lesson2', group: 'Lessons', title: 'Lesson 2 – Technology', icon: '📱', page: 'lesson2-technology.html',
    words: [
      // Reading
      {w:'handheld', vi:'cầm tay', en:'small enough to hold in your hand', ex:'Martin Cooper made the first public call from a handheld cell phone.'},
      {w:'a rival', a:'rival', vi:'đối thủ', en:'a person or company you compete against', ex:'Joel Engel worked for Bell Labs, Motorola’s biggest rival.'},
      {w:'a prototype', a:'prototype', vi:'mẫu thử đầu tiên', en:'the first model of something, made to test it', ex:'Cooper’s phone was only a prototype.'},
      {w:'afford', vi:'có đủ tiền mua', en:'to have enough money to buy something', ex:'It cost $3,995, so only rich business people could afford one.'},
      {w:'a revolution', a:'revolution', vi:'cuộc cách mạng', en:'a very big change in the way people live or work', ex:'Cooper’s “brick” started a revolution that now fits in the palm of your hand.'},
      {w:'invent', vi:'phát minh', en:'to make something that did not exist before', ex:'The cell phone was invented by a team at Motorola.'},
      {w:'battery life', vi:'thời lượng pin', en:'how long a battery lasts', ex:'The first phones had terrible battery life.'},
      // Speaking review
      {w:'a reward', a:'reward', vi:'phần thưởng', en:'something you get for doing something good', ex:'My parents bought me a new phone as a reward for passing the exam.'},
      {w:'a hand-me-down', a:'hand-me-down', vi:'đồ dùng lại của người khác', en:'something used before by an older person', ex:'My first phone was a hand-me-down from my cousin.'},
      {w:'over the moon', vi:'vui sướng tột độ', en:'very, very happy', ex:'When I saw a brand-new phone, I was over the moon.'},
      {w:'keep in touch', vi:'giữ liên lạc', en:'to stay in contact with someone', ex:'I use my phone to keep in touch with my grandparents.'},
      {w:'look up', vi:'tra cứu', en:'to search for information', ex:'When I don’t know a word, I look it up in a dictionary app.'},
      {w:'scroll through', vi:'lướt (mạng, video)', en:'to move quickly through things on a screen', ex:'I often scroll through short videos before bed.'},
      {w:'entertainment', vi:'giải trí', en:'things you do for fun', ex:'I use my phone for entertainment much more than for studying.'},
      {w:'screen time', vi:'thời gian dùng màn hình', en:'the time you spend looking at a screen', ex:'My average screen time was five hours a day.'},
      {w:'cut down on', vi:'cắt giảm', en:'to do or use less of something', ex:'I’m trying to cut down on my screen time before bed.'},
      // Listening
      {w:'a different story', vi:'lại là chuyện khác', en:'something completely different', ex:'The afternoon and evening are a different story.'},
      {w:'my weakest subject', vi:'môn yếu nhất của tôi', en:'the school subject you are worst at', ex:'I watch YouTube lessons for Physics, which is my weakest subject.'},
      {w:'I have to admit', vi:'tôi phải thừa nhận', en:'I must honestly say', ex:'I have to admit that I use it for entertainment much more.'},
      {w:'highlights', vi:'những pha nổi bật (của trận đấu)', en:'the best or most exciting parts', ex:'I watch football highlights with my friends.'},
      {w:'a family rule', vi:'quy định của gia đình', en:'something everyone at home must do', ex:'Now we have a family rule: at ten o’clock, all phones go on the shelf.'},
      {w:'fall asleep', vi:'ngủ thiếp đi', en:'to start sleeping', ex:'Now I fall asleep much faster.'},
      {w:'turn off notifications', vi:'tắt thông báo', en:'to stop your phone showing alerts', ex:'I turn off notifications for games when I study.'},
    ]
  },
  // ---- Topics: add them here later, e.g. ----
  // {id: 'topic-environment', group: 'Topics', title: 'Topic – Environment', icon: '🌿', words: [ {w:'pollution', vi:'ô nhiễm', ex:'Air pollution is a big problem in big cities.'}, ... ]},
];
