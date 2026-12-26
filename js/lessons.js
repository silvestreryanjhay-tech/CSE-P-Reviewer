// Study notes for the Reviewer page: [English title, Taglish title, English text, Taglish text, example]
const LESSONS = {
num: [
["Order of operations","Order of operations","Work on parentheses, then exponents, then multiply and divide from left to right, then add and subtract.","Unahin ang parentheses, tapos exponents, tapos multiply at divide mula kaliwa, huli ang add at subtract.","8 + 12 × 3 = 8 + 36 = 44"],
["Fractions","Fractions","To add or subtract, make the denominators the same. To divide, flip the second fraction and multiply.","Sa add at subtract, pagpantayin muna ang denominator. Sa divide, baligtarin ang pangalawa tapos i-multiply.","3/4 ÷ 1/2 = 3/4 × 2 = 1 1/2"],
["Percent","Percent","Part = percent × whole. Percent change = difference ÷ original × 100.","Part = percent × whole. Percent change = difference ÷ original × 100.","15% of 480 = 0.15 × 480 = 72"],
["Interest, rate and work","Interest, rate at work","Simple interest is I = Prt. Distance = speed × time. For shared work, add the fraction each person finishes per day.","Simple interest: I = Prt. Distance = speed × time. Sa work problems, i-add ang bahaging natatapos ng bawat isa kada araw.","1/6 + 1/12 = 1/4, so 4 days"]
],
gram: [
["Subject and verb agreement","Subject-verb agreement","Each, everyone, either and neither are singular. With neither/nor and either/or, the verb agrees with the nearer subject.","Singular ang each, everyone, either at neither. Sa neither/nor at either/or, susunod ang verb sa mas malapit na subject.","Neither the boss nor the clerks were late."],
["Pronoun case","Pronoun case","Use I, he, she and who as subjects. Use me, him, her and whom after a verb or preposition.","I, he, she at who kapag subject. Me, him, her at whom kapag object.","Between you and me"],
["Tenses","Tenses","Use since with a starting point and for with a length of time. Use the past perfect for the earlier of two past events.","Since para sa simula, for sa haba ng panahon. Past perfect sa naunang pangyayari.","They had left before we arrived."],
["Parallel structure","Parallelism","Items in a list should have the same grammatical form.","Pare-pareho dapat ang anyo ng mga nasa listahan.","reading, swimming and jogging"]
],
vocab: [
["Roots and prefixes","Roots at prefixes","Knowing word parts helps you guess meanings: bene (good), mal (bad), ante (before), post (after), anti (against).","Tumutulong ang word parts sa paghula ng kahulugan: bene (good), mal (bad), ante (before), post (after), anti (against).","benevolent, malfunction, antebellum"],
["Context clues","Context clues","Look for a definition, contrast or example near the unfamiliar word.","Humanap ng kahulugan, kontra o halimbawa sa paligid ng salita.","He is frugal, unlike his wasteful brother."],
["Words often confused","Madalas mapagpalit","Affect is usually a verb and effect usually a noun. Its shows possession while it's means it is.","Affect ay karaniwang verb, effect ay noun. Its ay possessive, it's ay it is.","The rule will affect us. The effect is large."]
],
fil: [
["Ng and nang","Ng at nang","Ng marks an object or ownership. Nang describes how an action is done, or means when.","Ang ng ay sa layon o pagmamay-ari. Ang nang ay sa paraan ng kilos, o kapalit ng noong.","Kumain ng mangga. Tumakbo nang mabilis."],
["Din/rin and daw/raw","Din/rin at daw/raw","Use rin and raw after a vowel, w or y. Use din and daw after other consonants.","Rin at raw pagkatapos ng patinig, w o y. Din at daw pagkatapos ng ibang katinig.","ako rin, masarap daw"],
["Subukin and subukan","Subukin at subukan","Subukin means to test. Subukan means to watch secretly.","Subukin: testihin. Subukan: maniktik.","Subukin mo ang bagong bolpen."],
["Pahirin and pahiran","Pahirin at pahiran","Pahirin means to wipe off. Pahiran means to put something on.","Pahirin: alisin. Pahiran: lagyan.","Pahiran ng mantikilya ang tinapay."]
],
ana: [
["Number series","Number series","Check the differences first, then ratios, squares, cubes and alternating patterns.","Tingnan muna ang difference, tapos ratio, squares, cubes at salitang pattern.","2, 6, 12, 20: add 4, 6, 8"],
["Analogy","Analogy","Say the relationship of the first pair in one sentence, then apply it to the second pair.","Gawing pangungusap ang relasyon ng unang pares, tapos gamitin sa ikalawa.","A pen is used to write. A knife is used to cut."],
["Syllogism","Syllogism","Accept only what must be true. Some does not mean all, and you cannot simply reverse an all statement.","Tanggapin lang ang tiyak na totoo. Ang some ay hindi all, at hindi puwedeng basta baligtarin ang all.","All cats are animals. Not all animals are cats."]
],
read: [
["Main idea","Main idea","Ask what every sentence is talking about. It is often in the first or last sentence.","Itanong kung tungkol saan ang lahat ng pangungusap. Madalas nasa una o huli.",""],
["Inference","Inference","Choose the answer supported by the passage, not by your own knowledge.","Piliin ang sagot na suportado ng talata, hindi ng sariling alam.",""],
["Arranging sentences","Pag-aayos ng pangungusap","Find the sentence that introduces the topic, then follow signal words and pronouns.","Hanapin ang panimulang pangungusap, tapos sundan ang signal words at panghalip.","First, Next, Then, Finally"]
],
gen: [
["1987 Constitution","1987 Constitution","Key articles: III Bill of Rights, IV Citizenship, V Suffrage, VI Legislative, VII Executive, VIII Judiciary, IX Constitutional Commissions, XI Accountability.","Mahahalagang article: III Bill of Rights, IV Citizenship, V Suffrage, VI Legislative, VII Executive, VIII Judiciary, IX Constitutional Commissions, XI Accountability.",""],
["RA 6713: norms of conduct","RA 6713: norms of conduct","Commitment to public interest, professionalism, justness and sincerity, political neutrality, responsiveness to the public, nationalism and patriotism, commitment to democracy, and simple living.","Commitment to public interest, professionalism, justness and sincerity, political neutrality, responsiveness to the public, nationalism and patriotism, commitment to democracy, at simple living.",""],
["Terms and ages","Termino at edad","President and Vice President: 6 years, at least 40. Senator: 6 years, at least 35. House member: 3 years, at least 25.","President at Vice President: 6 taon, edad 40 pataas. Senator: 6 taon, 35 pataas. Congressman: 3 taon, 25 pataas.",""],
["Environmental laws","Batas pangkalikasan","RA 8749 Clean Air, RA 9003 Solid Waste Management, RA 9275 Clean Water, RA 9729 Climate Change.","RA 8749 Clean Air, RA 9003 Solid Waste Management, RA 9275 Clean Water, RA 9729 Climate Change.",""]
]
};
