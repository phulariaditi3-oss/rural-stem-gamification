export const mockLessons = [
  {
    id: "math-fractions",
    subject: "math",
    title: {
      en: "Visualizing Fractions",
      hi: "भिन्न (Fractions) को समझना",
      mr: "अपूर्णांक समजून घेणे"
    },
    desc: {
      en: "Slice the pizza to understand numerators and denominators visually!",
      hi: "अंश और हर को समझने के लिए पिज़्ज़ा के टुकड़े करें!",
      mr: "अंश आणि छेद समजून घेण्यासाठी पिझ्झाचे तुकडे करा!"
    },
    xp: 100,
    coins: 20,
    slides: [
      {
        title: { en: "What is a Fraction?", hi: "भिन्न क्या है?", mr: "अपूर्णांक म्हणजे काय?" },
        content: {
          en: "A fraction represents a part of a whole. It consists of a Numerator (top number, parts we have) and a Denominator (bottom number, total parts the whole is divided into).",
          hi: "एक भिन्न पूरे हिस्से के एक भाग को दर्शाता है। इसमें एक अंश (ऊपरी संख्या, हमारे पास मौजूद भाग) और एक हर (नीचे की संख्या, कुल भाग जिसमें पूरा विभाजित है) होता है।",
          mr: "अपूर्णांक संपूर्ण भागाचा एक भाग दर्शवतो. यामध्ये अंश (वरची संख्या, आपल्याकडे असलेले भाग) आणि छेद (खालची संख्या, एकूण भाग ज्यामध्ये संपूर्ण विभागलेले आहे) असतात."
        },
        interactiveType: "fraction-pizza",
        interactiveData: { defaultNumerator: 1, defaultDenominator: 4 }
      },
      {
        title: { en: "Equivalent Fractions", hi: "समतुल्य भिन्न", mr: "समतुल्य अपूर्णांक" },
        content: {
          en: "Fractions that look different but have the same value are equivalent. For example, 1/2 is the same as 2/4 or 4/8. Change the numerator and denominator to see if they match!",
          hi: "वे भिन्न जो दिखने में भिन्न होते हैं लेकिन जिनका मूल्य समान होता है, समतुल्य कहलाते हैं। उदाहरण के लिए, 1/2 वही है जो 2/4 या 4/8 है। अंश और हर को बदलकर देखें कि क्या वे मेल खाते हैं!",
          mr: "जे अपूर्णांक भिन्न दिसतात पण त्यांची किंमत सारखीच असते त्यांना समतुल्य अपूर्णांक म्हणतात. उदाहरणार्थ, १/२ हे २/४ किंवा ४/८ सारखेच आहे. अंश आणि छेद बदलून पहा की ते जुळतात का!"
        },
        interactiveType: "fraction-pizza",
        interactiveData: { defaultNumerator: 2, defaultDenominator: 4 }
      }
    ],
    quiz: [
      {
        question: {
          en: "If a pizza is cut into 8 equal slices, and you eat 3, what fraction of the pizza is remaining?",
          hi: "यदि एक पिज़्ज़ा को 8 बराबर टुकड़ों में काटा जाता है, और आप 3 खाते हैं, तो पिज़्ज़ा का कितना भाग बचा है?",
          mr: "जर एक पिझ्झा ८ समान तुकड्यांमध्ये कापला असेल आणि तुम्ही ३ तुकडे खाल्ले, तर पिझ्झाचा किती भाग उरला आहे?"
        },
        options: {
          en: ["3/8", "5/8", "8/3", "1/2"],
          hi: ["3/8", "5/8", "8/3", "1/2"],
          mr: ["3/8", "5/8", "8/3", "1/2"]
        },
        correctAnswer: 1,
        explanation: {
          en: "The whole pizza has 8 parts. If you eat 3, then 8 - 3 = 5 parts remain. So, the fraction is 5/8.",
          hi: "पूरे पिज़्ज़ा में 8 भाग होते हैं। यदि आप 3 खाते हैं, तो 8 - 3 = 5 भाग बचते हैं। इसलिए, भिन्न 5/8 है।",
          mr: "संपूर्ण पिझ्झामध्ये ८ भाग असतात. तुम्ही ३ खाल्ले तर ८ - ३ = ५ भाग उरतात. त्यामुळे अपूर्णांक ५/८ आहे."
        }
      },
      {
        question: {
          en: "Which of the following fractions is equivalent to 1/3?",
          hi: "निम्नलिखित में से कौन सा भिन्न 1/3 के समतुल्य है?",
          mr: "खालीलपैकी कोणता अपूर्णांक १/३ च्या समतुल्य आहे?"
        },
        options: {
          en: ["2/6", "3/6", "1/6", "2/3"],
          hi: ["2/6", "3/6", "1/6", "2/3"],
          mr: ["2/6", "3/6", "1/6", "2/3"]
        },
        correctAnswer: 0,
        explanation: {
          en: "Multiply the numerator and denominator of 1/3 by 2. You get 2/6. Thus, 1/3 and 2/6 are equivalent.",
          hi: "1/3 के अंश और हर को 2 से गुणा करें। आपको 2/6 मिलता है। इस प्रकार, 1/3 और 2/6 समतुल्य हैं।",
          mr: "१/३ च्या अंश आणि छेदाला २ ने गुणा. आपल्याला २/६ मिळते. अशा प्रकारे, १/३ आणि २/६ समतुल्य आहेत."
        }
      }
    ]
  },
  {
    id: "science-light",
    subject: "science",
    title: {
      en: "Light & Angles of Reflection",
      hi: "प्रकाश और परावर्तन कोण",
      mr: "प्रकाश आणि परावर्तनाचे कोन"
    },
    desc: {
      en: "Bounce light off a virtual mirror to test the laws of reflection!",
      hi: "परावर्तन के नियमों का परीक्षण करने के लिए एक आभासी दर्पण से प्रकाश को परावर्तित करें!",
      mr: "परावर्तनाचे नियम तपासण्यासाठी आभासी आरशावरून प्रकाश परावर्तित करा!"
    },
    xp: 120,
    coins: 25,
    slides: [
      {
        title: { en: "Law of Reflection", hi: "परावर्तन का नियम", mr: "परावर्तनाचा नियम" },
        content: {
          en: "When light hits a smooth surface (like a mirror), it bounces off. The Law of Reflection states that the Angle of Incidence (incoming light) is ALWAYS equal to the Angle of Reflection (outgoing light).",
          hi: "जब प्रकाश किसी चिकनी सतह (जैसे दर्पण) से टकराता है, तो वह परावर्तित हो जाता है। परावर्तन का नियम कहता है कि आपतन कोण (आने वाला प्रकाश) हमेशा परावर्तन कोण (जाने वाला प्रकाश) के बराबर होता है।",
          mr: "जेव्हा प्रकाश गुळगुळीत पृष्ठभागावर (जसे की आरसा) आदळतो, तेव्हा तो परावर्तित होतो. परावर्तनाचा नियम सांगतो की आपतन कोन (येणारा प्रकाश) नेहमी परावर्तन कोना (जाणारा प्रकाश) च्या समान असतो."
        },
        interactiveType: "mirror-angle",
        interactiveData: { defaultAngle: 45 }
      }
    ],
    quiz: [
      {
        question: {
          en: "If the angle of incidence is 30 degrees, what is the angle of reflection?",
          hi: "यदि आपतन कोण 30 डिग्री है, तो परावर्तन कोण क्या होगा?",
          mr: "जर आपतन कोन ३० अंश असेल, तर परावर्तन कोन किती असेल?"
        },
        options: {
          en: ["15 degrees", "30 degrees", "60 degrees", "90 degrees"],
          hi: ["15 डिग्री", "30 डिग्री", "60 डिग्री", "90 डिग्री"],
          mr: ["१५ अंश", "३० अंश", "६० अंश", "९० अंश"]
        },
        correctAnswer: 1,
        explanation: {
          en: "According to the Law of Reflection, the angle of incidence equals the angle of reflection. Therefore, it is 30 degrees.",
          hi: "परावर्तन के नियम के अनुसार, आपतन कोण परावर्तन कोण के बराबर होता है। इसलिए, यह 30 डिग्री है।",
          mr: "परावर्तनाच्या नियमानुसार, आपतन कोन परावर्तन कोनाइतकाच असतो. त्यामुळे तो ३० अंश असेल."
        }
      }
    ]
  },
  {
    id: "tech-logic-gates",
    subject: "tech",
    title: {
      en: "Logic Gates & Binary Basics",
      hi: "लॉजिक गेट्स और बाइनरी बुनियादी बातें",
      mr: "लॉजिक गेट्स आणि बायनरी बेसिक्स"
    },
    desc: {
      en: "Toggle inputs on AND & OR gates to turn on the STEM Quest lightbulb!",
      hi: "स्टेम क्वेस्ट लाइटबल्ब को चालू करने के लिए AND और OR गेट्स के इनपुट बदलें!",
      mr: "स्टेम क्वेस्ट लाइटबल्ब चालू करण्यासाठी AND आणि OR गेट्सचे इनपुट बदला!"
    },
    xp: 150,
    coins: 30,
    slides: [
      {
        title: { en: "How Computers Think", hi: "कंप्यूटर कैसे सोचते हैं", mr: "संगणक कसा विचार करतो" },
        content: {
          en: "Computers use logic gates to process information. An AND gate outputs 1 (ON) only if BOTH inputs are 1. An OR gate outputs 1 if AT LEAST ONE input is 1. Try toggling the inputs below!",
          hi: "कंप्यूटर सूचनाओं को संसाधित करने के लिए लॉजिक गेट्स का उपयोग करते हैं। एक AND गेट केवल तभी 1 (चालू) आउटपुट देता है जब दोनों इनपुट 1 हों। एक OR गेट 1 आउटपुट देता है यदि कम से कम एक इनपुट 1 हो। नीचे दिए गए इनपुट को चालू/बंद करके देखें!",
          mr: "संगणक माहितीवर प्रक्रिया करण्यासाठी लॉजिक गेट्स वापरतात. AND गेट केवळ दोन्ही इनपुट १ असल्यास आउटपुट १ देतो. OR गेट १ आउटपुट देतो जर किमान एक इनपुट १ असेल. खालील इनपुट बदलून पहा!"
        },
        interactiveType: "logic-gates",
        interactiveData: { defaultA: 0, defaultB: 0, gateType: "AND" }
      }
    ],
    quiz: [
      {
        question: {
          en: "For an AND gate to output 1 (True), what must the inputs be?",
          hi: "AND गेट के आउटपुट को 1 (सत्य) करने के लिए, इनपुट क्या होने चाहिए?",
          mr: "AND गेटचे आउटपुट १ मिळवण्यासाठी इनपुट काय असावे लागतील?"
        },
        options: {
          en: ["Both inputs must be 0", "One input 1 and one input 0", "Both inputs must be 1", "Any inputs will work"],
          hi: ["दोनों इनपुट 0 होने चाहिए", "एक इनपुट 1 और एक इनपुट 0", "दोनों इनपुट 1 होने चाहिए", "कोई भी इनपुट काम करेगा"],
          mr: ["दोन्ही इनपुट ० असावेत", "एक इनपुट १ आणि एक इनपुट ०", "दोन्ही इनपुट १ असावेत", "कोणतेही इनपुट चालेल"]
        },
        correctAnswer: 2,
        explanation: {
          en: "An AND gate requires all of its inputs to be active (1) to produce an active output.",
          hi: "AND गेट को सक्रिय आउटपुट देने के लिए उसके सभी इनपुट का सक्रिय (1) होना आवश्यक है।",
          mr: "AND गेटला सक्रिय आउटपुट देण्यासाठी त्याचे सर्व इनपुट सक्रिय (१) असणे आवश्यक आहे."
        }
      }
    ]
  },
  {
    id: "eng-levers",
    subject: "eng",
    title: {
      en: "Levers & Mechanical Advantage",
      hi: "उत्तोलक (Levers) और यांत्रिक लाभ",
      mr: "तरफ (Levers) आणि यांत्रिक लाभ"
    },
    desc: {
      en: "Balance a see-saw with weights to explore how simple machines multiply force!",
      hi: "साधारण मशीनें बल को कैसे गुणा करती हैं, यह जानने के लिए वजन के साथ सी-सॉ को संतुलित करें!",
      mr: "साधी यंत्रे बल कसे वाढवतात हे पाहण्यासाठी वजनासह सी-सॉ संतुलित करा!"
    },
    xp: 130,
    coins: 20,
    slides: [
      {
        title: { en: "The Power of Levers", hi: "उत्तोलक की शक्ति", mr: "तरफची शक्ती" },
        content: {
          en: "A lever is a simple machine consisting of a beam pivoted at a fixed point called a Fulcrum. By moving a heavy load closer to the fulcrum, you need LESS effort to lift it. Drag the weight to see the force balance!",
          hi: "उत्तोलक एक साधारण मशीन है जिसमें एक बीम होता है जो एक निश्चित बिंदु पर टिका होता है जिसे आलंब (Fulcrum) कहते हैं। किसी भारी भार को आलंब के पास ले जाकर, आपको उसे उठाने के लिए कम प्रयास की आवश्यकता होती है। बल का संतुलन देखने के लिए वजन को खिसकाएं!",
          mr: "तरफ हे एक साधे यंत्र आहे ज्यामध्ये टेकू (Fulcrum) नावाच्या निश्चित बिंदूभोवती फिरणारा दांडा असतो. जड वजन टेकूच्या जवळ नेल्याने, ते उचलण्यासाठी कमी शक्ती लागते. बलाचे संतुलन पाहण्यासाठी वजन हलवा!"
        },
        interactiveType: "lever-balance",
        interactiveData: { loadWeight: 100, loadDistance: 2, effortDistance: 4 }
      }
    ],
    quiz: [
      {
        question: {
          en: "To lift a heavy stone easily using a crowbar (lever), where should the pivot (fulcrum) be placed?",
          hi: "एक लोहे की छड़ (उत्तोलक) का उपयोग करके एक भारी पत्थर को आसानी से उठाने के लिए, आलंब (fulcrum) को कहाँ रखा जाना चाहिए?",
          mr: "पहारीचा (lever) वापर करून जड दगड सहज उचलण्यासाठी, टेकू (fulcrum) कुठे ठेवावा?"
        },
        options: {
          en: ["Closer to your hands (effort)", "Exactly in the middle", "Closer to the heavy stone (load)", "Position does not matter"],
          hi: ["अपने हाथों के करीब (प्रयास)", "ठीक बीच में", "भारी पत्थर के करीब (भार)", "स्थिति से कोई फर्क नहीं पड़ता"],
          mr: ["तुमच्या हाताच्या जवळ", "तंतोतंत मध्यभागी", "जड दगडाच्या जवळ", "जागेने काही फरक पडत नाही"]
        },
        correctAnswer: 2,
        explanation: {
          en: "Placing the fulcrum closer to the load increases mechanical advantage, making it require less effort to lift.",
          hi: "भार के करीब आलंब रखने से यांत्रिक लाभ बढ़ता है, जिससे उठाने के लिए कम प्रयास की आवश्यकता होती है।",
          mr: "टेकू दगडाच्या जवळ ठेवल्याने यांत्रिक लाभ वाढतो, ज्यामुळे तो उचलण्यासाठी कमी शक्ती लागते."
        }
      }
    ]
  }
];
