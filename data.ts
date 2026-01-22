
import { StudySection } from './types';

// ==========================================
// UNIT 1: Period 1 (1491-1607)
// ==========================================
export const unit1Data: StudySection[] = [
  {
    id: "1.2",
    title: "1.2 Native American Societies Before European Contact",
    bulletPoints: [
      "Diverse populations adapted to environments. <concept>Pueblo</concept> in the Southwest used irrigation for <concept>maize</concept>.",
      "Great Basin/Plains tribes like the <concept>Lakota</concept> were mobile <concept>hunter-gatherers</concept> relying on **bison**.",
      "Mississippian societies like <concept>Cahokia</concept> built permanent settlements with stratified societies and extensive <concept>trade networks</concept>."
    ],
    keyTerms: [
      { en: "Cahokia", zh: "卡霍基亚", definition: "Major Mississippian city near St. Louis known for large earthen mounds and trade. (圣路易斯附近的密西西比文化中心，以巨大的土冢和贸易闻名。)" },
      { en: "Maize Cultivation", zh: "玉米种植", definition: "Corn agriculture supporting settled populations and economic development. (玉米农业支持了定居人口和经济发展。)" },
      { en: "Pueblo", zh: "普韦布洛", definition: "Southwest societies using irrigation to farm maize in adobe settlements. (西南地区的社会，利用灌溉系统在土坯定居点种植玉米。)" },
      { en: "Lakota", zh: "拉科塔", definition: "Plains tribe adopting horses for nomadic bison hunting. (大平原部落，采用马匹进行游牧式的野牛狩猎。)" },
      { en: "Trade Networks", zh: "贸易网络", definition: "Exchange routes moving goods like copper across the continent. (跨越大陆运输铜等商品的交换路线。)" },
      { en: "Hunter-Gatherers", zh: "狩猎采集者", definition: "Nomadic lifestyle based on foraging and hunting without agriculture. (没有农业，依靠觅食和狩猎的游牧生活方式。)" }
    ],
    examNote: "Focus on how geography dictated social structure (settled vs. nomadic).",
    practiceQuestions: [
      {
        id: "10",
        source: {
          text: "“[Before European contact] Cahokia [in present-day Missouri] and such other major centers... were home to highly stratified societies... [This] Indian country was decentralized and diverse, but not disconnected... Routes of trade and communication... crisscrossed the continent.”\nDaniel K. Richter, historian, Facing East from Indian Country, 2001",
          label: "Richter on Cahokia"
        },
        question: "10. Which of the following most supported the development of the commerce described in the third paragraph?",
        options: [
          "(A) Maize cultivation spread northward from Mexico.",
          "(B) Native Americans constructed extensive road networks.",
          "(C) Native Americans in the Northeast of North America formed extensive empires.",
          "(D) Metal tools became valuable objects in Native American religions."
        ],
        answer: "A",
        explanation: "Maize cultivation allowed for surplus and settled societies which facilitate trade."
      },
      {
        id: "11",
        question: "11. Which of the following best characterizes the process described in the first paragraph of the excerpt?",
        options: [
          "(A) Native American agriculture encouraged the growth of socially diversified urban areas.",
          "(B) An arid climate led Native Americans to construct irrigation projects in the Mississippi River valley.",
          "(C) The climate in North America discouraged the development of large settlements.",
          "(D) Military power helped Native American hunters and gathers to conquer expansive cities."
        ],
        answer: "A",
        explanation: "The excerpt describes 'highly stratified societies' and 'urban centers' supported by agriculture."
      },
      {
        id: "12",
        question: "12. Which of the following best describes the economic system that supported the Native American villages discussed in the second paragraph of the excerpt?",
        options: [
          "(A) Seminomadic hunting",
          "(B) Settled subsistence farming",
          "(C) Trade and manufacturing of luxury goods",
          "(D) Migration and colonization of new territories"
        ],
        answer: "B",
        explanation: "Villages of 500-2000 people imply settled subsistence farming."
      }
    ]
  },
  {
    id: "1.3",
    title: "1.3 European Exploration in the Americas",
    bulletPoints: [
      "Driven by <concept>Gold, God, and Glory</concept>.",
      "New technology (<concept>Caravel</concept>, <concept>Sextant</concept>) facilitated travel.",
      "Competition among European nations (Spain, Portugal, France, England)."
    ],
    keyTerms: [
      { en: "Gold, God, and Glory", zh: "黄金、上帝与荣耀", definition: "Three primary motivations for exploration: wealth, religion, and status. (探险的三个主要动机：财富、宗教和地位。)" },
      { en: "Caravel", zh: "卡拉维尔帆船", definition: "Ship with triangular sails enabling windward trans-Atlantic travel. (带有三角帆的船只，能够逆风进行跨大西洋航行。)" },
      { en: "Sextant", zh: "六分仪", definition: "Instrument for determining latitude, allowing precise ocean navigation. (用于确定纬度的仪器，允许精确的海洋导航。)" },
      { en: "Christopher Columbus", zh: "哥伦布", definition: "Explorer whose 1492 voyage initiated permanent European contact. (1492年的航行开启了欧洲与美洲的永久接触。)" }
    ],
    examNote: "Understand the causes of exploration: technological, economic, and religious.",
    practiceQuestions: [] 
  },
  {
    id: "1.4",
    title: "1.4 Columbian Exchange, Spanish Exploration, and Conquest",
    bulletPoints: [
      "The <concept>Columbian Exchange</concept> transferred crops, animals, and <concept>Smallpox</concept> between hemispheres.",
      "European population growth was fueled by new crops like **potatoes** and <concept>Maize</concept>.",
      "The Spanish established the <concept>Encomienda System</concept> to extract labor for **mining** and **agriculture**."
    ],
    keyTerms: [
      { en: "Columbian Exchange", zh: "哥伦布大交换", definition: "Biological transfer of plants, animals, and diseases between hemispheres. (半球之间植物、动物和疾病的生物转移。)" },
      { en: "Smallpox", zh: "天花", definition: "Disease that decimated Native populations, facilitating European conquest. (导致原住民人口大量减少并促进欧洲征服的疾病。)" },
      { en: "Encomienda System", zh: "监护征赋制", definition: "Spanish system granting colonists right to extract Native labor. (西班牙授予殖民者榨取原住民劳动力权利的制度。)" },
      { en: "Maize", zh: "玉米", definition: "New World crop that fueled European and African population growth. (推动欧洲和非洲人口增长的新大陆作物。)" }
    ],
    examNote: "Connect the Columbian Exchange to demographic shifts (Native collapse vs. European growth).",
    practiceQuestions: [
      {
        id: "1",
        source: {
          text: "“The development of a plantation economy... transformed Africa, America, Europe, and Asia... The Atlantic economy supplied eager European consumers with mildly addictive... crops like tobacco and coffee, along with sugar.”\nThomas Bender, A Nation Among Nations, 2006",
          label: "Bender on Atlantic Economy"
        },
        question: "1. The second paragraph of the excerpt makes which of the following claims about the introduction to Europe of new crops from the Americas?",
        options: [
          "(A) They remained relatively unpopular.",
          "(B) They required little labor to produce.",
          "(C) They stimulated economies across Europe.",
          "(D) They replaced traditional agricultural products."
        ],
        answer: "C",
        explanation: "The excerpt mentions investors prospered and capital accumulated."
      },
      {
        id: "2",
        question: "2. The excerpt makes the overall argument that the Atlantic economy",
        options: [
          "(A) eliminated competition between European nations",
          "(B) drove long-lasting economic shifts across Europe, Africa, and the Americas",
          "(C) contributed to the persistence of feudal economic systems",
          "(D) contributed to the collapse of European empires"
        ],
        answer: "B",
        explanation: "The text discusses transformation in Africa, America, Europe, and Asia."
      },
      {
        id: "3",
        question: "3. Which of the following claims does the excerpt make about changes that occurred as a result of new interactions in the Atlantic region?",
        options: [
          "(A) Merchants from Asia dominated trade throughout the sixteenth century.",
          "(B) Europeans developed new methods of conducting trade and making profits.",
          "(C) African kingdoms were the largest purchasers of goods produced in the Americas.",
          "(D) Native Americans amassed fortunes as Europeans paid high prices for rare goods."
        ],
        answer: "B",
        explanation: "Reference to 'Investors prospered' and 'capital... accumulated'."
      }
    ]
  },
  {
    id: "1.5",
    title: "1.5 Labor, Slavery, and Caste in the Spanish Colonial System",
    bulletPoints: [
      "The <concept>Encomienda System</concept> granted Spanish settlers control over Native labor.",
      "It was gradually replaced by African <concept>Chattel Slavery</concept> as Native populations declined.",
      "A <concept>Casta System</concept> developed based on racial mixture (Mestizo, Mulatto)."
    ],
    keyTerms: [
      { en: "Encomienda System", zh: "监护征赋制", definition: "Exploitative labor grant system eventually replaced by African slavery. (最终被非洲奴隶制取代的剥削性劳工分配制度。)" },
      { en: "Chattel Slavery", zh: "动产奴隶制", definition: "System treating humans as property, dominant in plantation colonies. (将人视为财产的制度，在种植园殖民地占主导地位。)" },
      { en: "Casta System", zh: "种姓制度", definition: "Rigid racial hierarchy classifying people by heritage in Spanish colonies. (西班牙殖民地按血统分类的严格种族等级制度。)" }
    ],
    examNote: "Compare Encomienda with later slavery.",
    practiceQuestions: [
      {
        id: "4",
        source: {
            text: "Engraving of sugar production on a plantation in the Spanish Caribbean, 1595, Theodor de Bry",
            label: "Visual Source"
        },
        question: "4. Developments such as that depicted in the image most directly led to which of the following?",
        options: [
            "(A) The importation of enslaved Africans to the Caribbean",
            "(B) The increasing use of indentured servants in the Caribbean",
            "(C) The spread of Spanish missionaries into portions of Florida",
            "(D) The settling of the eastern North American seaboard by the Spanish"
        ],
        answer: "A",
        explanation: "Sugar production was labor-intensive and drove the Atlantic slave trade."
      },
      {
        id: "5",
        question: "5. Which of the following most directly contributed to the development depicted in the image?",
        options: [
            "(A) The emerging European naval capabilities in the Caribbean",
            "(B) The search for new sources of wealth in the Caribbean",
            "(C) The North American reliance on imports from the Caribbean",
            "(D) The spread of diseases native to the Americas to enslaved African plantation laborers"
        ],
        answer: "B",
        explanation: "The search for wealth (sugar/gold) drove plantation development."
      },
      {
        id: "6",
        question: "6. Historical developments such as that depicted in the image helped advance which of the following?",
        options: [
            "(A) The conquest of the European continent by Spain",
            "(B) The spread of Spanish influence in the Western Hemisphere",
            "(C) The shift in European economies from capitalism to feudalism",
            "(D) The funding of Christopher Columbus’s expeditions to the Caribbean"
        ],
        answer: "B",
        explanation: "Plantation economies solidified Spanish control."
      },
      {
        id: "7",
        question: "7. The encomienda and slavery systems both contributed to which of the following developments?",
        options: [
            "(A) The Spanish colonies developed a social hierarchy based on economic status rather than on racial categories.",
            "(B) The Spanish colonies experienced intermingling... that racial categories ceased to be recognized.",
            "(C) Native Americans, Africans, and Europeans were all integrated into Spanish colonial society on an equal basis.",
            "(D) The Spanish developed a race-based caste system that defined the status of Europeans, Native Americans, Africans, and people of mixed race in their colonies."
        ],
        answer: "D",
        explanation: "Both contributed to the rigid Casta system."
      },
      {
        id: "8",
        question: "8. Which of the following was a major difference between the encomienda system and slave labor in the Spanish colonies?",
        options: [
            "(A) The encomienda system was developed specifically for plantation agriculture, whereas slaves were used only in mines.",
            "(B) The encomienda system imported servants from Europe, whereas the slavery system mostly exploited Native Americans.",
            "(C) The encomienda system exploited the labor of Native Americans, whereas slavery more typically extracted labor from enslaved Africans.",
            "(D) The encomienda system paid laborers wages, whereas wages were not paid to enslaved people."
        ],
        answer: "C",
        explanation: "Encomienda used Native labor; chattel slavery used African labor."
      }
    ]
  },
  {
    id: "1.6",
    title: "1.6 Cultural Interactions in the Americas",
    bulletPoints: [
      "Debates over treatment of Natives: <concept>Bartolomé de Las Casas</concept> (defender) vs. <concept>Juan de Sepúlveda</concept>.",
      "Mutual cultural adaptations and misunderstandings defined early contact."
    ],
    keyTerms: [
      { en: "Bartolomé de Las Casas", zh: "拉斯·卡萨斯", definition: "Priest who criticized Spanish cruelty and the encomienda system. (批评西班牙残酷行为和监护征赋制的牧师。)" },
      { en: "Juan de Sepúlveda", zh: "塞普尔韦达", definition: "Scholar who argued Native Americans were inferior to justify subjugation. (认为原住民低人一等以证明征服合理性的学者。)" }
    ],
    examNote: "Analyze the moral debates regarding Native treatment.",
    practiceQuestions: [
      {
        id: "13",
        source: {
            text: "“Sir, Your Highness [of Portugal] should know how our Kingdom is being lost... The mentioned merchants are taking every day our natives... the corruption and licentiousness that our country is being completely depopulated.”\nLetter from King Nzinga Mbemba (Afonso I) of Kongo to King John III of Portugal, 1526",
            label: "King Afonso Letter"
        },
        question: "13. (SAQ) Using the excerpt, answer (a) Briefly describe ONE claim made in the excerpt. (b) Briefly describe ONE historical development illustrated by the excerpt.",
        essayPrompt: true,
        essaySubQuestions: ["(a) Claim made in excerpt", "(b) Historical development illustrated"]
      },
      {
        id: "14",
        source: {
            text: "“. . . [Was] the war of the Romans against the [ancient] Spanish justified...? Do you think that the Romans... could with secure right divide all of you [Spaniards] among themselves [in encomiendas]...?”\nBartolomé de Las Casas, In Defense of the Indians, circa 1550",
            label: "Las Casas Defense"
        },
        question: "14. Which of the following describes a piece of evidence for Las Casas’ claim in the fourth paragraph about the similarity between ancient Spanish people and Native Americans?",
        options: [
            "(A) The ancient Spanish were used by the Romans as laborers.",
            "(B) The ancient Spanish were Christians when the Romans arrived.",
            "(C) The ancient Spanish had no laws or political rulers.",
            "(D) The ancient Spanish had a right to their own freedom."
        ],
        answer: "A",
        explanation: "Las Casas draws a parallel to when Romans conquered Spain."
      },
      {
        id: "15",
        question: "15. One piece of evidence Las Casas used to support his claim about Native American societies in the third paragraph is that they",
        options: [
            "(A) did not practice Christianity",
            "(B) had developed large urban areas",
            "(C) sought friendly trading relations with the Spanish",
            "(D) were ignorant of Europe before they encountered the Spanish"
        ],
        answer: "B",
        explanation: "He mentions 'lived together in populous cities'."
      },
      {
        id: "16",
        question: "16. Which of the following claims in the first and second paragraph of the excerpt did Las Casas use to support his overall argument about the capabilities of Native Americans?",
        options: [
            "(A) Spain’s behavior toward Native Americans could be called 'barbarian.'",
            "(B) Native American societies did not meet the definition of 'barbarian.'",
            "(C) Spain’s European rivals were more like 'barbarians' than Native Americans were.",
            "(D) Native Americans believed that the Spanish were 'barbarians.'"
        ],
        answer: "B",
        explanation: "He argues they had laws, government, and cities, thus not barbarians."
      },
      {
        id: "17",
        source: {
            text: "“Some of those noble persons who came in this armada [to Mexico]... assembled and spoke with Captain Hernán Cortés... It seemed better to all of us that a town should be founded and peopled there in the name of Your Royal Highnesses...”\nJudiciary and municipal authorities of Villa Rica de la Vera Cruz, 1519",
            label: "Cortes Letter"
        },
        question: "17. (SAQ) Using the excerpt, answer (a) ONE claim made. (b) ONE historical development illustrated.",
        essayPrompt: true,
        essaySubQuestions: ["(a) Claim made in excerpt", "(b) Historical development illustrated"]
      }
    ]
  }
];

// ==========================================
// UNIT 2: Period 2 (1607-1754)
// ==========================================
export const unit2Data: StudySection[] = [
  {
    id: "2.2",
    title: "2.2 European Colonization",
    bulletPoints: [
      "Different goals: Spain (Wealth), France/Dutch (<concept>Fur Trade</concept>), England (Land/Settlement).",
      "British colonies: Chesapeake (<concept>Tobacco</concept>), New England (<concept>Puritans</concept>), Middle (Cereal Crops), Southern (Rice/Indigo)."
    ],
    keyTerms: [
      { en: "Puritans", zh: "清教徒", definition: "Protestants seeking to purify the Church of England in Massachusetts. (试图在马萨诸塞净化英格兰教会的新教徒。)" },
      { en: "Fur Trade", zh: "皮毛贸易", definition: "French/Dutch economic basis relying on Native alliances. (法国/荷兰依赖原住民联盟的经济基础。)" },
      { en: "Tobacco", zh: "烟草", definition: "Cash crop saving Jamestown and driving labor demand. (挽救了詹姆斯敦并推动劳动力需求的经济作物。)" }
    ],
    examNote: "Contrast the motives and geography of the colonial regions.",
    practiceQuestions: [
      {
        id: "12",
        source: {
            text: "“It has of late been generally believed, that the Inhabitants of the Province of New York are so advantageously situated, with Respect to the Indian Trade... to rival the French in Canada...”\nCadwallader Colden, 1724",
            label: "Colden on Fur Trade"
        },
        question: "12. Which of the following explains the most likely reason why English colonists wanted to come to North America?",
        options: [
            "(A) To put distance between themselves and the English monarchy",
            "(B) To exercise their strong belief in natural rights and liberty for all",
            "(C) To seek economic opportunity and improved living conditions",
            "(D) To form alliances with French and Dutch settlers already present"
        ],
        answer: "C",
        explanation: "Economic opportunity was the primary driver for most settlers."
      }
    ]
  },
  {
    id: "2.3",
    title: "2.3 The Regions of British Colonies",
    bulletPoints: [
      "**Chesapeake**: <concept>Tobacco</concept>, <concept>Indentured Servitude</concept> -> slavery.",
      "**New England**: Mixed economy, family-based, religious freedom (for themselves).",
      "**Middle Colonies**: Diversity, grain exports.",
      "**Southern**: Plantation economy, heavy reliance on slavery.",
      "Conflict: <concept>Bacon's Rebellion</concept> exposed class tensions."
    ],
    keyTerms: [
      { en: "Bacon's Rebellion", zh: "培根起义", definition: "1676 rebellion accelerating the shift from indentured servants to slavery. (1676年的叛乱，加速了从契约劳工向奴隶制的转变。)" },
      { en: "Indentured Servitude", zh: "契约劳工", definition: "Contract labor system exchanged for passage to America. (以劳动换取前往美洲通道的契约劳工制度。)" },
      { en: "Tobacco", zh: "烟草", definition: "Primary cash crop of the Chesapeake driving expansion. (推动切萨皮克地区扩张的主要经济作物。)" }
    ],
    examNote: "Bacon's Rebellion is a turning point for the shift to African slavery.",
    practiceQuestions: [
      {
        id: "7",
        source: {
            text: "“1. For having upon specious pretenses of public works raised great unjust taxes... 3. For having wronged his Majesty’s prerogative... by assuming Monopoly of the Beaver trade... 5. For having when the Army of English was just upon the track of those Indians... sent back our Army...”\nNathaniel Bacon, Declaration in the Name of the People, 1676",
            label: "Bacon's Declaration"
        },
        question: "7. (SAQ) Using the excerpt, answer (a) ONE cause, (b) ONE argument made, (c) ONE similarity to other Native American actions.",
        essayPrompt: true,
        essaySubQuestions: ["(a) Cause of development", "(b) Argument made", "(c) Similarity in Native actions"]
      },
      {
        id: "19",
        source: {
            text: "“[In Virginia] the Negroes live in small cottages called quarters... These [English] servants are but an insignificant number, when compared with the vast shoals [mass] of Negroes...”\nHugh Jones, The Present State of Virginia, 1724",
            label: "Hugh Jones Virginia"
        },
        question: "19. The labor system described in the first paragraph of the excerpt was most similar to the labor system used for",
        options: [
            "(A) mining in New Spain",
            "(B) whaling in New England",
            "(C) acquiring furs in New France",
            "(D) producing sugar in the Caribbean"
        ],
        answer: "D",
        explanation: "Plantation slavery in Virginia paralleled the sugar plantations."
      },
      {
        id: "20",
        question: "20. The development described in the excerpt represented which of the following long-term trends in Virginia?",
        options: [
            "(A) The hardening of racial divisions",
            "(B) The oversupply of indentured laborers",
            "(C) The dominance of subsistence farming",
            "(D) The Anglicization of colonial culture"
        ],
        answer: "A",
        explanation: "The shift to slavery led to strict racial codes."
      },
      {
        id: "21",
        question: "21. The economy of the Middle Colonies differed from the economy of Virginia described in the excerpt in that the Middle Colonies more often",
        options: [
            "(A) relied on enslaved labor in cities",
            "(B) imported enslaved Africans",
            "(C) engaged in trans-Atlantic commerce",
            "(D) purchased land from Native Americans"
        ],
        answer: "C",
        explanation: "Middle Colonies had a diverse economy with significant commerce/trade."
      }
    ]
  },
  {
    id: "2.4",
    title: "2.4 Transatlantic Trade",
    bulletPoints: [
      "<concept>Mercantilism</concept>: Colonies exist to enrich the mother country.",
      "Navigation Acts attempted to control trade.",
      "<concept>Triangular Trade</concept> involved slaves, raw materials, and manufactured goods."
    ],
    keyTerms: [
      { en: "Mercantilism", zh: "重商主义", definition: "Economic policy maximizing exports to enrich the mother country. (最大化出口以富裕宗主国的经济政策。)" },
      { en: "Triangular Trade", zh: "三角贸易", definition: "Atlantic trade network connecting Europe, Africa, and Americas. (连接欧洲、非洲和美洲的大西洋贸易网络。)" }
    ],
    examNote: "Mercantilism created economic growth but also resentment.",
    practiceQuestions: [
      {
        id: "8",
        source: {
            text: "VALUE OF SELECTED GOODS EXPORTED TO BRITISH NORTH AMERICA FROM ENGLAND (Table showing increase from 1699 to 1749 in Wool, Linen, Iron...)",
            label: "Trade Table"
        },
        question: "8. The table most directly suggests which of the following developments by 1749?",
        options: [
            "(A) Native Americans refused to purchase British goods...",
            "(B) Plantation owners began to rely on indentured servants...",
            "(C) Colonists became increasingly vulnerable to the transmission of epidemic diseases...",
            "(D) The British established increasingly extensive trade networks to provide goods to its colonies."
        ],
        answer: "D",
        explanation: "Massive increase in exports shows trade network expansion."
      },
      {
        id: "9",
        question: "9. The trend depicted in the table most directly contributed to which of the following developments in British North America?",
        options: [
            "(A) Disagreement over the enforcement of mercantilist restrictions",
            "(B) Debates regarding the enactment of religious toleration...",
            "(C) Discussions about whether colonists believed themselves to be British subjects",
            "(D) Conflict over whether to allow slavery in the northern colonies"
        ],
        answer: "A",
        explanation: "Increased trade brought scrutiny and mercantilist enforcement issues."
      },
      {
        id: "10",
        question: "10. Which of the following describes a trend in exports from England to British North America between 1699 and 1749 indicated in the table?",
        options: [
            "(A) British colonists began to export manufactured goods to compete with England.",
            "(B) England exported more leather to British North America in 1749 than in 1699.",
            "(C) Demand in the colonies for manufactured goods from England greatly increased.",
            "(D) France increased its imports from the colonies..."
        ],
        answer: "C",
        explanation: "The values for manufactures (Wool, Iron) increased significantly."
      }
    ]
  },
  {
    id: "2.5",
    title: "2.5 Interactions Between American Indians and Europeans",
    bulletPoints: [
      "Alliances and conflicts: <concept>Beaver Wars</concept>, Chickasaw Wars.",
      "Europeans allied with tribes against rivals (French/Algonquin vs British/Iroquois)."
    ],
    keyTerms: [
      { en: "Beaver Wars", zh: "海狸战争", definition: "Iroquois conflicts over fur trade dominance. (易洛魁人争夺皮毛贸易主导权的冲突。)" }
    ],
    examNote: "Natives played European powers against each other.",
    practiceQuestions: [
      {
        id: "4",
        source: {
            text: "“Brothers, We tell you that we seek not war... We have not yet sold the lands we inhabit... [The governor of French Canada]... we speak to you of our own accord... We are entirely free; we are allies of the King of France...”\nAteawanto, Abenaki Indian leader, 1752",
            label: "Ateawanto Speech"
        },
        question: "4. Which of the following groups would have most opposed the goals of the speech?",
        options: [
            "(A) British settlers",
            "(B) French fur traders",
            "(C) The king of France",
            "(D) Religious missionaries"
        ],
        answer: "A",
        explanation: "The speech asserts Abenaki sovereignty and alliance with France against British encroachment."
      },
      {
        id: "5",
        question: "5. Which of the following was a main purpose of Ateawanto in his speech?",
        options: [
            "(A) To establish commerce between his people and the English",
            "(B) To form an alliance between his people and the French",
            "(C) To seek his people’s freedom from French oppression",
            "(D) To protect his people’s land from English colonizers"
        ],
        answer: "D",
        explanation: "He explicitly states 'we will not cede one single inch of the lands'."
      },
      {
        id: "6",
        question: "6. The speech in the excerpt was delivered in which of the following historical situations during the mid-1700s?",
        options: [
            "(A) The use of Native American laborers in plantation agriculture",
            "(B) The attempts by French settlers to acquire Native American land",
            "(C) Competition between European empires for Native American allies",
            "(D) The founding of the first British colonies in Native American territory"
        ],
        answer: "C",
        explanation: "Reflects the proxy struggles between Britain and France involving Native allies."
      },
      {
        id: "11",
        question: "11. (SAQ) Using the excerpt, answer (a) historical situation, (b) cause of development, (c) argument made.",
        essayPrompt: true,
        essaySubQuestions: ["(a) Historical situation", "(b) Cause of development", "(c) Argument made in excerpt"]
      },
      {
        id: "13",
        question: "13. The expansion of European settlement in the Americas most directly led to which of the following developments?",
        options: [
            "(A) The spread of religious tolerance...",
            "(B) The growing separation between the colonial economies and the economies of their mother countries",
            "(C) The use of enslaved Native Americans and Africans to meet the labor demands...",
            "(D) The declining competition among the major Europeans powers..."
        ],
        answer: "C",
        explanation: "Labor demands for cash crops led to slavery."
      },
      {
        id: "14",
        question: "14. Which of the following best explains why some European colonists intermarried with Native Americans?",
        options: [
            "(A) To create economic and diplomatic relationships between Europeans and Native Americans",
            "(B) To ensure that specific European countries could establish claims...",
            "(C) To prevent the enslavement of certain groups...",
            "(D) To establish a new culture..."
        ],
        answer: "A",
        explanation: "Intermarriage (especially French) facilitated trade alliances."
      }
    ]
  },
  {
    id: "2.7",
    title: "2.7 Colonial Society and Culture",
    bulletPoints: [
      "<concept>First Great Awakening</concept>: Religious revival (Whitefield, Edwards).",
      "<concept>Anglicization</concept>: Colonies becoming more British.",
      "Enlightenment ideas began to spread."
    ],
    keyTerms: [
      { en: "First Great Awakening", zh: "第一次大觉醒", definition: "1730s religious revival emphasizing emotion and personal salvation. (1730年代强调情感和个人救赎的宗教复兴。)" },
      { en: "Anglicization", zh: "英国化", definition: "Colonies adopting British culture and legal norms. (殖民地采用英国文化和法律规范的过程。)" }
    ],
    examNote: "Great Awakening challenged authority, setting stage for Revolution.",
    practiceQuestions: [
      {
        id: "1",
        source: {
            text: "“I... longed to see and hear him... When I saw Mr. Whitefield... he looked almost angelical... and my hearing how God was with him everywhere as he came along it solemnized my mind...”\nNathan Cole, 1740",
            label: "Cole on Whitefield"
        },
        question: "1. The events described in the excerpt resulted in which of the following developments in the British North American colonies?",
        options: [
            "(A) Protestant evangelicalism furthered the Anglicization of the colonies.",
            "(B) Colonial assemblies attempted to assert more independence...",
            "(C) Religious leaders in New England expanded support for the abolitionist movement.",
            "(D) Britain enacted mercantilist policies..."
        ],
        answer: "A",
        explanation: "Evangelicalism was a trans-Atlantic British movement, connecting colonies to Britain."
      },
      {
        id: "2",
        question: "2. The events described in the excerpt most directly reflected which of the following developments?",
        options: [
            "(A) The exchange of Enlightenment ideas...",
            "(B) Concerns about political corruption...",
            "(C) The spread of the First Great Awakening from Britain to North America",
            "(D) Efforts across New England to convert Native Americans"
        ],
        answer: "C",
        explanation: "George Whitefield was a central figure of the First Great Awakening."
      },
      {
        id: "3",
        question: "3. Which of the following most directly contributed to the ideas described in the excerpt?",
        options: [
            "(A) The increasing social mobility of colonists...",
            "(B) The widespread production of cash crops...",
            "(C) The large number of enslaved people...",
            "(D) The British colonies became part of a trans-Atlantic print culture that facilitated the spread of European ideas."
        ],
        answer: "D",
        explanation: "Print culture helped spread the revivalist message."
      },
      {
        id: "15",
        source: {
            text: "“The existence of [colonial] subregions leads us to another question: whether the Middle Colonies in fact represented a coherent region at all... The society of the Middle Colonies surely was ‘America’s first plural society.’”\nNed C. Landsman, Crossroads of Empire, 2010",
            label: "Landsman Middle Colonies"
        },
        question: "15. Which of the following best describes Landsman’s argument in the last paragraph of the excerpt?",
        options: [
            "(A) English conquests in the Middle Colonies were harsher...",
            "(B) Toleration of religious diversity in the Middle Colonies was made a necessity because of patterns of migration.",
            "(C) The spread of Enlightenment values was the main reason...",
            "(D) The French colonies... and the Middle Colonies had very similar settler populations."
        ],
        answer: "B",
        explanation: "Diversity mandated toleration."
      },
      {
        id: "16",
        question: "16. Which of the following describes Landsman’s overall argument in the excerpt?",
        options: [
            "(A) The Middle Colonies differed from French colonies...",
            "(B) The Middle Colonies were similar to each other...",
            "(C) The Middle Colonies were more different from each other than the English colonies in other regions.",
            "(D) The Middle Colonies faced similar challenges in governing diverse colonists after they became English."
        ],
        answer: "D",
        explanation: "The excerpt focuses on the coherence of the region due to shared history and diversity."
      },
      {
        id: "17",
        question: "17. Landsman claims that some historians might not consider the Middle Colonies a single British colonial region because the Middle Colonies",
        options: [
            "(A) contained multiple inland waterways for commerce",
            "(B) were settled by ethnically diverse groups of Europeans",
            "(C) received European immigrants who practiced a variety of religions",
            "(D) had different local economies focused on Philadelphia and New York City"
        ],
        answer: "D",
        explanation: "First paragraph mentions economies tied to different cities."
      },
      {
        id: "18",
        question: "18. Evaluate the degree to which trans-Atlantic exchanges influenced the development of different regions of the British colonies in North America in the period from 1607 to 1754.",
        essayPrompt: true,
        essaySubQuestions: ["(LEQ) Evaluate the degree to which trans-Atlantic exchanges influenced development..."]
      }
    ]
  }
];

// ==========================================
// UNIT 3: Period 3 (1754-1800)
// ==========================================
export const unit3Data: StudySection[] = [
  {
    id: "3.2",
    title: "3.2 The Seven Years' War (French and Indian War)",
    bulletPoints: [
      "Britain vs. France for control of North America.",
      "British victory ended <concept>Salutary Neglect</concept>.",
      "<concept>Proclamation of 1763</concept> forbade westward settlement."
    ],
    keyTerms: [
      { en: "Seven Years' War", zh: "七年战争", definition: "British victory over France leading to debt and colonial taxation. (英国战胜法国，导致债务和殖民地税收。)" },
      { en: "Salutary Neglect", zh: "有益的忽视", definition: "British non-enforcement of trade laws allowing colonial autonomy. (英国不执行贸易法，允许殖民地自治。)" },
      { en: "Proclamation of 1763", zh: "1763年公告", definition: "Ban on settlement west of Appalachians to prevent conflict. (禁止在阿巴拉契亚山脉以西定居以防止冲突。)" }
    ],
    examNote: "War debt led to taxes, which led to revolution.",
    practiceQuestions: [
      {
        id: "22",
        source: {
            text: "“‘I ordered my company to fire,’ [George] Washington reported... The volley fired by a young Virginian in the backwoods of America set the world on fire.”\nPaul Johnson, A History of the American People, 1997",
            label: "Johnson on 7 Years War"
        },
        question: "22. Britain attempted to pay for the debt resulting from the Seven Years’ War (French and Indian War) by",
        options: [
            "(A) charging immigrants a fee...",
            "(B) selling ships...",
            "(C) increasing taxes on goods bought and sold in the colonies",
            "(D) sponsoring expeditions..."
        ],
        answer: "C",
        explanation: "The end of Salutary Neglect meant taxing the colonies."
      },
      {
        id: "23",
        question: "23. Which of the following contributed to the outbreak of the Seven Years’ War (French and Indian War) in North America?",
        options: [
            "(A) Intensified competition between France and Britain over colonies",
            "(B) Efforts by Britain to monopolize tobacco sales...",
            "(C) Spanish attempts to end British control...",
            "(D) Britain’s desire to enact new taxes on Native American nations"
        ],
        answer: "A",
        explanation: "Competition for the Ohio River Valley was key."
      },
      {
        id: "24",
        question: "24. The British government attempted to restrict westward settlement following the Seven Years’ War (French and Indian War) in order to",
        options: [
            "(A) support the fur trade...",
            "(B) discourage immigration...",
            "(C) give French settlers time...",
            "(D) minimize conflicts with Native Americans"
        ],
        answer: "D",
        explanation: "Proclamation of 1763 aimed to prevent Pontaic's Rebellion style conflicts."
      }
    ]
  },
  {
    id: "3.3",
    title: "3.3 Taxation Without Representation",
    bulletPoints: [
      "Stamp Act, Townshend Acts, Tea Act met with colonial resistance.",
      "<concept>Letters from a Farmer in Pennsylvania</concept> argued against taxation."
    ],
    keyTerms: [
      { en: "John Dickinson", zh: "约翰·迪金森", definition: "Argued Parliament could regulate trade but not tax for revenue. (主张议会可以监管贸易但不能为了税收而征税。)" },
      { en: "Letters from a Farmer in Pennsylvania", zh: "宾夕法尼亚农夫的信", definition: "Essays arguing against taxation without representation. (反对无代表征税的文章。)" }
    ],
    examNote: "Distinguish between 'internal' vs 'external' taxes.",
    practiceQuestions: [
      {
        id: "13",
        source: {
            text: "“From infancy I was taught to love humanity and liberty... If the BRITISH PARLIAMENT has a legal authority to order, that we shall furnish a single article for the troops here... What is this but taxing us...?”\nJohn Dickinson, Letters from a Farmer in Pennsylvania, 1768",
            label: "Dickinson Letters"
        },
        question: "13. Which of the following would have been most likely to agree with the sentiments expressed in the excerpt?",
        options: [
            "(A) Native Americans west of the Appalachian Mountains",
            "(B) Enslaved people in the South",
            "(C) Anglican ministers in the middle colonies",
            "(D) Merchants in New England"
        ],
        answer: "D",
        explanation: "Merchants were most affected by British taxes and trade policies."
      },
      {
        id: "14",
        question: "14. Based on the excerpt, the most likely purpose of Dickinson’s letters was to",
        options: [
            "(A) use Enlightenment rhetoric to encourage American autonomy",
            "(B) support efforts to claim the French territory of Louisiana",
            "(C) argue for increased industrial production in the colonies",
            "(D) call for the immediate end of the international slave trade"
        ],
        answer: "A",
        explanation: "He appeals to 'humanity and liberty' (Enlightenment)."
      },
      {
        id: "15",
        question: "15. To which of the following was Dickinson responding in his letters?",
        options: [
            "(A) Native American challenges to European control of the fur trade",
            "(B) Increased taxation and imperial oversight following the Seven Years’ War",
            "(C) Efforts by the Spanish to reclaim territory in North America",
            "(D) Arguments regarding the creation of a new national constitution"
        ],
        answer: "B",
        explanation: "Responding to the Townshend Acts/Stamp Act era."
      }
    ]
  },
  {
    id: "3.4",
    title: "3.4 Philosophical Foundations of the American Revolution",
    bulletPoints: [
      "<concept>Common Sense</concept> by Thomas Paine.",
      "<concept>Enlightenment</concept> ideas: Natural rights, social contract."
    ],
    keyTerms: [
      { en: "Common Sense", zh: "常识", definition: "Paine's pamphlet arguing for independence using plain language. (潘恩用通俗语言主张独立的宣扬册。)" },
      { en: "Enlightenment", zh: "启蒙运动", definition: "Movement valuing reason that inspired the American Revolution. (重视理性并启发了美国革命的运动。)" }
    ],
    examNote: "Paine shifted the argument from 'redress of grievances' to 'independence'.",
    practiceQuestions: [
      {
        id: "1",
        source: {
            text: "“I have heard it asserted by some, that as America hath flourished under her former connection with Great Britain... Nothing can be more fallacious... Europe, and not England, is the parent country of America.”\nThomas Paine, Common Sense, 1776",
            label: "Paine Common Sense"
        },
        question: "1. The ideas expressed in the excerpt best reflect which of the following historical processes?",
        options: [
            "(A) The desire to fund transportation improvements...",
            "(B) The persistence of aspects of African culture...",
            "(C) The creation of alliances between Europeans and Native Americans",
            "(D) The transmission of Enlightenment ideals across the Atlantic"
        ],
        answer: "D",
        explanation: "Paine used Enlightenment logic to argue against monarchy."
      },
      {
        id: "2",
        question: "2. Paine’s rhetoric in the excerpt would have most likely been interpreted at the time as promoting the",
        options: [
            "(A) independence of the American colonies",
            "(B) sale of British colonies to France",
            "(C) elimination of the trans-Atlantic slave trade to the colonies",
            "(D) election of representatives from the colonies to Parliament"
        ],
        answer: "A",
        explanation: "Common Sense advocated for full independence."
      },
      {
        id: "3",
        question: "3. Which of the following historical situations most directly shaped Paine’s argument that Britain’s policies were economically harming its colonies?",
        options: [
            "(A) Increased immigration to the Americas",
            "(B) Continued enforcement of mercantilism",
            "(C) Limitations on indentured servitude",
            "(D) Demand for raw materials"
        ],
        answer: "B",
        explanation: "Mercantilism restricted colonial trade."
      },
      {
        id: "4",
        question: "4. Paine’s argument best provides evidence for which of the following developments resulting from the American Revolution?",
        options: [
            "(A) The rapid creation of an industrialized economy in the United States",
            "(B) The increase in immigration from continental Europe and reduction in immigration from Great Britain",
            "(C) The emergence of a unique American national identity separate from that of Europe",
            "(D) The fear among the Spanish and French that that revolutionary ideas would spread..."
        ],
        answer: "C",
        explanation: "Paine argues America is distinct from Europe."
      },
      {
        id: "5",
        question: "5. Paine’s argument “that the same tyranny which drove the first emigrants from home, pursues their descendants still” was most likely in reference to which of the following situations?",
        options: [
            "(A) The hope that religious dissenters would agree to join the Church of England",
            "(B) The challenges faced by settlers who moved west of the Appalachian Mountains",
            "(C) The belief among colonists that they had earned a right to greater liberty from Britain",
            "(D) The concern that increased debt following the Seven Years’ War..."
        ],
        answer: "C",
        explanation: "Refers to the colonial belief in their rights as Englishmen/liberty."
      }
    ]
  },
  {
    id: "3.5",
    title: "3.5 The American Revolution",
    bulletPoints: [
      "<concept>Declaration of Independence</concept> (1776).",
      "French Alliance (Saratoga).",
      "Treaty of Paris (1783)."
    ],
    keyTerms: [
      { en: "Declaration of Independence", zh: "独立宣言", definition: "1776 document asserting natural rights and breaking from Britain. (1776年主张天赋人权并与英国断绝关系的文件。)" }
    ],
    examNote: "Know why the colonists won (French aid, home field advantage).",
    practiceQuestions: [
      {
        id: "25",
        source: {
            text: "“When in the Course of human events, it becomes necessary for one people to dissolve the political bands... The history of the present King of Great Britain is a history of repeated injuries and usurpations...”\nUnited States Declaration of Independence, 1776",
            label: "Declaration of Independence"
        },
        question: "25. (SAQ) Using the excerpt, answer (a) historical situation, (b) purpose, (c) evidence used.",
        essayPrompt: true,
        essaySubQuestions: ["(a) Historical situation", "(b) Purpose", "(c) Evidence used"]
      },
      {
        id: "26",
        source: {
            text: "“It is submitted to the Consideration of your Excellency, whether if the English make a Conquest of the American States... We therefore would... submit it to the wisdom of his Majesty and his Ministers...”\nBenjamin Franklin, letter to the count of Vergennes, 1777",
            label: "Franklin to France"
        },
        question: "26. (SAQ) Using the excerpt, answer (a) historical development, (b) change/continuity, (c) purpose.",
        essayPrompt: true,
        essaySubQuestions: ["(a) Historical development", "(b) Change/Continuity", "(c) Purpose"]
      }
    ]
  },
  {
    id: "3.6",
    title: "3.6 The Influence of Revolutionary Ideals",
    bulletPoints: [
      "<concept>Republican Motherhood</concept>.",
      "Gradual abolition in the North.",
      "Impact on Slavery and Women."
    ],
    keyTerms: [
      { en: "Republican Motherhood", zh: "共和母亲", definition: "Idea that women should educate children in civic virtue. (妇女应教育儿童公民美德的理念。)" }
    ],
    examNote: "Revolution's impact was limited for women and slaves.",
    practiceQuestions: [
      {
        id: "16",
        source: {
            text: "“The emancipation of slaves in New England, beginning around 1780, was a gradual process... The rhetoric of antislavery and revolutionary republicanism fostered this transfer...”\nJoanne Pope Melish, Disowning Slavery, 1998",
            label: "Melish on Emancipation"
        },
        question: "16. The author claims in the excerpt that antislavery rhetoric in the late eighteenth century was based on",
        options: [
            "(A) the belief that emancipated people would not be a presence in society",
            "(B) religious ideals formed during the First Great Awakening",
            "(C) legal precedent established during the colonial period",
            "(D) the concern that revolutionary conflict would spread from France..."
        ],
        answer: "A",
        explanation: "Excerpt says 'Whites anticipated that free people of color, would... have disappeared.'"
      },
      {
        id: "17",
        question: "17. The author argues that emancipation in northern states occurred",
        options: [
            "(A) as a result of Supreme Court rulings",
            "(B) through amendments to state constitutions",
            "(C) over a long period of time",
            "(D) in response to widespread protests"
        ],
        answer: "C",
        explanation: "Excerpt says it was a 'gradual process'."
      },
      {
        id: "18",
        question: "18. The author makes which of the following arguments in the excerpt about the perceptions Whites maintained regarding emancipated people in the North?",
        options: [
            "(A) They expected emancipated people to assimilate into society.",
            "(B) They believed that emancipated people were unable to take care of themselves.",
            "(C) They hoped that emancipated people would provide a source of inexpensive labor.",
            "(D) They assumed that emancipated people would advocate for abolition in the South."
        ],
        answer: "B",
        explanation: "Excerpt says 'likely to be dependent and disorderly'."
      }
    ]
  },
  {
    id: "3.7",
    title: "3.7 The Articles of Confederation",
    bulletPoints: [
      "Weak central government.",
      "<concept>Northwest Ordinance</concept> (success).",
      "<concept>Shays' Rebellion</concept> (failure shown)."
    ],
    keyTerms: [
      { en: "Articles of Confederation", zh: "邦联条例", definition: "First weak constitution lacking central power. (第一个缺乏中央权力的软弱宪法。)" },
      { en: "Northwest Ordinance", zh: "西北法令", definition: "Established process for statehood and banned slavery in territories. (建立了建州程序并禁止领地内的奴隶制。)" },
      { en: "Shays' Rebellion", zh: "谢伊斯起义", definition: "Farmers' uprising highlighting the weakness of the Articles. (突显邦联条例软弱性的农民起义。)" }
    ],
    examNote: "Shays' Rebellion proved the Articles were too weak.",
    practiceQuestions: [
      {
        id: "19",
        source: {
            text: "“Threatened by popular political victories [in the states]... many elite Pennsylvanians launched an effort to remake the state and national governments... The push for the Constitution was based in part on the belief that state governments... had been too democratic...”\nTerry Bouton, Taming Democracy, 2007",
            label: "Bouton on Elites"
        },
        question: "19. One piece of evidence Bouton uses to support his argument about why some United States political leaders sought to replace the Articles of Confederation in 1787 was that they",
        options: [
            "(A) thought that a strong central government threatened Americans’ liberties",
            "(B) opposed the economic policies that some state legislatures pursued",
            "(C) believed that the national government should be more democratic",
            "(D) sought to discourage Europeans from investing in the United States"
        ],
        answer: "B",
        explanation: "Elites were threatened by popular policies like debt revaluation."
      },
      {
        id: "20",
        question: "20. The ratification of the United States Constitution despite the “resistance” described in the excerpt is best understood in the context of which of the following developments?",
        options: [
            "(A) The threat to the neutral trading rights of the United States",
            "(B) The persistence of regional cultures in the new United States",
            "(C) The agreement by some state delegates to pursue a Bill of Rights",
            "(D) The mistrust of centralized authority by some Anti-Federalist politicians"
        ],
        answer: "D",
        explanation: "Resistance came from Anti-Federalists who feared centralized power."
      },
      {
        id: "21",
        question: "21. The relationship established between the federal government and the states under the United States Constitution was a long-term response to which of the following earlier developments?",
        options: [
            "(A) The claims of parliamentary authority over colonial legislatures",
            "(B) George Washington’s warning against the formation of permanent alliances",
            "(C) Frontier conflicts between Native Americans and British colonists",
            "(D) Democratic-Republican opposition to Alexander Hamilton’s economic policies"
        ],
        answer: "A",
        explanation: "The Constitution sought to balance central power (like Parliament) with local rights."
      },
      {
        id: "28",
        source: {
            text: "“It was painful for me... to differ from the respectable members who signed the Constitution... My principal objections to the plan are, that there is no adequate provision for a representation of the people... and that the system is without the security of a bill of rights.”\nElbridge Gerry, letter to Massachusetts legislature, 1787",
            label: "Gerry Dissent"
        },
        question: "28. Gerry made which of the following arguments in the excerpt about the Articles of Confederation?",
        options: [
            "(A) The Articles needed to be amended to make slavery illegal.",
            "(B) The Articles were mostly effective at funding the central government.",
            "(C) The problems of the Articles could not be fixed by the state delegates.",
            "(D) The state governments should be given increased power under the Articles."
        ],
        answer: "C",
        explanation: "He says it would be difficult to make proper amendments to the Articles."
      }
    ]
  },
  {
    id: "3.8",
    title: "3.8 The Constitutional Convention and Debates over Ratification",
    bulletPoints: [
      "Great Compromise (Representation).",
      "3/5 Compromise (Slavery).",
      "<concept>Federalists</concept> vs. <concept>Anti-Federalists</concept>."
    ],
    keyTerms: [
      { en: "Bill of Rights", zh: "权利法案", definition: "First ten amendments guaranteeing individual liberties. (保障个人自由的前十条修正案。)" },
      { en: "Federalists", zh: "联邦党人", definition: "Supporters of the Constitution and strong central government. (宪法和强有力中央政府的支持者。)" },
      { en: "Anti-Federalists", zh: "反联邦党人", definition: "Opponents of the Constitution demanding a Bill of Rights. (反对宪法并要求权利法案的人。)" }
    ],
    examNote: "Compromise was key to ratification.",
    practiceQuestions: [
      {
        id: "27",
        source: {
            text: "Elbridge Gerry Letter (same as above)",
            label: "Gerry Dissent"
        },
        question: "27. Gerry made which of the following arguments regarding amending the Constitution?",
        options: [
            "(A) A Bill of Rights should be added before ratification.",
            "(B) Enslaved people should not be counted for representation.",
            "(C) The executive and legislative branches should share more power.",
            "(D) More populous states should have greater representation in Congress."
        ],
        answer: "A",
        explanation: "He objects that the system is without the security of a bill of rights."
      },
      {
        id: "29",
        question: "29. In the excerpt, Gerry claimed that he did not sign the United States Constitution for which of the following reasons?",
        options: [
            "(A) He required approval from the Massachusetts legislature.",
            "(B) He demanded that he be appointed to the new government.",
            "(C) He believed that the United States should return to British rule.",
            "(D) He believed the new government insufficiently protected the rights of citizens."
        ],
        answer: "D",
        explanation: "Lack of Bill of Rights meant insufficient protection."
      }
    ]
  },
  {
    id: "3.9",
    title: "3.9 The Constitution",
    bulletPoints: [
      "<concept>Separation of Powers</concept>.",
      "<concept>Federalism</concept>.",
      "Electoral College."
    ],
    keyTerms: [
      { en: "Federalism", zh: "联邦主义", definition: "Division of power between national and state governments. (国家和州政府之间的权力划分。)" },
      { en: "Separation of Powers", zh: "权力分立", definition: "Distribution of government authority among branches. (政府权力在各部门之间的分配。)" }
    ],
    examNote: "Understand checks and balances.",
    practiceQuestions: [
      {
        id: "30",
        question: "30. Arguments for creating a stronger federal government arose primarily as the result of long-term concerns about the",
        options: [
            "(A) attempts by Great Britain to regain its former North American colonies",
            "(B) use of congressional funds to build road networks between the states",
            "(C) challenge of establishing rules to allow territories to become new states",
            "(D) inability of the national government to maintain order under the Articles"
        ],
        answer: "D",
        explanation: "Shays' Rebellion showed inability to maintain order."
      }
    ]
  },
  {
    id: "3.10",
    title: "3.10 Shaping a New Republic",
    bulletPoints: [
      "<concept>Hamilton's Financial Plan</concept> (Bank, Debt, Tariff).",
      "Washington's Neutrality.",
      "Rise of Political Parties (Federalists vs Democratic-Republicans)."
    ],
    keyTerms: [
      { en: "Hamilton's Financial Plan", zh: "汉密尔顿财政计划", definition: "Created a national bank and assumed state debts. (建立了国家银行并承担了州债务。)" }
    ],
    examNote: "First Party System emerged from Hamilton/Jefferson disputes.",
    practiceQuestions: [
      {
        id: "9",
        source: {
            text: "“In the time of the late war... we spared no pains but freely granted all the aid... We are sensible also that a great debt is justly brought upon us... unless something takes place... one half of our inhabitants... will become bankrupt.”\nPetition from the town of Greenwich to the Massachusetts legislature, 1786",
            label: "Greenwich Petition"
        },
        question: "9. Concerns about domestic political unrest in the early United States were lessened by which of the following developments?",
        options: [
            "(A) The outbreak of the Haitian Revolution",
            "(B) The creation of a stronger central government",
            "(C) The attempts by Native American peoples to limit White settlement",
            "(D) The conflict between Great Britain and France after the French Revolution"
        ],
        answer: "B",
        explanation: "The Constitution (stronger govt) quelled unrest like Shays'."
      },
      {
        id: "10",
        question: "10. Which of the following claims did the residents of Greenwich use to most support their argument that they should be “relieved”...?",
        options: [
            "(A) They believed that Massachusetts should pay off its war debts.",
            "(B) They earned enough money to pay their state taxes.",
            "(C) They were eager to gain the benefits of independence.",
            "(D) They had aided the government during the Revolutionary War."
        ],
        answer: "D",
        explanation: "Excerpt says 'freely granted all the aid... that our civil fathers required'."
      },
      {
        id: "11",
        question: "11. Which of the following evidence used in the petition supports the claim that the Massachusetts government “devours their inhabitants”?",
        options: [
            "(A) Many people living in Massachusetts fought in the Revolutionary War.",
            "(B) Many Massachusetts farmers were held in debtor’s prison.",
            "(C) Massachusetts property owners typically rented land to tenants.",
            "(D) Massachusetts incurred a state debt during the American Revolution."
        ],
        answer: "B",
        explanation: "Excerpt mentions 'many of our good inhabitants are now confined in jail for debt'."
      },
      {
        id: "12",
        question: "12. The concern in the petition about the effect of taxation is best understood in continuity with which of the following earlier developments?",
        options: [
            "(A) The increased competition between the British and French in North America",
            "(B) The passage of gradual emancipation laws in some northern states",
            "(C) The revolt against British imperial control of the North American colonies",
            "(D) The development of opposition to the United States Constitution"
        ],
        answer: "C",
        explanation: "Taxation without proper representation/relief was a core revolutionary grievance."
      },
      {
        id: "31",
        source: {
            text: "“Hail Columbia! Happy Land!... Let [George] Washington’s great name / Ring round the world with loud applause...”\nHail Columbia, popular song, 1798",
            label: "Hail Columbia"
        },
        question: "31. Which of the following developments best explains the sentiment expressed in the first verse of the song lyrics?",
        options: [
            "(A) The conflicts between the federal army and Native Americans on western frontiers",
            "(B) The resumption of commerce with Great Britain after the American Revolution",
            "(C) The growth among people in the United States of a sense of national identity",
            "(D) The partisan clash between Democratic-Republicans and Federalists"
        ],
        answer: "C",
        explanation: "Song celebrates independence and national unity."
      },
      {
        id: "32",
        question: "32. Which of the following best explains the depiction of George Washington in the third verse of the song?",
        options: [
            "(A) Washington’s public advocacy for abolition",
            "(B) The movement to elect Washington president for life",
            "(C) Washington’s policy of intervening in European conflicts",
            "(D) The popular image in national culture of Washington as a virtuous leader"
        ],
        answer: "D",
        explanation: "Washington was lionized as a unifying figure."
      }
    ]
  },
  {
    id: "3.11",
    title: "3.11 Developing an American Identity",
    bulletPoints: [
      "New national culture emerged with art by <concept>John Trumbull</concept> depicting Revolutionary events.",
      "<concept>Benjamin Banneker</concept> demonstrated African American intellect in science.",
      "Regional differences persisted."
    ],
    keyTerms: [
      { en: "John Trumbull", zh: "约翰·特朗布尔", definition: "Painter portraying key Revolutionary events. (描绘革命关键事件的画家。)" },
      { en: "Benjamin Banneker", zh: "本杰明·班纳克", definition: "African American astronomer challenging ideas of racial inferiority. (挑战种族劣等观念的非裔美国天文学家。)" }
    ],
    examNote: "National identity was still forming.",
    practiceQuestions: [
      {
        id: "33",
        question: "33. Evaluate the extent to which United States independence fostered change in the relationship between American Indians and American settlers in the period from 1763 to 1800.",
        essayPrompt: true,
        essaySubQuestions: ["(LEQ) Evaluate the extent to which US independence fostered change in relationship with American Indians..."]
      }
    ]
  },
  {
    id: "3.12",
    title: "3.12 Movement in the Early Republic",
    bulletPoints: [
      "Settlers moved West past Appalachians.",
      "<concept>Pinckney's Treaty</concept> (Spain) opened Mississippi River.",
      "<concept>Jay's Treaty</concept> (Britain) failed to stop impressment."
    ],
    keyTerms: [
      { en: "Pinckney's Treaty", zh: "平克尼条约", definition: "Spain granted US navigation rights on the Mississippi. (西班牙给予美国密西西比河航行权。)" },
      { en: "Jay's Treaty", zh: "杰伊条约", definition: "Controversial treaty with Britain that maintained peace but angered France. (与英国签订的争议性条约，维持了和平但激怒了法国。)" }
    ],
    examNote: "Western expansion creates tension with Natives and foreign powers.",
    practiceQuestions: [
      {
        id: "34",
        source: {
            text: "“His Catholic Majesty [of Spain] and the United States... agreed that the Western boundary... is in the middle of the channel or bed of the River Mississippi... his Catholic Majesty will permit the Citizens of the United States... to deposit their merchandise... in the Port of New Orleans.”\nTreaty of San Lorenzo (Pinckney’s Treaty), 1795",
            label: "Pinckney's Treaty"
        },
        question: "34. Which of the following was a primary reason that the United States and Spain agreed to the articles outlined in the excerpt?",
        options: [
            "(A) To force Great Britain to give up its colonial claims in Canada",
            "(B) To provide land for the establishment of Catholic missions",
            "(C) To minimize tensions caused by United States expansion into western territory",
            "(D) To prevent France from reclaiming the territory it lost after the Seven Years’ War"
        ],
        answer: "C",
        explanation: "Expansion west required access to the Mississippi for trade."
      },
      {
        id: "35",
        question: "35. The agreements made in the excerpt best reflect which of the following concerns in the United States during this period?",
        options: [
            "(A) How to support western settlers beyond the Appalachian Mountains",
            "(B) How to avoid the establishment of political parties",
            "(C) Whether to assist the French in their war against Great Britain",
            "(D) Whether to allow slavery to expand into new territories"
        ],
        answer: "A",
        explanation: "Western settlers needed the river to export goods."
      },
      {
        id: "36",
        question: "36. Which of the following groups would have most likely supported the agreements made in the excerpt?",
        options: [
            "(A) Fur trappers on the Pacific coast",
            "(B) White farmers in Kentucky",
            "(C) Merchants in New England",
            "(D) Native American leaders in Louisiana"
        ],
        answer: "B",
        explanation: "Kentucky farmers relied on the Mississippi to get goods to market."
      }
    ]
  }
];

// ==========================================
// UNIT 4: Period 4 (1800-1848)
// ==========================================
export const unit4Data: StudySection[] = [
  {
    id: "4.2",
    title: "4.2 The Rise of Political Parties and the Era of Jefferson",
    bulletPoints: [
      "<concept>Revolution of 1800</concept>: Peaceful transfer of power.",
      "Marshall Court strengthened federal power (<concept>Marbury v. Madison</concept>).",
      "Jefferson's Embargo."
    ],
    keyTerms: [
      { en: "Marbury v. Madison", zh: "马伯里诉麦迪逊案", definition: "Established the principle of judicial review. (确立了司法审查原则。)" },
      { en: "Revolution of 1800", zh: "1800年革命", definition: "Peaceful transfer of power between political parties. (政党之间权力的和平转移。)" }
    ],
    examNote: "Court vs. President power struggle.",
    practiceQuestions: [
      {
        id: "12",
        source: {
            text: "“The creation of a home market is not only necessary to procure for our agriculture a just reward... The object of protection is the establishment and perfection of the [manufacturing] arts.”\nHenry Clay, 1824",
            label: "Henry Clay Speech"
        },
        question: "12. The excerpt could best be used by historians studying which of the following in the early 1800s?",
        options: [
            "(A) The political debates over economic development",
            "(B) The lives of women working in new factories",
            "(C) The effects of new technologies on commerce",
            "(D) The value of British-manufactured imports"
        ],
        answer: "A",
        explanation: "Clay's American System sparked debate over tariffs and development."
      },
      {
        id: "13",
        question: "13. Which of the following was an interpretation of the speech by opponents of the goals Clay expressed in the excerpt?",
        options: [
            "(A) Clay was seeking to discourage factory production to protect traditional artisans.",
            "(B) Clay’s proposal would require the expansion of slavery to supply factory workers.",
            "(C) Clay’s manufacturing plan would benefit one section of the country more than others.",
            "(D) Clay was seeking to encourage an increase in imports of British manufactured goods."
        ],
        answer: "C",
        explanation: "South and West often felt the system favored the North."
      },
      {
        id: "14",
        question: "14. Which of the following describes an interpretation of Clay’s economic principles at the time as expressed in the excerpt?",
        options: [
            "(A) The sections of the United States should retain separate regional economies.",
            "(B) The farmers of the United States should switch to manufacturing jobs.",
            "(C) The United States should increase domestic manufacturing to promote prosperity.",
            "(D) The United States should never engage in foreign commerce."
        ],
        answer: "C",
        explanation: "He explicitly argues for 'protection' to perfect manufacturing arts."
      }
    ]
  },
  {
    id: "4.3",
    title: "4.3 Politics and Regional Interests",
    bulletPoints: [
      "Regional interests trumped national ones (Slavery, Tariffs).",
      "<concept>Louisiana Purchase</concept> doubled US size."
    ],
    keyTerms: [
      { en: "Louisiana Purchase", zh: "路易斯安那购地", definition: "Doubled US size and secured the Mississippi River. (使美国领土扩大一倍并确保了密西西比河。)" }
    ],
    examNote: "Louisiana Purchase raised constitutional questions for Jefferson.",
    practiceQuestions: [
      {
        id: "16",
        source: {
            text: "“WHEREAS it is declared by the act entitled ‘An act for the protection of the commerce and seamen of the United States, against the Tripolitan cruisers’...”\nThomas Jefferson, 1802",
            label: "Jefferson on Tripoli"
        },
        question: "16. The rhetorical purpose expressed in the excerpt would most likely have been interpreted as promoting which of the following?",
        options: [
            "(A) Expanding suffrage rights to all White men",
            "(B) Challenging Great Britain’s control of Canada",
            "(C) Using international commerce to expand United States influence",
            "(D) Investing in technology to make ocean voyages faster"
        ],
        answer: "C",
        explanation: "Protecting commerce suggests expanding influence/trade."
      },
      {
        id: "17",
        question: "17. The excerpt could best be used by historians studying which of the following?",
        options: [
            "(A) The creation of the Monroe Doctrine",
            "(B) The approval of the Louisiana Purchase",
            "(C) The abolition of the international slave trade",
            "(D) The passage of the Missouri Compromise"
        ],
        answer: "A",
        explanation: "Shows early assertion of US rights in foreign policy."
      },
      {
        id: "18",
        question: "18. President Jefferson sought the protections described in the excerpt most likely for the purpose of",
        options: [
            "(A) establishing trade routes",
            "(B) enlarging the size of the navy",
            "(C) supporting alliances with European nations",
            "(D) creating United States colonies"
        ],
        answer: "A",
        explanation: "Protecting commerce = establishing/maintaining trade routes."
      },
      {
        id: "19",
        source: {
            text: "“Louisiana as ceded by France is made part of the United States. Congress may make part of the United States other adjacent territories...”\nJames Madison, proposed constitutional amendment, 1803",
            label: "Madison Amendment"
        },
        question: "19. Which of the following best describes the historical situation in which the amendment was proposed?",
        options: [
            "(A) The Anti-Federalists sought to add a bill of rights to the Constitution.",
            "(B) The federal government sought to acquire more western land in North America.",
            "(C) The United States sought to forcibly remove American Indians...",
            "(D) The Constitutional Convention sought to establish the separation of powers..."
        ],
        answer: "B",
        explanation: "Refers to the Louisiana Purchase."
      },
      {
        id: "20",
        question: "20. Which of the following best describes a major purpose of the proposed amendment?",
        options: [
            "(A) To strengthen the United States alliance with France",
            "(B) To give individual states the legal right to secede from the Union",
            "(C) To give Congress additional constitutional powers",
            "(D) To give the president more control over negotiating treaties"
        ],
        answer: "C",
        explanation: "To clarify Congress's power to acquire/incorporate territory (a constitutional grey area)."
      },
      {
        id: "21",
        question: "21. Which of the following groups would mostly likely have supported this proposed amendment?",
        options: [
            "(A) Proponents of the supremacy of federal laws over state laws",
            "(B) Proponents of the expansion of the executive branch powers...",
            "(C) Advocates of the power of the Supreme Court to review federal laws",
            "(D) Advocates of limiting federal powers to those specifically written into the Constitution"
        ],
        answer: "D",
        explanation: "Strict constructionists (Jeffersonians) wanted specific written authority."
      }
    ]
  },
  {
    id: "4.4",
    title: "4.4 America on the World Stage",
    bulletPoints: [
      "<concept>Monroe Doctrine</concept>: Europe stay out of Americas.",
      "<concept>War of 1812</concept>: Asserted sovereignty against Britain."
    ],
    keyTerms: [
      { en: "Monroe Doctrine", zh: "门罗主义", definition: "Warned Europe against recolonizing the Americas. (警告欧洲不要重新殖民美洲。)" },
      { en: "War of 1812", zh: "1812年战争", definition: "Conflict with Britain confirming US sovereignty. (与英国的冲突，确认了美国的主权。)" }
    ],
    examNote: "Growth of nationalism post-1812.",
    practiceQuestions: [] 
  },
  {
    id: "4.5",
    title: "4.5 Market Revolution: Industrialization",
    bulletPoints: [
      "Textile mills (Lowell), Steam engine, Telegraph.",
      "Shift from home production to factories."
    ],
    keyTerms: [
      { en: "Market Revolution", zh: "市场革命", definition: "Shift to national markets and industrial production. (向全国市场和工业生产的转变。)" }
    ],
    examNote: "Changed gender roles (Lowell girls).",
    practiceQuestions: [
      {
        id: "33",
        source: {
            text: "“One of the first strikes of cotton-factory operatives... took place in Lowell, in October 1836... One of the girls stood on a pump, and gave vent to the feelings... declaring that it was their duty to resist all attempts at cutting down the wages.”\nHarriet Hanson Robinson, Loom and Spindle, 1898",
            label: "Lowell Strike"
        },
        question: "33. (SAQ) Using the excerpt, answer (a) POV, (b) purpose, (c) historical development.",
        essayPrompt: true,
        essaySubQuestions: ["(a) Point of view", "(b) Purpose", "(c) Historical development"]
      },
      {
        id: "34",
        question: "34. Which of the following explains how the growth of a market-based economy in the United States in the early 1800s most directly influenced changes in gender roles?",
        options: [
            "(A) As both men and women took paid employment, social and political inequality... declined significantly.",
            "(B) As an economy based on commercial transactions encouraged society to become more secular...",
            "(C) As home and the workplace became separated, women were increasingly expected to be responsible for housework and childcare while men took jobs outside the home.",
            "(D) As working for wages became more common, many people ceased to view the family as a refuge..."
        ],
        answer: "C",
        explanation: "Cult of Domesticity / Separate Spheres."
      }
    ]
  },
  {
    id: "4.6",
    title: "4.6 Market Revolution: Society and Culture",
    bulletPoints: [
      "Growth of middle class.",
      "Immigration (Irish/German).",
      "<concept>Cult of Domesticity</concept>."
    ],
    keyTerms: [
      { en: "Cult of Domesticity", zh: "家庭崇拜", definition: "Idealized women's role within the home. (理想化妇女在家庭中的角色。)" }
    ],
    examNote: "Immigration fueled nativism (Know-Nothings).",
    practiceQuestions: [
      {
        id: "38",
        question: "38. The development of the Second Great Awakening can best be linked to which of the following historical situations?",
        options: [
            "(A) The market revolution led to a larger number of Americans working for wages.",
            "(B) Increased geographical mobility aided travel to new regions and the sharing of ideas.",
            "(C) Ideals of Romanticism caused more people to question the principles of the nation's founders.",
            "(D) The growing abolitionist movement was predominately influenced by northern Protestant Christians."
        ],
        answer: "A",
        explanation: "Market Rev created anxiety/social change, fueling religious revival."
      }
    ]
  },
  {
    id: "4.7",
    title: "4.7 Expanding Democracy",
    bulletPoints: [
      "States eliminated property requirements, leading to <concept>Universal White Male Suffrage</concept>.",
      "Rise of <concept>Mass Politics</concept> and campaigning."
    ],
    keyTerms: [
      { en: "Universal White Male Suffrage", zh: "白人男性普选权", definition: "Removed property requirements for voting. (取消了投票的财产要求。)" },
      { en: "Mass Politics", zh: "大众政治", definition: "Rise of political campaigns appealing to the common man. (吸引普通民众的政治运动的兴起。)" }
    ],
    examNote: "Expansion of voting rights dropped property requirements.",
    practiceQuestions: [
      {
        id: "23",
        question: "23. Which of the following factors best explains the increase in White male suffrage in the early nineteenth century?",
        options: [
            "(A) Reaction to widespread political protest",
            "(B) Resistance to increased federal taxation",
            "(C) Amendments to the United States Constitution",
            "(D) Changes to property ownership requirements"
        ],
        answer: "D",
        explanation: "States dropped property qualifications."
      },
      {
        id: "24",
        question: "24. Evaluate the extent to which the market revolution led to an interconnected national economy in the period from 1800 to 1848.",
        essayPrompt: true,
        essaySubQuestions: ["(LEQ) Evaluate extent market revolution led to interconnected national economy..."]
      },
      {
        id: "35",
        question: "35. Which of the following best explains the cause of the emergence of new political parties in the early nineteenth century?",
        options: [
            "(A) Continued debates over the proper role of the federal government",
            "(B) Growing agreement regarding the issue of slavery",
            "(C) Declining support for westward territorial expansion",
            "(D) Persistent concern over the influence of foreign powers"
        ],
        answer: "A",
        explanation: "Debates over American System/Bank/Tariffs."
      },
      {
        id: "36",
        question: "36. Which of the following best explains the expansion of participatory democracy in the early nineteenth century?",
        options: [
            "(A) The abolition of slavery in most northern states",
            "(B) The growth of manufacturing along rivers and canals",
            "(C) The extension of suffrage rights to most adult White men",
            "(D) The influence of the early women’s rights movement"
        ],
        answer: "C",
        explanation: "Removal of property restrictions."
      }
    ]
  },
  {
    id: "4.8",
    title: "4.8 Jackson and Federal Power",
    bulletPoints: [
      "<concept>Andrew Jackson</concept> expanded executive power.",
      "<concept>Bank War</concept>, <concept>Nullification Crisis</concept>, Indian Removal."
    ],
    keyTerms: [
      { en: "Nullification Crisis", zh: "废止危机", definition: "SC attempt to void federal tariffs, opposed by Jackson. (南卡罗来纳试图废除联邦关税，遭到杰克逊反对。)" },
      { en: "Bank War", zh: "银行战争", definition: "Jackson's campaign to destroy the Second Bank of the US. (杰克逊摧毁美国第二银行的运动。)" },
      { en: "Andrew Jackson", zh: "安德鲁·杰克逊", definition: "President expanding executive power and championing the common man. (扩大行政权力并支持普通民众的总统。)" }
    ],
    examNote: "Jackson = Strong President, 'Common Man'.",
    practiceQuestions: [
      {
        id: "25",
        source: {
            text: "“A bank of the United States is... unauthorized by the Constitution... Many of our rich men have not been content with equal protection... but have besought us to make them richer by act of Congress.”\nAndrew Jackson, Bank Veto, 1832",
            label: "Jackson Veto"
        },
        question: "25. People who shared the views expressed in the excerpt most likely opposed which of the following?",
        options: [
            "(A) The expansion of suffrage rights to most White men",
            "(B) The maintenance of low tariffs...",
            "(C) The expansion of United States territory through war",
            "(D) The use of federal government funding for internal improvements"
        ],
        answer: "D",
        explanation: "Jacksonians opposed federal involvement in economy (Whig policies)."
      },
      {
        id: "26",
        question: "26. The excerpt best reflects which of the following developments during the first half of the nineteenth century?",
        options: [
            "(A) The formation of new political parties",
            "(B) The establishment of abolitionist groups",
            "(C) The increase of immigration from Europe",
            "(D) The emergence of regional cultures"
        ],
        answer: "A",
        explanation: "The Bank War solidified the Second Party System (Dems vs Whigs)."
      },
      {
        id: "27",
        question: "27. Which of the following factors best supports the argument in the excerpt?",
        options: [
            "(A) The rise in manufacturing had led to many people relocating...",
            "(B) The debates over the federal government’s proper role had intensified...",
            "(C) The public visibility of women...",
            "(D) The South had become increasingly reliant on producing..."
        ],
        answer: "B",
        explanation: "Jackson is arguing about the proper (limited) role of govt."
      },
      {
        id: "28",
        question: "28. Which of the following of Jackson’s policies undermined his position as described in the excerpt?",
        options: [
            "(A) Allowing territories to determine whether slavery should be legal...",
            "(B) Rejecting the Supreme Court’s power...",
            "(C) Using federal power to forcibly relocate American Indian groups",
            "(D) Encouraging individuals to settle west..."
        ],
        answer: "C",
        explanation: "Indian Removal was a massive use of federal power, contradicting his 'limited govt' rhetoric."
      }
    ]
  },
  {
    id: "4.9",
    title: "4.9 The Development of an American Culture",
    bulletPoints: [
      "Romanticism, Hudson River School.",
      "American Dictionary (<concept>Noah Webster</concept>) - linguistic independence."
    ],
    keyTerms: [
      { en: "Noah Webster", zh: "诺亚·韦伯斯特", definition: "Standardized American English to promote national culture. (标准化美式英语以促进民族文化。)" }
    ],
    examNote: "Cultural nationalism.",
    practiceQuestions: [
      {
        id: "5",
        source: {
            text: "“It is not only important, but, in a degree necessary, that the people of this country, should have an American Dictionary... differences must exist... Language is the expression of ideas...”\nNoah Webster, 1828",
            label: "Webster Preface"
        },
        question: "5. The excerpt best reflects which of the following developments?",
        options: [
            "(A) The establishment of tariffs on textiles...",
            "(B) The emergence of an abolitionist movement...",
            "(C) The increase of prosperity caused by the production...",
            "(D) The development of regional cultures increasingly defined by the presence of enslaved people"
        ],
        answer: "D",
        explanation: "Note: The question ID mapping from source PDF might be tricky here, but referring to the Jacobs excerpt above for context."
      },
      {
        id: "6",
        question: "6. The national identity described in the excerpt most strongly reflects the influence of which of the following?",
        options: [
            "(A) European precedents along with an American national culture",
            "(B) The English feudal system...",
            "(C) Independence movements and revolutions in Europe and Latin America",
            "(D) Antislavery activism..."
        ],
        answer: "A",
        explanation: "Webster mentions 'body of language is same as England' but 'differences must exist'."
      },
      {
        id: "7",
        question: "7. The historical concept of the American identity, as characterized in the excerpt, was most clearly distinguished from the identities of other nations by the",
        options: [
            "(A) enthusiasm for copying English practices...",
            "(B) movement toward establishing a capitalist economy",
            "(C) role women played...",
            "(D) importance of liberal ideas about natural rights and liberties"
        ],
        answer: "D",
        explanation: "He mentions 'different forms of government, different laws, institutions'."
      },
      {
        id: "8",
        question: "8. The excerpt best reflects which of the following historical situations in the early 1800s?",
        options: [
            "(A) The innovations in the market revolution...",
            "(B) The emergence of a new and distinctive American culture",
            "(C) The transition of the United States to a more participatory democracy",
            "(D) The importance of reading literacy among Americans"
        ],
        answer: "B",
        explanation: "Webster was key to forming a distinct culture."
      }
    ]
  },
  {
    id: "4.10",
    title: "4.10 The Second Great Awakening",
    bulletPoints: [
      "<concept>Second Great Awakening</concept>: Religious revival, camp meetings.",
      "Charles Grandison Finney.",
      "Inspired Reform Movements (Abolition, Temperance, Women's Rights)."
    ],
    keyTerms: [
      { en: "Second Great Awakening", zh: "第二次大觉醒", definition: "Religious revival inspiring social reform movements. (激发社会改革运动的宗教复兴。)" }
    ],
    examNote: "Perfectionism drove reform.",
    practiceQuestions: [
      {
        id: "15",
        question: "15. Which of the following most likely contributed to the emergence of the Second Great Awakening?",
        options: [
            "(A) The rise of the Whig Party",
            "(B) The election of President Andrew Jackson",
            "(C) The cultural responses to the Enlightenment",
            "(D) The emergence of a women’s rights movement"
        ],
        answer: "C",
        explanation: "Reaction against Enlightenment rationalism (Deism) towards emotional spirituality."
      },
      {
        id: "37",
        question: "37. Which of the following political changes most likely influenced the Second Great Awakening?",
        options: [
            "(A) The president called for the removal of American Indians...",
            "(B) Southern politicians threatened to nullify...",
            "(C) A participatory democracy expanded belief in the importance of the individual.",
            "(D) A series of judicial rulings..."
        ],
        answer: "C",
        explanation: "Emphasis on individual salvation mirrored expanding political democracy."
      }
    ]
  },
  {
    id: "4.11",
    title: "4.11 An Age of Reform",
    bulletPoints: [
      "<concept>Temperance</concept>, Prison Reform, Education (Horace Mann).",
      "Women's Rights (<concept>Seneca Falls</concept>)."
    ],
    keyTerms: [
      { en: "Temperance", zh: "禁酒运动", definition: "Movement to reduce or ban alcohol consumption. (减少或禁止酒精消费的运动。)" },
      { en: "Seneca Falls Convention", zh: "塞尼卡福尔斯会议", definition: "First women's rights convention in 1848. (1848年的第一次妇女权利大会。)" }
    ],
    examNote: "Connect to Second Great Awakening.",
    practiceQuestions: [
      {
        id: "29",
        source: {
            text: "“The great increase of drunkenness... led a number of philanthropic individuals... to consult together... The American Temperance Society’s object is... that drunkenness and all its evils will cease.”\nAmerican Temperance Society, 1835",
            label: "Temperance Report"
        },
        question: "29. Which of the following evidence was used by the American Temperance Society in the excerpt to explain why people would join the temperance movement?",
        options: [
            "(A) The abstention from alcohol would extend American life expectancy.",
            "(B) The development of treatments for alcoholism would change the habits of men.",
            "(C) The formation of a national movement would eliminate the consumption of alcohol.",
            "(D) The use of specific studies would convince people to believe the movement’s goals."
        ],
        answer: "D",
        explanation: "Excerpt mentions 'facts which had been... collected would prove this'."
      },
      {
        id: "30",
        question: "30. Which of the following evidence did the American Temperance Society in the excerpt use to support its argument about the need for the temperance movement?",
        options: [
            "(A) Federal government excise taxes...",
            "(B) Restrictions on alcohol...",
            "(C) Alcohol consumption damaged people’s physical and emotional well-being.",
            "(D) Men wasted too much money..."
        ],
        answer: "C",
        explanation: "Mentions injurious to 'health, the virtue, and the happiness'."
      },
      {
        id: "31",
        question: "31. The sentiments described in the excerpt best reflect which of the following developments?",
        options: [
            "(A) The use of public protest...",
            "(B) The emergence of reform movements during the Second Great Awakening",
            "(C) The establishment of trade relationships...",
            "(D) The expansion of United States control..."
        ],
        answer: "B",
        explanation: "Temperance was a key 2nd Great Awakening reform."
      },
      {
        id: "32",
        question: "32. The American Temperance Society used which of the following evidence in the excerpt to explain why it believed the temperance movement would be successful?",
        options: [
            "(A) Its supporters held the moral and religious high ground.",
            "(B) Its supporters were willing to use violence...",
            "(C) Its supporters were more likely to vote...",
            "(D) Its supporters used new transportation routes..."
        ],
        answer: "A",
        explanation: "Mentions 'divine blessing' and 'kind moral influence'."
      }
    ]
  },
  {
    id: "4.12",
    title: "4.12 African Americans in the Early Republic",
    bulletPoints: [
      "Slavery expanded (Cotton Gin).",
      "Rebellions: <concept>Nat Turner</concept>.",
      "Defenses of Slavery: 'Positive Good'."
    ],
    keyTerms: [
      { en: "Nat Turner", zh: "那特·特纳", definition: "Led a major slave rebellion causing stricter slave codes. (领导了导致更严厉奴隶法典的重大奴隶叛乱。)" }
    ],
    examNote: "Shift from 'Necessary Evil' to 'Positive Good'.",
    practiceQuestions: [
      {
        id: "2",
        source: {
            text: "“Not far from this time Nat Turner’s insurrection... broke out... It was a grand opportunity for the low Whites... to show their subserviency to the slaveholders... Colored people and slaves... suffered in an especial manner.”\nHarriet Ann Jacobs, Incidents in the Life of a Slave Girl, 1861",
            label: "Jacobs on Turner"
        },
        question: "2. Which of the following statements would an abolitionist claim supported the ideas expressed in the excerpt?",
        options: [
            "(A) Southern states had the authority to restrict...",
            "(B) The immorality of slavery had a widespread corrupting effect on Southern culture.",
            "(C) The Constitution held that enslaved people...",
            "(D) Southern interests depended on the labor..."
        ],
        answer: "B",
        explanation: "Shows how poor whites were corrupted into violence."
      },
      {
        id: "3",
        question: "3. Which of the following claims best aligns with the evidence in the excerpt about the relationship between enslaved African Americans and White Southern citizens?",
        options: [
            "(A) A majority of White citizens held slaves...",
            "(B) The attitudes of White citizens... differed by region...",
            "(C) A majority of poor White citizens benefited economically...",
            "(D) The slave system gave poor White citizens the feeling of social superiority over free and enslaved African Americans in a culture where African Americans held little power."
        ],
        answer: "D",
        explanation: "Low whites exercised 'brief authority' over blacks."
      },
      {
        id: "4",
        question: "4. Which of the following pieces of evidence best supports the excerpt’s depiction of reactions to slave rebellions?",
        options: [
            "(A) Southern states banned the importation...",
            "(B) Northerners agreed that slavery was a positive institution...",
            "(C) Additional restrictions were placed on enslaved and free African Americans.",
            "(D) The majority of slaveholders moved toward..."
        ],
        answer: "C",
        explanation: "Rebellions led to stricter Slave Codes."
      },
      {
        id: "9",
        source: {
            text: "“...Abolition and the Union cannot coexist... We of the South will not, cannot, surrender our institutions... I hold it [slavery] to be a good, as it has thus far proved itself to be...”\nJohn C. Calhoun, 1837",
            label: "Calhoun Positive Good"
        },
        question: "9. Which of the following resulted from arguments made by Southern politicians, such as the one in the excerpt, in the years prior to the Civil War?",
        options: [
            "(A) Slaveholders became more insistent that maintaining the slave system was essential to protecting the South and its way of life.",
            "(B) Many people in the South... became more willing to admit that slavery was a sin.",
            "(C) Abolitionists scheduled numerous speaking tours...",
            "(D) Congress passed legislation guaranteeing slavery..."
        ],
        answer: "A",
        explanation: "Shift to 'Positive Good' defense entrenched the system."
      },
      {
        id: "10",
        question: "10. The ideas expressed by John C. Calhoun and others who shared his views on slavery had which of the following effects on emerging abolitionist movements in the years leading up to the Civil War?",
        options: [
            "(A) Many abolitionist groups in the North began to question...",
            "(B) Arguments describing slavery as a “positive good” weakened the impact of abolitionist efforts to encourage White northerners to support emancipation.",
            "(C) As many people came to see slavery as part of the Southern way of life, attitudes on both sides of the slavery argument hardened so that political compromise became difficult.",
            "(D) Very few members of Congress accepted Calhoun’s..."
        ],
        answer: "C",
        explanation: "Hardening positions made compromise impossible."
      },
      {
        id: "11",
        question: "11. Which of the following most contributed to slaveholders such as Calhoun arguing in the 1830s and 1840s that slavery should be viewed as part of the Southern way of life?",
        options: [
            "(A) Slave rebellions in Haiti... had made many leaders... fear...",
            "(B) Abolitionists made up a majority of members of Congress...",
            "(C) Most Southern states had begun to allow slaves...",
            "(D) The sudden growth of Southern manufacturing..."
        ],
        answer: "A",
        explanation: "Fear of rebellion (Haiti, Turner) drove the defensive posture."
      }
    ]
  }
];

// ==========================================
// UNIT 5: Period 5 (1844-1877)
// ==========================================
export const unit5Data: StudySection[] = [
  {
    id: "5.2",
    title: "5.2 Manifest Destiny",
    bulletPoints: [
      "<concept>Manifest Destiny</concept>: God-given right to expand coast to coast.",
      "Acquisition of Oregon, Texas, California."
    ],
    keyTerms: [
      { en: "Manifest Destiny", zh: "昭昭天命", definition: "Belief in God-given right to expand westward. (相信上帝赋予的向西扩张的权利。)" }
    ],
    examNote: "Expansion fueled the slavery debate.",
    practiceQuestions: [
      {
        id: "1",
        source: {
            text: "“The cargo trade with San Francisco grew briskly... The numbers peaked in 1852... Governor Bonham announced that 30,000 Chinese had embarked from Hong Kong...”\nElizabeth Sinn, 2013\n\n“The California legislature passed the Foreign Miners’ Tax... to compel thousands of miners from Latin American and China to leave...”\nJean Pfaelzer, 2007",
            label: "Gold Rush Migration"
        },
        question: "1. (SAQ) Using the excerpts, answer (a) difference in interpretation, (b) comparison with other immigration, (c) historical effect.",
        essayPrompt: true,
        essaySubQuestions: ["(a) Difference between Sinn and Pfaelzer", "(b) Comparison with other immigration", "(c) Historical effect of immigration"]
      },
      {
        id: "32",
        question: "32. (SAQ) (a) Describe Manifest Destiny. (b) Explain one reason it emerged. (c) Similarity/Difference with 1600s migration.",
        essayPrompt: true,
        essaySubQuestions: ["(a) Concept of Manifest Destiny", "(b) Reason for emergence in 1840s", "(c) Similarity/Difference to 1600s"]
      }
    ]
  },
  {
    id: "5.3",
    title: "5.3 The Mexican-American War",
    bulletPoints: [
      "Polk provoked war to get California.",
      "Treaty of Guadalupe Hidalgo: <concept>Mexican Cession</concept>.",
      "<concept>Wilmot Proviso</concept>: Proposed ban on slavery in new lands (failed)."
    ],
    keyTerms: [
      { en: "Mexican Cession", zh: "墨西哥割让地", definition: "Land acquired from Mexico increasing sectional tension. (从墨西哥获得的土地，增加了地区紧张局势。)" },
      { en: "Wilmot Proviso", zh: "威尔莫特条款", definition: "Failed proposal to ban slavery in Mexican Cession lands. (禁止在墨西哥割让地实行奴隶制的失败提案。)" }
    ],
    examNote: "War heroes (Taylor) and land gains destabilized political balance.",
    practiceQuestions: [
      {
        id: "35",
        source: {
            text: "“We are justified in the face of the world, in having treated Mexico with more forbearance... America knows how to crush, as well as how to expand!” — Walt Whitman, 1846\n“President [Polk]... says: ‘Texas... had declared the [Rio Grande] to be the boundary...’ The truth is that Texas had agreed upon the Nueces... No man regards this war as just.” — Joshua Giddings, 1846",
            label: "Whitman vs. Giddings"
        },
        question: "35. Which of the following comparisons best describes Whitman’s and Giddings’ arguments about the Mexican-American War?",
        options: [
            "(A) Whitman believed the United States should show patience... while Giddings believed the country had tolerated abuses...",
            "(B) Whitman argued that the war was intended to deter bad behavior, while Giddings argued that the war represented aggression by the United States.",
            "(C) Giddings asserted that the nation entered the war as a last resort...",
            "(D) Giddings claimed that the war had popular support..."
        ],
        answer: "B",
        explanation: "Whitman sees justification; Giddings sees aggression for slavery."
      },
      {
        id: "36",
        question: "36. Based on their arguments in the excerpts, Giddings would likely agree with and Whitman would likely disagree with which of the following claims about the causes of the Mexican-American War?",
        options: [
            "(A) The United States sought the repayment of Mexican debts.",
            "(B) Mexico had killed Americans during a previous conflict in Texas.",
            "(C) The United States desired to expand slavery to Mexican territory.",
            "(D) Mexico had sent soldiers across the southern border of the United States."
        ],
        answer: "C",
        explanation: "Giddings explicitly links the war to the desire to extend slavery."
      },
      {
        id: "37",
        question: "37. Which of the following is a similarity between how Whitman and Giddings made their arguments?",
        options: [
            "(A) Both used examples of Mexico’s behavior to support their points.",
            "(B) Both sought to justify their positions to international observers.",
            "(C) Both drew on principles from the Constitution to make claims.",
            "(D) Both made religious appeals to prove their assertions."
        ],
        answer: "A",
        explanation: "Whitman cites rejection of Ambassador/debts; Giddings cites border dispute details."
      }
    ]
  },
  {
    id: "5.4",
    title: "5.4 The Compromise of 1850",
    bulletPoints: [
      "CA admitted as free state.",
      "Fugitive Slave Act strengthened (hated in North).",
      "<concept>Popular Sovereignty</concept> in UT/NM."
    ],
    keyTerms: [
      { en: "Compromise of 1850", zh: "1850年妥协案", definition: "Admitted CA as free state and strengthened Fugitive Slave Law. (接纳加州为自由州并加强了逃奴法。)" },
      { en: "Popular Sovereignty", zh: "主权在民", definition: "Letting settlers decide slavery status in territories. (让定居者决定领地的奴隶制地位。)" }
    ],
    examNote: "Clay's last compromise; failed to stop slide to war.",
    practiceQuestions: [
      {
        id: "6",
        source: {
            text: "“Then, if in this struggle of power and empire between the two classes of states a decision of California has taken place adverse to the wishes of the southern States... It is a decision made by California herself...”\nSenator Henry Clay, 1850",
            label: "Clay on California"
        },
        question: "6. The excerpt best reflects which of the following historical situations?",
        options: [
            "(A) Congressional leaders sought political compromise to resolve discord between the North and the South.",
            "(B) States in the Great Lakes region advocated to legalize slavery within their borders.",
            "(C) Senators appealed to the idea of American exceptionalism to encourage national unity.",
            "(D) The Supreme Court decision in the Dred Scott case reduced sectional conflict..."
        ],
        answer: "A",
        explanation: "Clay is arguing for the Compromise of 1850 (California admission)."
      },
      {
        id: "7",
        question: "7. The position expressed by Clay in the excerpt best serves as evidence of which of the following?",
        options: [
            "(A) Northern politicians showed less interest in California...",
            "(B) The United States Senate could not agree on treaty terms with Mexico.",
            "(C) The acquisition of new territories created disputes over the expansion of slavery.",
            "(D) Nativist groups opposed incorporating new states..."
        ],
        answer: "C",
        explanation: "California's entry as free state caused Southern backlash."
      },
      {
        id: "8",
        question: "8. Evidence in the excerpt best corroborates which of the following broader historical contexts?",
        options: [
            "(A) Expanded trade between the East and West Coasts...",
            "(B) Abolitionist activity undermined the ability of new territories to achieve statehood.",
            "(C) Southern states sought more proslavery seats in the United States Congress.",
            "(D) New political parties such as the Know-Nothings..."
        ],
        answer: "C",
        explanation: "The 'struggle of power' refers to the balance of Senate seats."
      }
    ]
  },
  {
    id: "5.6",
    title: "5.6 Failure of Compromise",
    bulletPoints: [
      "Kansas-Nebraska Act -> Bleeding Kansas.",
      "<concept>Dred Scott v. Sandford</concept>: Slaves are property, Missouri Comp unconstitutional."
    ],
    keyTerms: [
      { en: "Dred Scott Decision", zh: "德雷德·斯科特案", definition: "Ruled slaves were property, not citizens. (裁定奴隶是财产，不是公民。)" }
    ],
    examNote: "Dred Scott enraged North, delighted South, split Democrats.",
    practiceQuestions: [
      {
        id: "12",
        question: "12. The United States Supreme Court’s decision in Dred Scott v. Sandford (1857) represented a departure from earlier practices in which of the following ways?",
        options: [
            "(A) It established the principle of judicial review...",
            "(B) It introduced the idea of popular sovereignty...",
            "(C) It expanded fugitive slave laws...",
            "(D) It held that the federal government had no power to regulate slavery in federal territories acquired after the creation of the United States."
        ],
        answer: "D",
        explanation: "Overturned the Missouri Compromise precedent."
      }
    ]
  },
  {
    id: "5.7",
    title: "5.7 Election of 1860 and Secession",
    bulletPoints: [
      "<concept>Abraham Lincoln</concept> elected without a single Southern vote.",
      "<concept>Secession</concept> of SC, followed by Deep South.",
      "<concept>Crittenden Compromise</concept> failed."
    ],
    keyTerms: [
      { en: "Abraham Lincoln", zh: "亚伯拉罕·林肯", definition: "Election triggered secession; preserved the Union. (当选引发了分裂；维护了联邦。)" },
      { en: "Secession", zh: "脱离联邦", definition: "Southern states withdrawing from the Union. (南部各州退出联邦。)" },
      { en: "Crittenden Compromise", zh: "克里滕登妥协案", definition: "Failed attempt to protect slavery to avoid war. (为避免战争而保护奴隶制的失败尝试。)" }
    ],
    examNote: "Lincoln's platform was non-extension of slavery, not immediate abolition.",
    practiceQuestions: [
      {
        id: "20",
        source: {
            text: "“I am filled with deep emotion at finding myself standing here in the place... from which sprang the institutions under which we live... I have never had a feeling politically that did not spring from the sentiments embodied in the Declaration of Independence... Now, in my view of the present aspect of affairs, there need be no bloodshed and war...”\nPresident-elect Abraham Lincoln, Feb 1861",
            label: "Lincoln Independence Hall"
        },
        question: "20. The excerpt best serves as evidence for which of the following developments?",
        options: [
            "(A) Abraham Lincoln attempted to increase the size of the army...",
            "(B) Lincoln rejected allowing any additional states to join...",
            "(C) Lincoln sought to avoid violence over the issues that divided the country.",
            "(D) Lincoln intended to enforce the Kansas-Nebraska Act."
        ],
        answer: "C",
        explanation: "He explicitly states 'there need be no bloodshed and war'."
      },
      {
        id: "21",
        question: "21. The excerpt most likely reflects which of the following historical situations?",
        options: [
            "(A) Abraham Lincoln won all of the electoral college votes...",
            "(B) Formerly enslaved people were given the right to vote...",
            "(C) Southern states refused to participate...",
            "(D) States in the South had begun seceding after the presidential election."
        ],
        answer: "D",
        explanation: "Context is Feb 1861, post-election, post-secession of Deep South."
      },
      {
        id: "22",
        question: "22. Evidence in the excerpt best corroborates which of the following?",
        options: [
            "(A) Southern politicians would not abandon slavery, and they believed Lincoln was a threat to that system.",
            "(B) Sectional divisions were not as deep as many thought...",
            "(C) Political leadership in previous administrations had successfully limited sectional conflict.",
            "(D) Lincoln viewed foreign influences as serious threats..."
        ],
        answer: "A",
        explanation: "Lincoln appeals to the Declaration (liberty), which threatened the Southern system."
      }
    ]
  },
  {
    id: "5.8",
    title: "5.8 Military Conflict in the Civil War",
    bulletPoints: [
      "Union Advantages: Population, Industry, Railroads.",
      "Confederate Advantages: Defensive war, Generals.",
      "<concept>Total War</concept> (Sherman)."
    ],
    keyTerms: [
      { en: "Total War", zh: "全面战争", definition: "Destroying enemy resources and infrastructure to force surrender. (摧毁敌人资源和基础设施以迫使投降。)" }
    ],
    examNote: "Analyze the shift from limited war to total war.",
    practiceQuestions: [
      {
        id: "3",
        source: {
            text: "UNION AND CONFEDERATE SOLDIERS BY PROFESSION (Table) / MILITARIES (Table)\nUnion: 47.5% Farmers, 25% Skilled Labor\nConfederacy: 61.5% Farmers, 14% Skilled Labor\nCasualties: Union > Confederate",
            label: "Civil War Stats"
        },
        question: "3. The data in the tables indicate which of the following?",
        options: [
            "(A) Confederate forces suffered more casualties...",
            "(B) The Confederacy lost more of its skilled workers...",
            "(C) The Union lost a greater percentage of its population...",
            "(D) Confederate armies lost a greater proportion of its soldiers than did the Union."
        ],
        answer: "D",
        explanation: "Confederate casualties (483k) vs Enlistment (1.2m) is a higher ratio than Union."
      },
      {
        id: "4",
        question: "4. The data in the first table most directly indicate which of the following about the professions of soldiers in the Civil War?",
        options: [
            "(A) The Confederacy enlisted more factory workers...",
            "(B) The Confederacy relied more heavily on agricultural workers to fill its armies than did the Union.",
            "(C) The majority of soldiers in both... were sharecroppers.",
            "(D) The Confederacy enlisted more skilled workers..."
        ],
        answer: "B",
        explanation: "61.5% Farmers in Confederacy vs 47.5% in Union."
      },
      {
        id: "34",
        question: "34. Which of the following factors can best be used to explain the Union victory in the Civil War?",
        options: [
            "(A) Superior military leadership, particularly early in the war",
            "(B) Greater population and industrial development",
            "(C) Stronger resilience and ideological commitment...",
            "(D) Better understanding of contested territory..."
        ],
        answer: "B",
        explanation: "Union material advantages were decisive."
      }
    ]
  },
  {
    id: "5.9",
    title: "5.9 Government Policies During the Civil War",
    bulletPoints: [
      "<concept>Emancipation Proclamation</concept> changed war aim to slavery.",
      "African Americans enlisted (54th Mass).",
      "Lincoln suspended Habeas Corpus."
    ],
    keyTerms: [
      { en: "Emancipation Proclamation", zh: "解放奴隶宣言", definition: "Freed slaves in rebellious states, changing war aims. (解放反叛州的奴隶，改变了战争目标。)" }
    ],
    examNote: "War for Union -> War for Freedom.",
    practiceQuestions: [
      {
        id: "9",
        source: {
            text: "“Whether you are or are not, entitled to all the rights of citizenship... By enlisting in the service of your country... you stop the mouths of [cynics]... Enlist and you make this your country...”\nFrederick Douglass, 1863",
            label: "Douglass on Enlistment"
        },
        question: "9. Ideas expressed by Douglass in the excerpt were most likely interpreted as supporting which of the following arguments?",
        options: [
            "(A) The war would make African Americans feel free.",
            "(B) The war was the product of years of injustice...",
            "(C) The war would take enormous sacrifice...",
            "(D) The war was no longer just about preserving the union of the states."
        ],
        answer: "D",
        explanation: "Enlistment of Blacks made the war about rights/citizenship, not just Union."
      },
      {
        id: "10",
        question: "10. Which of the following best explains Douglass’ point of view in the excerpt?",
        options: [
            "(A) African American enlistment would enable the Union Army to prevail...",
            "(B) Once African American men enlisted, Northern White soldiers would accept them...",
            "(C) Shared sacrifice would help advance African American men’s claims to United States citizenship.",
            "(D) Northern politicians overwhelmingly favored enlistment..."
        ],
        answer: "C",
        explanation: "He explicitly argues fighting makes 'this your country'."
      },
      {
        id: "27",
        source: {
            text: "Document 6: Abraham Lincoln letter to James Conkling, 1863. 'You dislike the emancipation proclamation... I think the constitution invests its commander-in-chief, with the law of war...'",
            label: "Lincoln Documents"
        },
        question: "27. (DBQ) Evaluate the extent of change in ideas about emancipation during the Civil War.",
        essayPrompt: true,
        essaySubQuestions: ["(DBQ) Evaluate extent of change in ideas about emancipation..."]
      }
    ]
  },
  {
    id: "5.10",
    title: "5.10 Reconstruction",
    bulletPoints: [
      "13th/14th/15th Amendments.",
      "<concept>Radical Republicans</concept> vs. Johnson.",
      "Ended by <concept>Compromise of 1877</concept>."
    ],
    keyTerms: [
      { en: "Compromise of 1877", zh: "1877年妥协案", definition: "Ended Reconstruction by removing federal troops. (通过撤出联邦军队结束了重建。)" },
      { en: "Radical Republicans", zh: "激进共和党人", definition: "Congressmen seeking strict South punishment and black rights. (寻求严惩南方和黑人权利的国会议员。)" }
    ],
    examNote: "Successes (Constitutional) vs Failures (Social/Economic).",
    practiceQuestions: [
      {
        id: "13",
        question: "13. Which of the following factors contributed most directly to the end of slavery in the United States?",
        options: [
            "(A) The movement of settlers to the West...",
            "(B) The arrival of immigrants...",
            "(C) The advocacy of slavery as central to the South’s economy...",
            "(D) The Union victory in the Civil War led to the ratification of the Thirteenth Amendment."
        ],
        answer: "D",
        explanation: "Military victory allowed for the Constitutional ban."
      },
      {
        id: "18",
        source: {
            text: "“Since the surrender... we have broken the material shackles of four million slaves... But in what have we enlarged their liberty of thought?... Unless the rebel states... should be made republican in spirit... all our blood and treasure will have been spent in vain.”\nThaddeus Stevens, 1867",
            label: "Stevens Speech"
        },
        question: "18. Which of the following pieces of evidence could best be used to refute Stevens’ claim in the excerpt that the Union had done little for formerly enslaved people by 1867?",
        options: [
            "(A) The assistance granted to formerly enslaved people to seek work in Northern factories",
            "(B) The creation of schools by the Freedmen’s Bureau for formerly enslaved people",
            "(C) The widespread redistribution of land...",
            "(D) The adoption of work as sharecroppers..."
        ],
        answer: "B",
        explanation: "Freedmen's Bureau schools were a concrete step towards liberty of thought."
      },
      {
        id: "19",
        question: "19. Which of the following developments could best be used as evidence to support Stevens’ claim about African American suffrage in the last paragraph of the excerpt?",
        options: [
            "(A) Republican candidates won most presidential electoral votes in the North...",
            "(B) Many Northern business leaders supported the Republican Party...",
            "(C) Democrats dominated the Southern states after suppressing African American voting rights.",
            "(D) President Ulysses S. Grant used federal authority..."
        ],
        answer: "C",
        explanation: "Stevens predicted without black suffrage, rebels would rule. The 'Redeemers' proved him right."
      },
      {
        id: "33",
        question: "33. Evaluate the most significant differences in ideas of regional identity in the North and in the South during Reconstruction from 1865 to 1877.",
        essayPrompt: true,
        essaySubQuestions: ["(LEQ) Evaluate significant differences in regional identity North vs South during Reconstruction..."]
      }
    ]
  }
];

// ==========================================
// UNIT 6: Period 6 (1865-1898)
// ==========================================
export const unit6Data: StudySection[] = [
  {
    id: "6.2",
    title: "6.2 Westward Expansion: Economic Development",
    bulletPoints: [
      "Transcontinental Railroads (Pacific Railway Act).",
      "Mining, Ranching, Farming (<concept>Homestead Act</concept>).",
      "Decimation of Bison."
    ],
    keyTerms: [
      { en: "Homestead Act", zh: "宅地法", definition: "Provided free land to settlers improving it. (向改良土地的定居者提供免费土地。)" }
    ],
    examNote: "Govt subsidies built the West.",
    practiceQuestions: [
      {
        id: "1",
        question: "1. Access to natural resources for businesses changed from the mid-1800s to the late 1800s most directly as a result of which of the following factors?",
        options: [
            "(A) The invention of the automobile...",
            "(B) The establishment of national parks...",
            "(C) The emergence of new scientific theories...",
            "(D) The expansion of communication systems such as the electric telegraph"
        ],
        answer: "D",
        explanation: "Telegraph and Rail integrated resource extraction."
      },
      {
        id: "2",
        question: "2. Which of the following developments best explains changes in agricultural production in the United States during the 1880s and 1890s?",
        options: [
            "(A) New systems of transportation integrated farming into national markets.",
            "(B) Farmers established new plantations...",
            "(C) The Civil War devastated farms...",
            "(D) Commercial farms increasingly relied on labor provided by immigrants."
        ],
        answer: "A",
        explanation: "Railroads made large-scale commercial farming possible."
      },
      {
        id: "27",
        source: {
            text: "[Graph: Eastbound Freight by Rail from California, 1873-1892 showing massive increase]",
            label: "Rail Freight Graph"
        },
        question: "27. Which of the following helps to explain the development of railroad transportation as depicted in the graph?",
        options: [
            "(A) Growth of support from farmers...",
            "(B) Forced relocation of American Indians...",
            "(C) Distribution of federal government subsidies to railroad corporations",
            "(D) Increase of competition..."
        ],
        answer: "C",
        explanation: "Land grants and loans fueled construction."
      }
    ]
  },
  {
    id: "6.3",
    title: "6.3 Westward Expansion: Social and Cultural Development",
    bulletPoints: [
      "Conflict with Natives: Little Bighorn, Wounded Knee.",
      "Assimilation Policy: <concept>Dawes Act</concept> (break up tribes).",
      "Ghost Dance."
    ],
    keyTerms: [
      { en: "Dawes Act", zh: "道斯法案", definition: "Divided tribal lands to assimilate Native Americans. (分割部落土地以同化印第安人。)" }
    ],
    examNote: "Forced assimilation vs sovereignty.",
    practiceQuestions: [
      {
        id: "3",
        source: {
            text: "“All Indian peoples in the years after the Civil War saw their sovereignty erode... Reformers pushed the federal government toward direct supervision...” — Richard White, 1991\n“As reformers and federal officials alike recognized, the key to ‘assimilation’ was ‘detribalization’... Congress enacted the General Allotment Act...” — Steven Hahn, 2016",
            label: "White vs Hahn"
        },
        question: "3. Which of the following is a difference between White’s and Hahn’s claims in the excerpts about how American Indian societies changed in the late 1800s?",
        options: [
            "(A) White claims that reservations reduced American Indian autonomy... while Hahn claims reservations could be used to resist federal encroachment.",
            "(B) White argues that federal supervision... decreased...",
            "(C) White asserts that American Indians came to be governed directly...",
            "(D) White contends that American Indians retained possession..."
        ],
        answer: "A",
        explanation: "Hahn argues the reservation could become a 'site of... resistance', deepening tribal attachments."
      },
      {
        id: "4",
        question: "4. The claims made by White and Hahn about United States policies toward American Indians in the late nineteenth century are similar in that they both support which of the following arguments?",
        options: [
            "(A) The federal government sought to grant members of American Indian tribes United States citizenship.",
            "(B) The United States Congress saw treaties as the best way...",
            "(C) Federal officials desired to encourage the adoption of White American lifestyles by American Indians.",
            "(D) The United States wanted to force American Indians to provide labor..."
        ],
        answer: "C",
        explanation: "Both describe efforts to suppress Indian norms and instill Protestant/White values (assimilation)."
      },
      {
        id: "5",
        question: "5. Which of the following is a similarity between White’s and Hahn’s overall arguments in the excerpts about interactions between American Indians and the United States in the late 1800s?",
        options: [
            "(A) Both argue that the United States government desired to recognize the sovereignty...",
            "(B) Both claim that United States officials sought to restrict the authority of tribes over individuals.",
            "(C) Both assert that American Indian community connections strengthened...",
            "(D) Both contend that new United States laws caused American Indians to abandon..."
        ],
        answer: "B",
        explanation: "Both highlight the attack on tribal sovereignty/authority."
      }
    ]
  },
  {
    id: "6.4",
    title: "6.4 The New South",
    bulletPoints: [
      "Sharecropping replaced slavery.",
      "<concept>Plessy v. Ferguson</concept>: Segregation legal.",
      "Washington vs. Du Bois debates."
    ],
    keyTerms: [
      { en: "Plessy v. Ferguson", zh: "普莱西诉弗格森案", definition: "Upheld 'separate but equal' segregation. (支持“隔离但平等”的种族隔离。)" }
    ],
    examNote: "Industrialization attempts in South largely failed.",
    practiceQuestions: [
      {
        id: "16",
        source: {
            text: "“The old South rested everything on slavery and agriculture... The new South presents a perfect democracy... a diversified industry that meets the complex need of this complex age.”\nHenry W. Grady, 1886",
            label: "Grady New South"
        },
        question: "16. Which of the following arguments about Southern society in the late 1800s could the excerpt’s point of view best be used to support?",
        options: [
            "(A) Southern migrants believed the Northern factories offered better job opportunities.",
            "(B) Southern farmers desired to adopt cotton sharecropping.",
            "(C) Southern African Americans secured new constitutional rights...",
            "(D) Southern politicians promoted economic integration with the North."
        ],
        answer: "D",
        explanation: "Grady promoted industrialization and integration with the North."
      },
      {
        id: "37",
        source: {
            text: "“To those of the white race who look to the incoming of those of foreign birth... I would repeat what I say to my own race, ‘Cast down your bucket where you are.’... we shall stand by you with a devotion that no foreigner can approach...” — Booker T. Washington, 1895\n“General [Gideon J.] Pillow... suggested that a company be formed... to place reliable agents... at San Francisco and New York... to bring... immigrants from Europe, and [Chinese]... The negroes have taken to other vocations also, and have left the corn...” — General Gideon Pillow, 1869",
            label: "Washington vs Pillow"
        },
        question: "37. Which of the following describes a difference between Washington’s and Pillow’s arguments in the excerpts?",
        options: [
            "(A) Washington argues in favor of bringing Chinese immigrants...",
            "(B) Washington asserts that there should be biracial cooperation on economic development, while Pillow asserts that African Americans should be excluded from the southern economy.",
            "(C) Pillow advocates against labor strikes...",
            "(D) Pillow proposes that immigrant laborers should be recruited to work in agriculture, while Washington proposes that African Americans should be recruited instead."
        ],
        answer: "D",
        explanation: "Pillow wants immigrants; Washington wants whites to hire Blacks ('cast down bucket')."
      }
    ]
  },
  {
    id: "6.6",
    title: "6.6 The Rise of Industrial Capitalism",
    bulletPoints: [
      "Monopolies/Trusts (Carnegie, Rockefeller).",
      "Laissez-Faire economics.",
      "<concept>Social Darwinism</concept> vs <concept>Gospel of Wealth</concept>."
    ],
    keyTerms: [
      { en: "Social Darwinism", zh: "社会达尔文主义", definition: "Applied 'survival of the fittest' to society and business. (将“适者生存”应用于社会和商业。)" },
      { en: "Gospel of Wealth", zh: "财富的福音", definition: "Wealthy have a duty to improve society via philanthropy. (富人有责任通过慈善事业改善社会。)" }
    ],
    examNote: "Justification for wealth inequality.",
    practiceQuestions: [
      {
        id: "6",
        source: {
            text: "“The problem of poverty and wealth... will be practically solved whenever the time of the [wealthy] few is given... for the best good of that portion of the community... What is the best gift... a free library occupies the first place...”\nAndrew Carnegie, 1889",
            label: "Gospel of Wealth"
        },
        question: "6. The excerpt best serves as evidence for which of the following developments in the late 1800s?",
        options: [
            "(A) The impact of the construction of transcontinental railroads...",
            "(B) The growing support for labor unions...",
            "(C) The emergence of arguments that wealthy people had a moral obligation to help society",
            "(D) The decline of urban centers..."
        ],
        answer: "C",
        explanation: "This is the core of the Gospel of Wealth."
      },
      {
        id: "19",
        source: {
            text: "“Economically speaking, aggregated [accumulated] capital will be more and more essential... It seems to me certain that all aggregated capital will fall more and more under personal control... The waste of capital... in this country between 1800 and 1850... was enormous... due to ignorance and bad management, especially to State control...”\nWilliam Graham Sumner, 1883",
            label: "Sumner Social Classes"
        },
        question: "19. The excerpt best reflects which of the following economic developments in the late 1800s?",
        options: [
            "(A) The rise in demand for immigrant labor...",
            "(B) The political advocacy for seeking overseas markets",
            "(C) The increase in wealth inequality in United States society",
            "(D) The reduction in conflict between managers and workers"
        ],
        answer: "C",
        explanation: "Sumner defends the accumulation of capital by the 'competent', reflecting inequality."
      },
      {
        id: "20",
        question: "20. The practices of big-business leaders in the late 1800s best reflect which of the following actions illustrated by the excerpt?",
        options: [
            "(A) Big-business leaders misused most of the money...",
            "(B) Big-business leaders cared little about the working conditions...",
            "(C) Big-business leaders supported government efforts...",
            "(D) Big-business leaders used their influence to facilitate rapid economic growth."
        ],
        answer: "D",
        explanation: "Sumner argues capital aggregation pushes development 'at an unprecedented rate'."
      }
    ]
  },
  {
    id: "6.9",
    title: "6.9 Responses to Immigration",
    bulletPoints: [
      "<concept>New Immigrants</concept>: S/E Europe.",
      "Nativism: APA, <concept>Chinese Exclusion Act</concept> (1882)."
    ],
    keyTerms: [
      { en: "Chinese Exclusion Act", zh: "排华法案", definition: "Banned Chinese labor immigration. (禁止中国劳工移民。)" },
      { en: "New Immigrants", zh: "新移民", definition: "Arrivals from Southern/Eastern Europe facing nativism. (来自南欧/东欧并面临排外主义的移民。)" }
    ],
    examNote: "Nativism rises in economic downturns.",
    practiceQuestions: [
      {
        id: "31",
        source: {
            text: "[Graph: Chinese Immigration drops to near zero after 1882]",
            label: "Immigration Graph"
        },
        question: "31. Which of the following was a long-term development that contributed to the change in Chinese immigration depicted in the graph between 1875 and 1885?",
        options: [
            "(A) Chinese laborers competed with White laborers for jobs and mineral wealth during the 1850s and 1860s.",
            "(B) Chinese recruits were used to replace White soldiers...",
            "(C) Chinese immigrants filled most of the factory jobs...",
            "(D) Chinese farmers settled American Indian lands..."
        ],
        answer: "A",
        explanation: "Labor competition drove the political pressure for the Exclusion Act."
      }
    ]
  },
  {
    id: "6.11",
    title: "6.11 Reform in the Gilded Age",
    bulletPoints: [
      "<concept>Social Gospel</concept>: Churches should tackle social issues.",
      "Settlement Houses (Jane Addams)."
    ],
    keyTerms: [
      { en: "Social Gospel", zh: "社会福音", definition: "Christian duty to solve urban social problems. (解决城市社会问题的基督徒责任。)" }
    ],
    examNote: "Precursor to Progressivism.",
    practiceQuestions: [
      {
        id: "22",
        source: {
            text: "“The progress of society consists largely in separating... people into groups... It is a great gain to humanity to have industry specialized... We have, however, in society, an agency which is expressly intended to perform this very service of social integration... It is the Christian Church.”\nWashington Gladden, 1897",
            label: "Gladden Social Gospel"
        },
        question: "22. Which of the following arguments about society during the Gilded Age could Gladden’s purpose in the excerpt best be used to support?",
        options: [
            "(A) Socialists became the most prominent leaders...",
            "(B) Religious leaders advocated withdrawal from society...",
            "(C) Agrarian reformers commonly used religious metaphors...",
            "(D) Advocates of the Social Gospel emphasized putting religious principles into practice in society."
        ],
        answer: "D",
        explanation: "Gladden is a key figure of the Social Gospel, seeking social integration through the church."
      }
    ]
  },
  {
    id: "6.13",
    title: "6.13 Politics in the Gilded Age",
    bulletPoints: [
      "<concept>Political Machine</concept> (Tammany Hall).",
      "Patronage/Spoils System.",
      "Populist Party emerged."
    ],
    keyTerms: [
      { en: "Political Machine", zh: "政治机器", definition: "Urban organization trading services for votes. (以服务换取选票的城市组织。)" }
    ],
    examNote: "Corruption led to civil service reform (Pendleton Act).",
    practiceQuestions: [
      {
        id: "9",
        source: {
            text: "“The [political] machine represented the dominant urban political institution... By 1890 Irish bosses ran most of the big-city Democratic machines... Irish naturalization and voter registration rates were the highest...”\nSteven P. Erie, Rainbow's End, 1990",
            label: "Irish Political Machines"
        },
        question: "9. Which of the following pieces of historical evidence would best modify the claim in the last paragraph of the excerpt?",
        options: [
            "(A) Many members of Congress sought to restrict the ability of new immigrants...",
            "(B) State government leaders passed laws to take control of fire and police departments...",
            "(C) Radical Republicans passed a law that allowed for federal supervision of local elections and the prosecution of voter fraud.",
            "(D) Some Democratic political machines continued Republican fiscal policies..."
        ],
        answer: "C",
        explanation: "Federal supervision would weaken the machine's control described."
      }
    ]
  }
];

// ==========================================
// UNIT 7: Period 7 (1890-1945)
// ==========================================
export const unit7Data: StudySection[] = [
  {
    id: "7.2",
    title: "7.2 Imperialism: Debates",
    bulletPoints: [
      "Imperialists: Markets, Naval Power (<concept>Alfred Thayer Mahan</concept>), White Man's Burden.",
      "Anti-Imperialists: Consent of governed, racism."
    ],
    keyTerms: [
      { en: "Alfred Thayer Mahan", zh: "马汉", definition: "Argued naval power was key to global dominance. (主张海军力量是全球霸权的关键。)" }
    ],
    examNote: "Shift from isolationism to interventionism.",
    practiceQuestions: [
      {
        id: "15",
        source: {
            text: "“Manila... is the prize and the pearl of the East... it will... enable American enterprise... to take a master share in all the trade of the Orient! We have been told that arguments like these are sordid. Sordid indeed! ... A policy which proposes to open wider markets...”\nHenry Cabot Lodge, 1900",
            label: "Lodge on Philippines"
        },
        question: "15. Which of the following best explains Lodge’s point of view on markets in the excerpt?",
        options: [
            "(A) Many Americans believed that acquiring island territories would encourage economic development.",
            "(B) Republican business leaders lobbied for imperial expansion...",
            "(C) Political leaders claimed that the lives of Native Americans...",
            "(D) Democrats argued that the United States should focus on domestic..."
        ],
        answer: "A",
        explanation: "Lodge argues acquisition leads to 'great profit' and 'wider markets'."
      },
      {
        id: "16",
        question: "16. Which of the following explains the historical situation that led Lodge to deliver the speech in the excerpt?",
        options: [
            "(A) The United States came to control new colonial possessions after the Spanish-American War.",
            "(B) The United States negotiated territorial exchanges...",
            "(C) The United States invaded Pacific islands...",
            "(D) The United States sought continued employment overseas..."
        ],
        answer: "A",
        explanation: "Speech is 1900, right after 1898 Spanish-American War."
      },
      {
        id: "17",
        question: "17. Which of the following best explains the historical situation that caused opponents of Lodge to call arguments such as the ones in the excerpt “sordid”?",
        options: [
            "(A) Many Americans asserted that the Philippines should become a state.",
            "(B) Many Filipinos joined a nationalist movement seeking independence from the United States.",
            "(C) Many reformers asserted the racial equality...",
            "(D) Many manufacturers claimed that expanded trade..."
        ],
        answer: "B",
        explanation: "The Philippine-American War (insurrection) made the acquisition bloody and controversial."
      }
    ]
  },
  {
    id: "7.3",
    title: "7.3 The Spanish-American War",
    bulletPoints: [
      "US intervention in Cuba (<concept>USS Maine</concept>), acquisition of Philippines/Puerto Rico/Guam.",
      "<concept>Insular Cases</concept> determined constitutional rights didn't automatically follow the flag."
    ],
    keyTerms: [
      { en: "USS Maine", zh: "缅因号战列舰", definition: "Explosion blamed on Spain, triggering war. (爆炸归咎于西班牙，引发了战争。)" },
      { en: "Insular Cases", zh: "海岛案例", definition: "Ruled Constitution doesn't fully apply to territories. (裁定宪法不完全适用于领地。)" }
    ],
    examNote: "Marked the emergence of the US as a global power.",
    practiceQuestions: [
      {
        id: "21",
        source: {
            text: "“Resolved, That the United States hereby disclaims any disposition or intention to exercise sovereignty, jurisdiction, or control over said island except for the pacification thereof, and asserts its determination, when that is accomplished, to leave the government and control of the island to its people.”\nTeller Amendment, 1898",
            label: "Teller Amendment"
        },
        question: "21. The excerpt most directly reflects which of the following goals for the United States during the late nineteenth century?",
        options: [
            "(A) To join an alliance with European powers to maintain control of the Western Hemisphere",
            "(B) To expand trade with Asia through the acquisition of naval bases",
            "(C) To justify intervention in the conflict between Spain and Cuba without annexation",
            "(D) To prevent the expansion of Japanese influence in the Pacific"
        ],
        answer: "C",
        explanation: "The amendment disclaimed US intent to annex Cuba, framing the war as one for liberation."
      },
      {
        id: "22",
        question: "22. The circumstances surrounding the passage of the amendment in the excerpt were most similar to which of the following?",
        options: [
            "(A) The debate over the annexation of Texas before the Mexican-American War",
            "(B) The acquisition of the Oregon Territory from Great Britain",
            "(C) The purchase of Alaska from Russia",
            "(D) The annexation of Hawaii by joint resolution"
        ],
        answer: "A",
        explanation: "Both situations involved debates over acquiring territory that could alter the national character."
      }
    ]
  },
  {
    id: "7.4",
    title: "7.4 The Progressives",
    bulletPoints: [
      "Reformers: Middle class, women, journalists (<concept>Muckrakers</concept>).",
      "Goals: Regulate big business, protect consumers, conservation."
    ],
    keyTerms: [
      { en: "Muckrakers", zh: "揭黑记者", definition: "Journalists exposing corruption and social ills. (揭露腐败和社会弊病的记者。)" }
    ],
    examNote: "Contrast Conservation (Pinchot - use wisely) vs Preservation (Muir - don't touch).",
    practiceQuestions: [
      {
        id: "18",
        source: {
            text: "“Hetch Hetchy Valley... is a grand landscape garden... This most precious and sublime feature of the Yosemite National Park... is in danger of being dammed... The proponents of the dam scheme bring forward a lot of bad arguments...”\nJohn Muir, 1912",
            label: "Muir on Hetch Hetchy"
        },
        question: "18. Which of the following arguments could best be supported by the purpose of the excerpt?",
        options: [
            "(A) Urbanization led to the transformation of the natural landscape in every part of the country.",
            "(B) Industrialization resulted in the use of fewer raw materials...",
            "(C) Reformers encouraged the more active protection of natural resources.",
            "(D) Wartime mobilization contributed to the use of national parks..."
        ],
        answer: "C",
        explanation: "Muir is a key figure in preservation/protection."
      },
      {
        id: "20",
        question: "20. Which of the following arguments about Progressives could Muir’s point of view best be used to support?",
        options: [
            "(A) They were advocates for the control of natural resources by corporations...",
            "(B) They were supportive of federal regulation of the economy in order to limit the impact of industrialization.",
            "(C) They were concerned that suburbanization...",
            "(D) They were focused on ensuring the health of people..."
        ],
        answer: "B",
        explanation: "Muir opposes a 'commercial scheme' (industrialization impact) on public land."
      }
    ]
  },
  {
    id: "7.5",
    title: "7.5 World War I: Military and Diplomacy",
    bulletPoints: [
      "Entered 1917: Unrestricted Sub Warfare, Zimmerman Note.",
      "Wilson's <concept>14 Points</concept> (<concept>League of Nations</concept>).",
      "Treaty of Versailles rejected by Senate."
    ],
    keyTerms: [
      { en: "League of Nations", zh: "国际联盟", definition: "International peace body US refused to join. (美国拒绝加入的国际和平机构。)" },
      { en: "14 Points", zh: "十四点原则", definition: "Wilson's plan for peace and self-determination. (威尔逊的和平与自决计划。)" }
    ],
    examNote: "Tension between Idealism (Wilson) and Isolationism (Lodge).",
    practiceQuestions: [
      {
        id: "7",
        source: {
            text: "“Who has registered the knowledge or approval of the American people... in declaring war upon Germany?... The espionage bills, the conscription bills... [are] proof that those responsible for this war fear that it has no popular support...”\nSenator Robert La Follette, 1917",
            label: "La Follette Anti-War"
        },
        question: "7. Which of the following contexts helps to explain the debate in which La Follette was participating in the excerpt?",
        options: [
            "(A) Some Americans opposed the launching of imperial ventures...",
            "(B) International conflict led to disagreements over the role of the United States in the world.",
            "(C) The earlier military victory in the Spanish-American War...",
            "(D) The repeated episodes of economic crisis..."
        ],
        answer: "B",
        explanation: "Debate over intervention vs neutrality/isolationism."
      }
    ]
  },
  {
    id: "7.6",
    title: "7.6 World War I: Home Front",
    bulletPoints: [
      "<concept>Committee on Public Information</concept> used propaganda.",
      "<concept>Espionage and Sedition Acts</concept> restricted civil liberties (<concept>Schenck v. United States</concept>).",
      "<concept>Great Migration</concept> of African Americans to North."
    ],
    keyTerms: [
      { en: "Espionage and Sedition Acts", zh: "间谍法和煽动法", definition: "WWI laws silencing government criticism. (一战期间压制批评政府言论的法律。)" },
      { en: "Schenck v. United States", zh: "申克诉美国案", definition: "Limited free speech presenting 'clear and present danger'. (限制存在“明显而现实危险”的言论自由。)" },
      { en: "Great Migration", zh: "大迁徙", definition: "African Americans moving North for jobs. (非裔美国人为了工作向北迁移。)" }
    ],
    examNote: "Restrictions on civil liberties during wartime.",
    practiceQuestions: [
      {
        id: "30",
        source: {
            text: "“The question in every case is whether the words used are used in such circumstances and are of such a nature as to create a clear and present danger that they will bring about the substantive evils that Congress has a right to prevent.”\nJustice Oliver Wendell Holmes, Schenck v. United States, 1919",
            label: "Schenck Decision"
        },
        question: "30. The ruling in the excerpt was most directly a response to which of the following?",
        options: [
            "(A) Nativist opposition to immigration from Southern and Eastern Europe",
            "(B) Dissent against the United States entry into World War I",
            "(C) Fears of communist infiltration of the United States government",
            "(D) The violent suppression of labor strikes by federal troops"
        ],
        answer: "B",
        explanation: "Schenck was distributing anti-draft pamphlets, protesting WWI entry."
      },
      {
        id: "31",
        question: "31. Which of the following principles was established by the Supreme Court decision in the excerpt?",
        options: [
            "(A) The federal government has the power to restrict free speech during wartime.",
            "(B) States cannot tax federal institutions.",
            "(C) Separate but equal facilities are constitutional.",
            "(D) The executive branch has the authority to intern citizens during wartime."
        ],
        answer: "A",
        explanation: "'Clear and present danger' test allows limits on First Amendment."
      }
    ]
  },
  {
    id: "7.7",
    title: "7.7 1920s: Innovations in Communication and Technology",
    bulletPoints: [
      "Rise of <concept>Radio</concept> and <concept>Cinema</concept> created mass national culture.",
      "Standard of living rose; <concept>Model T</concept> Ford revolutionized transportation."
    ],
    keyTerms: [
      { en: "Radio", zh: "收音机", definition: "Mass media creating a unified national culture. (创造统一民族文化的大众媒体。)" },
      { en: "Model T", zh: "T型车", definition: "Affordable car revolutionizing transportation. (彻底改变交通方式的平价汽车。)" }
    ],
    examNote: "Technology fostered a unified national culture but also consumer debt.",
    practiceQuestions: [
      {
        id: "35",
        source: {
            text: "“The radio and the telephone and the movie... have bound us together... We are no longer a collection of small communities... We are becoming a single great community.”\nCalvin Coolidge, 1924",
            label: "Coolidge on Technology"
        },
        question: "35. Which of the following developments in the 1920s best supports the sentiment expressed in the excerpt?",
        options: [
            "(A) The rise of a national consumer culture",
            "(B) The growth of the conservation movement",
            "(C) The increase in immigration from Asia",
            "(D) The decline of labor unions"
        ],
        answer: "A",
        explanation: "Mass media technologies created a shared national culture."
      }
    ]
  },
  {
    id: "7.8",
    title: "7.8 1920s: Cultural and Political Controversies",
    bulletPoints: [
      "Conflict: Modernism vs <concept>Fundamentalism</concept> (<concept>Scopes Trial</concept>).",
      "Nativism: <concept>Immigration Act of 1924</concept> (Quotas) and resurgence of <concept>KKK</concept>.",
      "<concept>Harlem Renaissance</concept> celebrated African American culture."
    ],
    keyTerms: [
      { en: "Scopes Trial", zh: "斯科普斯审判", definition: "Clash between evolution science and religious fundamentalism. (进化论科学与宗教原教旨主义的冲突。)" },
      { en: "Harlem Renaissance", zh: "哈莱姆文艺复兴", definition: "Black cultural explosion in arts and music. (黑人在艺术和音乐方面的文化爆发。)" },
      { en: "Immigration Act of 1924", zh: "1924年移民法", definition: "Quotas restricting Southern/Eastern Europeans and Asians. (限制南欧/东欧人和亚洲人的配额。)" }
    ],
    examNote: "Cultural wars: Urban/Modern vs Rural/Traditional.",
    practiceQuestions: [
      {
        id: "40",
        source: {
            text: "“The Klan... is a movement of the plain people... It is a protest... against the displacement of Americanism by alienism... It is a protest against the new moral laxity...”\nHiram Evans, Imperial Wizard of the KKK, 1926",
            label: "KKK on Americanism"
        },
        question: "40. The sentiments expressed in the excerpt were most directly a reaction to which of the following developments in the 1920s?",
        options: [
            "(A) The changing social norms and demographics of urban America",
            "(B) The expansion of the federal government's regulatory power",
            "(C) The economic instability caused by the Great Depression",
            "(D) The involvement of the United States in international affairs"
        ],
        answer: "A",
        explanation: "Reaction against modernism, immigration, and urban values."
      },
      {
        id: "41",
        question: "41. Which of the following groups would have been most likely to oppose the views expressed in the excerpt?",
        options: [
            "(A) Rural Protestants in the South",
            "(B) Recent immigrants from Southern and Eastern Europe",
            "(C) Members of the temperance movement",
            "(D) Supporters of the Immigration Act of 1924"
        ],
        answer: "B",
        explanation: "The KKK targeted these immigrants as 'alien'."
      }
    ]
  },
  {
    id: "7.9",
    title: "7.9 The Great Depression",
    bulletPoints: [
      "Caused by overproduction, speculation (<concept>Buying on Margin</concept>), and uneven wealth.",
      "<concept>Hoovervilles</concept> symbolized President Hoover's perceived inaction."
    ],
    keyTerms: [
      { en: "Buying on Margin", zh: "保证金购买", definition: "Risky stock purchase with borrowed money. (用借来的钱购买股票的高风险行为。)" },
      { en: "Hoovervilles", zh: "胡佛村", definition: "Depression shantytowns named after the President. (以总统名字命名的大萧条时期棚户区。)" },
      { en: "Dust Bowl", zh: "尘碗", definition: "Drought and soil erosion displacing farmers. (干旱和土壤侵蚀导致农民流离失所。)" }
    ],
    examNote: "Shift from rugged individualism to demand for government intervention.",
    practiceQuestions: [
      {
        id: "45",
        source: {
            text: "[Graph: US Unemployment Rate, 1929-1941, showing a spike to 25% in 1933 and staying high until 1941]",
            label: "Unemployment Graph"
        },
        question: "45. The trend depicted in the graph for the years 1929 to 1933 was most directly caused by which of the following?",
        options: [
            "(A) The collapse of the banking system and contraction of credit",
            "(B) The transition from a wartime to a peacetime economy",
            "(C) The scarcity of labor due to restrictive immigration laws",
            "(D) The excessive regulation of business by the federal government"
        ],
        answer: "A",
        explanation: "Bank failures wiped out savings and froze investment."
      }
    ]
  },
  {
    id: "7.10",
    title: "7.10 The New Deal",
    bulletPoints: [
      "Response to Great Depression.",
      "Relief (CCC), Recovery (AAA), Reform (FDIC, SSA) - <concept>New Deal</concept>.",
      "Shifted black vote to Democrats."
    ],
    keyTerms: [
      { en: "New Deal", zh: "新政", definition: "FDR's programs for relief, recovery, and reform. (罗斯福的救济、复苏和改革计划。)" }
    ],
    examNote: "Didn't end Depression (WWII did), but created safety net.",
    practiceQuestions: [
      {
        id: "39",
        question: "39. Governmental policies enacted during the New Deal most strongly demonstrate a continuity with which of the following earlier developments?",
        options: [
            "(A) Progressive reformers demanded stricter regulation of the economy.",
            "(B) Populists attempted to get the United States to adopt the silver standard...",
            "(C) Imperialists claimed that the United States needed to gain colonies...",
            "(D) Nativists advocated restrictions..."
        ],
        answer: "A",
        explanation: "New Deal regulation (SEC, etc.) continued Progressive goals."
      }
    ]
  },
  {
    id: "7.11",
    title: "7.11 Interwar Foreign Policy",
    bulletPoints: [
      "US pursued unilateral foreign policy (<concept>Kellogg-Briand Pact</concept>).",
      "<concept>Neutrality Acts</concept> (1930s) tried to keep US out of war.",
      "<concept>Lend-Lease Act</concept> marked end of neutrality."
    ],
    keyTerms: [
      { en: "Neutrality Acts", zh: "中立法案", definition: "Laws aiming to keep US out of WWII. (旨在使美国置身于二战之外的法律。)" },
      { en: "Lend-Lease Act", zh: "租借法案", definition: "Allowed US to arm Allies despite neutrality. (允许美国在保持中立的情况下武装盟友。)" }
    ],
    examNote: "Gradual shift from isolation to intervention as Fascism rose.",
    practiceQuestions: [
      {
        id: "50",
        source: {
            text: "“The United States must remain neutral... We cannot be the policeman of the world... Engaging in foreign wars will only bring ruin to our democracy.”\nSenator Gerald Nye, 1936",
            label: "Nye Committee View"
        },
        question: "50. The sentiments expressed in the excerpt most directly contributed to which of the following?",
        options: [
            "(A) The passage of the Neutrality Acts",
            "(B) The ratification of the United Nations Charter",
            "(C) The implementation of the Marshall Plan",
            "(D) The decision to drop the atomic bomb"
        ],
        answer: "A",
        explanation: "Isolationist sentiment led Congress to ban arms sales to belligerents."
      }
    ]
  },
  {
    id: "7.12",
    title: "7.12 World War II: Mobilization",
    bulletPoints: [
      "Ended the Great Depression; massive federal spending.",
      "Opportunities for women (<concept>Rosie the Riveter</concept>) and minorities (<concept>Double V Campaign</concept>).",
      "Civil liberties violation: <concept>Japanese Internment</concept> (<concept>Korematsu v. United States</concept>)."
    ],
    keyTerms: [
      { en: "Rosie the Riveter", zh: "铆工罗西", definition: "Symbol of women in wartime industry. (战时工业中女性的象征。)" },
      { en: "Korematsu v. United States", zh: "凯末松诉美国案", definition: "Upheld Japanese internment as military necessity. (维持日裔拘留为军事必要。)" }
    ],
    examNote: "War mobilized the entire society and economy.",
    practiceQuestions: [
      {
        id: "55",
        source: {
            text: "“Korematsu was not excluded from the Military Area because of hostility to him or his race... but because we are at war... the military authorities feared an invasion of our West Coast...”\nJustice Hugo Black, Korematsu v. United States, 1944",
            label: "Korematsu Majority Opinion"
        },
        question: "55. The decision in Korematsu v. United States most directly reflected which of the following historical patterns?",
        options: [
            "(A) The restriction of civil liberties during wartime",
            "(B) The expansion of voting rights to minority groups",
            "(C) The integration of the armed forces",
            "(D) The promotion of cultural pluralism"
        ],
        answer: "A",
        explanation: "Similar to Schenck (WWI) and Lincoln (Civil War), rights were limited for security."
      }
    ]
  },
  {
    id: "7.13",
    title: "7.13 World War II: Military",
    bulletPoints: [
      "Strategy: <concept>Island Hopping</concept> in Pacific, D-Day in Europe.",
      "Ended with <concept>Manhattan Project</concept> (Atomic Bomb)."
    ],
    keyTerms: [
      { en: "Manhattan Project", zh: "曼哈顿计划", definition: "Secret development of the atomic bomb. (原子弹的秘密研发。)" },
      { en: "Island Hopping", zh: "跳岛战术", definition: "Strategy to capture strategic Pacific islands. (夺取战略性太平洋岛屿的战略。)" }
    ],
    examNote: "Technological superiority and industrial capacity were decisive.",
    practiceQuestions: [
      {
        id: "58",
        source: {
            text: "“The use of this weapon was to shorten the war and save American lives... We have used it against those who attacked us without warning at Pearl Harbor...”\nHarry S. Truman, 1945",
            label: "Truman on Atomic Bomb"
        },
        question: "58. Truman’s justification for using the atomic bomb was primarily based on which of the following?",
        options: [
            "(A) Military necessity to prevent a costly invasion of Japan",
            "(B) A desire to intimidate the Soviet Union",
            "(C) Revenge for the treatment of prisoners of war",
            "(D) Testing the effectiveness of new technology"
        ],
        answer: "A",
        explanation: "Primary stated goal was ending the war quickly to save lives."
      }
    ]
  },
  {
    id: "7.14",
    title: "7.14 Postwar Diplomacy",
    bulletPoints: [
      "<concept>Yalta Conference</concept> decided fate of post-war Europe.",
      "US joined <concept>United Nations</concept>, departing from isolationism."
    ],
    keyTerms: [
      { en: "Yalta Conference", zh: "雅尔塔会议", definition: "Allied meeting planning post-war Europe. (盟军规划战后欧洲的会议。)" },
      { en: "United Nations", zh: "联合国", definition: "Global peacekeeping body joined by US. (美国加入的全球维和机构。)" }
    ],
    examNote: "US emerged as a global superpower.",
    practiceQuestions: [
      {
        id: "60",
        question: "60. The United States participation in the United Nations in 1945 marked a significant departure from which earlier foreign policy tradition?",
        options: [
            "(A) Isolationism after World War I",
            "(B) Manifest Destiny",
            "(C) The Monroe Doctrine",
            "(D) Big Stick Diplomacy"
        ],
        answer: "A",
        explanation: "The US rejected the League of Nations (1919) but embraced the UN (1945)."
      }
    ]
  }
];

// ==========================================
// UNIT 8: Period 8 (1945-1980)
// ==========================================
export const unit8Data: StudySection[] = [
  {
    id: "8.2",
    title: "8.2 The Cold War from 1945 to 1980",
    bulletPoints: [
      "<concept>Containment</concept>: Truman Doctrine, Marshall Plan, NATO.",
      "Korea & Vietnam (Proxy Wars).",
      "<concept>Détente</concept> (Nixon)."
    ],
    keyTerms: [
      { en: "Containment", zh: "遏制政策", definition: "Strategy to stop the spread of communism. (阻止共产主义蔓延的战略。)" },
      { en: "Détente", zh: "缓和政策", definition: "Easing of Cold War tensions under Nixon. (尼克松时期冷战紧张局势的缓和。)" }
    ],
    examNote: "Analyze continuity/change in Cold War policy.",
    practiceQuestions: [
      {
        id: "17",
        source: {
            text: "“We face a hostile ideology—global in scope... We must guard against the acquisition of unwarranted influence... by the military-industrial complex.” — Eisenhower, 1961\n“The implacable Communist drive for power... We must step up crash programs on the ultimate weapon...” — JFK, 1960",
            label: "Eisenhower vs JFK"
        },
        question: "17. The excerpts best support which of the following arguments about postwar United States foreign policy?",
        options: [
            "(A) Some Americans called for the United States to reduce tensions...",
            "(B) Fear of Soviet expansion led to greater United States international involvement.",
            "(C) The United States sought to recolonize...",
            "(D) Many Americans opposed the creation of new alliances..."
        ],
        answer: "B",
        explanation: "Both cite the global communist threat driving policy."
      },
      {
        id: "27",
        source: {
            text: "“From Stettin in the Baltic to Trieste in the Adriatic, an iron curtain has descended... all these famous cities... lie in what I must call the Soviet sphere...”\nWinston Churchill, 1946",
            label: "Iron Curtain"
        },
        question: "27. The fact that a former British prime minister expressed the ideas in the excerpt to an audience in the United States helped promote which of the following?",
        options: [
            "(A) United States support for British efforts...",
            "(B) A greater United States willingness to share nuclear weapons...",
            "(C) A decision by the United States to withdraw troops...",
            "(D) The participation of both Britain and the United States in an international collective security system"
        ],
        answer: "D",
        explanation: "Led to NATO."
      }
    ]
  },
  {
    id: "8.3",
    title: "8.3 The Red Scare",
    bulletPoints: [
      "Fear of communist infiltration: <concept>McCarthyism</concept> and <concept>HUAC</concept>.",
      "Rosenbergs executed for espionage."
    ],
    keyTerms: [
      { en: "McCarthyism", zh: "麦卡锡主义", definition: "Aggressive anti-communist accusations without evidence. (没有证据的激进反共指控。)" },
      { en: "HUAC", zh: "众议院非美活动调查委员会", definition: "Committee investigating internal communist influence. (调查内部共产主义影响的委员会。)" }
    ],
    examNote: "Balance between national security and civil liberties.",
    practiceQuestions: [
      {
        id: "12",
        source: {
            text: "“The State Department is infested with communists. I have here in my hand a list of 205... a list of names that were made known to the Secretary of State as being members of the Communist Party and who nevertheless are still working and shaping policy...”\nJoseph McCarthy, 1950",
            label: "McCarthy Speech"
        },
        question: "12. The rhetoric in the excerpt was most likely a reaction to which of the following?",
        options: [
            "(A) The success of the Marshall Plan in Europe",
            "(B) The Soviet Union's development of an atomic bomb and the fall of China to communism",
            "(C) The desegregation of the armed forces",
            "(D) The Watergate scandal"
        ],
        answer: "B",
        explanation: "External communist successes fueled domestic paranoia."
      }
    ]
  },
  {
    id: "8.4",
    title: "8.4 Economy After 1945",
    bulletPoints: [
      "<concept>GI Bill</concept> provided education and housing loans.",
      "Migration to the <concept>Sun Belt</concept>."
    ],
    keyTerms: [
      { en: "GI Bill", zh: "退伍军人权利法案", definition: "Benefits for veterans fueling the middle class. (资助退伍军人从而壮大中产阶级的福利。)" },
      { en: "Sun Belt", zh: "阳光地带", definition: "Southern/Western region seeing population growth. (人口增长的南部/西部地区。)" }
    ],
    examNote: "Post-war prosperity and demographic shifts.",
    practiceQuestions: [
      {
        id: "15",
        question: "15. Which of the following most directly contributed to the rapid growth of the suburbs in the 1950s?",
        options: [
            "(A) The availability of low-interest loans for veterans",
            "(B) The decline of the automobile industry",
            "(C) The decrease in the birth rate",
            "(D) The migration of African Americans to rural areas"
        ],
        answer: "A",
        explanation: "VA loans (GI Bill) made home ownership affordable."
      }
    ]
  },
  {
    id: "8.5",
    title: "8.5 Culture after 1945",
    bulletPoints: [
      "Suburbanization (<concept>Levittown</concept>).",
      "<concept>Baby Boom</concept>.",
      "Conformity vs. <concept>Counterculture</concept>."
    ],
    keyTerms: [
      { en: "Levittown", zh: "莱维敦", definition: "Mass-produced suburbs symbolizing conformity. (象征一致性的大规模生产郊区。)" },
      { en: "Baby Boom", zh: "婴儿潮", definition: "Post-war population explosion driving consumerism. (推动消费主义的战后人口爆炸。)" },
      { en: "Counterculture", zh: "反主流文化", definition: "Youth movement rejecting mainstream values. (拒绝主流价值观的青年运动。)" }
    ],
    examNote: "Mass culture and TV.",
    practiceQuestions: [
      {
        id: "3",
        source: {
            text: "“Answer: When it’s used in Levittown... a house... to buy for only $8,990... PLUS free use of Levittown’s championship swimming pools...”\nAdvertisement, 1951",
            label: "Levittown Ad"
        },
        question: "3. The advertisement best provides evidence for which of the following developments in the 1950s?",
        options: [
            "(A) The increase in homogeneity in postwar society",
            "(B) The efforts by civil rights activists...",
            "(C) The rejection by some artists...",
            "(D) The spread of fear of communist infiltration..."
        ],
        answer: "A",
        explanation: "Planned communities promoted homogeneity."
      },
      {
        id: "44",
        source: {
            text: "“The Organization men... are the ones of our middle class who have left home... to take the vows of organization life... The pressures of the group, the frustrations of individual creativity...”\nWilliam H. Whyte, The Organization Man, 1956",
            label: "Organization Man"
        },
        question: "44. Whyte’s concern in the excerpt for “the pressures of the group...” best provides evidence for which of the following developments in the 1950s?",
        options: [
            "(A) The emphasis on conformity in suburban communities",
            "(B) The expansion of higher education...",
            "(C) The creation of international alliances...",
            "(D) The investigations of supposed communists..."
        ],
        answer: "A",
        explanation: "Critique of corporate/suburban conformity."
      }
    ]
  },
  {
    id: "8.6",
    title: "8.6 Early Steps in the Civil Rights Movement",
    bulletPoints: [
      "<concept>Brown v. Board of Education</concept> (1954) overturned Plessy.",
      "<concept>Montgomery Bus Boycott</concept> launched MLK."
    ],
    keyTerms: [
      { en: "Brown v. Board of Education", zh: "布朗诉教育委员会案", definition: "Ended segregation in public schools. (结束了公立学校的种族隔离。)" },
      { en: "Montgomery Bus Boycott", zh: "蒙哥马利巴士抵制运动", definition: "Protest launching the Civil Rights movement. (发起了民权运动的抗议活动。)" }
    ],
    examNote: "Legal challenges and non-violent protest.",
    practiceQuestions: [
      {
        id: "20",
        source: {
            text: "“We conclude that in the field of public education the doctrine of 'separate but equal' has no place. Separate educational facilities are inherently unequal.”\nChief Justice Earl Warren, Brown v. Board of Education, 1954",
            label: "Brown Decision"
        },
        question: "20. The decision in the excerpt overturned which of the following earlier Supreme Court rulings?",
        options: [
            "(A) Dred Scott v. Sandford",
            "(B) Plessy v. Ferguson",
            "(C) Korematsu v. United States",
            "(D) Schenck v. United States"
        ],
        answer: "B",
        explanation: "Plessy established 'separate but equal'; Brown struck it down."
      }
    ]
  },
  {
    id: "8.7",
    title: "8.7 America as a World Power",
    bulletPoints: [
      "Intervention in Middle East (<concept>Suez Crisis</concept>) and Latin America.",
      "<concept>Military-Industrial Complex</concept> warned by Eisenhower."
    ],
    keyTerms: [
      { en: "Domino Theory", zh: "多米诺骨牌理论", definition: "Belief that if one nation falls to communism, others will. (相信如果一个国家陷入共产主义，其他国家也会随之陷落。)" },
      { en: "Military-Industrial Complex", zh: "军工复合体", definition: "Alliance between defense industry and government. (国防工业与政府之间的联盟。)" }
    ],
    examNote: "Cold War extended to Third World (proxy conflicts).",
    practiceQuestions: [
      {
        id: "25",
        source: {
            text: "“In the councils of government, we must guard against the acquisition of unwarranted influence, whether sought or unsought, by the military-industrial complex.”\nDwight D. Eisenhower, Farewell Address, 1961",
            label: "Eisenhower Farewell"
        },
        question: "25. Eisenhower’s warning in the excerpt was most likely a response to which of the following?",
        options: [
            "(A) The growth of the defense industry during the Cold War",
            "(B) The decline of American manufacturing",
            "(C) The protests against the Vietnam War",
            "(D) The rise of the counterculture"
        ],
        answer: "A",
        explanation: "Permanent armaments industry created a powerful lobby."
      }
    ]
  },
  {
    id: "8.8",
    title: "8.8 The Vietnam War",
    bulletPoints: [
      "<concept>Gulf of Tonkin Resolution</concept> gave LBJ war powers.",
      "Anti-war protests grew after <concept>Tet Offensive</concept>."
    ],
    keyTerms: [
      { en: "Gulf of Tonkin Resolution", zh: "东京湾决议", definition: "Gave LBJ unlimited war powers in Vietnam. (赋予林登·约翰逊在越南无限的战争权力。)" },
      { en: "Tet Offensive", zh: "春节攻势", definition: "Attack turning US opinion against Vietnam War. (使美国舆论反对越南战争的进攻。)" }
    ],
    examNote: "War led to loss of trust in government.",
    practiceQuestions: [
      {
        id: "30",
        source: {
            text: "“Resolved... That the Congress approves and supports the determination of the President, as Commander in Chief, to take all necessary measures to repel any armed attack against the forces of the United States...”\nGulf of Tonkin Resolution, 1964",
            label: "Gulf of Tonkin"
        },
        question: "30. The resolution in the excerpt resulted in which of the following?",
        options: [
            "(A) A declaration of war against North Vietnam",
            "(B) The rapid escalation of United States military involvement in Vietnam",
            "(C) The withdrawal of French troops from Indochina",
            "(D) The impeachment of President Lyndon B. Johnson"
        ],
        answer: "B",
        explanation: "It gave LBJ a blank check to deploy ground troops."
      }
    ]
  },
  {
    id: "8.9",
    title: "8.9 The Great Society",
    bulletPoints: [
      "LBJ's domestic agenda: <concept>Medicare</concept>, <concept>Medicaid</concept>, Civil Rights Act of 1964.",
      "War on Poverty."
    ],
    keyTerms: [
      { en: "Great Society", zh: "伟大社会", definition: "LBJ's war on poverty and social injustice. (林登·约翰逊对贫困和社会不公的宣战。)" },
      { en: "Medicare", zh: "医疗保险", definition: "Health insurance for the elderly. (老年人健康保险。)" }
    ],
    examNote: "High point of liberalism; derailed by Vietnam costs.",
    practiceQuestions: [
      {
        id: "35",
        source: {
            text: "“This administration today, here and now, declares unconditional war on poverty in America... It will not be a short or easy struggle...”\nLyndon B. Johnson, 1964",
            label: "LBJ War on Poverty"
        },
        question: "35. The goals described in the excerpt were most similar to those of which earlier reform movement?",
        options: [
            "(A) The New Deal",
            "(B) The Nullification Crisis",
            "(C) The Gilded Age Laissez-faire",
            "(D) The American System"
        ],
        answer: "A",
        explanation: "Great Society sought to expand the social safety net established by the New Deal."
      }
    ]
  },
  {
    id: "8.10",
    title: "8.10 The African American Civil Rights Movement (1960s)",
    bulletPoints: [
      "Legal victories (Brown v Board).",
      "Direct action (MLK, Sit-ins).",
      "Shift to Black Power (<concept>Black Panthers</concept>)."
    ],
    keyTerms: [
      { en: "Black Panthers", zh: "黑豹党", definition: "Militant group advocating Black Power. (主张黑人权力的激进组织。)" }
    ],
    examNote: "Know the difference between Phase 1 (Legal/Nonviolent) and Phase 2 (Radical).",
    practiceQuestions: [
      {
        id: "10",
        source: {
            text: "“We want freedom... We want power to determine the destiny of our Black community... We want all Black men to be exempt from military service...”\nBlack Panther Party Platform, 1966",
            label: "Ten Point Program"
        },
        question: "10. The opinions expressed in the excerpt are most similar to those of the American Indian Movement in that both groups",
        options: [
            "(A) believed that the United States should not be involved in foreign wars...",
            "(B) asserted that state and local governments should have more power...",
            "(C) argued that the United States had a responsibility to provide compensation for past injustices",
            "(D) claimed that the United States had a responsibility to enact laws..."
        ],
        answer: "C",
        explanation: "Both demanded redress/sovereignty rather than just integration."
      }
    ]
  },
  {
    id: "8.11",
    title: "8.11 The Civil Rights Movement Expands",
    bulletPoints: [
      "Women: <concept>Betty Friedan</concept> (Feminine Mystique), NOW, <concept>ERA</concept>.",
      "Gay Rights: <concept>Stonewall Inn</concept>.",
      "Latinos: <concept>Cesar Chavez</concept> (UFW)."
    ],
    keyTerms: [
      { en: "Cesar Chavez", zh: "瑟萨·查维斯", definition: "Organized farm workers for better rights. (组织农场工人争取更好权利。)" },
      { en: "Betty Friedan", zh: "贝蒂·弗里丹", definition: "Feminist author sparking women's movement. (引发妇女运动的女权主义作家。)" },
      { en: "Stonewall Inn", zh: "石墙酒吧", definition: "Riot sparking the gay rights movement. (引发同性恋权利运动的骚乱。)" }
    ],
    examNote: "Other groups used the African American civil rights model.",
    practiceQuestions: [
      {
        id: "40",
        source: {
            text: "“The problem lay buried, unspoken, for many years in the minds of American women... 'I feel empty somehow... incomplete.'... We can no longer ignore that voice within women that says: 'I want something more than my husband and my children and my home.'”\nBetty Friedan, The Feminine Mystique, 1963",
            label: "Feminine Mystique"
        },
        question: "40. The ideas expressed in the excerpt most directly contributed to which of the following?",
        options: [
            "(A) The ratification of the Equal Rights Amendment",
            "(B) The rise of the Second Wave feminist movement",
            "(C) The return to the cult of domesticity",
            "(D) The decline in women's participation in the workforce"
        ],
        answer: "B",
        explanation: "Friedan articulated the discontent of housewives, sparking modern feminism."
      }
    ]
  },
  {
    id: "8.12",
    title: "8.12 Youth Culture of the 1960s",
    bulletPoints: [
      "<concept>Woodstock</concept>, Sexual Revolution.",
      "SDS and the New Left."
    ],
    keyTerms: [
      { en: "Woodstock", zh: "伍德斯托克音乐节", definition: "Festival symbolizing counterculture. (象征反主流文化的节日。)" }
    ],
    examNote: "Generational gap widened.",
    practiceQuestions: [
      {
        id: "45",
        question: "45. The counterculture movement of the 1960s was primarily characterized by which of the following?",
        options: [
            "(A) A rejection of traditional middle-class values and materialism",
            "(B) A strong support for the Vietnam War",
            "(C) A desire to return to the isolationism of the 1930s",
            "(D) An embrace of corporate capitalism"
        ],
        answer: "A",
        explanation: "Hippies rejected the conformity of their parents' generation."
      }
    ]
  },
  {
    id: "8.13",
    title: "8.13 The Environment and Natural Resources",
    bulletPoints: [
      "<concept>Rachel Carson</concept>'s Silent Spring sparked movement.",
      "Nixon created <concept>EPA</concept> and signed Clean Air Act."
    ],
    keyTerms: [
      { en: "Rachel Carson", zh: "瑞秋·卡森", definition: "Author warning of pesticide dangers. (警告农药危害的作家。)" },
      { en: "EPA", zh: "环保署", definition: "Agency creating environmental regulations. (制定环境法规的机构。)" }
    ],
    examNote: "Environmental awareness grew in the 1970s.",
    practiceQuestions: [
      {
        id: "50",
        source: {
            text: "“The most alarming of all man's assaults upon the environment is the contamination of air, earth, rivers, and sea with dangerous and even lethal materials.”\nRachel Carson, Silent Spring, 1962",
            label: "Silent Spring"
        },
        question: "50. The publication of the book from which this excerpt was taken most directly led to which of the following?",
        options: [
            "(A) The creation of the Environmental Protection Agency (EPA)",
            "(B) The deregulation of the chemical industry",
            "(C) The expansion of nuclear power plants",
            "(D) The construction of the interstate highway system"
        ],
        answer: "A",
        explanation: "Public concern over pesticides led to federal regulation (EPA)."
      }
    ]
  },
  {
    id: "8.14",
    title: "8.14 Society in Transition",
    bulletPoints: [
      "Trust in govt eroded by <concept>Watergate Scandal</concept>.",
      "Economy faced <concept>Stagflation</concept>."
    ],
    keyTerms: [
      { en: "Watergate Scandal", zh: "水门事件", definition: "Political scandal leading to Nixon's resignation. (导致尼克松辞职的政治丑闻。)" },
      { en: "Stagflation", zh: "滞胀", definition: "High inflation combined with high unemployment. (高通胀与高失业率并存。)" }
    ],
    examNote: "The 1970s was a decade of limits and cynicism.",
    practiceQuestions: [
      {
        id: "55",
        question: "55. Which of the following factors contributed most directly to the phenomenon of stagflation in the 1970s?",
        options: [
            "(A) Low oil prices and high consumer confidence",
            "(B) High inflation combined with high unemployment and an energy crisis",
            "(C) Rapid technological innovation in the computer industry",
            "(D) A budget surplus in the federal government"
        ],
        answer: "B",
        explanation: "OPEC oil embargoes caused inflation while the economy stagnated."
      }
    ]
  }
];
