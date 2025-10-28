(function(){
  const LANG_KEY = 'salahe_lang_v1';
  const DICT = {
    en: {
      nav_home: 'Home',
      nav_features: 'Features',
      nav_about: 'About',
      nav_contact: 'Contact',
      nav_login: 'Login',
      nav_signup: 'Sign Up',
      hero_title: 'Bridging the gap between farmers and support',
      hero_p1: 'In a world where agriculture drives our nation, our farmers still struggle — not because they lack strength, but because they lack support.',
      hero_p2: 'SALAHE is a voice-driven AI companion that speaks the farmer’s language, understands their needs, and guides them like a trusted friend. From crop advisory and market trends to government schemes and emotional support, SALAHE empowers every farmer with knowledge, connection, and care — all through a simple, human conversation.',
      cta_get_started: 'Get Started',
      cta_have_account: 'I already have an account',
      features_title: 'What SALAHE can do',
      f1_t: 'Crop Advisory', f1_d: 'Best practices, pest alerts, and season-wise guidance tailored to local conditions.',
      f2_t: 'Market Trends', f2_d: 'Know mandi prices, demand outlook, and better selling windows.',
      f3_t: 'Govt. Schemes', f3_d: 'Discover relevant subsidies, eligibility, and simple steps to apply.',
      f4_t: 'Emotional Support', f4_d: 'Listen, empathize, and connect to helplines and communities when needed.',
      about_title: 'About the Mission',
      about_p: 'We believe technology should feel human. SALAHE makes advanced advice accessible to every farmer through natural conversation — voice or text.',
      contact_title: 'Contact',
      contact_p: 'Email: hello@salahe.app'
    },
    hi: {
      nav_home: 'होम',
      nav_features: 'विशेषताएँ',
      nav_about: 'हमारे बारे में',
      nav_contact: 'संपर्क',
      nav_login: 'लॉगिन',
      nav_signup: 'साइन अप',
      hero_title: 'किसानों और सहायता के बीच की दूरी को पाटना',
      hero_p1: 'एक ऐसी दुनिया में जहाँ कृषि देश की रीढ़ है, किसान अब भी जूझते हैं — ताकत की कमी से नहीं, बल्कि सहयोग की कमी से।',
      hero_p2: 'SALAHE एक आवाज़-आधारित AI साथी है जो किसान की भाषा में बात करता है, उनकी ज़रूरतें समझता है और एक भरोसेमंद दोस्त की तरह मार्गदर्शन देता है। फसल सलाह, बाजार रुझान, सरकारी योजनाएँ और भावनात्मक समर्थन — सब कुछ सरल, मानवीय बातचीत के माध्यम से।',
      cta_get_started: 'शुरू करें',
      cta_have_account: 'पहले से खाता है',
      features_title: 'SALAHE क्या कर सकता है',
      f1_t: 'फसल सलाह', f1_d: 'श्रेष्ठ तरीके, कीट अलर्ट और स्थानीय परिस्थितियों के अनुसार मौसमी मार्गदर्शन।',
      f2_t: 'बाज़ार रुझान', f2_d: 'मंडी भाव, मांग का अनुमान और बेहतर बिक्री समय।',
      f3_t: 'सरकारी योजनाएँ', f3_d: 'उपयुक्त योजनाएँ, पात्रता और सरल आवेदन चरण।',
      f4_t: 'भावनात्मक समर्थन', f4_d: 'सुनना, समझना और हेल्पलाइन/समुदाय से जोड़ना।',
      about_title: 'मिशन के बारे में',
      about_p: 'हम मानते हैं कि तकनीक मानवीय लगे। SALAHE हर किसान के लिए उन्नत सलाह को प्राकृतिक बातचीत के माध्यम से सुलभ बनाता है।',
      contact_title: 'संपर्क',
      contact_p: 'Email: hello@salahe.app'
    },
    kn: {
      nav_home: 'ಮುಖಪುಟ',
      nav_features: 'ವೈಶಿಷ್ಟ್ಯಗಳು',
      nav_about: 'ನಮ್ಮ ಬಗ್ಗೆ',
      nav_contact: 'ಸಂಪರ್ಕ',
      nav_login: 'ಲಾಗಿನ್',
      nav_signup: 'ಸೈನ್ ಅಪ್',
      hero_title: 'ರೈತರು ಮತ್ತು ಸಹಾಯದ ನಡುವಿನ ಅಂತರವನ್ನು ಭೇದಿಸುವುದು',
      hero_p1: 'ಕೃಷಿ ದೇಶವನ್ನು ಮುನ್ನಡೆಸುವಾಗಲೂ, ನಮ್ಮ ರೈತರು ಇನ್ನೂ ಹೋರಾಡುತ್ತಾರೆ — ಶಕ್ತಿಯ ಕೊರತೆಯಿಂದಲ್ಲ, ಬೆಂಬಲದ ಕೊರತೆಯಿಂದ.',
      hero_p2: 'SALAHE ರೈತನ ಭಾಷೆಯಲ್ಲಿ ಮಾತನಾಡುವ, ಅವಶ್ಯಕತೆಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವ, ವಿಶ್ವಾಸಾರ್ಹ ಸ್ನೇಹಿತನಂತೆ ಮಾರ್ಗದರ್ಶನ ನೀಡುವ ಧ್ವನಿ ಆಧಾರಿತ AI ಸಂಗಾತಿ. ಬೆಳೆ ಸಲಹೆ, ಮಾರುಕಟ್ಟೆ ಪ್ರವೃತ್ತಿಗಳು, ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು ಮತ್ತು ಮಾನಸಿಕ ಬೆಂಬಲ — ಇವುಗಳನ್ನೆಲ್ಲ ಸರಳ, ಮಾನವೀಯ ಸಂಭಾಷಣೆಯ ಮೂಲಕ.',
      cta_get_started: 'ಪ್ರಾರಂಭಿಸಿ',
      cta_have_account: 'ಖಾತೆ ಇದೆ',
      features_title: 'SALAHE ಏನು ಮಾಡಬಹುದು',
      f1_t: 'ಬೆಳೆ ಸಲಹೆ', f1_d: 'ಶ್ರೇಷ್ಠ ಕ್ರಮಗಳು, ಕೀಟ ಎಚ್ಚರಿಕೆಗಳು ಮತ್ತು ಸ್ಥಳೀಯ ಪರಿಸ್ಥಿತಿಯ ಆಧಾರದ ಮೇಲೆ ಹಂಗಾಮಿ ಮಾರ್ಗದರ್ಶನ.',
      f2_t: 'ಮಾರುಕಟ್ಟೆ ಪ್ರವೃತ್ತಿಗಳು', f2_d: 'ಮಂಡಿ ಬೆಲೆಗಳು, ಬೇಡಿಕೆಯ ದೃಷ್ಟಿ ಮತ್ತು ಉತ್ತಮ ಮಾರಾಟ ಸಮಯ.',
      f3_t: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು', f3_d: 'ಸಂಬಂಧಿತ ಅನುದಾನಗಳು, ಅರ್ಹತೆ ಮತ್ತು ಸರಳ ಅರ್ಜಿ ಹಂತಗಳು.',
      f4_t: 'ಮಾನಸಿಕ ಬೆಂಬಲ', f4_d: 'ಕೇಳುವುದು, ಸಹಾನುಭೂತಿ ಮತ್ತು ಸಹಾಯವಾಣಿ/ಸಮುದಾಯಗಳಿಗೆ ಸಂಪರ್ಕ.',
      about_title: 'ಮಿಷನ್ ಬಗ್ಗೆ',
      about_p: 'ತಂತ್ರಜ್ಞಾನ ಮಾನವೀಯವಾಗಿರಬೇಕು ಎಂದು ನಾವು ನಂಬುತ್ತೇವೆ. SALAHE ಪ್ರತಿ ರೈತನಿಗೂ ಧ್ವನಿ ಅಥವಾ ಪಠ್ಯ ಸಂಭಾಷಣೆಯ ಮೂಲಕ ಸುಲಭವಾಗಿ ಲಭ್ಯ.',
      contact_title: 'ಸಂಪರ್ಕ',
      contact_p: 'Email: hello@salahe.app'
    }
  };

  function getLang(){
    return localStorage.getItem(LANG_KEY) || 'en';
  }
  function setLang(lang){
    localStorage.setItem(LANG_KEY, lang);
  }
  function t(key){
    const lang = getLang();
    const dict = DICT[lang] || DICT.en;
    return dict[key] || DICT.en[key] || key;
  }
  function translatePage(){
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      el.textContent = t(key);
    });
  }
  function initSelector(selectEl){
    if (!selectEl) return;
    selectEl.value = getLang();
    selectEl.addEventListener('change', function(){
      setLang(this.value);
      translatePage();
    });
  }

  window.SalaheI18n = { getLang, setLang, translatePage, initSelector };
})();




