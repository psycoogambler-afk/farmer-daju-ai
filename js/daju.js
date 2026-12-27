/* Farmer Daju: offline answers from a small reviewed knowledge base (no internet, no paid API).
   Entry: keywords regex, then [en, hi, ne]. */
const Daju = (() => {
  const KB = [
    ['smell', /smell|stink|odou?r|rotten|बदबू|दुर्गंध|दुर्गन्ध|गन्ध|गनाउ/i,
      ["Don't worry, Daju! Your compost may be too wet or may not have enough air.\n1. Add some dry leaves or straw.\n2. Turn the compost gently.\n3. Check the moisture again.",
       "चिंता मत कीजिए, दाजु! आपकी कम्पोस्ट शायद ज़्यादा गीली है या उसे हवा कम मिल रही है।\n1. कुछ सूखे पत्ते या पुआल मिलाएँ।\n2. ढेर को धीरे से पलटें।\n3. नमी दोबारा जाँचें।",
       "चिन्ता नगर्नुहोस्, दाजु! तपाईंको कम्पोस्ट धेरै भिजेको वा हावा कम पुगेको हुन सक्छ।\n१. केही सुकेका पात वा पराल मिसाउनुहोस्।\n२. थुप्रोलाई बिस्तारै पल्टाउनुहोस्।\n३. चिस्यान फेरि जाँच्नुहोस्।"]],
    ['worm', /vermi|worm|केंचु|वर्मी|गँड्यौला|गड्यौला/i,
      ["Vermicompost, step by step:\n1. Remove plastic, stones, metal and glass.\n2. Sun-dry the chopped waste for 1–2 days.\n3. Lay 2–6 inches of bedding such as banana leaves or husk.\n4. Layer fresh cow dung and waste up to about 2 feet, cover with soil, keep moisture 50–60%.\n5. Add worms only after the heat has gone down. Cover with wet sacks.",
       "वर्मीकम्पोस्ट के कदम:\n1. प्लास्टिक, पत्थर, धातु और काँच निकालें।\n2. कटे कचरे को 1–2 दिन धूप में सुखाएँ।\n3. नीचे 2–6 इंच केले के पत्ते या भूसी बिछाएँ।\n4. ताज़ा गोबर और कचरे की परतें लगभग 2 फुट तक लगाएँ, मिट्टी से ढकें, नमी 50–60% रखें।\n5. गर्मी उतरने के बाद ही केंचुए डालें। गीली बोरी से ढकें।",
       "गँड्यौला मल बनाउने तरिका:\n१. प्लास्टिक, ढुङ्गा, धातु र सिसा निकाल्नुहोस्।\n२. काटेको फोहोर १–२ दिन घाममा सुकाउनुहोस्।\n३. तल २–६ इन्च केराको पात वा भुस ओछ्याउनुहोस्।\n४. ताजा गोबर र फोहोरका तह करिब २ फिटसम्म लगाउनुहोस्, माटोले छोप्नुहोस्, चिस्यान ५०–६०% राख्नुहोस्।\n५. ताप घटेपछि मात्र गँड्यौला हाल्नुहोस्। भिजेको बोराले छोप्नुहोस्।"]],
    ['mould', /mould|mold|fungus|white|फफूंद|फफूँद|सफेद|ढुसी|सेतो/i,
      ["White threads are often normal helpful fungi. If you see black or green fuzzy patches with a bad smell, turn the heap, add dry material and do not breathe the dust. Wear a mask and wash your hands.",
       "सफ़ेद धागे अक्सर अच्छी फफूंद होती है। अगर काले या हरे रोएँदार धब्बे और बदबू हो, तो ढेर पलटें, सूखी सामग्री मिलाएँ और धूल साँस में न लें। मास्क पहनें और हाथ धोएँ।",
       "सेता धागा प्रायः राम्रो ढुसी हो। कालो वा हरियो भुवादार दाग र गन्ध भए थुप्रो पल्टाउनुहोस्, सुख्खा सामग्री मिसाउनुहोस् र धुलो सासमा नलिनुहोस्। मास्क लगाउनुहोस् र हात धुनुहोस्।"]],
    ['flies', /fly|flies|insect|maggot|rat|मक्खी|कीड़|कीट|चूह|झिंगा|कीरा|मुसा/i,
      ["Bury kitchen waste in the middle of the heap and cover it with dry leaves or soil. Do not add meat, fish, oil or cooked food. Keep the heap covered.",
       "रसोई का कचरा ढेर के बीच में दबाएँ और सूखे पत्ते या मिट्टी से ढकें। मांस, मछली, तेल या पका खाना न डालें। ढेर ढक कर रखें।",
       "भान्साको फोहोर थुप्रोको बीचमा पुर्नुहोस् र सुकेका पात वा माटोले छोप्नुहोस्। मासु, माछा, तेल वा पकाएको खाना नहाल्नुहोस्। थुप्रो छोपेर राख्नुहोस्।"]],
    ['ready', /ready|mature|finish|how long|तैयार|कितने दिन|तयार|कति दिन|पाक/i,
      ["Ready compost is dark, crumbly, smells like forest soil and no longer heats up after turning. A farm pit usually takes about five to six months; cold places may take longer.",
       "तैयार कम्पोस्ट काली, भुरभुरी और जंगल की मिट्टी जैसी महकती है, और पलटने पर दोबारा गर्म नहीं होती। गड्ढे में आम तौर पर पाँच-छह महीने लगते हैं; ठंडी जगह पर ज़्यादा।",
       "तयार कम्पोस्ट कालो, बुरबुराउँदो र जङ्गलको माटोजस्तो बास्ना आउने हुन्छ, पल्टाउँदा फेरि तात्दैन। खाडलमा प्रायः पाँच-छ महिना लाग्छ; चिसो ठाउँमा बढी।"]],
    ['water', /water|पानी/i,
      ["Add water when a handful from inside the heap feels dry and does not hold together. Sprinkle little by little and mix. It should feel like a squeezed sponge, with no water dripping.",
       "जब ढेर के अंदर की मुट्ठी भर सामग्री सूखी लगे और बँधे नहीं, तब पानी डालें। थोड़ा-थोड़ा छिड़कें और मिलाएँ। निचोड़े हुए स्पंज जैसी होनी चाहिए, पानी न टपके।",
       "थुप्रोभित्रको एक मुठी सामग्री सुख्खा लागे र नबाँधिए पानी हाल्नुहोस्। थोरै-थोरै छर्केर मिसाउनुहोस्। निचोरेको स्पन्जजस्तो हुनुपर्छ, पानी नचुहियोस्।"]],
    ['turn', /turn|air|पलट|हवा|पल्टा|कोल्टा|हावा/i,
      ["Turn the heap when it gets very hot, starts to cool, becomes too wet or smells. In the first weeks, about once a week is a good start. Do not keep disturbing an earthworm bed.",
       "ढेर बहुत गर्म हो, ठंडा होने लगे, ज़्यादा गीला हो या बदबू आए तो पलटें। शुरू के हफ्तों में लगभग हफ्ते में एक बार ठीक है। केंचुए की क्यारी को बार-बार न छेड़ें।",
       "थुप्रो धेरै तातो भए, चिसिन थाले, धेरै भिजे वा गन्हाए पल्टाउनुहोस्। सुरुका हप्तामा करिब हप्तामा एक पटक ठीक हुन्छ। गँड्यौलाको बेडलाई बारम्बार नचलाउनुहोस्।"]],
    ['materials', /material|what.*(add|put)|how.*(make|prepare)|compost bana|सामग्री|कैसे बना|क्या डाल|कसरी बना|के हाल/i,
      ["Use what your farm has: weeds, crop waste, leaf litter, cow dung and vegetable peels. Mix dry material with green material. Make layers, moisten each with cow dung slurry or water, then cover. Keep out plastic, glass and metal.",
       "खेत में जो है वही लें: खरपतवार, फसल अवशेष, पत्ते, गोबर और सब्ज़ी के छिलके। सूखी और हरी सामग्री मिलाएँ। परतें बनाएँ, हर परत गोबर के घोल या पानी से गीली करें, फिर ढकें। प्लास्टिक, काँच, धातु न डालें।",
       "आफ्नो बारीमा भएकै प्रयोग गर्नुहोस्: झार, बाली अवशेष, पातपतिङ्गर, गोबर र तरकारीका बोक्रा। सुख्खा र हरियो सामग्री मिसाउनुहोस्। तह बनाउनुहोस्, हरेक तह गोबरको घोल वा पानीले भिजाउनुहोस् र छोप्नुहोस्। प्लास्टिक, सिसा, धातु नहाल्नुहोस्।"]],
    ['plant', /leaf|leaves.*(yellow|spot)|disease|pest|plant|पत्ती|रोग|पौध|पात|बिरुवा/i,
      ["Take a clear photo with Farmer Camera. A photo cannot confirm a disease: yellow or spotted leaves can come from water, nutrients, insects or infection. Keep the affected leaf and show it to your KVK before spraying anything.",
       "किसान कैमरा से साफ़ फोटो लें। फोटो से रोग पक्का नहीं होता: पीले या धब्बेदार पत्ते पानी, पोषण, कीट या संक्रमण से हो सकते हैं। कुछ भी छिड़कने से पहले पत्ती KVK को दिखाएँ।",
       "किसान क्यामेराबाट सफा फोटो खिच्नुहोस्। फोटोले रोग पक्का गर्दैन: पहेँलो वा दागी पात पानी, पोषण, कीरा वा सङ्क्रमणले हुन सक्छ। केही छर्कनुअघि पात KVK लाई देखाउनुहोस्।"]],
    ['hello', /^\s*(hi|hello|namaste|नमस्ते|नमस्कार)\b|^\s*(नमस्ते|नमस्कार)/i,
      ['Namaste Daju! I am Farmer Daju. Ask me about your compost.', 'नमस्ते दाजु! मैं किसान दाजु हूँ। अपनी कम्पोस्ट के बारे में पूछिए।', 'नमस्ते दाजु! म किसान दाजु हुँ। आफ्नो कम्पोस्टबारे सोध्नुहोस्।']]
  ];
  // Questions about the farmer's own heap right now are answered from the sensor readings.
  const NOW = /my (compost|heap).*(ok|status|now|doing)|temperature|moisture|status|what should i do|तापमान|नमी|क्या करना|तापक्रम|चिस्यान|के गर्नु/i;
  function answer(q, lang, ctx) {
    const i = LANGS.indexOf(lang), hit = KB.find(k => k[1].test(q));
    const live = () => {
      const head = `${ctx.demo ? tr(lang, 'demo') + ' — ' : ''}${tr(lang, 'tempS')}: ${ctx.t ?? '—'} °C, ${tr(lang, 'moist')}: ${ctx.m ?? '—'}%. ${tr(lang, ctx.result.status)}.`;
      const th = ctx.th;
      return head + '\n' + ctx.result.tips.map(k => '• ' + tr(lang, k, { a: th.mLow, b: th.mHigh })).join('\n');
    };
    if (NOW.test(q) && (!hit || hit[0] === 'hello')) return { text: live(), known: true };
    if (hit) return { text: hit[2][i], known: true };
    const fallback = ["I am not sure about this, Daju. I will not guess.", 'दाजु, इसका पक्का जवाब मुझे नहीं पता। मैं अंदाज़ा नहीं लगाऊँगा।', 'दाजु, यसको पक्का जवाफ मलाई थाहा छैन। म अनुमान गर्दिनँ।'][i];
    return { text: `${fallback}\n${tr(lang, 'kcc')}\n${tr(lang, 'kvk')}`, known: false };
  }
  return { answer };
})();
if (typeof module !== 'undefined') module.exports = Daju;
