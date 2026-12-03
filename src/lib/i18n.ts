export type Language = 'en' | 'hi' | 'te';

export interface Translations {
  brand: string;
  nav: {
    scan: string;
    history: string;
    signIn: string;
    signOut: string;
    download: string;
  };
  home: {
    title: string;
    subtitle: string;
    startScan: string;
    downloadApp: string;
    heroAlt: string;
    features: {
      anyCropTitle: string;
      anyCropDesc: string;
      treatmentTitle: string;
      treatmentDesc: string;
      listenTitle: string;
      listenDesc: string;
    };
  };
  auth: {
    welcome: string;
    subtitle: string;
    continueGoogle: string;
    or: string;
    email: string;
    password: string;
    signIn: string;
    createAccount: string;
    toSignUp: string;
    toSignIn: string;
    googleModalTitle: string;
    googleModalSub: string;
    googleNameLabel: string;
    googleEmailLabel: string;
    googleContinueBtn: string;
    cancel: string;
    invalidCreds: string;
    accountExists: string;
  };
  scan: {
    title: string;
    subtitle: string;
    takePhoto: string;
    uploadPhoto: string;
    detectBtn: string;
    checkingBtn: string;
    newScan: string;
    apiKeyHint: string;
  };
  result: {
    notPlant: string;
    cropPrefix: string;
    healthyTitle: string;
    readAloud: string;
    stop: string;
    confidence: string;
    lowConfidence: string;
    cause: string;
    symptoms: string;
    pesticide: string;
    dosage: string;
    organic: string;
    prevention: string;
    safetyNote: string;
  };
  history: {
    title: string;
    empty: string;
    emptySub: string;
    startFirst: string;
    clearAll: string;
  };
  download: {
    title: string;
    subtitle: string;
    installBrowser: string;
    installBrowserSub: string;
    installNow: string;
    installed: string;
    manualHint: string;
    android: string;
    androidSub: string;
    ios: string;
    iosSub: string;
    iosBadge: string;
    desktop: string;
    desktopSub: string;
    close: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    brand: 'Disease Detector',
    nav: {
      scan: 'Scan',
      history: 'History',
      signIn: 'Sign in',
      signOut: 'Sign out',
      download: 'Download',
    },
    home: {
      title: 'Spot crop disease in seconds',
      subtitle:
        'Take a photo of a sick leaf. Get the disease, its cause and the right medicine — in your language.',
      startScan: 'Start a scan',
      downloadApp: 'Download app',
      heroAlt: 'Farmer scanning a crop leaf with a phone',
      features: {
        anyCropTitle: 'Any crop',
        anyCropDesc: 'Rice, cotton, chilli, tomato, wheat and thousands more.',
        treatmentTitle: 'Clear treatment',
        treatmentDesc: 'Pesticide, dosage, organic remedies and prevention.',
        listenTitle: 'Listen to results',
        listenDesc: 'Results read aloud in English, Hindi or Telugu.',
      },
    },
    auth: {
      welcome: 'Welcome',
      subtitle: 'Sign in to save your scan history.',
      continueGoogle: 'Continue with Google',
      or: 'or',
      email: 'Email',
      password: 'Password',
      signIn: 'Sign in',
      createAccount: 'Create account',
      toSignUp: 'New here? Create an account',
      toSignIn: 'Already have an account? Sign in',
      googleModalTitle: 'Sign in with Google',
      googleModalSub: 'Choose a Google account to continue to Disease Detector.',
      googleNameLabel: 'Full name',
      googleEmailLabel: 'Gmail address',
      googleContinueBtn: 'Continue as Google user',
      cancel: 'Cancel',
      invalidCreds: 'Invalid email or password. Try again or create an account.',
      accountExists: 'An account with this email already exists. Please sign in.',
    },
    scan: {
      title: 'Scan your plant',
      subtitle: 'Take a clear, close photo of the affected leaf in daylight.',
      takePhoto: 'Take photo',
      uploadPhoto: 'Upload photo',
      detectBtn: 'Detect disease',
      checkingBtn: 'Checking your plant…',
      newScan: 'New scan',
      apiKeyHint: 'Optional: Add VITE_GEMINI_API_KEY in .env for live Gemini Vision AI',
    },
    result: {
      notPlant: "We couldn't see a plant clearly. Please take a closer photo of the leaf.",
      cropPrefix: 'Crop',
      healthyTitle: 'Your plant looks healthy',
      readAloud: 'Read aloud',
      stop: 'Stop',
      confidence: 'Confidence',
      lowConfidence: 'Not fully sure. Please confirm with your local agriculture officer before spraying.',
      cause: 'Cause',
      symptoms: 'Symptoms',
      pesticide: 'Suitable pesticide',
      dosage: 'Dosage',
      organic: 'Organic remedies',
      prevention: 'Prevention tips',
      safetyNote: 'Always wear gloves and a mask when spraying. Follow the label instructions.',
    },
    history: {
      title: 'Your past scans',
      empty: 'No scans yet.',
      emptySub: 'Scan a crop leaf to save your diagnosis and treatment history here.',
      startFirst: 'Start a scan',
      clearAll: 'Clear history',
    },
    download: {
      title: 'Download Disease Detector',
      subtitle: 'Install cleanly on any device straight from your browser — zero third-party downloads.',
      installBrowser: 'Install Web App (Any Device)',
      installBrowserSub: 'Works on Android, iOS, Windows, macOS & Linux via Chrome, Edge, or Safari',
      installNow: 'Install App',
      installed: 'App Ready / Installed',
      manualHint:
        'To install: in Chrome/Edge/Brave click the Install icon in the address bar (or browser Menu → Install Disease Detector). On iPhone/iPad Safari tap Share → Add to Home Screen.',
      android: 'Android Phone',
      androidSub: '1-Tap Chrome App install with camera access',
      ios: 'iPhone & iPad (iOS)',
      iosSub: 'In Safari tap Share → Add to Home Screen',
      iosBadge: 'Safari Add',
      desktop: 'Windows, macOS & Linux',
      desktopSub: 'Install directly from Chrome, Edge, or Safari ("Add to Dock")',
      close: 'Close',
    },
  },
  hi: {
    brand: 'रोग पहचानक',
    nav: {
      scan: 'स्कैन',
      history: 'इतिहास',
      signIn: 'साइन इन',
      signOut: 'साइन आउट',
      download: 'डाउनलोड',
    },
    home: {
      title: 'सेकंडों में फसल का रोग पहचानें',
      subtitle: 'बीमार पत्ते की फोटो लें। रोग, उसका कारण और सही दवा जानें — अपनी भाषा में।',
      startScan: 'स्कैन शुरू करें',
      downloadApp: 'ऐप डाउनलोड करें',
      heroAlt: 'किसान फोन से फसल के पत्ते को स्कैन करते हुए',
      features: {
        anyCropTitle: 'हर फसल',
        anyCropDesc: 'धान, कपास, मिर्च, टमाटर, गेहूं और हज़ारों अन्य।',
        treatmentTitle: 'साफ़ इलाज',
        treatmentDesc: 'कीटनाशक, मात्रा, जैविक उपाय और बचाव।',
        listenTitle: 'सुनकर समझें',
        listenDesc: 'परिणाम अंग्रेज़ी, हिंदी या तेलुगु में सुनें।',
      },
    },
    auth: {
      welcome: 'स्वागत है',
      subtitle: 'स्कैन इतिहास सहेजने के लिए साइन इन करें।',
      continueGoogle: 'Google से जारी रखें',
      or: 'या',
      email: 'ईमेल',
      password: 'पासवर्ड',
      signIn: 'साइन इन',
      createAccount: 'खाता बनाएं',
      toSignUp: 'नए हैं? नया खाता बनाएं',
      toSignIn: 'पहले से खाता है? साइन इन करें',
      googleModalTitle: 'Google से साइन इन करें',
      googleModalSub: 'रोग पहचानक जारी रखने के लिए Google खाता चुनें।',
      googleNameLabel: 'पूरा नाम',
      googleEmailLabel: 'Gmail पता',
      googleContinueBtn: 'Google उपयोगकर्ता के रूप में जारी रखें',
      cancel: 'रद्द करें',
      invalidCreds: 'ईमेल या पासवर्ड गलत है। पुनः प्रयास करें या नया खाता बनाएं।',
      accountExists: 'इस ईमेल से खाता पहले से मौजूद है। कृपया साइन इन करें।',
    },
    scan: {
      title: 'अपना पौधा स्कैन करें',
      subtitle: 'दिन की रोशनी में प्रभावित पत्ते की साफ़ और नज़दीकी फोटो लें।',
      takePhoto: 'फोटो लें',
      uploadPhoto: 'फोटो अपलोड करें',
      detectBtn: 'रोग पहचानें',
      checkingBtn: 'आपके पौधे की जांच हो रही है…',
      newScan: 'नया स्कैन',
      apiKeyHint: 'वैकल्पिक: लाइव Gemini AI के लिए .env में VITE_GEMINI_API_KEY जोड़ें',
    },
    result: {
      notPlant: 'पौधा साफ़ दिखाई नहीं दिया। कृपया पत्ते की नज़दीकी फोटो लें।',
      cropPrefix: 'फसल',
      healthyTitle: 'आपका पौधा स्वस्थ दिखता है',
      readAloud: 'सुनें',
      stop: 'रोकें',
      confidence: 'सटीकता',
      lowConfidence: 'पूरी तरह निश्चित नहीं। छिड़काव से पहले स्थानीय कृषि अधिकारी से पुष्टि करें।',
      cause: 'कारण',
      symptoms: 'लक्षण',
      pesticide: 'उचित कीटनाशक / दवा',
      dosage: 'मात्रा',
      organic: 'जैविक उपाय',
      prevention: 'बचाव के तरीके',
      safetyNote: 'छिड़काव करते समय हमेशा दस्ताने और मास्क पहनें। लेबल के निर्देशों का पालन करें।',
    },
    history: {
      title: 'आपके पिछले स्कैन',
      empty: 'अभी तक कोई स्कैन नहीं है।',
      emptySub: 'अपना निदान और उपचार इतिहास सहेजने के लिए पत्ते को स्कैन करें।',
      startFirst: 'स्कैन शुरू करें',
      clearAll: 'इतिहास साफ़ करें',
    },
    download: {
      title: 'ऐप डाउनलोड करें',
      subtitle: 'किसी भी डिवाइस पर सीधे ब्राउज़र से सुरक्षित रूप से इंस्टॉल करें।',
      installBrowser: 'वेब ऐप इंस्टॉल करें (सभी डिवाइस)',
      installBrowserSub: 'Chrome, Edge या Safari से Android, iOS, Windows और Mac पर चलता है',
      installNow: 'ऐप इंस्टॉल करें',
      installed: 'इंस्टॉल के लिए तैयार',
      manualHint:
        'इंस्टॉल करने के लिए: Chrome/Edge/Brave में एड्रेस बार के Install आइकन (या मेनू → Install Disease Detector) पर क्लिक करें। iPhone/iPad Safari में Share → Add to Home Screen चुनें।',
      android: 'Android फोन',
      androidSub: 'कैमरा एक्सेस के साथ 1-टैप Chrome इंस्टॉल',
      ios: 'iPhone और iPad (iOS)',
      iosSub: 'Safari में Share → Add to Home Screen टैप करें',
      iosBadge: 'Safari से जोड़ें',
      desktop: 'Windows, macOS और Linux',
      desktopSub: 'Chrome, Edge या Safari ("Add to Dock") से सीधे इंस्टॉल करें',
      close: 'बंद करें',
    },
  },
  te: {
    brand: 'వ్యాధి గుర్తింపు',
    nav: {
      scan: 'స్కాన్',
      history: 'చరిత్ర',
      signIn: 'సైన్ ఇన్',
      signOut: 'సైన్ అవుట్',
      download: 'డౌన్లోడ్',
    },
    home: {
      title: 'క్షణాల్లో పంట వ్యాధిని గుర్తించండి',
      subtitle:
        'జబ్బు పడిన ఆకు ఫోటో తీయండి. వ్యాధి, కారణం మరియు సరైన మందు — మీ భాషలో తెలుసుకోండి.',
      startScan: 'స్కాన్ ప్రారంభించండి',
      downloadApp: 'యాప్ డౌన్లోడ్',
      heroAlt: 'రైతు ఫోన్‌తో పంట ఆకును స్కాన్ చేస్తున్న చిత్రం',
      features: {
        anyCropTitle: 'ఏ పంటైనా',
        anyCropDesc: 'వరి, పత్తి, మిరప, టమాటా, గోధుమ మరియు వేల ఇతరాలు.',
        treatmentTitle: 'స్పష్టమైన చికిత్స',
        treatmentDesc: 'పురుగుమందు, మోతాదు, సేంద్రియ పరిష్కారాలు మరియు నివారణ.',
        listenTitle: 'ఫలితాలు వినండి',
        listenDesc: 'ఇంగ్లీష్, హిందీ లేదా తెలుగులో ఫలితాలు వినండి.',
      },
    },
    auth: {
      welcome: 'స్వాగతం',
      subtitle: 'స్కాన్ చరిత్రను సేవ్ చేయడానికి సైన్ ఇన్ చేయండి.',
      continueGoogle: 'Google తో కొనసాగండి',
      or: 'లేదా',
      email: 'ఇమెయిల్',
      password: 'పాస్‌వర్డ్',
      signIn: 'సైన్ ఇన్',
      createAccount: 'ఖాతా సృష్టించండి',
      toSignUp: 'కొత్తవారా? ఖాతా సృష్టించండి',
      toSignIn: 'ఇప్పటికే ఖాతా ఉందా? సైన్ ఇన్ చేయండి',
      googleModalTitle: 'Google తో సైన్ ఇన్ చేయండి',
      googleModalSub: 'కొనసాగడానికి Google ఖాతాను ఎంచుకోండి.',
      googleNameLabel: 'పూర్తి పేరు',
      googleEmailLabel: 'Gmail చిరునామా',
      googleContinueBtn: 'Google వినియోగదారుగా కొనసాగండి',
      cancel: 'రద్దు చేయండి',
      invalidCreds: 'ఇమెయిల్ లేదా పాస్‌వర్డ్ తప్పు. మళ్లీ ప్రయత్నించండి లేదా ఖాతా సృష్టించండి.',
      accountExists: 'ఈ ఇమెయిల్‌తో ఇప్పటికే ఖాతా ఉంది. దయచేసి సైన్ ఇన్ చేయండి.',
    },
    scan: {
      title: 'మీ మొక్కను స్కాన్ చేయండి',
      subtitle: 'పగటి వెలుతురులో ప్రభావిత ఆకు యొక్క స్పష్టమైన, దగ్గరి ఫోటో తీయండి.',
      takePhoto: 'ఫోటో తీయండి',
      uploadPhoto: 'ఫోటో అప్‌లోడ్',
      detectBtn: 'వ్యాధిని గుర్తించండి',
      checkingBtn: 'మీ మొక్కను తనిఖీ చేస్తోంది…',
      newScan: 'కొత్త స్కాన్',
      apiKeyHint: 'ఐచ్ఛికం: లైవ్ Gemini AI కోసం .env లో VITE_GEMINI_API_KEY జోడించండి',
    },
    result: {
      notPlant: 'మొక్క స్పష్టంగా కనిపించలేదు. దయచేసి ఆకు దగ్గరి ఫోటో తీయండి.',
      cropPrefix: 'పంట',
      healthyTitle: 'మీ మొక్క ఆరోగ్యంగా కనిపిస్తోంది',
      readAloud: 'వినండి',
      stop: 'ఆపండి',
      confidence: 'ఖచ్చితత్వం',
      lowConfidence: 'పూర్తిగా ఖచ్చితం కాదు. పిచికారీ చేసే ముందు స్థానిక వ్యవసాయ అధికారిని సంప్రదించండి.',
      cause: 'కారణం',
      symptoms: 'లక్షణాలు',
      pesticide: 'సరైన పురుగుమందు',
      dosage: 'మోతాదు',
      organic: 'సేంద్రియ చికిత్సలు',
      prevention: 'నివారణ చిట్కాలు',
      safetyNote: 'పిచికారీ చేసేటప్పుడు ఎల్లప్పుడూ గ్లౌజులు మరియు మాస్క్ ధరించండి.',
    },
    history: {
      title: 'మీ గత స్కాన్‌లు',
      empty: 'ఇంకా స్కాన్‌లు లేవు.',
      emptySub: 'మీ వ్యాధి నిర్ధారణ మరియు చికిత్స చరిత్రను ఇక్కడ సేవ్ చేయడానికి ఆకును స్కాన్ చేయండి.',
      startFirst: 'స్కాన్ ప్రారంభించండి',
      clearAll: 'చరిత్రను క్లియర్ చేయండి',
    },
    download: {
      title: 'యాప్ డౌన్లోడ్ చేయండి',
      subtitle: 'ఫోన్, టాబ్లెట్ లేదా కంప్యూటర్‌లో బ్రౌజర్ నుండే సురక్షితంగా ఇన్‌స్టాల్ చేయండి.',
      installBrowser: 'వెబ్ యాప్ ఇన్‌స్టాల్ (ఏ పరికరమైనా)',
      installBrowserSub: 'Chrome, Edge లేదా Safari ద్వారా Android, iOS, Windows & Mac లో పనిచేస్తుంది',
      installNow: 'యాప్ ఇన్‌స్టాల్',
      installed: 'ఇన్‌స్టాల్‌కు సిద్ధంగా ఉంది',
      manualHint:
        'ఇన్‌స్టాల్ చేయడానికి: Chrome/Edge/Brave లో అడ్రస్ బార్‌లోని Install ఐకాన్ (లేదా మెనూ → Install Disease Detector) నొక్కండి. iPhone/iPad Safari లో Share → Add to Home Screen ఎంచుకోండి.',
      android: 'Android ఫోన్',
      androidSub: 'కెమెరా యాక్సెస్‌తో 1-ట్యాప్ Chrome ఇన్‌స్టాల్',
      ios: 'iPhone & iPad (iOS)',
      iosSub: 'Safari లో Share → Add to Home Screen నొక్కండి',
      iosBadge: 'Safari Add',
      desktop: 'Windows, macOS & Linux',
      desktopSub: 'Chrome, Edge లేదా Safari ("Add to Dock") నుండి నేరుగా ఇన్‌స్టాల్ చేయండి',
      close: 'మూసివేయండి',
    },
  },
};

export const LANGUAGE_STORAGE_KEY = 'dd_language';

export function getStoredLanguage(): Language {
  const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
  if (saved === 'en' || saved === 'hi' || saved === 'te') return saved;
  return 'en';
}
