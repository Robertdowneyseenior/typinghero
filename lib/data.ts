export const SITE = { name: 'TypingBlitz', url: 'https://typingblitz.com', email: 'contact@trendmint.co.in' };

export const EN = 'the be of and a to in he have it that for they with as not on she at by this we you do but from or which one would all will there say who make when can more if no man out other so what time up go about than into could state only new year some take come these know see use get like then first any work now may such give over think most even find day also after way many must look before great back through long where much should well people down own just because good each those feel seem how high too place little world very still nation hand old life tell write become here show house both between need mean call develop under last right move thing general school never same another begin while number part turn real leave might want point form off child few small since against ask late home interest large person end open public follow during present without again hold around possible head consider word program problem however lead system set order eye plan run keep face fact group play stand increase early course change help line'.split(' ');

export const HI = 'में है और का की के को से यह वह पर एक भी नहीं कर हम आप जो तो था थी थे हो गया लिए साथ अपने बहुत कुछ समय लोग दिन काम घर पानी भारत देश सरकार भाषा हिंदी शिक्षा विकास परीक्षा अभ्यास गति शब्द समाज जीवन किसान विद्यालय राज्य नगर बाजार सूचना कार्य योजना नियम अधिकार सेवा विज्ञान तकनीक कंप्यूटर सफलता मेहनत सपना परिवार मित्र सुबह शाम रात खुशी पुस्तक कलम अक्षर नदी पेड़ सड़क गांव शहर'.split(' ');

export const P_EN = 'Typing is a simple skill that opens many doors. A clerk in a busy office, a student writing notes and a writer finishing a story all depend on the same quiet movement of fingers across a keyboard. Speed matters, but accuracy matters more, because every mistake must be found and corrected later. The best way to improve is steady practice for a short time every day. Sit straight, keep your wrists relaxed and rest your fingers on the home row. Look at the screen instead of the keys, even when it feels slow at first. Within a few weeks the hands begin to remember the positions on their own, and the words seem to flow without effort. Many government departments test this skill before they appoint staff, so a calm and regular routine can make a real difference on the day of the examination. Keep a record of your speed, notice the keys that slow you down and practise them until they feel natural.';

export const P_HI = 'टाइपिंग एक ऐसा कौशल है जो आज के समय में बहुत काम आता है। सरकारी कार्यालय हो या निजी कंपनी, हर जगह कंप्यूटर पर काम करने वाले लोगों की आवश्यकता होती है। अच्छी गति पाने के लिए रोज थोड़ा अभ्यास करना सबसे सही तरीका है। शुरुआत में धीरे टाइप करें और गलतियों पर ध्यान दें। उंगलियों को सही बटन पर रखें और स्क्रीन की ओर देखें, कीबोर्ड की ओर नहीं। कुछ ही सप्ताह में आपकी गति अपने आप बढ़ने लगेगी। परीक्षा के दिन शांत रहें और हर शब्द को ध्यान से टाइप करें, क्योंकि सही शब्द ही आपको सफलता दिलाते हैं।';

// InScript (Devanagari) layout
export const IN: Record<string, string> = {'`':'ॊ','~':'ऒ','!':'ऍ','@':'ॅ','#':'्र','$':'र्','%':'ज्ञ','^':'त्र','&':'क्ष','*':'श्र','_':'ः','=':'ृ','+':'ऋ',q:'ौ',Q:'औ',w:'ै',W:'ऐ',e:'ा',E:'आ',r:'ी',R:'ई',t:'ू',T:'ऊ',y:'ब',Y:'भ',u:'ह',U:'ङ',i:'ग',I:'घ',o:'द',O:'ध',p:'ज',P:'झ','[':'ड','{':'ढ',']':'़','}':'ञ','\\':'ॉ','|':'ऑ',a:'ो',A:'ओ',s:'े',S:'ए',d:'्',D:'अ',f:'ि',F:'इ',g:'ु',G:'उ',h:'प',H:'फ',j:'र',J:'ऱ',k:'क',K:'ख',l:'त',L:'थ',';':'च',':':'छ',"'":'ट','"':'ठ',z:'ॆ',Z:'ऎ',x:'ं',X:'ँ',c:'म',C:'ण',v:'न',V:'ऩ',b:'व',B:'ऴ',n:'ल',N:'ळ',m:'स',M:'श','<':'ष','>':'।','/':'य','?':'य़'};
export const hk = (k: string) => (k === ' ' ? ' ' : IN[k] ?? (/^[0-9(),.\-]$/.test(k) ? k : null));

export const EXAMS = [
  { slug: 'ssc-chsl', name: 'SSC CHSL', full: 'SSC CHSL typing test (LDC / JSA)', en: 35, hi: 30, min: 10 },
  { slug: 'ssc-cgl', name: 'SSC CGL', full: 'SSC CGL typing test (DEST)', en: 27, hi: 25, min: 15 },
  { slug: 'rrb-ntpc', name: 'RRB NTPC', full: 'RRB NTPC typing test', en: 30, hi: 25, min: 10 },
];

export const pick = <T,>(a: T[]) => a[(Math.random() * a.length) | 0];
export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
