/* Offline translations. Each entry: [English, हिन्दी, नेपाली]. Ask a local speaker to review before field use. */
const T = {
appName:['Compost Health Monitor','कम्पोस्ट स्वास्थ्य मॉनिटर','कम्पोस्ट स्वास्थ्य निगरानी'],
tagline:['Smart Monitoring for Healthy Compost','स्वस्थ कम्पोस्ट के लिए स्मार्ट निगरानी','स्वस्थ कम्पोस्टका लागि स्मार्ट निगरानी'],
motto:['Turn Waste\ninto Life','कचरे से\nजीवन','फोहोरबाट\nजीवन'],
overview:['Overview','मुख्य पृष्ठ','मुख्य पृष्ठ'],
camera:['Live Camera','लाइव कैमरा','प्रत्यक्ष क्यामेरा'],
sensors:['Sensor Data','सेंसर डेटा','सेन्सर डेटा'],
recs:['Recommendations','सलाह','सुझावहरू'],
history:['History','इतिहास','इतिहास'],
settings:['Settings','सेटिंग्स','सेटिङ'],
daju:['Farmer Daju AI','किसान दाजु AI','किसान दाजु AI'],
health:['Compost Health','कम्पोस्ट की सेहत','कम्पोस्टको स्वास्थ्य'],
weather:['Weather & Local','मौसम और स्थानीय','मौसम र स्थानीय'],
deviceC:['Device Status:','डिवाइस:','यन्त्र:'],
online:['Online','चालू','अनलाइन'], offline:['Not connected','जुड़ा नहीं','जोडिएको छैन'], demo:['Demo','डेमो','डेमो'],
demoBar:['Demonstration data — these are NOT real sensor readings. Connect the Arduino to see your compost.','डेमो डेटा — ये असली सेंसर रीडिंग नहीं हैं। अपनी कम्पोस्ट देखने के लिए Arduino जोड़ें।','डेमो डेटा — यी वास्तविक सेन्सर रिडिङ होइनन्। आफ्नो कम्पोस्ट हेर्न Arduino जोड्नुहोस्।'],
lastUpdatedC:['Last Updated:','अंतिम अपडेट:','पछिल्लो अपडेट:'], lastUpdated:['Last Updated','अंतिम अपडेट','पछिल्लो अपडेट'],
justNow:['Just now','अभी','भर्खरै'], minAgo:['{n} min ago','{n} मिनट पहले','{n} मिनेट अघि'],
temp:['Compost Temperature','कम्पोस्ट का तापमान','कम्पोस्टको तापक्रम'], tempS:['Temperature','तापमान','तापक्रम'],
moist:['Moisture','नमी','चिस्यान'], heap:['Heap Status','ढेर की स्थिति','थुप्रोको अवस्था'], status:['Status','स्थिति','अवस्था'],
healthy:['Healthy','स्वस्थ','स्वस्थ'], wet:['Too wet','बहुत गीला','धेरै भिजेको'], dry:['Too dry','बहुत सूखा','धेरै सुख्खा'], hot:['Too hot','बहुत गर्म','धेरै तातो'], cool:['Cool','ठंडा','चिसो'], noData:['No reading','रीडिंग नहीं','रिडिङ छैन'],
goodC:['Good condition','अच्छी स्थिति','राम्रो अवस्था'], warnC:['Needs attention','ध्यान दें','ध्यान दिनुहोस्'], badC:['Act now','तुरंत देखें','तुरुन्त हेर्नुहोस्'], unknownC:['Check sensors','सेंसर जाँचें','सेन्सर जाँच्नुहोस्'],
liveCam:['Live Camera','लाइव कैमरा','प्रत्यक्ष क्यामेरा'], live:['Live','लाइव','प्रत्यक्ष'], sample:['Sample photo','नमूना फोटो','नमुना फोटो'],
openCam:['Open Live Camera','कैमरा खोलें','क्यामेरा खोल्नुहोस्'],
visual:['Visual analysis:','फोटो जाँच:','तस्बिर जाँच:'], surface:['Compost surface visible','कम्पोस्ट की सतह दिख रही है','कम्पोस्टको सतह देखिन्छ'], noPhoto:['No photo checked yet','अभी कोई फोटो नहीं जाँची','अझै कुनै फोटो जाँचिएको छैन'],
camNote:['Camera estimates appearance only — sensor readings determine moisture and temperature.','कैमरा केवल बाहरी रूप देखता है — नमी और तापमान सेंसर से पता चलते हैं।','क्यामेराले बाहिरी रूप मात्र देख्छ — चिस्यान र तापक्रम सेन्सरले बताउँछ।'],
trend:['Temperature & Moisture Trend (Last 7 Days)','तापमान और नमी (पिछले 7 दिन)','तापक्रम र चिस्यान (पछिल्ला ७ दिन)'], day:['Day','दिन','दिन'],
readings:['Sensor Readings','सेंसर रीडिंग','सेन्सर रिडिङ'], insights:['AI Insights','AI की राय','AI को राय'], activity:['Activity Log','गतिविधि','गतिविधि'],
detected:['Detected:','दिखा:','देखियो:'], organic:['Organic compost material','जैविक कम्पोस्ट सामग्री','जैविक कम्पोस्ट सामग्री'],
action:['Suggested Action:','क्या करें:','के गर्ने:'],
logSensor:['Sensor data updated','सेंसर डेटा अपडेट','सेन्सर डेटा अपडेट'], logStatus:['Status','स्थिति','अवस्था'], logCam:['Photo checked','फोटो जाँची गई','फोटो जाँचियो'],
askDaju:['Ask Farmer Daju','किसान दाजु से पूछें','किसान दाजुलाई सोध्नुहोस्'],
keepMoist:['Maintain moisture (ideal range: {a}–{b}%).','नमी बनाए रखें (सही सीमा: {a}–{b}%)।','चिस्यान कायम राख्नुहोस् (ठीक दायरा: {a}–{b}%)।'],
airflow:['Check airflow by turning the heap occasionally.','हवा के लिए बीच-बीच में ढेर पलटें।','हावाका लागि बेलाबेला थुप्रो पल्टाउनुहोस्।'],
turnWhen:['Turn heap when temperature is high or cooling.','तापमान बहुत बढ़े या घटने लगे तो ढेर पलटें।','तापक्रम धेरै बढे वा घट्न थाले थुप्रो पल्टाउनुहोस्।'],
tooWet:['Too wet. Add dry leaves or straw and turn the heap to let in air.','बहुत गीला है। सूखे पत्ते या पुआल मिलाएँ और हवा के लिए ढेर पलटें।','धेरै भिजेको छ। सुकेका पात वा पराल मिसाउनुहोस् र हावाका लागि थुप्रो पल्टाउनुहोस्।'],
tooDry:['Too dry. Add water little by little, mix, and check again.','बहुत सूखा है। थोड़ा-थोड़ा पानी डालें, मिलाएँ और फिर जाँचें।','धेरै सुख्खा छ। थोरै-थोरै पानी हाल्नुहोस्, मिसाउनुहोस् र फेरि जाँच्नुहोस्।'],
tooHot:['Very hot. Check the reading again and turn the heap to release heat.','बहुत गर्म है। दोबारा जाँचें और गर्मी निकालने के लिए ढेर पलटें।','धेरै तातो छ। फेरि जाँच्नुहोस् र ताप निकाल्न थुप्रो पल्टाउनुहोस्।'],
cooling:['Heap is cool. Check moisture and air, and whether fresh material is needed. Finished compost also turns cool.','ढेर ठंडा है। नमी, हवा और ताज़ी सामग्री की ज़रूरत जाँचें। तैयार कम्पोस्ट भी ठंडी हो जाती है।','थुप्रो चिसो छ। चिस्यान, हावा र ताजा सामग्री चाहिन्छ कि जाँच्नुहोस्। तयार भएको कम्पोस्ट पनि चिसो हुन्छ।'],
wormHot:['Too hot for earthworms. Keep the bed shaded, sprinkle a little water and do not add fresh dung now.','केंचुओं के लिए बहुत गर्म। क्यारी को छाँव में रखें, थोड़ा पानी छिड़कें, अभी ताज़ा गोबर न डालें।','गँड्यौलाका लागि धेरै तातो। बेड छहारीमा राख्नुहोस्, अलिकति पानी छर्कनुहोस्, अहिले ताजा गोबर नहाल्नुहोस्।'],
wormCold:['Cold for earthworms, they will work slowly. Cover the bed with sacks.','केंचुओं के लिए ठंडा है, वे धीरे काम करेंगे। क्यारी को बोरी से ढकें।','गँड्यौलाका लागि चिसो छ, तिनले बिस्तारै काम गर्छन्। बेडलाई बोराले छोप्नुहोस्।'],
rainCover:['Rain expected. Cover the heap and keep a drain around it.','बारिश की संभावना है। ढेर ढकें और चारों ओर नाली रखें।','पानी पर्ने सम्भावना छ। थुप्रो छोप्नुहोस् र वरिपरि निकास राख्नुहोस्।'],
checkSensors:['A sensor reading is missing. Check the wires and probe.','एक सेंसर रीडिंग नहीं मिल रही। तार और प्रोब जाँचें।','सेन्सर रिडिङ आइरहेको छैन। तार र प्रोब जाँच्नुहोस्।'],
aMoist:['Monitor moisture','नमी पर नज़र रखें','चिस्यान हेरिरहनुहोस्'], aWet:['Add dry material','सूखी सामग्री मिलाएँ','सुख्खा सामग्री मिसाउनुहोस्'], aDry:['Add water slowly','धीरे पानी डालें','बिस्तारै पानी हाल्नुहोस्'], aHot:['Turn the heap','ढेर पलटें','थुप्रो पल्टाउनुहोस्'], aCool:['Check moisture and air','नमी और हवा जाँचें','चिस्यान र हावा जाँच्नुहोस्'], aCheck:['Check the sensors','सेंसर जाँचें','सेन्सर जाँच्नुहोस्'],
takePhoto:['Take Photo','फोटो लें','फोटो खिच्नुहोस्'], upload:['Upload Photo','फोटो चुनें','फोटो छान्नुहोस्'], capture:['Capture','खींचें','खिच्नुहोस्'], checkC:['Check My Compost','मेरी कम्पोस्ट जाँचें','मेरो कम्पोस्ट जाँच्नुहोस्'],
camTitle:['Farmer Camera – Photo Lo, Salah Pao!','किसान कैमरा – फोटो लो, सलाह पाओ!','किसान क्यामेरा – फोटो खिच, सल्लाह पाऊ!'],
kindC:['Compost','कम्पोस्ट','कम्पोस्ट'], kindP:['Plant leaf','पौधे की पत्ती','बिरुवाको पात'], photoOf:['What is in the photo?','फोटो किसकी है?','फोटो केको हो?'],
step1:['1. Choose compost or plant. 2. Take a clear photo in daylight. 3. Press “Check My Compost”.','1. कम्पोस्ट या पौधा चुनें। 2. दिन की रोशनी में साफ़ फोटो लें। 3. “जाँचें” दबाएँ।','१. कम्पोस्ट वा बिरुवा छान्नुहोस्। २. दिनको उज्यालोमा सफा फोटो खिच्नुहोस्। ३. “जाँच्नुहोस्” थिच्नुहोस्।'],
sees:['What it sees','क्या दिखता है','के देखिन्छ'], problem:['Possible problem','संभावित समस्या','सम्भावित समस्या'], conf:['How sure','कितना पक्का','कति पक्का'], causes:['Possible causes','संभावित कारण','सम्भावित कारण'], act:['What to do','क्या करें','के गर्ने'], prevent:['Prevention','बचाव','रोकथाम'],
clear:['Clear visual sign (not confirmed)','साफ़ संकेत (पुष्टि नहीं)','स्पष्ट संकेत (पुष्टि होइन)'], weak:['Weak sign — please check by hand','कमज़ोर संकेत — हाथ से जाँचें','कमजोर संकेत — हातले जाँच्नुहोस्'],
basic:['Basic offline colour check. It can be wrong. It cannot measure moisture, temperature or nutrients, or confirm a disease.','साधारण ऑफ़लाइन रंग जाँच। यह गलत हो सकती है। यह नमी, तापमान, पोषक तत्व या रोग की पुष्टि नहीं कर सकती।','साधारण अफलाइन रङ जाँच। यो गलत हुन सक्छ। यसले चिस्यान, तापक्रम, पोषक तत्व वा रोग पक्का गर्न सक्दैन।'],
aiModel:['AI model answer (may be wrong)','AI मॉडल का जवाब (गलत हो सकता है)','AI मोडेलको जवाफ (गलत हुन सक्छ)'], aiTry:['Ask AI model too','AI मॉडल से भी पूछें','AI मोडेललाई पनि सोध्नुहोस्'],
gTitle:['Online AI (Google Gemini)','ऑनलाइन AI (Google Gemini)','अनलाइन AI (Google Gemini)'], gKey:['Your API key','आपकी API key','तपाईंको API key'], gRemove:['Remove key','key हटाएँ','key हटाउनुहोस्'], gOn:['Key saved on this device','key इस फ़ोन में सहेजी है','key यो यन्त्रमा सुरक्षित छ'],
gNote:['The key stays in this browser only. Your questions and photos are sent to Google, and free-plan data may be used to improve its products. Do not send private information.','key केवल इसी ब्राउज़र में रहती है। आपके सवाल और फोटो Google को भेजे जाते हैं, और मुफ़्त प्लान का डेटा उसके उत्पाद सुधारने में इस्तेमाल हो सकता है। निजी जानकारी न भेजें।','key यही ब्राउजरमा मात्र रहन्छ। तपाईंका प्रश्न र फोटो Google लाई पठाइन्छ, र निःशुल्क योजनाको डेटा त्यसका सेवा सुधार्न प्रयोग हुन सक्छ। निजी जानकारी नपठाउनुहोस्।'],
aiFail:['The AI did not answer. Check the internet and your key.','AI से जवाब नहीं मिला। इंटरनेट और key जाँचें।','AI ले जवाफ दिएन। इन्टरनेट र key जाँच्नुहोस्।'], wait:['Please wait…','कृपया रुकें…','कृपया पर्खनुहोस्…'],
send:['Send','भेजें','पठाउनुहोस्'], typeQ:['Type your question…','अपना सवाल लिखें…','आफ्नो प्रश्न लेख्नुहोस्…'], speak:['Speak to AI','बोलकर पूछें','बोलेर सोध्नुहोस्'], listen:['Listen to Advice','सलाह सुनें','सल्लाह सुन्नुहोस्'],
noMic:['Voice typing does not work here. Use Chrome on https or localhost, or type your question.','यहाँ आवाज़ से लिखना नहीं चलता। https या localhost पर Chrome इस्तेमाल करें, या लिखकर पूछें।','यहाँ बोलेर लेख्न मिल्दैन। https वा localhost मा Chrome प्रयोग गर्नुहोस्, वा लेखेर सोध्नुहोस्।'],
micDenied:['Please allow the microphone.','कृपया माइक की अनुमति दें।','कृपया माइकको अनुमति दिनुहोस्।'], micFail:['I could not hear. Try again or type.','सुनाई नहीं दिया। फिर बोलें या लिखें।','सुनिएन। फेरि बोल्नुहोस् वा लेख्नुहोस्।'],
noTts:['This device has no voice for this language. Please read the text.','इस फ़ोन में इस भाषा की आवाज़ नहीं है। कृपया पढ़ें।','यो फोनमा यो भाषाको आवाज छैन। कृपया पढ्नुहोस्।'], neViaHi:['No Nepali voice found; reading with a Hindi voice.','नेपाली आवाज़ नहीं मिली; हिन्दी आवाज़ में पढ़ रहे हैं।','नेपाली आवाज भेटिएन; हिन्दी आवाजमा पढ्दै छौँ।'],
camSecure:['Live camera needs https or localhost and your permission. Use “Take Photo” instead.','लाइव कैमरा को https या localhost और आपकी अनुमति चाहिए। “फोटो लें” इस्तेमाल करें।','प्रत्यक्ष क्यामेरालाई https वा localhost र तपाईंको अनुमति चाहिन्छ। “फोटो खिच्नुहोस्” प्रयोग गर्नुहोस्।'],
checkT:['Check Temperature','तापमान जाँचें','तापक्रम जाँच्नुहोस्'], checkM:['Check Moisture','नमी जाँचें','चिस्यान जाँच्नुहोस्'], what:['What Should I Do?','मुझे क्या करना चाहिए?','मैले के गर्नुपर्छ?'],
compostType:['Composting method','कम्पोस्ट का तरीका','कम्पोस्ट बनाउने तरिका'], heapT:['Hot heap / pit','गर्म ढेर / गड्ढा','तातो थुप्रो / खाडल'], vermiT:['Vermicompost (earthworms)','वर्मीकम्पोस्ट (केंचुआ)','गँड्यौला मल'], curingT:['Maturing compost','पकती कम्पोस्ट','पाक्दै गरेको कम्पोस्ट'],
materials:['Main materials in the heap','ढेर की मुख्य सामग्री','थुप्रोका मुख्य सामग्री'], mKitchen:['Kitchen waste','रसोई का कचरा','भान्साको फोहोर'], mManure:['Cow dung / manure','गोबर','गोबर / गोठेमल'], mLeaves:['Dry leaves / straw','सूखे पत्ते / पुआल','सुकेका पात / पराल'], mGreen:['Green weeds / crop waste','हरी घास / फसल अवशेष','हरियो झार / बाली अवशेष'],
needBrown:['Your list has wet, green material but no dry material. Add dry leaves or straw.','आपकी सामग्री में गीली-हरी चीज़ें हैं पर सूखी नहीं। सूखे पत्ते या पुआल मिलाएँ।','तपाईंको सामग्रीमा भिजेको-हरियो छ तर सुख्खा छैन। सुकेका पात वा पराल मिसाउनुहोस्।'],
range:['Target range','लक्ष्य सीमा','लक्षित दायरा'],
location:['Your location','आपकी जगह','तपाईंको ठाउँ'], village:['My village (latitude, longitude)','मेरा गाँव (अक्षांश, देशांतर)','मेरो गाउँ (अक्षांश, देशान्तर)'], elev:['Elevation (metres)','ऊँचाई (मीटर)','उचाइ (मिटर)'], useGps:['Use my location','मेरी लोकेशन लें','मेरो लोकेसन लिनुहोस्'],
highElev:['At higher, colder places compost takes longer. Cover the heap to hold warmth.','ऊँची, ठंडी जगहों पर कम्पोस्ट बनने में ज़्यादा समय लगता है। गर्मी रोकने के लिए ढेर ढकें।','अग्लो, चिसो ठाउँमा कम्पोस्ट बन्न बढी समय लाग्छ। तातो जोगाउन थुप्रो छोप्नुहोस्।'],
airT:['Air temperature','हवा का तापमान','हावाको तापक्रम'], rain:['Rain','बारिश','वर्षा'], humidity:['Humidity','आर्द्रता','आर्द्रता'], forecast:['5-day forecast','5 दिन का अनुमान','५ दिनको पूर्वानुमान'], date:['Date','तारीख','मिति'],
wxNone:['Weather is not available. Check the internet.','मौसम उपलब्ध नहीं। इंटरनेट जाँचें।','मौसम उपलब्ध छैन। इन्टरनेट जाँच्नुहोस्।'], wxStale:['Saved, old weather','पुराना सहेजा मौसम','पुरानो सुरक्षित मौसम'],
wxSrc:['Forecast from Open-Meteo.com, not an official warning. For warnings see the India Meteorological Department.','अनुमान Open-Meteo.com से, सरकारी चेतावनी नहीं। चेतावनी के लिए भारत मौसम विभाग देखें।','पूर्वानुमान Open-Meteo.com बाट, सरकारी चेतावनी होइन। चेतावनीका लागि भारत मौसम विभाग हेर्नुहोस्।'],
rainWarn:['Heavy rain possible. Cover your compost.','भारी बारिश हो सकती है। कम्पोस्ट ढकें।','भारी वर्षा हुन सक्छ। कम्पोस्ट छोप्नुहोस्।'],
help:['Get expert help','विशेषज्ञ से मदद','विज्ञको सहायता'], kcc:['Kisan Call Centre (free): 1800-180-1551','किसान कॉल सेंटर (निःशुल्क): 1800-180-1551','किसान कल सेन्टर (निःशुल्क): 1800-180-1551'],
kvk:['Visit your district Krishi Vigyan Kendra (KVK) or the Sikkim Agriculture Department, Krishi Bhawan, Tadong.','अपने ज़िले के कृषि विज्ञान केंद्र (KVK) या कृषि विभाग, कृषि भवन, तादोंग जाएँ।','आफ्नो जिल्लाको कृषि विज्ञान केन्द्र (KVK) वा कृषि विभाग, कृषि भवन, तादोङ जानुहोस्।'],
export:['Download data (CSV)','डेटा डाउनलोड (CSV)','डेटा डाउनलोड (CSV)'], noHist:['No sensor history yet.','अभी कोई रिकॉर्ड नहीं।','अझै कुनै रेकर्ड छैन।'], time:['Time','समय','समय'],
language:['Change Language','भाषा बदलें','भाषा परिवर्तन'], auto:['Detect automatically','अपने-आप पहचानें','आफैँ पहिचान गर्नुहोस्'],
thresholds:['Alert limits','चेतावनी सीमाएँ','चेतावनी सीमा'], mLow:['Moisture: minimum %','नमी: न्यूनतम %','चिस्यान: न्यूनतम %'], mHigh:['Moisture: maximum %','नमी: अधिकतम %','चिस्यान: अधिकतम %'], tLow:['Temperature: minimum °C','तापमान: न्यूनतम °C','तापक्रम: न्यूनतम °C'], tHigh:['Temperature: maximum °C','तापमान: अधिकतम °C','तापक्रम: अधिकतम °C'],
save:['Save','सहेजें','सुरक्षित गर्नुहोस्'], reset:['Reset','रीसेट','रिसेट'], saved:['Saved','सहेज लिया','सुरक्षित भयो'], badLimits:['Minimum must be less than maximum.','न्यूनतम, अधिकतम से कम होना चाहिए।','न्यूनतम, अधिकतमभन्दा कम हुनुपर्छ।'],
demoSet:['Show demo data when no device is connected','डिवाइस न जुड़ा हो तो डेमो डेटा दिखाएँ','यन्त्र नजोडिँदा डेमो डेटा देखाउनुहोस्'],
connect:['Connect Arduino','Arduino जोड़ें','Arduino जोड्नुहोस्'],
usbFail:['Could not connect. Use Chrome on a computer and close other programs using the Arduino.','जुड़ नहीं सका। कंप्यूटर पर Chrome इस्तेमाल करें और Arduino वाले दूसरे प्रोग्राम बंद करें।','जोड्न सकिएन। कम्प्युटरमा Chrome प्रयोग गर्नुहोस् र Arduino चलाइरहेका अन्य प्रोग्राम बन्द गर्नुहोस्।'],
liveBar:['Live mode — waiting for your Arduino. No numbers are shown until it sends readings.','लाइव मोड — आपके Arduino का इंतज़ार है। रीडिंग आने तक कोई संख्या नहीं दिखेगी।','लाइभ मोड — तपाईंको Arduino पर्खँदै। रिडिङ नआउँदासम्म कुनै अङ्क देखिँदैन।'],
switchCam:['Switch camera','कैमरा बदलें','क्यामेरा बदल्नुहोस्'], stopCam:['Stop camera','कैमरा बंद करें','क्यामेरा बन्द गर्नुहोस्'],
camDenied:['Camera permission was blocked. Allow it in the browser, or use “Take Photo”.','कैमरा की अनुमति बंद है। ब्राउज़र में अनुमति दें या “फोटो लें” इस्तेमाल करें।','क्यामेरा अनुमति रोकिएको छ। ब्राउजरमा अनुमति दिनुहोस् वा “फोटो खिच्नुहोस्” प्रयोग गर्नुहोस्।'],
alert:['Compost alert','कम्पोस्ट चेतावनी','कम्पोस्ट चेतावनी']
};
const LANGS = ['en', 'hi', 'ne'];
function tr(lang, key, vars) {
  const e = T[key]; let s = e ? (e[LANGS.indexOf(lang)] || e[0]) : key;
  for (const k in vars || {}) s = s.replace('{' + k + '}', vars[k]);
  return s;
}
// Tell Nepali from Hindi: both use Devanagari, so look for common words.
function detectLang(text, fallback) {
  if (!/[\u0900-\u097F]/.test(text)) return /[a-z]{2}/i.test(text) ? 'en' : fallback;
  const words = text.replace(/[।?!,.]/g, ' ').split(/\s+/);
  const ne = ['छ','छन्','छैन','के','मेरो','गर्ने','गर्नु','गर्नुपर्छ','हुन्छ','भयो','कसरी','कहिले','मलाई','बाट','लाई','पानी','आउँछ','हाल्ने','कम्पोस्टमा'];
  const hi = ['है','हैं','नहीं','क्या','मेरा','मेरी','करें','करूँ','कैसे','कब','मुझे','से','को','में','रही','रहा','डालूँ'];
  const score = l => words.filter(w => l.includes(w)).length + 0;
  let n = score(ne), h = score(hi);
  if (/(मा|को|ले|छु|छौं)(\s|$|\?)/.test(text) && /छ|हुन|गर्/.test(text)) n++;
  return n > h ? 'ne' : h > n ? 'hi' : (fallback === 'en' ? 'hi' : fallback);
}
if (typeof module !== 'undefined') module.exports = { T, tr, detectLang };
