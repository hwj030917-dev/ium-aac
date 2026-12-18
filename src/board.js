/* Ium AAC — default vocabulary board (한국어 / English labels).
   Every tile is an original label pair + one of the project's own pictograms.
   `say` overrides the spoken text when the written label would be read oddly. */
(function () {
  var categories = [
    { id: 'core',      ko: '핵심',      en: 'Core',       icon: 'us',     hue: 'teal' },
    { id: 'people',    ko: '사람',      en: 'People',     icon: 'person', hue: 'blue' },
    { id: 'feelings',  ko: '기분',      en: 'Feelings',   icon: 'happy',  hue: 'rose' },
    { id: 'food',      ko: '먹고 마시기', en: 'Food',     icon: 'eat',    hue: 'amber' },
    { id: 'body',      ko: '몸·아픔',   en: 'Body',       icon: 'bodyx',  hue: 'coral' },
    { id: 'places',    ko: '장소',      en: 'Places',     icon: 'home',   hue: 'green' },
    { id: 'actions',   ko: '활동',      en: 'Actions',    icon: 'walk',   hue: 'violet' },
    { id: 'help',      ko: '도움·긴급', en: 'Help',       icon: 'help',   hue: 'red' },
    { id: 'time',      ko: '때·연결',   en: 'Time & links', icon: 'now', hue: 'slate' }
  ];

  var T = [
    // core
    ['me', 'core', '나', 'I', 'me'],
    ['you', 'core', '너', 'you', 'you'],
    ['us', 'core', '우리', 'we', 'us'],
    ['yes', 'core', '예', 'yes', 'yes'],
    ['no', 'core', '아니요', 'no', 'no'],
    ['good', 'core', '좋아', 'good', 'good'],
    ['bad', 'core', '싫어', "don't like", 'bad'],
    ['more', 'core', '더', 'more', 'more'],
    ['stop', 'core', '그만', 'stop', 'stop'],
    ['help', 'core', '도와줘', 'help', 'help'],
    ['ok', 'core', '괜찮아', "it's okay", 'ok'],
    ['dunno', 'core', '모르겠어', "I don't know", 'dunno'],
    ['slow', 'core', '천천히', 'slowly', 'slow'],
    ['here', 'core', '여기', 'here', 'here'],
    ['there', 'core', '저기', 'there', 'there'],
    ['who', 'core', '누구', 'who', 'who'],
    ['what', 'core', '뭐', 'what', 'what'],
    ['why', 'core', '왜', 'why', 'why'],
    ['when', 'core', '언제', 'when', 'when'],
    ['where', 'core', '어디', 'where', 'where'],

    // people
    ['mom', 'people', '엄마', 'Mom', 'mom'],
    ['dad', 'people', '아빠', 'Dad', 'dad'],
    ['family', 'people', '가족', 'family', 'family'],
    ['friends', 'people', '친구', 'friend', 'friends'],
    ['teacher', 'people', '선생님', 'teacher', 'teacher'],
    ['doctor', 'people', '의사', 'doctor', 'doctor'],
    ['nurse', 'people', '간호사', 'nurse', 'nurse'],
    ['caregiver', 'people', '돌보는 사람', 'caregiver', 'caregiver'],
    ['sibling', 'people', '동생', 'younger sibling', 'sibling'],
    ['grandma', 'people', '할머니', 'Grandma', 'grandma'],
    ['grandpa', 'people', '할아버지', 'Grandpa', 'grandpa'],
    ['person', 'people', '사람', 'person', 'person'],

    // feelings
    ['happy', 'feelings', '행복해', 'happy', 'happy'],
    ['sad', 'feelings', '슬퍼', 'sad', 'sad'],
    ['angry', 'feelings', '화나', 'angry', 'angry'],
    ['scared', 'feelings', '무서워', 'scared', 'scared'],
    ['anxious', 'feelings', '불안해', 'anxious', 'anxious'],
    ['sleepy', 'feelings', '졸려', 'sleepy', 'sleepy'],
    ['tired', 'feelings', '피곤해', 'tired', 'tired'],
    ['bored', 'feelings', '심심해', 'bored', 'bored'],
    ['fun', 'feelings', '재미있어', 'fun', 'fun'],
    ['missing', 'feelings', '그리워', 'I miss them', 'missing'],
    ['thankful', 'feelings', '고마워', 'thank you', 'thankful'],
    ['sorry', 'feelings', '미안해', "I'm sorry", 'sorry'],
    ['love', 'feelings', '사랑해', 'I love you', 'love'],
    ['shy', 'feelings', '부끄러워', 'shy', 'shy'],

    // food
    ['water', 'food', '물', 'water', 'water'],
    ['milk', 'food', '우유', 'milk', 'milk'],
    ['juice', 'food', '주스', 'juice', 'juice'],
    ['coffee', 'food', '커피', 'coffee', 'coffee'],
    ['rice', 'food', '밥', 'rice', 'rice'],
    ['bread', 'food', '빵', 'bread', 'bread'],
    ['noodles', 'food', '면', 'noodles', 'noodles'],
    ['fruit', 'food', '과일', 'fruit', 'fruit'],
    ['snack', 'food', '과자', 'snack', 'snack'],
    ['soup', 'food', '국', 'soup', 'soup'],
    ['meat', 'food', '고기', 'meat', 'meat'],
    ['pill', 'food', '약', 'medicine', 'pill'],
    ['eat', 'food', '먹다', 'eat', 'eat'],
    ['drink', 'food', '마시다', 'drink', 'drink'],
    ['hungry', 'food', '배고파', "I'm hungry", 'hungry'],
    ['thirsty', 'food', '목말라', "I'm thirsty", 'thirsty'],

    // body
    ['pain', 'body', '아파요', 'it hurts', 'pain'],
    ['head', 'body', '머리', 'head', 'head'],
    ['belly', 'body', '배', 'belly', 'belly'],
    ['chest', 'body', '가슴', 'chest', 'chest'],
    ['throat', 'body', '목', 'throat', 'throat'],
    ['waist', 'body', '허리', 'lower back', 'waist'],
    ['arm', 'body', '팔', 'arm', 'arm'],
    ['leg', 'body', '다리', 'leg', 'leg'],
    ['hand', 'body', '손', 'hand', 'hand'],
    ['foot', 'body', '발', 'foot', 'foot'],
    ['eye', 'body', '눈', 'eyes', 'eye'],
    ['ear', 'body', '귀', 'ears', 'ear'],
    ['tooth', 'body', '이', 'tooth', 'tooth'],
    ['shoulder', 'body', '어깨', 'shoulder', 'shoulder'],
    ['sleep', 'body', '잠', 'sleep', 'sleep'],
    ['breath', 'body', '숨이 차', 'short of breath', 'breath'],
    ['dizzy', 'body', '어지러워', 'dizzy', 'dizzy'],
    ['nausea', 'body', '토할 것 같아', 'nauseous', 'nausea'],
    ['bodyx', 'body', '아픈 곳 자세히', 'where it hurts', 'bodyx', null, 'pain'],

    // places
    ['home', 'places', '집', 'home', 'home'],
    ['school', 'places', '학교', 'school', 'school'],
    ['hospital', 'places', '병원', 'hospital', 'hospital'],
    ['toilet', 'places', '화장실', 'toilet', 'toilet'],
    ['room', 'places', '방', 'bedroom', 'room'],
    ['kitchen', 'places', '부엌', 'kitchen', 'kitchen'],
    ['outside', 'places', '밖', 'outside', 'outside'],
    ['car', 'places', '차', 'car', 'car'],
    ['bus', 'places', '버스', 'bus', 'bus'],
    ['shop', 'places', '가게', 'shop', 'shop'],
    ['park', 'places', '공원', 'park', 'park'],
    ['restaurant', 'places', '식당', 'restaurant', 'restaurant'],
    ['library', 'places', '도서관', 'library', 'library'],
    ['cafe', 'places', '카페', 'café', 'cafe'],

    // actions
    ['go', 'actions', '가다', 'go', 'go'],
    ['sit', 'actions', '앉다', 'sit', 'sit'],
    ['stand', 'actions', '서다', 'stand', 'stand'],
    ['wash', 'actions', '씻다', 'wash', 'wash'],
    ['clothes', 'actions', '옷 입다', 'get dressed', 'clothes'],
    ['play', 'actions', '놀다', 'play', 'play'],
    ['study', 'actions', '공부하다', 'study', 'study'],
    ['see', 'actions', '보다', 'see', 'see'],
    ['hear', 'actions', '듣다', 'hear', 'hear'],
    ['read', 'actions', '읽다', 'read', 'read'],
    ['write', 'actions', '쓰다', 'write', 'write'],
    ['wait', 'actions', '기다리다', 'wait', 'wait'],
    ['call', 'actions', '전화하다', 'call', 'call'],
    ['walk', 'actions', '산책', 'take a walk', 'walk'],
    ['music', 'actions', '음악', 'music', 'music'],
    ['exercise', 'actions', '운동', 'exercise', 'exercise'],
    ['rest', 'actions', '쉬다', 'rest', 'rest'],
    ['wakeup', 'actions', '일어나다', 'wake up', 'wakeup'],

    // help & emergency
    ['h-help', 'help', '도와주세요', 'help me', 'help'],
    ['h-119', 'help', '119에 전화', 'call 119', 'siren', '119에 전화해 주세요', 'Call emergency services'],
    ['h-hospital', 'help', '병원에 가고 싶어요', 'I want to go to the hospital', 'hospitalgo'],
    ['h-toilet', 'help', '화장실 가고 싶어요', 'I want to use the toilet', 'toiletgo'],
    ['h-slow', 'help', '천천히 말해 주세요', 'please speak slowly', 'slow'],
    ['h-repeat', 'help', '다시 말해 주세요', 'please say that again', 'repeat'],
    ['h-askyn', 'help', '예/아니요로 물어봐 주세요', 'please ask yes or no questions', 'askyn', '예 아니요 질문으로 물어봐 주세요', 'Please ask me yes-or-no questions'],
    ['h-understood', 'help', '이해했어요', 'I understand', 'understood'],
    ['h-notunderstood', 'help', '이해 못 했어요', 'I do not understand', 'notunderstood'],
    ['h-wait', 'help', '잠깐만요', 'one moment', 'wait'],
    ['h-later', 'help', '나중에요', 'later', 'later'],
    ['h-ok', 'help', '괜찮아요', "I'm okay", 'ok'],
    ['h-together', 'help', '함께 해 주세요', 'please do it with me', 'together'],
    ['h-bell', 'help', '불러 주세요', 'please call someone', 'bell'],

    // time & connectors
    ['now', 'time', '지금', 'now', 'now'],
    ['today', 'time', '오늘', 'today', 'today'],
    ['tomorrow', 'time', '내일', 'tomorrow', 'tomorrow'],
    ['earlier', 'time', '아까', 'earlier', 'earlier'],
    ['later', 'time', '나중에', 'later', 'later'],
    ['first', 'time', '먼저', 'first', 'first'],
    ['again', 'time', '또', 'again', 'again'],
    ['and', 'time', '그리고', 'and', 'and'],
    ['but', 'time', '하지만', 'but', 'but'],
    ['so', 'time', '그래서', 'so', 'so'],
    ['alittle', 'time', '조금', 'a little', 'alittle'],
    ['alot', 'time', '많이', 'a lot', 'alot']
  ];

  var tiles = T.map(function (r) {
    return {
      id: r[0], cat: r[1], ko: r[2], en: r[3], icon: r[4],
      sayKo: r[5] || r[2], sayEn: r[6] || r[3],
      action: r[7] || null
    };
  });

  // One-tap phrases that are spoken immediately (never stacked on the sentence bar).
  var quick = [
    { id: 'q-yes',  ko: '예', en: 'yes', icon: 'yes' },
    { id: 'q-no',   ko: '아니요', en: 'no', icon: 'no' },
    { id: 'q-help', ko: '도와주세요', en: 'help me', icon: 'help' },
    { id: 'q-wait', ko: '잠깐만요', en: 'one moment', icon: 'wait' },
    { id: 'q-slow', ko: '천천히 말해 주세요', en: 'please speak slowly', icon: 'slow' },
    { id: 'q-rep',  ko: '다시 말해 주세요', en: 'please say that again', icon: 'repeat' }
  ];

  // ── Pain / symptom communicator ─────────────────────────────────────────
  // `particle` is the Korean subject marker (이 after a final consonant, 가 otherwise).
  // Regions are side-neutral (both arms share "팔") so nobody has to work out
  // mirror-image left/right on a front-facing figure; multi-select covers "both knees".
  var painRegions = [
    { id: 'head',     ko: '머리',    en: 'head',         particle: '가', view: 'front' },
    { id: 'eyes',     ko: '눈',      en: 'eyes',         particle: '이', view: 'front' },
    { id: 'ears',     ko: '귀',      en: 'ears',         particle: '가', view: 'front' },
    { id: 'throat',   ko: '목',      en: 'throat',       particle: '이', view: 'front' },
    { id: 'shoulder', ko: '어깨',    en: 'shoulders',    particle: '가', view: 'front' },
    { id: 'chest',    ko: '가슴',    en: 'chest',        particle: '이', view: 'front' },
    { id: 'belly',    ko: '배',      en: 'belly',        particle: '가', view: 'front' },
    { id: 'arm',      ko: '팔',      en: 'arms',         particle: '이', view: 'front' },
    { id: 'hand',     ko: '손',      en: 'hands',        particle: '이', view: 'front' },
    { id: 'leg',      ko: '다리',    en: 'legs',         particle: '가', view: 'front' },
    { id: 'knee',     ko: '무릎',    en: 'knees',        particle: '이', view: 'front' },
    { id: 'foot',     ko: '발',      en: 'feet',         particle: '이', view: 'front' },
    { id: 'back',     ko: '등',      en: 'upper back',   particle: '이', view: 'back' },
    { id: 'waist',    ko: '허리',    en: 'lower back',   particle: '가', view: 'back' },
    { id: 'hip',      ko: '엉덩이',  en: 'hips',         particle: '가', view: 'back' }
  ];

  var painSensations = [
    { id: 'throb',   ko: '욱신거려요', en: 'It throbs' },
    { id: 'ache',    ko: '쑤셔요',    en: 'It aches' },
    { id: 'sharp',   ko: '찌르듯해요', en: 'It feels sharp' },
    { id: 'burn',    ko: '타는 듯해요', en: 'It burns' },
    { id: 'heavy',   ko: '묵직해요',   en: 'It feels heavy' },
    { id: 'tight',   ko: '조여요',     en: 'It feels tight' },
    { id: 'tingle',  ko: '저려요',     en: 'It tingles or feels numb' },
    { id: 'sting',   ko: '얼얼해요',   en: 'It stings' },
    { id: 'itch',    ko: '가려워요',   en: 'It itches' },
    { id: 'swell',   ko: '부어요',     en: 'It is swollen' }
  ];

  var painTiming = [
    { id: 'now',    ko: '지금',     en: 'right now' },
    { id: 'awhile', ko: '아까부터', en: 'for a while' },
    { id: 'always', ko: '계속',     en: 'all the time' },
    { id: 'some',   ko: '가끔',     en: 'sometimes' },
    { id: 'sudden', ko: '갑자기',   en: 'suddenly' },
    { id: 'yday',   ko: '어제부터', en: 'since yesterday' }
  ];

  // Emergency / communication-partner card
  var cardStatement = {
    ko: '저는 말로 의사표현이 어렵습니다. 이 화면의 버튼을 누르면 제 말이 나옵니다. 천천히 기다려 주세요. 예·아니요 질문으로 물어봐 주세요.',
    en: "I find it hard to speak. I use this screen to communicate. Please give me time, and ask me yes-or-no questions."
  };
  var cardButtons = [
    { ko: '도와주세요', en: 'Please help me', icon: 'help' },
    { ko: '119에 전화해 주세요', en: 'Please call 119', icon: 'siren' },
    { ko: '아파요', en: 'It hurts', icon: 'pain' },
    { ko: '화장실에 가고 싶어요', en: 'I need the toilet', icon: 'toilet' },
    { ko: '천천히 말해 주세요', en: 'Please speak slowly', icon: 'slow' },
    { ko: '예/아니요로 물어봐 주세요', en: 'Please ask yes or no questions', icon: 'askyn' },
    { ko: '이해했어요', en: 'I understand', icon: 'understood' },
    { ko: '다시 말해 주세요', en: 'Please say that again', icon: 'repeat' }
  ];

  window.IUM = window.IUM || {};
  window.IUM.BOARD = {
    categories: categories,
    tiles: tiles,
    quick: quick,
    painRegions: painRegions,
    painSensations: painSensations,
    painTiming: painTiming,
    cardStatement: cardStatement,
    cardButtons: cardButtons
  };
})();
