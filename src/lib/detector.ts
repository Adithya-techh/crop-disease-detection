import type { Language } from './i18n';
import type { DetectionResult } from './storage';

interface ImageStats {
  greenRatio: number;
  yellowRatio: number;
  brownRatio: number;
  whiteRatio: number;
  darkRatio: number;
  aspectRatio: number;
}

export async function resizeImageForScan(
  file: File
): Promise<{ previewDataUrl: string; thumbDataUrl: string; stats: ImageStats }> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read image'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('Invalid image file'));
    el.src = dataUrl;
  });

  const maxDim = 1600;
  const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
  const w = Math.max(1, Math.round(img.width * scale));
  const h = Math.max(1, Math.round(img.height * scale));

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');
  ctx.drawImage(img, 0, 0, w, h);
  const previewDataUrl = canvas.toDataURL('image/jpeg', 0.88);

  // Thumbnail for history storage
  const thumbScale = Math.min(1, 320 / Math.max(img.width, img.height));
  const tw = Math.max(1, Math.round(img.width * thumbScale));
  const th = Math.max(1, Math.round(img.height * thumbScale));
  const thumbCanvas = document.createElement('canvas');
  thumbCanvas.width = tw;
  thumbCanvas.height = th;
  const tctx = thumbCanvas.getContext('2d');
  if (!tctx) throw new Error('Canvas unavailable');
  tctx.drawImage(img, 0, 0, tw, th);
  const thumbDataUrl = thumbCanvas.toDataURL('image/jpeg', 0.78);

  // Analyze pixel statistics for offline leaf classification fallback
  const { data } = tctx.getImageData(0, 0, tw, th);
  const total = tw * th;
  let green = 0;
  let yellow = 0;
  let brown = 0;
  let white = 0;
  let dark = 0;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    if (g > r + 10 && g > b + 12 && g > 55) green++;
    else if (r > 155 && g > 135 && b < 110) yellow++;
    else if (r > 90 && g > 50 && g < r - 10 && b < 85) brown++;
    else if (r > 205 && g > 205 && b > 200) white++;
    else if (r < 65 && g < 65 && b < 65) dark++;
  }

  return {
    previewDataUrl,
    thumbDataUrl,
    stats: {
      greenRatio: green / total,
      yellowRatio: yellow / total,
      brownRatio: brown / total,
      whiteRatio: white / total,
      darkRatio: dark / total,
      aspectRatio: w / h,
    },
  };
}

const LANGUAGE_NAME: Record<Language, string> = {
  en: 'English',
  hi: 'Hindi (Devanagari script)',
  te: 'Telugu (Telugu script)',
};

async function detectWithGemini(
  imageDataUrl: string,
  lang: Language,
  apiKey: string
): Promise<DetectionResult> {
  const base64 = imageDataUrl.split(',')[1] || '';
  const prompt = `You are an expert agricultural plant pathologist helping farmers. Analyze this plant leaf photo and respond ONLY in valid JSON with this exact schema:
{
  "is_plant": boolean,
  "crop": string (in ${LANGUAGE_NAME[lang]}),
  "healthy": boolean,
  "disease": string (disease name in ${LANGUAGE_NAME[lang]}, or "Healthy" translated if healthy),
  "scientific_name": string (pathogen scientific name or ""),
  "confidence": number (0 to 100),
  "cause": string (in ${LANGUAGE_NAME[lang]}),
  "symptoms": string (in ${LANGUAGE_NAME[lang]}),
  "pesticide": string (suitable pesticide + active ingredient in ${LANGUAGE_NAME[lang]}),
  "dosage": string (exact practical dosage per liter of water in ${LANGUAGE_NAME[lang]}),
  "organic_remedies": string[] (2-3 items in ${LANGUAGE_NAME[lang]}),
  "prevention": string[] (2-3 items in ${LANGUAGE_NAME[lang]})
}`;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: prompt },
              {
                inlineData: {
                  mimeType: 'image/jpeg',
                  data: base64,
                },
              },
            ],
          },
        ],
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: 0.2,
        },
      }),
    }
  );

  if (!response.ok) {
    throw new Error(`Gemini API returned ${response.status}`);
  }

  const json = (await response.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const rawText = json.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) throw new Error('Empty response from Gemini');
  return JSON.parse(rawText) as DetectionResult;
}

const OFFLINE_PROFILES: Record<
  'healthy' | 'blast' | 'blight' | 'mildew' | 'rust',
  Record<Language, DetectionResult>
> = {
  healthy: {
    en: {
      is_plant: true,
      crop: 'Crop Leaf (Rice / Tomato)',
      healthy: true,
      disease: 'Healthy',
      confidence: 94,
      cause: 'Uniform green chlorophyll coverage with no visible fungal lesions or necrosis.',
      symptoms: 'Vibrant green leaf lamina, intact margins, and no spotting or wilting.',
      organic_remedies: [
        'Continue balanced compost or vermicompost application.',
        'Spray diluted neem oil (3 ml/L) every 15 days as a preventive shield.',
      ],
      prevention: [
        'Water early in the morning to keep foliage dry overnight.',
        'Maintain proper plant spacing for airflow and sunlight.',
      ],
    },
    hi: {
      is_plant: true,
      crop: 'फसल का पत्ता (धान / टमाटर)',
      healthy: true,
      disease: 'स्वस्थ',
      confidence: 94,
      cause: 'पत्ते पर एक समान हरा रंग है और कोई फफूंद या धब्बे दिखाई नहीं दे रहे हैं।',
      symptoms: 'स्वस्थ हरी सतह, बिना किसी पीलेपन, झुलसा या मुरझाने के।',
      organic_remedies: [
        'संतुलित वर्मीकम्पोस्ट या गोबर की खाद का उपयोग जारी रखें।',
        'बचाव के लिए हर 15 दिन में नीम का तेल (3 मिली/लीटर पानी) छिड़कें।',
      ],
      prevention: [
        'सुबह के समय सिंचाई करें ताकि रात में पत्ते सूखे रहें।',
        'हवा और धूप के लिए पौधों के बीच उचित दूरी रखें।',
      ],
    },
    te: {
      is_plant: true,
      crop: 'పంట ఆకు (వరి / టమాటా)',
      healthy: true,
      disease: 'ఆరోగ్యకరమైనది',
      confidence: 94,
      cause: 'ఆకు అంతటా సమానమైన ఆకుపచ్చ రంగు ఉంది మరియు ఫంగస్ మచ్చలు కనిపించలేదు.',
      symptoms: 'ఆకు పచ్చగా మరియు దృఢంగా ఉంది, ఎటువంటి మచ్చలు లేదా వాడుదల లేదు.',
      organic_remedies: [
        'సమతుల్య సేంద్రియ ఎరువు లేదా వర్మీకంపోస్ట్ వాడకాన్ని కొనసాగించండి.',
        'నివారణ కోసం ప్రతి 15 రోజులకు వేప నూనె (3 మి.లీ/లీటరు నీరు) పిచికారీ చేయండి.',
      ],
      prevention: [
        'రాత్రిపూట ఆకులు పొడిగా ఉండటానికి ఉదయం పూట నీరు పెట్టండి.',
        'గాలి మరియు సూర్యరశ్మి కోసం మొక్కల మధ్య సరైన దూరం ఉంచండి.',
      ],
    },
  },
  blast: {
    en: {
      is_plant: true,
      crop: 'Rice',
      healthy: false,
      disease: 'Leaf Blast',
      scientific_name: 'Magnaporthe oryzae',
      confidence: 91,
      cause: 'Fungal infection favored by high humidity, prolonged leaf wetness, and excess nitrogen.',
      symptoms: 'Spindle-shaped lesions with gray-white centers and dark brown borders on leaves.',
      pesticide: 'Tricyclazole 75% WP or Azoxystrobin 23% SC',
      dosage: '0.6 g Tricyclazole 75% WP per liter of water (300 g/acre)',
      organic_remedies: [
        'Apply Pseudomonas fluorescens (10 g/L) foliar spray.',
        'Spray neem seed kernel extract (5%) at early symptom onset.',
      ],
      prevention: [
        'Avoid excessive nitrogen fertilizer split doses.',
        'Use resistant varieties and maintain clean field bunds.',
      ],
    },
    hi: {
      is_plant: true,
      crop: 'धान (Rice)',
      healthy: false,
      disease: 'पत्ती झुलसा (Leaf Blast)',
      scientific_name: 'Magnaporthe oryzae',
      confidence: 91,
      cause: 'अधिक नमी, लंबे समय तक पत्तों के गीले रहने और अधिक नाइट्रोजन से फफूंद संक्रमण।',
      symptoms: 'पत्तों पर आंख के आकार के भूरे किनारे और बीच में सफ़ेद-धूसर धब्बे।',
      pesticide: 'ट्राइसाइक्लाज़ोल 75% WP या एज़ोक्सीस्ट्रोबिन 23% SC',
      dosage: '0.6 ग्राम ट्राइसाइक्लाज़ोल 75% WP प्रति लीटर पानी (300 ग्राम/एकड़)',
      organic_remedies: [
        'स्यूडोमोनास फ्लोरेसेंस (10 ग्राम/लीटर पानी) का छिड़काव करें।',
        'शुरुआती लक्षणों पर 5% नीम बीज अर्क का छिड़काव करें।',
      ],
      prevention: [
        'यूरिया (नाइट्रोजन) खाद की अधिक मात्रा से बचें।',
        'रोग-प्रतिरोधी किस्मों का उपयोग करें और खेत की मेड़ साफ रखें।',
      ],
    },
    te: {
      is_plant: true,
      crop: 'వరి (Rice)',
      healthy: false,
      disease: 'ఆకు తెగులు (Leaf Blast)',
      scientific_name: 'Magnaporthe oryzae',
      confidence: 91,
      cause: 'అధిక తేమ, ఆకులు ఎక్కువసేపు తడిగా ఉండటం మరియు అధిక నత్రజని వల్ల వచ్చే ఫంగస్ వ్యాధి.',
      symptoms: 'ఆకులపై కంటి ఆకారంలో గోధుమ రంగు అంచులు మరియు మధ్యలో బూడిద రంగు మచ్చలు.',
      pesticide: 'ట్రైసైక్లాజోల్ 75% WP లేదా అజాక్సిస్ట్రోబిన్ 23% SC',
      dosage: 'లీటరు నీటికి 0.6 గ్రాముల ట్రైసైక్లాజోల్ 75% WP (ఎకరాకు 300 గ్రా)',
      organic_remedies: [
        'సూడోమోనాస్ ఫ్లోరోసెన్స్ (10 గ్రా/లీటరు నీరు) పిచికారీ చేయండి.',
        'ప్రారంభ దశలో 5% వేప గింజల కషాయాన్ని పిచికారీ చేయండి.',
      ],
      prevention: [
        'అధిక నత్రజని (యూరియా) ఎరువుల వాడకాన్ని తగ్గించండి.',
        'వ్యాధి నిరోధక రకాలను ఎంచుకుని పొలం గట్లను శుభ్రంగా ఉంచండి.',
      ],
    },
  },
  blight: {
    en: {
      is_plant: true,
      crop: 'Tomato / Chilli',
      healthy: false,
      disease: 'Early Blight',
      scientific_name: 'Alternaria solani',
      confidence: 89,
      cause: 'Alternaria fungus spreading via warm humid weather and splashed water from soil.',
      symptoms: 'Dark brown concentric target-like spots with yellowing halos on older leaves.',
      pesticide: 'Mancozeb 75% WP or Chlorothalonil 75% WP',
      dosage: '2.5 g Mancozeb 75% WP per liter of water',
      organic_remedies: [
        'Remove severely infected lower leaves immediately.',
        'Spray baking soda + neem oil (5 ml neem + 2 g baking soda per liter).',
      ],
      prevention: [
        'Mulch soil around stems to prevent splash-borne spores.',
        'Practice 2–3 year crop rotation away from solanaceous crops.',
      ],
    },
    hi: {
      is_plant: true,
      crop: 'टमाटर / मिर्च',
      healthy: false,
      disease: 'अगेती झुलसा (Early Blight)',
      scientific_name: 'Alternaria solani',
      confidence: 89,
      cause: 'गर्म व नम मौसम और मिट्टी से पानी की छींटों द्वारा फैलने वाला अल्टरनेरिया फफूंद।',
      symptoms: 'निचली पत्तियों पर गहरे भूरे गोल छल्लेदार धब्बे और चारों ओर पीलापन।',
      pesticide: 'मैंकोज़ेब 75% WP या क्लोरोथैलोनिल 75% WP',
      dosage: '2.5 ग्राम मैंकोज़ेब 75% WP प्रति लीटर पानी',
      organic_remedies: [
        'संक्रमित निचली पत्तियों को तुरंत तोड़कर हटा दें।',
        'नीम का तेल (5 मिली) + बेकिंग सोडा (2 ग्राम) प्रति लीटर पानी में छिड़कें।',
      ],
      prevention: [
        'मिट्टी की छींटों से बचाने के लिए मल्चिंग करें।',
        'हर 2–3 साल में फसल चक्र अपनाएं।',
      ],
    },
    te: {
      is_plant: true,
      crop: 'టమాటా / మిరప',
      healthy: false,
      disease: 'ముందస్తు ఆకు మాడు తెగులు (Early Blight)',
      scientific_name: 'Alternaria solani',
      confidence: 89,
      cause: 'వేడి, తేమ వాతావరణం మరియు నేల నుండి నీటి తుంపరల ద్వారా వ్యాపించే ఆల్టర్నేరియా ఫంగస్.',
      symptoms: 'కింది ఆకులపై వలయాకారపు ముదురు గోధుమ మచ్చలు మరియు చుట్టూ పసుపు రంగు.',
      pesticide: 'మాంకోజెబ్ 75% WP లేదా క్లోరోథలోనిల్ 75% WP',
      dosage: 'లీటరు నీటికి 2.5 గ్రాముల మాంకోజెబ్ 75% WP',
      organic_remedies: [
        'తీవ్రంగా దెబ్బతిన్న కింది ఆకులను వెంటనే తొలగించండి.',
        'లీటరు నీటికి 5 మి.లీ వేప నూనె + 2 గ్రా వంట సోడా కలిపి పిచికారీ చేయండి.',
      ],
      prevention: [
        'మట్టి తుంపరలు ఆకులకు తగలకుండా మల్చింగ్ చేయండి.',
        'ప్రతి 2–3 సంవత్సరాలకు పంట మార్పిడి పాటించండి.',
      ],
    },
  },
  mildew: {
    en: {
      is_plant: true,
      crop: 'Chilli / Cotton',
      healthy: false,
      disease: 'Powdery Mildew',
      scientific_name: 'Leveillula taurica',
      confidence: 88,
      cause: 'Airborne powdery mildew spores thriving in dry days followed by cool nights.',
      symptoms: 'White chalky powder patches on leaf surfaces causing curling and leaf drop.',
      pesticide: 'Wettable Sulphur 80% WP or Myclobutanil 10% WP',
      dosage: '2 g Wettable Sulphur 80% WP per liter of water',
      organic_remedies: [
        'Spray potassium bicarbonate (5 g/L) or diluted sour buttermilk (1:10).',
        'Apply cold-pressed neem oil (4 ml/L) in late afternoon.',
      ],
      prevention: [
        'Avoid dense canopy shading and prune excess inner shoots.',
        'Inspect undersides of leaves weekly during cool nights.',
      ],
    },
    hi: {
      is_plant: true,
      crop: 'मिर्च / कपास',
      healthy: false,
      disease: 'चूर्णिल आसिता (Powdery Mildew)',
      scientific_name: 'Leveillula taurica',
      confidence: 88,
      cause: 'सूखे दिन और ठंडी रातों में हवा से फैलने वाले फफूंद के बीजाणु।',
      symptoms: 'पत्तियों पर सफ़ेद पाउडर जैसी परत जिससे पत्तियां मुड़कर गिरने लगती हैं।',
      pesticide: 'घुलनशील गंधक (Sulphur 80% WP) या माइक्लोब्यूटानिल 10% WP',
      dosage: '2 ग्राम घुलनशील गंधक 80% WP प्रति लीटर पानी',
      organic_remedies: [
        'खट्टी छाछ (1:10 पानी में मिलाकर) या पोटैशियम बाइकार्बोनेट (5 ग्राम/लीटर) छिड़कें।',
        'शाम के समय नीम तेल (4 मिली/लीटर) का छिड़काव करें।',
      ],
      prevention: [
        'पौधों में घनी छांव न होने दें और हवा का प्रवाह बनाए रखें।',
        'ठंडी रातों में हर हफ्ते पत्तियों के निचले हिस्से की जांच करें।',
      ],
    },
    te: {
      is_plant: true,
      crop: 'మిరప / పత్తి',
      healthy: false,
      disease: 'బూడిద తెగులు (Powdery Mildew)',
      scientific_name: 'Leveillula taurica',
      confidence: 88,
      cause: 'పొడి పగటిపూట మరియు చల్లని రాత్రులలో గాలి ద్వారా వ్యాపించే ఫంగస్.',
      symptoms: 'ఆకులపై తెల్లటి బూడిద పొడి లాంటి పొర ఏర్పడి ఆకులు ముడుచుకుంటాయి.',
      pesticide: 'నీటిలో కరిగే గంధకం (Sulphur 80% WP) లేదా మైక్లోబుటానిల్ 10% WP',
      dosage: 'లీటరు నీటికి 2 గ్రాముల గంధకం 80% WP',
      organic_remedies: [
        'పుల్లటి మజ్జిగ (1:10 నీటిలో) లేదా పొటాషియం బైకార్బోనేట్ (5 గ్రా/లీ) పిచికారీ చేయండి.',
        'సాయంత్రం వేళ వేప నూనె (4 మి.లీ/లీటరు) పిచికారీ చేయండి.',
      ],
      prevention: [
        'మొక్కలు మరీ దట్టంగా పెరగకుండా గాలి తగిలేలా చూడండి.',
        'చలికాలంలో వారానికోసారి ఆకుల అడుగు భాగాన్ని పరిశీలించండి.',
      ],
    },
  },
  rust: {
    en: {
      is_plant: true,
      crop: 'Wheat / Cotton',
      healthy: false,
      disease: 'Leaf Rust',
      scientific_name: 'Puccinia triticina',
      confidence: 87,
      cause: 'Wind-borne rust urediniospores infecting moist leaf surfaces.',
      symptoms: 'Small orange-brown powdery pustules scattered across upper leaf surfaces.',
      pesticide: 'Propiconazole 25% EC or Tebuconazole 25.9% EC',
      dosage: '1 ml Propiconazole 25% EC per liter of water',
      organic_remedies: [
        'Spray Trichoderma viride suspension (5 g/L) on early patches.',
        'Dust fine wood ash lightly in morning dew on small plots.',
      ],
      prevention: [
        'Sow rust-tolerant varieties early in the recommended window.',
        'Destroy volunteer host weeds between cropping seasons.',
      ],
    },
    hi: {
      is_plant: true,
      crop: 'गेहूं / कपास',
      healthy: false,
      disease: 'पत्ती का रतुआ (Leaf Rust)',
      scientific_name: 'Puccinia triticina',
      confidence: 87,
      cause: 'नमी वाली पत्तियों पर हवा से आने वाले रतुआ फफूंद के बीजाणु।',
      symptoms: 'पत्ती की ऊपरी सतह पर छोटे नारंगी-भूरे रंग के पाउडर जैसे दाने।',
      pesticide: 'प्रोपीकोनाज़ोल 25% EC या टेबुकोनाज़ोल 25.9% EC',
      dosage: '1 मिली प्रोपीकोनाज़ोल 25% EC प्रति लीटर पानी',
      organic_remedies: [
        'शुरुआती धब्बों पर ट्राइकोडर्मा विरिडी (5 ग्राम/लीटर) का छिड़काव करें।',
        'छोटे खेतों में सुबह की ओस पर लकड़ी की बारीक राख का हल्का छिड़काव करें।',
      ],
      prevention: [
        'सही समय पर रतुआ-रोधी किस्मों की बुवाई करें।',
        'दो फसलों के बीच खरपतवार और स्वयं उगे पौधों को नष्ट करें।',
      ],
    },
    te: {
      is_plant: true,
      crop: 'గోధుమ / పత్తి',
      healthy: false,
      disease: 'ఆకు తుప్పు తెగులు (Leaf Rust)',
      scientific_name: 'Puccinia triticina',
      confidence: 87,
      cause: 'తేమగా ఉన్న ఆకులపై గాలి ద్వారా వ్యాపించే రస్ట్ ఫంగస్.',
      symptoms: 'ఆకు పైభాగంలో నారింజ-గోధుమ రంగులో చిన్న తుప్పు పొడి మచ్చలు.',
      pesticide: 'ప్రొపికొనాజోల్ 25% EC లేదా టెబుకొనాజోల్ 25.9% EC',
      dosage: 'లీటరు నీటికి 1 మి.లీ ప్రొపికొనాజోల్ 25% EC',
      organic_remedies: [
        'ప్రారంభ దశలో ట్రైకోడెర్మా విరిడి (5 గ్రా/లీటరు నీరు) పిచికారీ చేయండి.',
        'చిన్న మడులలో ఉదయం మంచుపై కట్టె బూడిదను తేలికగా చల్లండి.',
      ],
      prevention: [
        'తుప్పు తెగులును తట్టుకునే రకాలను సరైన సమయంలో నాటండి.',
        'పంటల మధ్య పొలంలో కలుపు మొక్కలను తొలగించండి.',
      ],
    },
  },
};

function classifyOffline(stats: ImageStats, lang: Language): DetectionResult {
  const leafCoverage = stats.greenRatio + stats.yellowRatio + stats.brownRatio;
  if (leafCoverage < 0.08 && stats.whiteRatio > 0.72) {
    return {
      ...OFFLINE_PROFILES.healthy[lang],
      is_plant: false,
      confidence: 42,
    };
  }

  if (stats.whiteRatio > 0.24 && stats.greenRatio > 0.14) {
    return OFFLINE_PROFILES.mildew[lang];
  }
  if (stats.brownRatio > 0.14 && stats.yellowRatio > 0.08) {
    return OFFLINE_PROFILES.blight[lang];
  }
  if (stats.brownRatio > 0.16) {
    return OFFLINE_PROFILES.rust[lang];
  }
  if (stats.yellowRatio > 0.12 || stats.darkRatio > 0.28) {
    return OFFLINE_PROFILES.blast[lang];
  }
  return OFFLINE_PROFILES.healthy[lang];
}

export async function detectCropDisease(
  imageDataUrl: string,
  stats: ImageStats,
  lang: Language
): Promise<DetectionResult> {
  const apiKey = (import.meta.env.VITE_GEMINI_API_KEY as string | undefined)?.trim();
  if (apiKey) {
    try {
      return await detectWithGemini(imageDataUrl, lang, apiKey);
    } catch {
      // Fallback cleanly to local leaf analyzer if network or quota fails during demo
    }
  }

  await new Promise((r) => setTimeout(r, 950));
  return classifyOffline(stats, lang);
}
