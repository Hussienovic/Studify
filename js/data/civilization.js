import { q } from './util.js';
export default {
  id: 'civilization', title: 'Civilization', full: 'British Civilization', semester: 1,
  lessons: [
    { id: 'uk', title: 'The UK, Britain and Ireland', points: [
      'Ireland is Northern Ireland plus the Republic of Ireland (capitals Belfast and Dublin).',
      'Great Britain is England, Scotland and Wales (capitals London, Edinburgh and Cardiff).',
      'The UK is Great Britain plus Northern Ireland. The Republic of Ireland is a separate country and is in the EU. The UK voted to leave the EU on 23 June 2016.',
      'The UK lost its place as top power after WW2. The Blitz (German bombing of London, 1940–1941) and the American Marshall Plan of 1948 helped shift power to the USA and the Soviet Union.'] },
    { id: 'celts', title: 'The Celts', points: [
      'They occupied Britain from about 700 BC to 43 AD and came from Central Europe and southern Russia.',
      'They came for the mild climate, fertile land and transport. The three main tribes: the Gauls (modern France), the Britons, and the Gaelic (Scotland, Ireland, the Isle of Man).',
      'Their society was tribal, not hierarchical: a chief, a council of elders and the common people. Druids were high-ranking religious and political figures.',
      'They were pagans with a rich oral tradition, and skilled at iron work: farm tools, weapons and their own iron currency.'] },
    { id: 'romans', title: 'The Romans (43–430 AD)', points: [
      'Julius Caesar failed in 55 BC and again in 54 BC. Claudius succeeded in 43 AD, but it was a hard fight.',
      'The main reason to invade: the Celts of Britain had helped the Celts of Gaul with food and shelter. Others: resources, trade routes, more territory.',
      'The Celts lost because they were disunited, had weaker military technology and tactics, and Rome used client tribes to divide and rule.',
      'Rome brought roads, towns, a currency, Roman law and Hadrian’s Wall. The Romans left because raids on Rome forced them to defend their homeland.'] },
    { id: 'saxons', title: 'The Anglo-Saxons (430–853)', points: [
      'Angles, Jutes and Saxons came from Denmark, Germany and the Netherlands, looking for mild climate and fertile land as Rome declined.',
      'The Romano-Britons were left defenceless. Many were enslaved; others fled west to Wealas, “the land of the foreigners”, now Wales.',
      'England split into kingdoms, mainly Northumbria, Mercia and Wessex. Land was divided into shires, each under a shire-reeve (the later sheriff).',
      'The witan was the king’s council. Villages worked an open-field system. Days of the week were named after Germanic gods.'] },
    { id: 'vikings', title: 'The Vikings (853–1040)', points: [
      'Sailors and raiders, mostly Danish. They first raided coasts and monasteries, then invaded in 865 because the Anglo-Saxons were disunited.',
      'Alfred the Great of Wessex won a decisive battle in 878, retook London in 886, built fortified burghs, and agreed a treaty leaving the north and east to the Vikings.',
      'Athelstan won at Brunanburh and became the first king to rule Britain, in 937.',
      'Ethelred II paid the Danegeld, money for the Vikings to stay away. It worked, but villagers were taxed hard and it also paid for Danish troops.',
      'Cnut became king after agreeing terms with the witan, and died in 1035. Edward the Confessor, who had no children, came next.'] },
    { id: 'normans', title: 'The Normans and feudalism', points: [
      'The Normans were descendants of Vikings who settled in northern France. By 1066 they spoke French and were Christian.',
      'Edward had no heir. Three men claimed the throne: Harold Godwinson, William of Normandy and Harald Hardrada, king of Norway.',
      'In 1066 Harold beat Hardrada in the north at Stamford Bridge, then lost to William in the south and was killed. William was crowned on Christmas Day 1066 in Westminster Abbey.',
      'William brought feudalism: the king owned the land and gave it to barons, who gave it to knights, who gave it to villeins. Every man had a lord and every lord had land. Loyalty was sworn through homage.',
      'In 1086 he had England surveyed to learn who owned what and how much he could tax. People called the result the Domesday Book.'] }
  ],
  questions: [
    q('civ-uk-1', 'uk', 'Which countries make up Great Britain?', 'England, Scotland and Wales', ['England, Scotland, Wales and Northern Ireland', 'England and Wales only', 'England, Wales and the Republic of Ireland']),
    q('civ-uk-2', 'uk', 'What is the capital of Northern Ireland?', 'Belfast', ['Dublin', 'Cardiff', 'Edinburgh']),
    q('civ-uk-3', 'uk', 'What is the German bombing campaign on London in 1940–1941 called?', 'The Blitz', ['The Marshall Plan', 'The Domesday Book', 'The Danegeld']),
    q('civ-celts-1', 'celts', 'Which Celtic group lived in modern-day France?', 'The Gauls', ['The Britons', 'The Gaelic', 'The Druids']),
    q('civ-celts-2', 'celts', 'What were the Druids?', 'High-ranking religious and political figures', ['Roman governors', 'Viking raiders', 'Anglo-Saxon kings']),
    q('civ-rom-1', 'romans', 'Who led the Roman invasion that finally succeeded in 43 AD?', 'Claudius', ['Julius Caesar', 'Alfred the Great', 'William of Normandy']),
    q('civ-rom-2', 'romans', 'How did “divide and rule” weaken the Celts?', 'Rome turned client tribes against other Celtic groups', ['Rome split Britain into three kingdoms', 'Rome paid the Celts to leave', 'Rome banned Celtic trade']),
    q('civ-rom-3', 'romans', 'What was the most significant reason the Romans left Britain?', 'Raids on Rome forced them to defend their homeland', ['The Celts defeated them in battle', 'The climate was too harsh', 'Christianity replaced their gods']),
    q('civ-sax-1', 'saxons', 'What was a shire?', 'A county, overseen by a shire-reeve', ['A fortified town', 'A royal council', 'A strip of open-field land']),
    q('civ-sax-2', 'saxons', 'What was the witan?', 'The king’s council', ['A Viking fleet', 'A tax on villagers', 'A type of fortress']),
    q('civ-vik-1', 'vikings', 'What was the Danegeld?', 'Money paid to the Vikings to keep them away', ['A treaty dividing England', 'A fortress built by Alfred', 'A tax paid to Rome']),
    q('civ-vik-2', 'vikings', 'Which king built fortified settlements called burghs?', 'Alfred the Great', ['Cnut', 'Athelstan', 'Edward the Confessor']),
    q('civ-nor-1', 'normans', 'Who was crowned king on Christmas Day 1066?', 'William of Normandy', ['Harold Godwinson', 'Harald Hardrada', 'Edward the Confessor']),
    q('civ-nor-2', 'normans', 'In feudalism, which order runs from the top down?', 'King, barons, knights, villeins', ['King, knights, barons, villeins', 'Barons, king, villeins, knights', 'King, villeins, knights, barons']),
    q('civ-nor-3', 'normans', 'What was the Domesday Book?', 'A survey of who owned what land, used for taxing', ['A list of Norman laws', 'A record of Viking raids', 'A church register'])
  ]
};
