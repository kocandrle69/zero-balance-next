'use client'

import Image from 'next/image'
import Navbar from '../../../components/Navbar'
import Footer from '../../../components/Footer'
import BackLink from '../../../components/BackLink'
import { useLang } from '../../../contexts/LangContext'
import styles from '../../../components/subpage.module.css'
import IMG from '../../../lib/images'
import { Link } from '../../../i18n/navigation'
import { GURUDEV_VISIT_ANNOUNCED } from '../../../lib/gurudevVisit'

const CONTENT = {
  en: {
    label: 'About Us',
    titleLine1: 'A Society.',
    titleLine2: 'A Living Tradition.',
    introHead: 'Zero Balance Society',
    introP1: 'Zero Balance Society (z.s.) is a registered Czech non-profit association dedicated to preserving and sharing the spiritual, cultural and meditative traditions of India — rooted in the Vedic, yogic and tantric lineage of Shri Karauli Shankar Mahadev Ji.',
    introP2: 'Our work rests on three pillars: Contemplation, Dialogue and Community. We organise meditation gatherings, group journeys to India, study evenings and cultural events — open to all sincere seekers.',
    janHead: 'Jan Kočandrle — Chairman',
    janP1: 'Jan Kočandrle is the Chairman of Zero Balance Society and one of its founding members. The association was established at the wish and with the blessing of Gurudev Shri Karauli Shankar Mahadev Ji – Sensei Rajeev Sinha stood at its founding, and his role was pivotal.',
    janP2: 'Within Zero Balance Society, Jan Kočandrle helps to carry forward the association\'s mission: preserving, promoting and transmitting the living spiritual, cultural and meditative heritage of India, rooted in Gurudev\'s lineage.',
    janP3: 'Under his chairmanship, the Society develops meditation gatherings, study evenings, cultural activities and group journeys to India, creating a space where ancient spiritual traditions can remain alive, meaningful and accessible to contemporary seekers in the Czech Republic and beyond.',
    janEmail: 'jan@zero-balance.org',
    gurudevHead: 'Gurudev — Shri Karauli Shankar Mahadev Ji',
    gurudevP1: 'Gurudev Shri Karauli Shankar Mahadev Ji is the spiritual heart of our lineage. As Mahāmaṇḍalēśvar of Shri Panchayati Akhada Naya Udasin Nirvan, he holds the highest spiritual rank within this tradition.',
    gurudevP2: 'His teaching is rooted in Tantra Kriya Yoga — a direct, experiential path of inner transformation, devotion and self-realisation. Gurudev\'s presence and grace are the source from which all Zero Balance Society activities draw their inspiration.',
    gurudevP3: 'We are preparing an extraordinary visit of Gurudev to the Czech Republic in 2027.',
    jiriHead: 'PhDr. Jiří Kočandrle — Vice-Chairman',
    jiriP1: 'Vice-Chairman of Zero Balance Society. He focuses on communication, public relations and the development of the association\'s cultural mission, and contributes to the transmission of yogic practice and the study of Indian spiritual traditions.',
    jiriEmail: 'jiri@zero-balance.org',
    frantaHead: 'Ing. František Filouš — Vice-Chairman',
    frantaP1: 'Vice-Chairman of the association. He handles legislative and technical matters and contributes to the practical functioning of Zero Balance Society.',
    pavlinaHead: 'Pavlína Muchová — Co-founding Member',
    pavlinaP1: 'Co-founding member of Zero Balance Society. She brings a sense of beauty, creativity and artistic sensibility to the association\'s work; she is a painter and supports the cultural and artistic dimension of our activities.',
    pavelHead: 'Pavel Znamenáček — Co-founding Member',
    pavelP1: 'Co-founding member of Zero Balance Society. An accomplished karateka and coach, dedicated to working with young people for over 30 years, leading a successful karate club. It was through his club that the founders of the association first met Sensei Rajeev Sinha more than twenty years ago. Within the association he focuses primarily on organisational and technical matters.',
    senseiHead: 'Sensei Rajeev Sinha, PhD — Honorary Chairman',
    senseiP1: 'Sensei Rajeev Sinha has accepted the Honorary Chairmanship of Zero Balance Society. His presence is a foundational pillar of our association — rooted in more than twenty years of personal guidance, deep spiritual practice and living immersion in the original Indian yogic tradition.',
    senseiP2: 'Sensei Rajeev Sinha is a yogi and teacher of original Indian yoga, in particular Tantra Kriya Yoga. For the founders and members of Zero Balance Society, he has been a long-standing teacher and guide — transmitting not only knowledge, but above all the lived experience of practice, discipline and inner transformation. He is among the first disciples of Gurudev Shri Karauli Shankar Mahadev Ji, and it is through him that a living connection with Gurudev, the ashram and the spiritual lineage from which Zero Balance Society draws its work has opened for us. This lineage flows from the teachings of Shri Radharaman Ji Mishra and, at its deeper roots, reaches back to the legacy of Mahavatar Babaji.',
    senseiP3: 'For European students, Sensei Rajeev Sinha serves as a bridge between the authentic Indian spiritual tradition and the contemporary Western world. Through his guidance, our work is not merely a cultural or educational project — it is rooted in a living tradition transmitted personally, through practice and direct experience. Through his Wisdom of India video lesson series, he makes the depth of Indian philosophy, yoga and spiritual practice accessible, practical and naturally applicable to the contemporary European seeker. His role in Zero Balance Society is therefore not merely honorary, but profoundly defining: he helps maintain the direction, depth and fidelity to the tradition on which the association stands.',
    senseiEmail: 'senseirajeev@icloud.com',
    foundersAlt: 'Founding members of Zero Balance Society at the ashram in Karauli',
    s4Head: 'Registered Office',
    s4p1: <>Zero Balance Society z.s. is registered in the Czech Republic as a
      registered non-profit association under Act No. 89/2012 Coll., the Civil Code.<br />
      Registered office: <strong>Krakovany 352, 281 27 Krakovany, Czech Republic.</strong><br />
      Reg. No. (IČO): <strong>29775060</strong> · File No.: <strong>L 82293</strong>,
      Municipal Court in Prague.</>,
    s4p2: 'The association is established for an indefinite period and may operate in the Czech Republic and abroad.',
    philLink: 'Explore our Philosophy →',
    pdfLink: 'Download PDF — About Zero Balance Society',
  },
  cs: {
    label: 'O nás',
    titleLine1: 'Spolek.',
    titleLine2: 'Živá tradice.',
    introHead: 'Zero Balance Society',
    introP1: 'Zero Balance Society (z.s.) je registrovaný český neziskový spolek věnovaný zachování a šíření duchovních, kulturních a meditativních tradic Indie — zakořeněných ve védské, jógické a tantrické linii Shri Karauli Shankar Mahadev Ji.',
    introP2: 'Naše práce stojí na třech pilířích: Kontemplace, Dialog a Komunita. Pořádáme meditační setkání, skupinové cesty do Indie, studijní večery a kulturní akce — otevřené všem upřímným hledačům.',
    janHead: 'Jan Kočandrle — Předseda spolku',
    janP1: 'Jan Kočandrle je předsedou Zero Balance Society a jedním z jeho zakladatelů. Spolek vznikl z přání a s požehnáním Gurudeva Shri Karauli Shankar Mahadev Ji – u jeho zrodu stál Sensei Rajeev Sinha, jehož role byla klíčová.',
    janP2: 'Jan Kočandrle v rámci Zero Balance Society pomáhá naplňovat poslání spolku: zachovávat, podporovat a předávat živé duchovní, kulturní a meditativní dědictví Indie, zakořeněné v Gurudevově linii.',
    janP3: 'Pod jeho vedením spolek rozvíjí meditační setkání, studijní večery, kulturní aktivity a skupinové cesty do Indie — vytváří prostor, kde mohou starobylé duchovní tradice zůstat živé, smysluplné a přístupné současným hledačům v České republice i za jejími hranicemi.',
    janEmail: 'jan@zero-balance.org',
    gurudevHead: 'Gurudev — Shri Karauli Shankar Mahadev Ji',
    gurudevP1: 'Gurudev Shri Karauli Shankar Mahadev Ji je duchovním srdcem naší linie. Jako Mahāmaṇḍalēśvar Shri Panchayati Akhada Naya Udasin Nirvan zastává nejvyšší duchovní hodnost v této tradici.',
    gurudevP2: 'Jeho učení vychází z Tantra Kriya Jógy – přímé cesty založené na vlastní zkušenosti, vedoucí k vnitřní proměně, oddanosti a seberealizaci. Přítomnost a milost Gurudéva jsou zdrojem, z něhož čerpají inspiraci všechny aktivity Zero Balance Society.',
    gurudevP3: 'Připravujeme výjimečnou návštěvu Gurudeva v České republice v roce 2027.',
    jiriHead: 'PhDr. Jiří Kočandrle — Místopředseda spolku',
    jiriP1: 'Místopředseda Zero Balance Society. Věnuje se komunikaci, vztahům s veřejností a rozvoji kulturní mise spolku. Podílí se na předávání jogínské praxe a podpoře studia indických duchovních tradic.',
    jiriEmail: 'jiri@zero-balance.org',
    frantaHead: 'Ing. František Filouš — Místopředseda spolku',
    frantaP1: 'Místopředseda spolku. Věnuje se legislativním a technickým záležitostem a podílí se na praktickém fungování Zero Balance Society.',
    pavlinaHead: 'Pavlína Muchová — Spoluzakládající členka',
    pavlinaP1: 'Spoluzakládající členka Zero Balance Society. Do činnosti spolku přináší cit pro krásu, tvořivost a výtvarné vnímání; věnuje se malbě a podporuje kulturní a umělecký rozměr našich aktivit.',
    pavelHead: 'Pavel Znamenáček — Spoluzakládající člen',
    pavelP1: 'Spoluzakládající člen Zero Balance Society. Vynikající karatista a trenér, který se více než 30 let věnuje práci s mládeží a vede úspěšný oddíl karate. Právě díky jeho oddílu se zakladatelé spolku před více než 20 lety poprvé setkali se Senseiem Rajeevem Sinhou. Ve spolku se podílí především na organizačních a technických záležitostech.',
    senseiHead: 'Sensei Rajeev Sinha, PhD — čestný předseda',
    senseiP1: 'Sensei Rajeev Sinha přijal čestné předsednictví Zero Balance Society. Jeho přítomnost je pro náš spolek zásadní oporou – vychází z více než dvaceti let osobního vedení, hluboké duchovní praxe a živého zakotvení v původní indické jógové tradici.',
    senseiP2: 'Sensei Rajeev Sinha je jogín a učitel původní indické jógy, zejména Tantra Kriya Yogy. Pro zakladatele a členy Zero Balance Society je dlouhodobým učitelem a průvodcem, který předává nejen poznání, ale především zkušenost praxe, disciplíny a vnitřní proměny. Patří k prvním žákům Gurudeva Shri Karauli Shankar Mahadev Ji a právě skrze něj se pro nás otevírá živé spojení s Gurudevem, ášramem i duchovní linií, z níž činnost Zero Balance Society vyrůstá. Tato linie se odvíjí od učení Shri Radharaman Ji Mishra a svými hlubšími kořeny sahá k odkazu Mahavatara Babajiho.',
    senseiP3: 'Pro evropské žáky představuje Sensei Rajeev Sinha most mezi autentickou indickou duchovní tradicí a současným západním prostředím. Díky jeho vedení není naše práce pouze kulturním nebo vzdělávacím projektem, ale navazuje na živou tradici, která se předává osobně, skrze praxi a přímou zkušenost. Prostřednictvím série videolekcí Moudrost Indie zpřístupňuje hloubku indické filozofie, jógy a duchovní praxe způsobem, který je srozumitelný, praktický a přirozeně použitelný i pro současného evropského člověka. Jeho role v Zero Balance Society proto není pouze čestná, ale bytostně určující: pomáhá udržovat směr, hloubku a věrnost tradici, na níž spolek stojí.',
    senseiEmail: 'senseirajeev@icloud.com',
    foundersAlt: 'Zakládající členové Zero Balance Society v ášramu v Karauli',
    s4Head: 'Sídlo a registrace',
    s4p1: <>Zero Balance Society z.s. je registrován v České republice jako
      zapsaný spolek podle zákona č. 89/2012 Sb., občanského zákoníku.<br />
      Sídlo spolku: <strong>Krakovany 352, 281 27 Krakovany, Česká republika.</strong><br />
      IČO: <strong>29775060</strong> · Spisová značka: <strong>L 82293</strong> vedená
      u Městského soudu v Praze.</>,
    s4p2: 'Spolek byl založen na dobu neurčitou a může působit v České republice i v zahraničí.',
    philLink: 'Prozkoumejte naši filozofii →',
    pdfLink: 'Stáhnout PDF — O Zero Balance Society',
  },
  hi: {
    label: 'हमारे बारे में',
    titleLine1: 'एक संस्था।',
    titleLine2: 'एक जीवित परंपरा।',
    introHead: 'Zero Balance Society',
    introP1: 'Zero Balance Society (z.s.) एक पंजीकृत चेक गैर-लाभकारी संस्था है जो भारत की आध्यात्मिक, सांस्कृतिक और ध्यान परंपराओं को संरक्षित और साझा करने के लिए समर्पित है।',
    introP2: 'हमारा कार्य तीन स्तंभों पर टिका है: चिंतन, संवाद और समुदाय।',
    janHead: 'Jan Kočandrle — अध्यक्ष',
    janP1: 'Jan Kočandrle Zero Balance Society के अध्यक्ष और संस्थापक सदस्यों में से एक हैं। यह संस्था गुरुदेव श्री काराउली शंकर महादेव जी की इच्छा और आशीर्वाद से स्थापित हुई – इसकी स्थापना में सेंसेई राजीव सिन्हा की भूमिका महत्वपूर्ण रही।',
    janP2: 'Zero Balance Society में, Jan Kočandrle संस्था के मिशन को आगे बढ़ाने में सहायता करते हैं: गुरुदेव की परंपरा में निहित भारत की जीवित आध्यात्मिक, सांस्कृतिक और ध्यान विरासत को संरक्षित, प्रसारित और प्रसारित करना।',
    janP3: 'उनके अध्यक्षता में, संस्था ध्यान सभाओं, अध्ययन संध्याओं, सांस्कृतिक गतिविधियों और भारत की समूह यात्राओं का विकास करती है — एक ऐसा स्थान बनाती है जहाँ प्राचीन आध्यात्मिक परंपराएँ चेक गणराज्य और उसके बाहर के समकालीन साधकों के लिए जीवित, सार्थक और सुलभ रह सकें।',
    janEmail: 'jan@zero-balance.org',
    gurudevHead: 'गुरुदेव — श्री काराउली शंकर महादेव जी',
    gurudevP1: 'गुरुदेव श्री काराउली शंकर महादेव जी हमारी परंपरा के आध्यात्मिक हृदय हैं।',
    gurudevP2: 'उनकी शिक्षाएं तंत्र क्रिया योग में निहित हैं — आत्म-साक्षात्कार का एक प्रत्यक्ष मार्ग।',
    gurudevP3: 'हम 2027 में गुरुदेव की चेक गणराज्य यात्रा की तैयारी कर रहे हैं।',
    jiriHead: 'PhDr. Jiří Kočandrle — उपाध्यक्ष',
    jiriP1: 'Zero Balance Society के उपाध्यक्ष। वे संचार, जनसंपर्क और संस्था की सांस्कृतिक मिशन के विकास पर ध्यान देते हैं, और योगाभ्यास के प्रसार तथा भारतीय आध्यात्मिक परंपराओं के अध्ययन में सहयोग करते हैं।',
    jiriEmail: 'jiri@zero-balance.org',
    frantaHead: 'Ing. František Filouš — उपाध्यक्ष',
    frantaP1: 'संस्था के उपाध्यक्ष। वे विधायी और तकनीकी मामलों को संभालते हैं और Zero Balance Society के व्यावहारिक संचालन में योगदान करते हैं।',
    pavlinaHead: 'Pavlína Muchová — सह-संस्थापक सदस्या',
    pavlinaP1: 'Zero Balance Society की सह-संस्थापक सदस्या। वे संस्था के कार्य में सौंदर्यबोध, रचनात्मकता और कलात्मक दृष्टि लाती हैं; वे एक चित्रकार हैं और हमारी गतिविधियों के सांस्कृतिक एवं कलात्मक आयाम का समर्थन करती हैं।',
    pavelHead: 'Pavel Znamenáček — सह-संस्थापक सदस्य',
    pavelP1: 'Zero Balance Society के सह-संस्थापक सदस्य। एक कुशल कराटे खिलाड़ी और प्रशिक्षक, जो 30 से अधिक वर्षों से युवाओं के साथ कार्य करते हुए एक सफल कराटे क्लब का नेतृत्व करते हैं। उन्हीं के क्लब के माध्यम से संस्था के संस्थापकों की बीस से अधिक वर्ष पहले सेंसेई राजीव सिन्हा से पहली मुलाकात हुई। संस्था में वे मुख्यतः संगठनात्मक और तकनीकी मामलों में योगदान करते हैं।',
    senseiHead: 'सेंसेई राजीव सिन्हा, PhD — मानद अध्यक्ष',
    senseiP1: 'सेंसेई राजीव सिन्हा ने Zero Balance Society का मानद अध्यक्ष पद स्वीकार किया है। हमारी संस्था के लिए उनकी उपस्थिति एक मूलभूत आधार है — जो बीस से अधिक वर्षों के व्यक्तिगत मार्गदर्शन, गहन आध्यात्मिक साधना और मूल भारतीय योग परंपरा में जीवंत निहितता से उपजी है।',
    senseiP2: 'सेंसेई राजीव सिन्हा मूल भारतीय योग, विशेष रूप से तंत्र क्रिया योग के एक योगी और शिक्षक हैं। Zero Balance Society के संस्थापकों और सदस्यों के लिए वे एक दीर्घकालिक शिक्षक और मार्गदर्शक रहे हैं — जो केवल ज्ञान नहीं, बल्कि सबसे बढ़कर साधना, अनुशासन और आंतरिक रूपांतरण का जीवंत अनुभव प्रदान करते हैं। वे गुरुदेव श्री काराउली शंकर महादेव जी के प्रथम शिष्यों में से हैं, और उन्हीं के माध्यम से हमारे लिए गुरुदेव, आश्रम और उस आध्यात्मिक परंपरा से जीवंत संबंध खुला है जिससे Zero Balance Society की गतिविधियाँ उत्पन्न होती हैं। यह परंपरा श्री राधारमण जी मिश्र की शिक्षाओं से प्रवाहित होती है और अपनी गहरी जड़ों में महावतार बाबाजी की विरासत तक पहुँचती है।',
    senseiP3: 'यूरोपीय साधकों के लिए सेंसेई राजीव सिन्हा प्रामाणिक भारतीय आध्यात्मिक परंपरा और समकालीन पश्चिमी जगत के बीच एक सेतु हैं। उनके मार्गदर्शन से हमारा कार्य केवल सांस्कृतिक या शैक्षिक परियोजना नहीं रहता — यह एक जीवंत परंपरा से जुड़ा है जो व्यक्तिगत रूप से, साधना और प्रत्यक्ष अनुभव के माध्यम से प्रवाहित होती है। अपनी वीडियो श्रृंखला भारत की प्रज्ञा के माध्यम से वे भारतीय दर्शन, योग और आध्यात्मिक साधना की गहराई को ऐसे रूप में प्रस्तुत करते हैं जो सुगम, व्यावहारिक और समकालीन यूरोपीय साधक के लिए स्वाभाविक रूप से उपयोगी है। Zero Balance Society में उनकी भूमिका इसलिए केवल सम्मानजनक नहीं, बल्कि मूलभूत रूप से निर्धारक है: वे उस परंपरा की दिशा, गहराई और निष्ठा बनाए रखने में सहायता करते हैं जिस पर संस्था टिकी है।',
    senseiEmail: 'senseirajeev@icloud.com',
    foundersAlt: 'करौली आश्रम में Zero Balance Society के संस्थापक सदस्य',
    s4Head: 'पंजीकृत कार्यालय',
    s4p1: <>Zero Balance Society z.s. चेक गणराज्य में अधिनियम संख्या 89/2012 Sb., नागरिक संहिता के
      तहत एक पंजीकृत अलाभकारी संस्था के रूप में पंजीकृत है।<br />
      पंजीकृत कार्यालय: <strong>Krakovany 352, 281 27 Krakovany, Czech Republic।</strong><br />
      पंजीकरण संख्या (IČO): <strong>29775060</strong> · फ़ाइल संख्या: <strong>L 82293</strong>,
      प्राग नगर न्यायालय।</>,
    s4p2: 'संस्था अनिश्चित काल के लिए स्थापित है और चेक गणराज्य तथा विदेशों में काम कर सकती है।',
    philLink: 'हमारी दर्शन का अन्वेषण करें →',
    pdfLink: 'PDF डाउनलोड करें — Zero Balance Society के बारे में',
  },
  fr: {
    label: 'À propos',
    titleLine1: 'Une Société.',
    titleLine2: 'Une tradition vivante.',
    introHead: 'Zero Balance Society',
    introP1: 'Zero Balance Society (z.s.) est une association tchèque à but non lucratif, enregistrée, qui œuvre à préserver et à partager les traditions spirituelles, culturelles et méditatives de l’Inde — enracinées dans la tradition védique, yogique et tantrique de Shri Karauli Shankar Mahadev Ji.',
    introP2: 'Notre action repose sur trois piliers : Contemplation, Dialogue et Communauté. Nous organisons des rencontres de méditation, des voyages en groupe en Inde, des soirées d’étude et des événements culturels — ouverts à tous ceux qui cherchent avec sincérité.',
    janHead: 'Jan Kočandrle — Président',
    janP1: 'Jan Kočandrle est le président de Zero Balance Society et l’un de ses membres fondateurs. L’association a été créée à la demande et avec la bénédiction de Gurudev Shri Karauli Shankar Mahadev Ji – Sensei Rajeev Sinha a été présent dès sa fondation et son rôle a été déterminant.',
    janP2: 'Au sein de Zero Balance Society, Jan Kočandrle contribue à faire vivre la mission de l’association : préserver, promouvoir et transmettre le patrimoine spirituel, culturel et méditatif vivant de l’Inde, enraciné dans la lignée de Gurudev.',
    janP3: 'Sous sa présidence, la Société développe des rencontres de méditation, des soirées d’étude, des activités culturelles et des voyages en groupe en Inde, créant un espace où les anciennes traditions spirituelles peuvent rester vivantes, porteuses de sens et accessibles aux chercheurs d’aujourd’hui en République tchèque et au-delà.',
    janEmail: 'jan@zero-balance.org',
    gurudevHead: 'Gurudev — Shri Karauli Shankar Mahadev Ji',
    gurudevP1: 'Gurudev Shri Karauli Shankar Mahadev Ji est le cœur spirituel de notre lignée. En tant que Mahāmaṇḍalēśvar de Shri Panchayati Akhada Naya Udasin Nirvan, il détient le rang spirituel le plus élevé au sein de cette tradition.',
    gurudevP2: 'Son enseignement s’enracine dans Tantra Kriya Yoga — une voie directe et expérientielle de transformation intérieure, de dévotion et de réalisation de soi. La présence et la grâce de Gurudev sont la source d’inspiration de toutes les activités de Zero Balance Society.',
    gurudevP3: 'Nous préparons la venue exceptionnelle de Gurudev en République tchèque en 2027.',
    jiriHead: 'PhDr. Jiří Kočandrle — Vice-président',
    jiriP1: 'Vice-président de Zero Balance Society. Il se consacre à la communication, aux relations publiques et au développement de la mission culturelle de l’association, et contribue à la transmission de la pratique yogique et à l’étude des traditions spirituelles indiennes.',
    jiriEmail: 'jiri@zero-balance.org',
    frantaHead: 'Ing. František Filouš — Vice-président',
    frantaP1: 'Vice-président de l’association. Il s’occupe des questions législatives et techniques et contribue au fonctionnement concret de Zero Balance Society.',
    pavlinaHead: 'Pavlína Muchová — Membre cofondatrice',
    pavlinaP1: 'Membre cofondatrice de Zero Balance Society. Elle apporte à l’association un sens de la beauté, de la créativité et de la sensibilité artistique ; peintre, elle contribue à la dimension culturelle et artistique de nos activités.',
    pavelHead: 'Pavel Znamenáček — Membre cofondateur',
    pavelP1: 'Membre cofondateur de Zero Balance Society. Karatéka et entraîneur expérimenté, il travaille auprès des jeunes depuis plus de 30 ans et dirige un club de karaté qui connaît un réel succès. C’est par l’intermédiaire de son club que les fondateurs de l’association ont rencontré Sensei Rajeev Sinha pour la première fois, il y a plus de vingt ans. Au sein de l’association, il se concentre principalement sur les questions organisationnelles et techniques.',
    senseiHead: 'Sensei Rajeev Sinha, PhD — Président d’honneur',
    senseiP1: 'Sensei Rajeev Sinha a accepté la présidence d’honneur de Zero Balance Society. Sa présence constitue l’un des fondements de notre association — enracinée dans plus de vingt années de guidance personnelle, de pratique spirituelle profonde et d’immersion vécue dans la tradition yogique indienne authentique.',
    senseiP2: 'Sensei Rajeev Sinha est un yogi et enseignant du yoga indien traditionnel, notamment de Tantra Kriya Yoga. Pour les fondateurs et les membres de Zero Balance Society, il est depuis de nombreuses années un enseignant et un guide — transmettant non seulement des connaissances, mais avant tout l’expérience vécue de la pratique, de la discipline et de la transformation intérieure. Il compte parmi les premiers disciples de Gurudev Shri Karauli Shankar Mahadev Ji, et c’est par son intermédiaire qu’un lien vivant avec Gurudev, l’ashram et la lignée spirituelle dont Zero Balance Society tire son œuvre s’est ouvert à nous. Cette lignée découle des enseignements de Shri Radharaman Ji Mishra et, dans ses racines les plus profondes, remonte à l’héritage de Mahavatar Babaji.',
    senseiP3: 'Pour les étudiants européens, Sensei Rajeev Sinha fait le lien entre l’authentique tradition spirituelle indienne et le monde occidental contemporain. Grâce à son accompagnement, notre travail n’est pas simplement un projet culturel ou éducatif — il est enraciné dans une tradition vivante, transmise personnellement par la pratique et l’expérience directe. À travers sa série de leçons vidéo Wisdom of India, il rend la profondeur de la philosophie indienne, du yoga et de la pratique spirituelle accessible, concrète et naturellement applicable au chercheur européen contemporain. Son rôle au sein de Zero Balance Society n’est donc pas simplement honorifique, mais profondément structurant : il contribue à préserver l’orientation, la profondeur et la fidélité à la tradition sur lesquelles repose l’association.',
    senseiEmail: 'senseirajeev@icloud.com',
    foundersAlt: 'Membres fondateurs de Zero Balance Society à l’ashram de Karauli',
    s4Head: 'Siège social',
    s4p1: <>Zero Balance Society z.s. est enregistrée en République tchèque en tant qu’association à but non lucratif conformément à la loi n° 89/2012 Rec., le Code civil.<br />
      Siège social : <strong>Krakovany 352, 281 27 Krakovany, Czech Republic.</strong><br />
      N° d’identification (IČO) : <strong>29775060</strong> · Dossier n° : <strong>L 82293</strong>,
      Tribunal municipal de Prague.</>,
    s4p2: 'L’association est constituée pour une durée indéterminée et peut exercer ses activités en République tchèque comme à l’étranger.',
    philLink: 'Découvrir notre philosophie →',
    pdfLink: 'Télécharger le PDF — À propos de Zero Balance Society',
  },
  es: {
    label: 'Sobre nosotros',
    titleLine1: 'Una Sociedad.',
    titleLine2: 'Una tradición viva.',
    introHead: 'Zero Balance Society',
    introP1: 'Zero Balance Society (z.s.) es una asociación checa sin ánimo de lucro, registrada, dedicada a preservar y compartir las tradiciones espirituales, culturales y meditativas de la India — arraigadas en la tradición védica, yóguica y tántrica de Shri Karauli Shankar Mahadev Ji.',
    introP2: 'Nuestro trabajo se apoya en tres pilares: Contemplación, Diálogo y Comunidad. Organizamos encuentros de meditación, viajes en grupo a India, tardes de estudio y actividades culturales — abiertos a todas las personas que buscan con sinceridad.',
    janHead: 'Jan Kočandrle — Presidente',
    janP1: 'Jan Kočandrle es presidente de Zero Balance Society y uno de sus miembros fundadores. La asociación nació por deseo y con la bendición de Gurudev Shri Karauli Shankar Mahadev Ji – Sensei Rajeev Sinha estuvo presente desde su fundación y su papel fue decisivo.',
    janP2: 'En Zero Balance Society, Jan Kočandrle contribuye a mantener viva la misión de la asociación: preservar, promover y transmitir el patrimonio espiritual, cultural y meditativo vivo de la India, arraigado en el linaje de Gurudev.',
    janP3: 'Bajo su presidencia, la Sociedad desarrolla encuentros de meditación, tardes de estudio, actividades culturales y viajes en grupo a India, creando un espacio donde las antiguas tradiciones espirituales puedan seguir vivas, tener sentido y ser accesibles para quienes buscan en la República Checa y más allá.',
    janEmail: 'jan@zero-balance.org',
    gurudevHead: 'Gurudev — Shri Karauli Shankar Mahadev Ji',
    gurudevP1: 'Gurudev Shri Karauli Shankar Mahadev Ji es el corazón espiritual de nuestro linaje. Como Mahāmaṇḍalēśvar de Shri Panchayati Akhada Naya Udasin Nirvan, ostenta el rango espiritual más elevado dentro de esta tradición.',
    gurudevP2: 'Su enseñanza está arraigada en Tantra Kriya Yoga — un camino directo y experiencial de transformación interior, devoción y autorrealización. La presencia y la gracia de Gurudev son la fuente de inspiración de todas las actividades de Zero Balance Society.',
    gurudevP3: 'Estamos preparando la extraordinaria visita de Gurudev a la República Checa en 2027.',
    jiriHead: 'PhDr. Jiří Kočandrle — Vicepresidente',
    jiriP1: 'Vicepresidente de Zero Balance Society. Se centra en la comunicación, las relaciones públicas y el desarrollo de la misión cultural de la asociación, y contribuye a la transmisión de la práctica yóguica y al estudio de las tradiciones espirituales de la India.',
    jiriEmail: 'jiri@zero-balance.org',
    frantaHead: 'Ing. František Filouš — Vicepresidente',
    frantaP1: 'Vicepresidente de la asociación. Se ocupa de los asuntos legislativos y técnicos y contribuye al funcionamiento práctico de Zero Balance Society.',
    pavlinaHead: 'Pavlína Muchová — Miembro cofundadora',
    pavlinaP1: 'Miembro cofundadora de Zero Balance Society. Aporta a la asociación sensibilidad hacia la belleza, la creatividad y el arte; es pintora y contribuye a la dimensión cultural y artística de nuestras actividades.',
    pavelHead: 'Pavel Znamenáček — Miembro cofundador',
    pavelP1: 'Miembro cofundador de Zero Balance Society. Karateka y entrenador experimentado, lleva más de 30 años trabajando con jóvenes y dirige un exitoso club de kárate. Fue a través de su club como los fundadores de la asociación conocieron por primera vez a Sensei Rajeev Sinha hace más de veinte años. Dentro de la asociación se ocupa principalmente de cuestiones organizativas y técnicas.',
    senseiHead: 'Sensei Rajeev Sinha, PhD — Presidente de Honor',
    senseiP1: 'Sensei Rajeev Sinha ha aceptado la Presidencia de Honor de Zero Balance Society. Su presencia es uno de los pilares fundamentales de nuestra asociación — arraigada en más de veinte años de orientación personal, profunda práctica espiritual e inmersión directa en la auténtica tradición yóguica de la India.',
    senseiP2: 'Sensei Rajeev Sinha es yogui y maestro del yoga tradicional de la India, en particular de Tantra Kriya Yoga. Para los fundadores y miembros de Zero Balance Society, ha sido durante muchos años maestro y guía — transmitiendo no solo conocimiento, sino sobre todo la experiencia vivida de la práctica, la disciplina y la transformación interior. Es uno de los primeros discípulos de Gurudev Shri Karauli Shankar Mahadev Ji, y a través de él se ha abierto para nosotros una conexión viva con Gurudev, el ashram y el linaje espiritual del que Zero Balance Society toma su inspiración y su trabajo. Este linaje procede de las enseñanzas de Shri Radharaman Ji Mishra y, en sus raíces más profundas, se remonta al legado de Mahavatar Babaji.',
    senseiP3: 'Para los estudiantes europeos, Sensei Rajeev Sinha sirve de puente entre la auténtica tradición espiritual india y el mundo occidental contemporáneo. Gracias a su guía, nuestro trabajo no es simplemente un proyecto cultural o educativo — está arraigado en una tradición viva, transmitida personalmente a través de la práctica y la experiencia directa. A través de su serie de lecciones en vídeo Wisdom of India, hace accesible la profundidad de la filosofía india, el yoga y la práctica espiritual de una manera práctica y natural para el buscador europeo contemporáneo. Por ello, su papel en Zero Balance Society no es meramente honorífico, sino profundamente definitorio: ayuda a mantener la dirección, la profundidad y la fidelidad a la tradición sobre las que se sostiene la asociación.',
    senseiEmail: 'senseirajeev@icloud.com',
    foundersAlt: 'Miembros fundadores de Zero Balance Society en el ashram de Karauli',
    s4Head: 'Domicilio social',
    s4p1: <>Zero Balance Society z.s. está registrada en la República Checa como asociación sin ánimo de lucro de conformidad con la Ley n.º 89/2012 Coll., Código Civil.<br />
      Domicilio social: <strong>Krakovany 352, 281 27 Krakovany, Czech Republic.</strong><br />
      N.º de identificación (IČO): <strong>29775060</strong> · Expediente n.º: <strong>L 82293</strong>,
      Tribunal Municipal de Praga.</>,
    s4p2: 'La asociación está constituida por tiempo indefinido y puede desarrollar sus actividades tanto en la República Checa como en el extranjero.',
    philLink: 'Descubre nuestra filosofía →',
    pdfLink: 'Descargar PDF — Sobre Zero Balance Society',
  },
  de: {
    label: 'Über uns',
    titleLine1: 'Eine Gesellschaft.',
    titleLine2: 'Eine lebendige Tradition.',
    introHead: 'Zero Balance Society',
    introP1: 'Zero Balance Society (z.s.) ist ein eingetragener gemeinnütziger Verein in der Tschechischen Republik, der sich der Bewahrung und Weitergabe der spirituellen, kulturellen und meditativen Traditionen Indiens widmet — verwurzelt in der vedischen, yogischen und tantrischen Tradition von Shri Karauli Shankar Mahadev Ji.',
    introP2: 'Unsere Arbeit ruht auf drei Säulen: Kontemplation, Dialog und Gemeinschaft. Wir organisieren Meditationstreffen, Gruppenreisen nach Indien, Studienabende und kulturelle Veranstaltungen — offen für alle, die aufrichtig suchen.',
    janHead: 'Jan Kočandrle — Vorsitzender',
    janP1: 'Jan Kočandrle ist Vorsitzender von Zero Balance Society und eines ihrer Gründungsmitglieder. Der Verein wurde auf Wunsch und mit dem Segen von Gurudev Shri Karauli Shankar Mahadev Ji gegründet – Sensei Rajeev Sinha war von Anfang an dabei und spielte bei der Gründung eine entscheidende Rolle.',
    janP2: 'Bei Zero Balance Society trägt Jan Kočandrle dazu bei, die Mission des Vereins weiterzuführen: das lebendige spirituelle, kulturelle und meditative Erbe Indiens zu bewahren, zu fördern und weiterzugeben, verwurzelt in der Linie von Gurudev.',
    janP3: 'Unter seiner Leitung entwickelt die Gesellschaft Meditationstreffen, Studienabende, kulturelle Aktivitäten und Gruppenreisen nach Indien und schafft einen Raum, in dem alte spirituelle Traditionen lebendig, bedeutungsvoll und für Menschen auf ihrem Weg in der Tschechischen Republik und darüber hinaus zugänglich bleiben können.',
    janEmail: 'jan@zero-balance.org',
    gurudevHead: 'Gurudev — Shri Karauli Shankar Mahadev Ji',
    gurudevP1: 'Gurudev Shri Karauli Shankar Mahadev Ji ist das spirituelle Herz unserer Linie. Als Mahāmaṇḍalēśvar von Shri Panchayati Akhada Naya Udasin Nirvan trägt er den höchsten spirituellen Rang innerhalb dieser Tradition.',
    gurudevP2: 'Seine Lehre wurzelt in Tantra Kriya Yoga — einem direkten, erfahrungsbasierten Weg innerer Transformation, Hingabe und Selbsterkenntnis. Die Gegenwart und Gnade von Gurudev sind die Quelle, aus der alle Aktivitäten von Zero Balance Society ihre Inspiration schöpfen.',
    gurudevP3: 'Wir bereiten den außergewöhnlichen Besuch von Gurudev in der Tschechischen Republik im Jahr 2027 vor.',
    jiriHead: 'PhDr. Jiří Kočandrle — Stellvertretender Vorsitzender',
    jiriP1: 'Stellvertretender Vorsitzender von Zero Balance Society. Er widmet sich der Kommunikation, der Öffentlichkeitsarbeit und der Weiterentwicklung der kulturellen Mission des Vereins und trägt zur Weitergabe yogischer Praxis und zum Studium indischer spiritueller Traditionen bei.',
    jiriEmail: 'jiri@zero-balance.org',
    frantaHead: 'Ing. František Filouš — Stellvertretender Vorsitzender',
    frantaP1: 'Stellvertretender Vorsitzender des Vereins. Er kümmert sich um rechtliche und technische Fragen und trägt zum praktischen Funktionieren von Zero Balance Society bei.',
    pavlinaHead: 'Pavlína Muchová — Mitgründerin',
    pavlinaP1: 'Mitgründerin von Zero Balance Society. Sie bringt ein Gespür für Schönheit, Kreativität und künstlerische Ausdruckskraft in die Arbeit des Vereins ein; als Malerin unterstützt sie die kulturelle und künstlerische Dimension unserer Aktivitäten.',
    pavelHead: 'Pavel Znamenáček — Mitgründer',
    pavelP1: 'Mitgründer von Zero Balance Society. Als erfahrener Karateka und Trainer arbeitet er seit mehr als 30 Jahren mit jungen Menschen und leitet einen erfolgreichen Karateclub. Über seinen Club lernten die Gründer des Vereins vor mehr als zwanzig Jahren erstmals Sensei Rajeev Sinha kennen. Im Verein konzentriert er sich vor allem auf organisatorische und technische Fragen.',
    senseiHead: 'Sensei Rajeev Sinha, PhD — Ehrenvorsitzender',
    senseiP1: 'Sensei Rajeev Sinha hat das Ehrenamt des Vorsitzenden von Zero Balance Society angenommen. Seine Präsenz ist ein grundlegender Pfeiler unseres Vereins — getragen von mehr als zwanzig Jahren persönlicher Begleitung, tiefer spiritueller Praxis und gelebter Verbindung mit der ursprünglichen indischen Yogatradition.',
    senseiP2: 'Sensei Rajeev Sinha ist Yogi und Lehrer des traditionellen indischen Yoga, insbesondere von Tantra Kriya Yoga. Für die Gründer und Mitglieder von Zero Balance Society ist er seit vielen Jahren Lehrer und Wegbegleiter — er vermittelt nicht nur Wissen, sondern vor allem die gelebte Erfahrung von Praxis, Disziplin und innerer Transformation. Er gehört zu den ersten Schülern von Gurudev Shri Karauli Shankar Mahadev Ji, und durch ihn hat sich für uns eine lebendige Verbindung zu Gurudev, zum ashram und zu der spirituellen Linie geöffnet, aus der Zero Balance Society ihre Arbeit schöpft. Diese Linie geht aus den Lehren von Shri Radharaman Ji Mishra hervor und reicht in ihren tieferen Wurzeln bis zum Vermächtnis von Mahavatar Babaji zurück.',
    senseiP3: 'Für europäische Schüler ist Sensei Rajeev Sinha eine Brücke zwischen der authentischen indischen spirituellen Tradition und der heutigen westlichen Welt. Durch seine Begleitung ist unsere Arbeit nicht lediglich ein kulturelles oder Bildungsprojekt — sie wurzelt in einer lebendigen Tradition, die persönlich durch Praxis und direkte Erfahrung weitergegeben wird. In seiner Videoreihe Wisdom of India macht er die Tiefe der indischen Philosophie, des Yoga und der spirituellen Praxis für den heutigen europäischen Suchenden zugänglich, praktisch und unmittelbar anwendbar. Seine Rolle bei Zero Balance Society ist daher nicht nur ehrenamtlich oder repräsentativ, sondern prägt den Verein wesentlich: Er hilft, die Ausrichtung, Tiefe und Treue zu der Tradition zu bewahren, auf der der Verein steht.',
    senseiEmail: 'senseirajeev@icloud.com',
    foundersAlt: 'Gründungsmitglieder von Zero Balance Society im ashram in Karauli',
    s4Head: 'Sitz des Vereins',
    s4p1: <>Zero Balance Society z.s. ist in der Tschechischen Republik als gemeinnütziger Verein gemäß Gesetz Nr. 89/2012 Slg., Bürgerliches Gesetzbuch, eingetragen.<br />
      Sitz des Vereins: <strong>Krakovany 352, 281 27 Krakovany, Czech Republic.</strong><br />
      Identifikationsnummer (IČO): <strong>29775060</strong> · Aktenzeichen: <strong>L 82293</strong>,
      Stadtgericht Prag.</>,
    s4p2: 'Der Verein ist auf unbestimmte Zeit gegründet und kann seine Tätigkeit sowohl in der Tschechischen Republik als auch im Ausland ausüben.',
    philLink: 'Unsere Philosophie entdecken →',
    pdfLink: 'PDF herunterladen — Über Zero Balance Society',
  },
} as const

export default function AboutContent() {
  const { lang } = useLang()
  const C = lang === 'hi' ? CONTENT.hi : lang === 'cs' ? CONTENT.cs
    : lang === 'fr' ? CONTENT.fr : lang === 'es' ? CONTENT.es : lang === 'de' ? CONTENT.de
    : CONTENT.en

  return (
    <>
      <Navbar translucent />
      <main className={styles.page}>

        <div className={styles.hero}>
          <div className={`${styles.heroBg} ${styles.heroBgFigureRight}`} style={{ backgroundImage: 'url(/images/aboutus4.jpg)', transform: 'none' }} />
          <div className={styles.heroOverlay} />
          <BackLink />
          <div className={styles.heroContent}>
            <p className={styles.heroLabel}>{C.label}</p>
            <h1 className={styles.heroTitle}>
              {C.titleLine1}<br /><em>{C.titleLine2}</em>
            </h1>
          </div>
        </div>

        <article className={styles.article}>

          <section className={styles.section}>
            <h2 className={styles.sectionHead}>{C.introHead}</h2>
            <p>{C.introP1}</p>
            <p>{C.introP2}</p>
          </section>

          <section className={`${styles.section} ${styles.personFloat}`}>
            <div className={styles.personImg}>
              <Image src="/images/Gurudev.jpg" alt="Gurudev Shri Karauli Shankar Mahadev Ji" fill sizes="(min-width: 700px) 220px, 100vw" style={{ objectPosition: '10% 15%' }} />
            </div>
            <h2 className={styles.sectionHead}>{C.gurudevHead}</h2>
            <p>{C.gurudevP1}</p>
            <p>{C.gurudevP2}</p>
            {/* věta o návštěvě 2027 — viz lib/gurudevVisit.ts */}
            {GURUDEV_VISIT_ANNOUNCED && <p>{C.gurudevP3}</p>}
          </section>

          <section className={`${styles.section} ${styles.personFloat} ${styles.personFloatReverse}`}>
            <div className={styles.personImg}>
              <Image src="/images/Sensei4.jpg" alt="Sensei Rajeev Sinha, PhD" fill sizes="(min-width: 700px) 220px, 100vw" style={{ objectPosition: 'center 15%' }} />
            </div>
            <h2 className={styles.sectionHead}>{C.senseiHead}</h2>
            <p>{C.senseiP1}</p>
            <p>{C.senseiP2}</p>
            <p>{C.senseiP3}</p>
            <a href={`mailto:${C.senseiEmail}`} className={styles.personEmail}>{C.senseiEmail}</a>
          </section>

          <section className={`${styles.section} ${styles.personFloat}`}>
            <div className={styles.personImg}>
              <Image src="/images/Jan_ashram.jpg" alt="Jan Kočandrle" fill sizes="(min-width: 700px) 220px, 100vw" style={{ objectPosition: 'center 20%' }} />
            </div>
            <h2 className={styles.sectionHead}>{C.janHead}</h2>
            <p>{C.janP1}</p>
            <p>{C.janP2}</p>
            {C.janP3 && <p>{C.janP3}</p>}
            <a href={`mailto:${C.janEmail}`} className={styles.personEmail}>{C.janEmail}</a>
          </section>

          <section className={`${styles.section} ${styles.personFloat} ${styles.personFloatReverse}`}>
            <div className={styles.personImg}>
              <Image src="/images/Jirka_ashram.jpg" alt="PhDr. Jiří Kočandrle" fill sizes="(min-width: 700px) 220px, 100vw" style={{ objectPosition: 'center 20%' }} />
            </div>
            <h2 className={styles.sectionHead}>{C.jiriHead}</h2>
            <p>{C.jiriP1}</p>
            <a href={`mailto:${C.jiriEmail}`} className={styles.personEmail}>{C.jiriEmail}</a>
          </section>

          <section className={`${styles.section} ${styles.personFloat}`}>
            <div className={styles.personImg}>
              <Image src="/images/Franta_ashram.jpg" alt="Ing. František Filouš" fill sizes="(min-width: 700px) 220px, 100vw" style={{ objectPosition: 'center 20%' }} />
            </div>
            <h2 className={styles.sectionHead}>{C.frantaHead}</h2>
            <p>{C.frantaP1}</p>
          </section>

          <section className={`${styles.section} ${styles.personFloat} ${styles.personFloatReverse}`}>
            <div className={styles.personImg}>
              <Image src="/images/Pavlina_ashram.jpg" alt="Pavlína Muchová" fill sizes="(min-width: 700px) 220px, 100vw" style={{ objectPosition: 'center 20%' }} />
            </div>
            <h2 className={styles.sectionHead}>{C.pavlinaHead}</h2>
            <p>{C.pavlinaP1}</p>
          </section>

          <section className={`${styles.section} ${styles.personFloat}`}>
            <div className={styles.personImg}>
              <Image src="/images/Pavel_ashram.jpg" alt="Pavel Znamenáček" fill sizes="(min-width: 700px) 220px, 100vw" style={{ objectPosition: 'center 20%' }} />
            </div>
            <h2 className={styles.sectionHead}>{C.pavelHead}</h2>
            <p>{C.pavelP1}</p>
          </section>

          <section className={`${styles.section} ${styles.personFloat} ${styles.personFloatReverse}`}>
            <div className={`${styles.personImg} ${styles.groupImg}`}>
              <Image
                src="/images/Zakladatele_ashram.jpg"
                alt={C.foundersAlt}
                fill
                sizes="(min-width: 700px) 300px, 100vw"
                style={{ objectPosition: 'center 8%' }}
              />
            </div>
            <h2 className={styles.sectionHead}>{C.s4Head}</h2>
            <p>{C.s4p1}</p>
            <p>{C.s4p2}</p>
          </section>

          <section className={styles.section} style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'flex-start' }}>
            <Link href="/lineage" className={styles.subpageCtaLink}>{C.philLink}</Link>
            <a href={`/Zero Balance Society (${lang === 'en' ? 'eng' : lang}).pdf`} target="_blank" rel="noopener noreferrer" className={styles.subpageCtaLink} style={{ opacity: 0.7 }}>{C.pdfLink}</a>
          </section>

        </article>
      </main>
      <Footer />
    </>
  )
}
