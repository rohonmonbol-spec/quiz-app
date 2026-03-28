const questionBank = {
  history: [
    {
      question: { en: 'In what year was the Battle of Plassey?', hi: 'प्लासी का युद्ध किस वर्ष हुआ था?' },
      answers: [{ en: '1764', hi: '1764' }, { en: '1757', hi: '1757' }, { en: '1707', hi: '1707' }, { en: '1857', hi: '1857' }],
      correct: 1,
      category: { en: 'Past', hi: 'इतिहास' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'It was in 1757.', hi: 'प्लासी का युद्ध 1757 में हुआ था।' }
    },
    {
      question: { en: 'Who started the Maurya Empire?', hi: 'मौर्य साम्राज्य की स्थापना किसने की?' },
      answers: [{ en: 'Ashoka', hi: 'अशोक' }, { en: 'Bindusara', hi: 'बिंदुसार' }, { en: 'Chandragupta', hi: 'चंद्रगुप्त' }, { en: 'Harsha', hi: 'हर्ष' }],
      correct: 2,
      category: { en: 'Past', hi: 'इतिहास' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'He started the empire.', hi: 'उन्होंने साम्राज्य की शुरुआत की।' }
    },
    {
      question: { en: 'Who is called the Father of the Nation in India?', hi: 'भारत में राष्ट्रपिता किसे कहा जाता है?' },
      answers: [{ en: 'Nehru', hi: 'नेहरू' }, { en: 'Gandhi', hi: 'गांधी' }, { en: 'Patel', hi: 'पटेल' }, { en: 'Azad', hi: 'आज़ाद' }],
      correct: 1,
      category: { en: 'Past', hi: 'इतिहास' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'It is Mahatma Gandhi.', hi: 'यह महात्मा गांधी हैं।' }
    },
    {
      question: { en: 'When did India get independence?', hi: 'भारत को आज़ादी कब मिली?' },
      answers: [{ en: '1942', hi: '1942' }, { en: '1947', hi: '1947' }, { en: '1950', hi: '1950' }, { en: '1930', hi: '1930' }],
      correct: 1,
      category: { en: 'Past', hi: 'इतिहास' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'In 1947.', hi: '1947 में।' }
    },
    {
      question: { en: 'Who was the first female PM of India?', hi: 'भारत की पहली महिला पीएम कौन थीं?' },
      answers: [{ en: 'Pratibha Patil', hi: 'प्रतिभा पाटिल' }, { en: 'Indira Gandhi', hi: 'इंदिरा गांधी' }, { en: 'Sarojini Naidu', hi: 'सरोजिनी नायडू' }, { en: 'Sushma Swaraj', hi: 'सुषमा स्वराज' }],
      correct: 1,
      category: { en: 'Past', hi: 'इतिहास' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'Indira Gandhi.', hi: 'इंदिरा गांधी।' }
    },
    {
      question: { en: 'Who was the first President of India?', hi: 'भारत के पहले राष्ट्रपति कौन थे?' },
      answers: [{ en: 'Rajendra Prasad', hi: 'राजेन्द्र प्रसाद' }, { en: 'Radhakrishnan', hi: 'राधाकृष्णन' }, { en: 'Zakir Husain', hi: 'ज़ाकिर हुसैन' }, { en: 'V.V. Giri', hi: 'वी.वी. गिरी' }],
      correct: 0,
      category: { en: 'Past', hi: 'इतिहास' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'Dr. Rajendra Prasad.', hi: 'डॉ. राजेन्द्र प्रसाद।' }
    },
    {
      question: { en: 'Which Mughal built the Red Fort?', hi: 'लाल किला किस मुग़ल ने बनवाया था?' },
      answers: [{ en: 'Akbar', hi: 'अकबर' }, { en: 'Babur', hi: 'बाबर' }, { en: 'Shah Jahan', hi: 'शाहजहाँ' }, { en: 'Humayun', hi: 'हुमायूँ' }],
      correct: 2,
      category: { en: 'Past', hi: 'इतिहास' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'Shah Jahan built it.', hi: 'शाहजहाँ ने इसे बनवाया था।' }
    },
    {
      question: { en: 'Who wrote the National Anthem?', hi: 'राष्ट्रगान किसने लिखा था?' },
      answers: [{ en: 'Tagore', hi: 'टैगोर' }, { en: 'Chatterjee', hi: 'चटर्जी' }, { en: 'Prasad', hi: 'प्रसाद' }, { en: 'Nehru', hi: 'नेहरू' }],
      correct: 0,
      category: { en: 'Past', hi: 'इतिहास' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'Rabindranath Tagore.', hi: 'रवींद्रनाथ टैगोर।' }
    }
  ],
  geography: [
    {
      question: { en: 'What is the main river of India?', hi: 'भारत की मुख्य नदी कौन सी है?' },
      answers: [{ en: 'Ganga', hi: 'गंगा' }, { en: 'Brahmaputra', hi: 'ब्रह्मपुत्र' }, { en: 'Godavari', hi: 'गोदावरी' }, { en: 'Yamuna', hi: 'यमुना' }],
      correct: 0,
      category: { en: 'Places', hi: 'भूगोल' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'Ganga is the main river.', hi: 'गंगा मुख्य नदी है।' }
    },
    {
      question: { en: 'Which is the highest mountain in the world?', hi: 'विश्व का सबसे ऊँचा पर्वत कौन सा है?' },
      answers: [{ en: 'K2', hi: 'K2' }, { en: 'Everest', hi: 'एवरेस्ट' }, { en: 'Kangchenjunga', hi: 'कंचनजंगा' }, { en: 'Lhotse', hi: 'ल्होत्से' }],
      correct: 1,
      category: { en: 'Places', hi: 'भूगोल' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'Mount Everest.', hi: 'माउंट एवरेस्ट।' }
    },
    {
      question: { en: 'Which is the largest ocean?', hi: 'सबसे बड़ा महासागर कौन सा है?' },
      answers: [{ en: 'Atlantic', hi: 'अटलांटिक' }, { en: 'Indian', hi: 'हिंद' }, { en: 'Pacific', hi: 'प्रशांत' }, { en: 'Arctic', hi: 'आर्कटिक' }],
      correct: 2,
      category: { en: 'Places', hi: 'भूगोल' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'Pacific Ocean.', hi: 'प्रशांत महासागर।' }
    },
    {
      question: { en: 'What is the capital of India?', hi: 'भारत की राजधानी क्या है?' },
      answers: [{ en: 'Mumbai', hi: 'मुंबई' }, { en: 'Delhi', hi: 'दिल्ली' }, { en: 'Kolkata', hi: 'कोलकाता' }, { en: 'Chennai', hi: 'चेन्नई' }],
      correct: 1,
      category: { en: 'Places', hi: 'भूगोल' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'It is New Delhi.', hi: 'यह नई दिल्ली है।' }
    },
    {
      question: { en: 'Which is the largest country by area?', hi: 'क्षेत्रफल के हिसाब से सबसे बड़ा देश कौन सा है?' },
      answers: [{ en: 'China', hi: 'चीन' }, { en: 'USA', hi: 'अमेरिका' }, { en: 'Russia', hi: 'रूस' }, { en: 'Canada', hi: 'कनाडा' }],
      correct: 2,
      category: { en: 'Places', hi: 'भूगोल' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'It is Russia.', hi: 'यह रूस है।' }
    },
    {
      question: { en: 'Which state is called the Land of Five Rivers?', hi: 'किस राज्य को पाँच नदियों की भूमि कहा जाता है?' },
      answers: [{ en: 'Punjab', hi: 'पंजाब' }, { en: 'Haryana', hi: 'हरियाणा' }, { en: 'Gujarat', hi: 'गुजरात' }, { en: 'Bihar', hi: 'बिहार' }],
      correct: 0,
      category: { en: 'Places', hi: 'भूगोल' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'It is Punjab.', hi: 'यह पंजाब है।' }
    },
    {
      question: { en: 'Which planet is called the Red Planet?', hi: 'किस ग्रह को लाल ग्रह कहा जाता है?' },
      answers: [{ en: 'Venus', hi: 'शुक्र' }, { en: 'Mars', hi: 'मंगल' }, { en: 'Jupiter', hi: 'बृहस्पति' }, { en: 'Saturn', hi: 'शनि' }],
      correct: 1,
      category: { en: 'Places', hi: 'भूगोल' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'It is Mars.', hi: 'यह मंगल है।' }
    },
    {
      question: { en: 'Which is the longest river in the world?', hi: 'विश्व की सबसे लंबी नदी कौन सी है?' },
      answers: [{ en: 'Amazon', hi: 'अमेज़न' }, { en: 'Nile', hi: 'नील' }, { en: 'Yangtze', hi: 'यांग्त्ज़ी' }, { en: 'Mississippi', hi: 'मिसिसिपी' }],
      correct: 1,
      category: { en: 'Places', hi: 'भूगोल' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'The Nile river.', hi: 'नील नदी।' }
    }
  ],
  sports: [
    {
      question: { en: 'Who won the first individual gold for India in Olympics?', hi: 'ओलंपिक में भारत के लिए पहला व्यक्तिगत स्वर्ण किसने जीता?' },
      answers: [{ en: 'Leander Paes', hi: 'लिएंडर पेस' }, { en: 'Neeraj Chopra', hi: 'नीरज चोपड़ा' }, { en: 'Abhinav Bindra', hi: 'अभिनव बिंद्रा' }, { en: 'Sushil Kumar', hi: 'सुशील कुमार' }],
      correct: 2,
      category: { en: 'Sports', hi: 'खेल' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'He won in 2008.', hi: 'उसने 2008 में जीता।' }
    },
    {
      question: { en: 'Which game uses the word "Checkmate"?', hi: '"चेकमेट" शब्द किस खेल में प्रयोग किया जाता है?' },
      answers: [{ en: 'Checkers', hi: 'चेकर्स' }, { en: 'Chess', hi: 'शतरंज' }, { en: 'Cricket', hi: 'क्रिकेट' }, { en: 'Ludo', hi: 'लूडो' }],
      correct: 1,
      category: { en: 'Sports', hi: 'खेल' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'It is Chess.', hi: 'यह शतरंज है।' }
    },
    {
      question: { en: 'Who is known as the Master Blaster in Cricket?', hi: 'क्रिकेट में मास्टर ब्लास्टर के रूप में किसे जाना जाता है?' },
      answers: [{ en: 'Kohli', hi: 'कोहली' }, { en: 'Dhoni', hi: 'धोनी' }, { en: 'Sachin', hi: 'सचिन' }, { en: 'Rohit', hi: 'रोहित' }],
      correct: 2,
      category: { en: 'Sports', hi: 'खेल' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'Sachin Tendulkar.', hi: 'सचिन तेंदुलकर।' }
    },
    {
      question: { en: 'How many players are in a Cricket team?', hi: 'क्रिकेट टीम में कितने खिलाड़ी होते हैं?' },
      answers: [{ en: '9', hi: '9' }, { en: '10', hi: '10' }, { en: '11', hi: '11' }, { en: '12', hi: '12' }],
      correct: 2,
      category: { en: 'Sports', hi: 'खेल' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'There are 11 players.', hi: '11 खिलाड़ी होते हैं।' }
    },
    {
      question: { en: 'Where were the first Olympics held?', hi: 'पहले ओलंपिक कहाँ आयोजित किए गए थे?' },
      answers: [{ en: 'Rome', hi: 'रोम' }, { en: 'Athens', hi: 'एथेंस' }, { en: 'Paris', hi: 'पेरिस' }, { en: 'London', hi: 'लंदन' }],
      correct: 1,
      category: { en: 'Sports', hi: 'खेल' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'They were in Athens.', hi: 'वे एथेंस में थे।' }
    },
    {
      question: { en: 'Who is known as the Flying Singh?', hi: 'फ्लाइंग सिंह के नाम से किसे जाना जाता है?' },
      answers: [{ en: 'Milkha Singh', hi: 'मिलखा सिंह' }, { en: 'Yuvraj Singh', hi: 'युवराज सिंह' }, { en: 'Harbhajan Singh', hi: 'हरभजन सिंह' }, { en: 'Manmohan Singh', hi: 'मनमोहन सिंह' }],
      correct: 0,
      category: { en: 'Sports', hi: 'खेल' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'Milkha Singh.', hi: 'मिलखा सिंह।' }
    },
    {
      question: { en: 'In which game do you use a racquet?', hi: 'आप किस खेल में रैकेट का उपयोग करते हैं?' },
      answers: [{ en: 'Football', hi: 'फुटबॉल' }, { en: 'Tennis', hi: 'टेनिस' }, { en: 'Hockey', hi: 'हॉकी' }, { en: 'Polo', hi: 'पोलो' }],
      correct: 1,
      category: { en: 'Sports', hi: 'खेल' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'It is Tennis.', hi: 'यह टेनिस है।' }
    },
    {
      question: { en: 'The word "Dribbling" is used in which sport?', hi: '"ड्रिब्लिंग" शब्द किस खेल में प्रयोग किया जाता है?' },
      answers: [{ en: 'Tennis', hi: 'टेनिस' }, { en: 'Cricket', hi: 'क्रिकेट' }, { en: 'Basketball', hi: 'बास्केटबॉल' }, { en: 'Chess', hi: 'शतरंज' }],
      correct: 2,
      category: { en: 'Sports', hi: 'खेल' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'Basketball.', hi: 'बास्केटबॉल।' }
    }
  ],
  computerScience: [
    {
      question: { en: 'Who is the father of computer?', hi: 'कंप्यूटर का पिता कौन है?' },
      answers: [{ en: 'Alan Turing', hi: 'एलन ट्यूरिंग' }, { en: 'Charles Babbage', hi: 'चार्ल्स बैबेज' }, { en: 'Bill Gates', hi: 'बिल गेट्स' }, { en: 'Steve Jobs', hi: 'स्टीव जॉब्स' }],
      correct: 1,
      category: { en: 'Tech', hi: 'तकनीकी' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'He made first computer.', hi: 'उसने पहला कंप्यूटर बनाया।' }
    },
    {
      question: { en: 'What does CPU stand for?', hi: 'CPU का फुल फॉर्म क्या है?' },
      answers: [{ en: 'Central Process Unit', hi: 'सेंट्रल प्रोसेस यूनिट' }, { en: 'Computer Plan Unit', hi: 'कंप्यूटर प्लान यूनिट' }, { en: 'Core Processing Unit', hi: 'कोर प्रोसेसिंग यूनिट' }, { en: 'Central Power Unit', hi: 'सेंट्रल पावर यूनिट' }],
      correct: 0,
      category: { en: 'Tech', hi: 'तकनीकी' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'Central Process Unit.', hi: 'सेंट्रल प्रोसेस यूनिट।' }
    },
    {
      question: { en: 'Which is the fastest memory in computer?', hi: 'कंप्यूटर में सबसे तेज़ मेमोरी कौन सी है?' },
      answers: [{ en: 'Hard Disk', hi: 'हार्ड डिस्क' }, { en: 'RAM', hi: 'रैम' }, { en: 'Cache', hi: 'कैश' }, { en: 'ROM', hi: 'रोम' }],
      correct: 2,
      category: { en: 'Tech', hi: 'तकनीकी' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'It is Cache.', hi: 'यह कैश है।' }
    },
    {
      question: { en: 'What is the brains of a computer?', hi: 'कंप्यूटर का दिमाग क्या है?' },
      answers: [{ en: 'Keyboard', hi: 'कीबोर्ड' }, { en: 'CPU', hi: 'CPU' }, { en: 'Mouse', hi: 'माउस' }, { en: 'Monitor', hi: 'मॉनिटर' }],
      correct: 1,
      category: { en: 'Tech', hi: 'तकनीकी' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'CPU is the brain.', hi: 'CPU दिमाग है।' }
    },
    {
      question: { en: 'What does WWW stand for?', hi: 'WWW का फुल फॉर्म क्या है?' },
      answers: [{ en: 'World Wide Web', hi: 'वर्ल्ड वाइड वेब' }, { en: 'Work Wide Web', hi: 'वर्क वाइड वेब' }, { en: 'World Web Wide', hi: 'वर्ल्ड वेब वाइड' }, { en: 'Warp Wide Web', hi: 'वार्प वाइड वेब' }],
      correct: 0,
      category: { en: 'Tech', hi: 'तकनीकी' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'World Wide Web.', hi: 'वर्ल्ड वाइड वेब।' }
    },
    {
      question: { en: 'Which device is used to type on a computer?', hi: 'कंप्यूटर पर टाइप करने के लिए किस डिवाइस का उपयोग किया जाता है?' },
      answers: [{ en: 'Mouse', hi: 'माउस' }, { en: 'Keyboard', hi: 'कीबोर्ड' }, { en: 'Printer', hi: 'प्रिंटर' }, { en: 'Scanner', hi: 'स्कैनर' }],
      correct: 1,
      category: { en: 'Tech', hi: 'तकनीकी' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'A Keyboard.', hi: 'कीबोर्ड।' }
    },
    {
      question: { en: 'What is the full form of RAM?', hi: 'RAM का फुल फॉर्म क्या है?' },
      answers: [{ en: 'Random Access Memory', hi: 'रैंडम एक्सेस मेमोरी' }, { en: 'Read Access Memory', hi: 'रीड एक्सेस मेमोरी' }, { en: 'Run Access Memory', hi: 'रन एक्सेस मेमोरी' }, { en: 'Real Access Memory', hi: 'रियल एक्सेस मेमोरी' }],
      correct: 0,
      category: { en: 'Tech', hi: 'तकनीकी' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'Random Access Memory.', hi: 'रैंडम एक्सेस मेमोरी।' }
    },
    {
      question: { en: 'Which software is used for browsing the internet?', hi: 'इंटरनेट ब्राउज़ करने के लिए किस सॉफ्टवेयर का उपयोग किया जाता है?' },
      answers: [{ en: 'Word', hi: 'वर्ड' }, { en: 'Excel', hi: 'एक्सेल' }, { en: 'Chrome', hi: 'क्रोम' }, { en: 'Paint', hi: 'पेंट' }],
      correct: 2,
      category: { en: 'Tech', hi: 'तकनीकी' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'A Browser like Chrome.', hi: 'क्रोम जैसा ब्राउज़र।' }
    },
    {
      question: { en: 'What is the most popular programming language for web development?', hi: 'वेब विकास के लिए सबसे लोकप्रिय प्रोग्रामिंग भाषा कौन सी है?' },
      answers: [{ en: 'Python', hi: 'पायथन' }, { en: 'JavaScript', hi: 'जावास्क्रिप्ट' }, { en: 'C++', hi: 'C++' }, { en: 'Java', hi: 'जावा' }],
      correct: 1,
      category: { en: 'Tech', hi: 'तकनीकी' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'JavaScript is essential for the web.', hi: 'जावास्क्रिप्ट वेब के लिए आवश्यक है।' }
    },
    {
      question: { en: 'What does HTML stand for?', hi: 'HTML का फुल फॉर्म क्या है?' },
      answers: [{ en: 'Hyper Text Markup Language', hi: 'हाइपर टेक्स्ट मार्कअप लैंग्वेज' }, { en: 'High Tech Modern Language', hi: 'हाई टेक मॉडर्न लैंग्वेज' }, { en: 'Hyper Tool Multi Language', hi: 'हाइपर टूल मल्टी लैंग्वेज' }, { en: 'Hyper Text Mixed Language', hi: 'हाइपर टेक्स्ट मिक्स्ड लैंग्वेज' }],
      correct: 0,
      category: { en: 'Tech', hi: 'तकनीकी' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'Hyper Text Markup Language.', hi: 'हाइपर टेक्स्ट मार्कअप लैंग्वेज।' }
    }
  ],
  culture: [
    {
      question: { en: 'Where is Taj Mahal located?', hi: 'ताजमहल कहाँ स्थित है?' },
      answers: [{ en: 'Delhi', hi: 'दिल्ली' }, { en: 'Agra', hi: 'आगरा' }, { en: 'Jaipur', hi: 'जयपुर' }, { en: 'Lucknow', hi: 'लखनऊ' }],
      correct: 1,
      category: { en: 'Art', hi: 'कला' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'It is in Agra.', hi: 'यह आगरा में है।' }
    },
    {
      question: { en: 'Which city is called the Pink City of India?', hi: 'भारत का गुलाबी शहर किसे कहा जाता है?' },
      answers: [{ en: 'Jodhpur', hi: 'जोधपुर' }, { en: 'Jaipur', hi: 'जयपुर' }, { en: 'Udaipur', hi: 'उदयपुर' }, { en: 'Kota', hi: 'कोटा' }],
      correct: 1,
      category: { en: 'Art', hi: 'कला' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'It is Jaipur.', hi: 'यह जयपुर है।' }
    },
    {
      question: { en: 'The classical dance Kathakali belongs to which state?', hi: 'शास्त्रीय नृत्य कथकली किस राज्य का है?' },
      answers: [{ en: 'Kerala', hi: 'केरल' }, { en: 'Tamil Nadu', hi: 'तमिलनाडु' }, { en: 'Odisha', hi: 'ओडिशा' }, { en: 'Assam', hi: 'असम' }],
      correct: 0,
      category: { en: 'Art', hi: 'कला' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'It is from Kerala.', hi: 'यह केरल से है।' }
    },
    {
      question: { en: 'Which island is the home of Statue of Liberty?', hi: 'स्टैच्यू ऑफ लिबर्टी किस द्वीप पर है?' },
      answers: [{ en: 'Liberty Island', hi: 'लिबर्टी आइलैंड' }, { en: 'Ellis Island', hi: 'एलिस आइलैंड' }, { en: 'Manhattan', hi: 'मैनहट्टन' }, { en: 'Staten Island', hi: 'स्टेटन आइलैंड' }],
      correct: 0,
      category: { en: 'Art', hi: 'कला' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'Liberty Island.', hi: 'लिबर्टी आइलैंड।' }
    },
    {
      question: { en: 'What is the main festival in Kerala called?', hi: 'केरल के मुख्य त्योहार को क्या कहा जाता है?' },
      answers: [{ en: 'Pongal', hi: 'पोंगल' }, { en: 'Onam', hi: 'ओणम' }, { en: 'Bihu', hi: 'बिहू' }, { en: 'Holi', hi: 'होली' }],
      correct: 1,
      category: { en: 'Art', hi: 'कला' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'It is Onam.', hi: 'यह ओणम है।' }
    },
    {
      question: { en: 'Where is the Eiffel Tower located?', hi: 'एफिल टॉवर कहाँ स्थित है?' },
      answers: [{ en: 'London', hi: 'लंदन' }, { en: 'Paris', hi: 'पेरिस' }, { en: 'New York', hi: 'न्यू यॉर्क' }, { en: 'Rome', hi: 'रोम' }],
      correct: 1,
      category: { en: 'Art', hi: 'कला' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'It is in Paris.', hi: 'यह पेरिस में है।' }
    },
    {
      question: { en: 'The Great Wall is located in which country?', hi: 'ग्रेट वॉल किस देश में स्थित है?' },
      answers: [{ en: 'India', hi: 'भारत' }, { en: 'China', hi: 'चीन' }, { en: 'Japan', hi: 'जापान' }, { en: 'USA', hi: 'अमरीका' }],
      correct: 1,
      category: { en: 'Art', hi: 'कला' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'It is in China.', hi: 'यह चीन में है।' }
    },
    {
      question: { en: 'Who painted the "Mona Lisa"?', hi: '"मोना लिसा" किसने चित्रित किया?' },
      answers: [{ en: 'Picasso', hi: 'पिकासो' }, { en: 'Da Vinci', hi: 'दा विंची' }, { en: 'Van Gogh', hi: 'वैन गॉग' }, { en: 'Michelangelo', hi: 'माइकल एंजेलो' }],
      correct: 1,
      category: { en: 'Art', hi: 'कला' },
      difficulty: { en: 'Easy', hi: 'आसान' },
      detail: { en: 'Leonardo da Vinci.', hi: 'लियोनार्डो दा विंची।' }
    }
  ]
};

const state = {
  topic: 'mixed',
  total: 10,
  index: 0,
  score: 0,
  streak: 0,
  maxStreak: 0,
  answered: false,
  questions: [],
  language: 'en',
  timePerQuestion: 15,
  remaining: 15,
  timerId: null,
  currentShuffled: []
};

const elements = {
  app: document.getElementById('app'),
  splash: document.getElementById('splash'),
  progress: document.getElementById('progress'),
  streak: document.getElementById('streak'),
  category: document.getElementById('category'),
  difficulty: document.getElementById('difficulty'),
  question: document.getElementById('question'),
  answers: document.getElementById('answers'),
  card: document.getElementById('card'),
  feedback: document.getElementById('feedback'),
  summary: document.getElementById('summary'),
  score: document.getElementById('score'),
  summaryDetails: document.getElementById('summaryDetails'),
  unlockedBadges: document.getElementById('unlockedBadges'),
  leaderboard: document.getElementById('leaderboard'),
  restart: document.getElementById('restart'),
  config: document.getElementById('config'),
  start: document.getElementById('start'),
  count: document.getElementById('count'),
  topic: document.getElementById('topic'),
  language: document.getElementById('language'),
  progressBar: document.getElementById('progressBar'),
  timer: document.getElementById('timer'),
  timerContainer: document.getElementById('timerContainer'),
  headerLogoutBtn: document.getElementById('headerLogoutBtn'),
  headerRestart: document.getElementById('headerRestart'),
  confetti: document.getElementById('confetti'),
  errorFeedbackConfig: document.getElementById('error-feedback-config')
};

const shuffle = (items) => {
  const array = [...items];
  for (let i = array.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
};

const getText = (value) => value?.[state.language] ?? '';

const showConfetti = () => {
  const colors = ['#00f3ff', '#00ff66', '#bc13fe', '#ff0055', '#f3ff00'];
  for (let i = 0; i < 40; i++) {
    const particle = document.createElement('div');
    particle.className = 'confetti';
    particle.style.left = Math.random() * 100 + 'vw';
    particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    particle.style.setProperty('--fall-duration', (Math.random() * 2 + 1) + 's');
    elements.confetti.appendChild(particle);
    setTimeout(() => particle.remove(), 3000);
  }
};

const transitionCards = (hideEl, showEl) => {
  hideEl.classList.remove('card--entering');
  hideEl.classList.add('card--leaving');
  setTimeout(() => {
    hideEl.hidden = true;
    hideEl.classList.remove('card--leaving');
    showEl.hidden = false;
    showEl.classList.add('card--entering');
  }, 400);
};

const renderQuestion = () => {
  const current = state.questions[state.index];

  elements.progress.textContent = `${state.index + 1} / ${state.total}`;
  elements.progressBar.style.width = `${((state.index + 1) / state.total) * 100}%`;
  elements.streak.textContent = `${state.streak}x`;

  elements.category.textContent = getText(current.category);
  elements.difficulty.textContent = getText(current.difficulty);
  elements.question.textContent = getText(current.question);
  elements.feedback.textContent = '';

  const options = current.answers.map((answer, idx) => ({ answer, originalIndex: idx }));
  state.currentShuffled = shuffle(options);

  elements.answers.innerHTML = '';
  state.currentShuffled.forEach((item, idx) => {
    const button = document.createElement('button');
    button.className = 'answer';
    button.innerHTML = `<span>${getText(item.answer)}</span><span class="status-label">Option ${idx + 1}</span>`;
    button.addEventListener('click', () => handleAnswer(idx, button));
    elements.answers.appendChild(button);
  });

  startTimer();
};

const startTimer = () => {
  if (state.timerId) clearInterval(state.timerId);
  state.remaining = state.timePerQuestion;
  elements.timer.textContent = `${state.remaining}s`;
  elements.timerContainer.classList.remove('warning');

  state.timerId = setInterval(() => {
    state.remaining -= 1;
    elements.timer.textContent = `${state.remaining}s`;
    if (state.remaining <= 5) elements.timerContainer.classList.add('warning');
    if (state.remaining <= 0) {
      clearInterval(state.timerId);
      handleAnswer(-1, null, true);
    }
  }, 1000);
};

const handleAnswer = (selectedIndex, button, isTimeout = false) => {
  if (state.answered) return;
  state.answered = true;
  clearInterval(state.timerId);

  const current = state.questions[state.index];
  const correctIdx = state.currentShuffled.findIndex(i => i.originalIndex === current.correct);

  const btns = elements.answers.querySelectorAll('.answer');
  btns.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === correctIdx) btn.dataset.state = 'correct';
    if (idx === selectedIndex && selectedIndex !== correctIdx) btn.dataset.state = 'wrong';
  });

  if (selectedIndex === correctIdx && !isTimeout) {
    state.score++;
    state.streak++;
    state.maxStreak = Math.max(state.maxStreak, state.streak);
    elements.streak.classList.add('pulse');
    showConfetti();
    setTimeout(() => elements.streak.classList.remove('pulse'), 600);
  } else {
    state.streak = 0;
  }

  elements.streak.textContent = `${state.streak}x`;
  elements.feedback.textContent = isTimeout ? '> Time is up! You didn\'t answer in time.' : `> Correct: ${getText(current.detail)}`;

  setTimeout(() => {
    state.index++;
    state.answered = false;
    if (state.index >= state.total) {
      transitionCards(elements.card, elements.summary);
      showSummary();
    } else {
      renderQuestion();
    }
  }, 1800);
};

const showSummary = () => {
  elements.summaryDetails.innerHTML = '';
  elements.unlockedBadges.innerHTML = '';

  const percentage = Math.round((state.score / state.total) * 100);
  elements.score.textContent = `Score: ${state.score}/${state.total}`;

  const pieChart = document.getElementById('pieChart');
  const pieChartValue = document.getElementById('pieChartValue');
  pieChart.style.setProperty('--percentage', '0deg');
  setTimeout(() => {
    pieChart.style.setProperty('--percentage', `${percentage * 3.6}deg`);
    pieChartValue.textContent = `${percentage}%`;
  }, 500);

  // Gamified Badges logic
  const badges = [];
  if (percentage === 100) badges.push('Perfect!');
  if (state.maxStreak >= 5) badges.push('Great!');
  else if (state.maxStreak >= 3) badges.push('Good!');
  if (state.score > 0) badges.push('Nice!');

  badges.forEach(b => {
    const span = document.createElement('span');
    span.className = 'badge';
    span.textContent = `[${b}]`;
    elements.unlockedBadges.appendChild(span);
  });

  state.questions.forEach((q, i) => {
    const item = document.createElement('div');
    item.className = 'status__group';
    item.style.textAlign = 'left';
    item.style.width = '100%';
    item.style.marginBottom = '10px';
    item.innerHTML = `<span class="status__label">Question ${i + 1}</span> ${getText(q.question)}`;
    elements.summaryDetails.appendChild(item);
  });

  renderLeaderboard();
};

const renderLeaderboard = () => {
  const stored = JSON.parse(localStorage.getItem('quiz_leaderboard') || '[]');
  elements.leaderboard.innerHTML = '';
  stored.slice(0, 5).forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${Math.round((item.score / item.total) * 100)}% • ${item.score}/${item.total} • ${item.topic.toUpperCase()}`;
    elements.leaderboard.appendChild(li);
  });
};

const startQuiz = () => {
  const topic = elements.topic.value;
  const count = Number(elements.count.value);

  elements.errorFeedbackConfig.textContent = '';

  if (isNaN(count) || count < 5 || count > 20) {
    elements.errorFeedbackConfig.textContent = '> ERR: DATA_LOAD_OUT_OF_RANGE';
    return;
  }

  const pool = topic === 'mixed' ? Object.values(questionBank).flat() : questionBank[topic];

  state.topic = topic;
  state.language = elements.language.value;
  state.total = Math.min(count, pool.length);
  state.index = 0;
  state.score = 0;
  state.streak = 0;
  state.maxStreak = 0;
  state.questions = shuffle(pool).slice(0, state.total);

  transitionCards(elements.config, elements.card);
  renderQuestion();
};

const handleSplash = () => {
  if (elements.splash) {
    setTimeout(() => {
      elements.splash.style.opacity = '0';
      elements.splash.style.visibility = 'hidden';
      setTimeout(() => {
        elements.splash.hidden = true;
      }, 800);
    }, 2800);
  }
};

const init = () => {
  handleSplash();
  elements.start.addEventListener('click', startQuiz);
  elements.restart.addEventListener('click', () => transitionCards(elements.summary, elements.config));
  elements.headerRestart.addEventListener('click', () => {
    const active = [elements.card, elements.summary, elements.config].find(el => !el.hidden);
    if (active !== elements.config) transitionCards(active, elements.config);
  });
  elements.headerLogoutBtn.addEventListener('click', () => {
    localStorage.removeItem('jwtToken');
    window.location.replace('login.html');
  });

  // Register Service Worker
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js')
        .then(reg => console.log('SW_REGISTERED'))
        .catch(err => console.error('SW_REG_FAILED', err));
    });
  }
};

init();
