import { EN, HI } from './data';
import { fromUnicode } from './krutidev';

export type Input = 'latin' | 'inscript' | 'krutidev';
export type Lang = { label: string; input: Input; words: () => string[] };

const w = (s: string) => s.split(' ');

const MR = w('आहे आणि मी तू तो ती आम्ही तुम्ही ते हे या की पण नाही होते होता केले करणे आपण सर्व काम घर पाणी शाळा महाराष्ट्र मराठी भाषा देश लोक दिवस वेळ मित्र आई वडील शेतकरी गाव शहर रस्ता पुस्तक अभ्यास परीक्षा सरकार नोकरी यश प्रयत्न सुंदर मोठा लहान नवीन जुना चांगले खूप आज उद्या काल सकाळ रात्र जेवण बाजार पैसे वर्ष महिना आठवडा प्रश्न उत्तर शिक्षक विद्यार्थी कुटुंब निसर्ग झाड नदी डोंगर पाऊस');
const ES = w('de la que el en y a los se del las un por con no una su para es al lo como más o pero sus le ha me si sin sobre este ya entre cuando todo esta ser son dos también fue había era muy años hasta desde está mi porque qué sólo han yo hay vez puede todos así nos ni parte tiene él uno donde bien tiempo mismo ese ahora cada vida otro después te otros aunque esa eso hace otra gobierno tan durante siempre día tanto ella tres sí dijo sido gran país según menos mundo año antes estado contra sino forma caso nada hacer general estaba poco estos mayor ante unos algo hacia casa ellos hecho primera mucho mientras además quien momento esto');
const FR = w('de la le et les des en un du une que est pour qui dans par plus pas au sur ne se ce il sont avec ou mais comme on tout nous sa aussi elle fait été leur bien deux peut ces ont ses même cette entre après sans encore dont où très avant tous temps faire ans être autres ainsi depuis alors moins lui donc premier comment nouveau jour vie monde pays toujours peu homme part fois jamais rien grand petit chose maison eau ville travail main femme enfant nom');
const DE = w('der die und in den von zu das mit sich des auf für ist im dem nicht ein eine als auch es an werden aus er hat dass sie nach wird bei einer um am sind noch wie einem über einen so zum war haben nur oder aber vor zur bis mehr durch man sein wurde sei hatte kann gegen vom können schon wenn habe seine ihre dann unter wir soll ich eines jahr zwei jahren diese dieser wieder keine seiner worden will zwischen immer was sagte gibt alle diesem seit muss doch jetzt drei neue damit bereits ihr ihren zeit haus welt leben tag kind stadt arbeit');
const PT = w('de a o que e do da em um para é com não uma os no se na por mais as dos como mas foi ao ele das tem seu sua ou ser quando muito há nos já está eu também só pelo pela até isso ela entre era depois sem mesmo aos ter seus quem nas me esse eles estão você tinha foram essa num nem suas meu minha têm numa pelos elas havia seja qual será nós tenho lhe deles este fosse dele casa tempo vida dia mundo trabalho cidade país');
const IT = w('di che e la il un a per è in una sono mi non si ho lo ma ti ha le con cosa da io se no come ci questo qui hai bene tu sei del mio solo te al tutto della ne lei mia lui fare era fatto così perché me molto voglio anche quando quello tutti chi tuo nel sì grazie gli sta dove sua stato dei casa può ancora niente detto tempo vita giorno mondo lavoro città paese anno uomo donna');
const ID = w('yang dan di itu dengan untuk tidak ini dari dalam akan pada juga saya ke karena tersebut bisa ada mereka lebih kata tahun sudah atau saat oleh menjadi orang kami hanya telah harus seperti hal masih pun baru jika bahwa sebagai kita dapat banyak semua lain tapi sangat waktu besar kalau anak hari rumah kerja kota negara air makan jalan baik sekarang pergi datang tahu lihat buat sama dua tiga');
const TR = w('bir ve bu da de için ile çok ne ben sen o daha gibi ama var olarak kadar en her şey sonra mi değil olan yok iki zaman büyük yeni yıl gün iyi kendi başka şimdi nasıl neden dünya hayat ev su iş insan çocuk kadın adam şehir ülke yol göz el baş yer söz bilgi önce bile hiç şu biz siz onlar bana sana ona bunu oldu dedi gel git bak yap');

// Krutidev / Remington: keep words whose keystrokes are all on a normal keyboard (no Alt codes).
let KD: string[] | null = null;
const kdWords = () => (KD ??= HI.filter((x) => /^[\x21-\x7e]+$/.test(fromUnicode(x))));

export const LANGS: Record<string, Lang> = {
  en: { label: 'english', input: 'latin', words: () => EN },
  hi: { label: 'हिन्दी · inscript', input: 'inscript', words: () => HI },
  kd: { label: 'हिन्दी · krutidev / remington', input: 'krutidev', words: kdWords },
  mr: { label: 'मराठी · inscript', input: 'inscript', words: () => MR },
  es: { label: 'español', input: 'latin', words: () => ES },
  fr: { label: 'français', input: 'latin', words: () => FR },
  de: { label: 'deutsch', input: 'latin', words: () => DE },
  pt: { label: 'português', input: 'latin', words: () => PT },
  it: { label: 'italiano', input: 'latin', words: () => IT },
  id: { label: 'bahasa indonesia', input: 'latin', words: () => ID },
  tr: { label: 'türkçe', input: 'latin', words: () => TR },
};
