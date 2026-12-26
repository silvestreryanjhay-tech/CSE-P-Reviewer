// English explanations, one per line, in the same order as the questions in questions.js
const EXPLAIN_EN = {
  num: [
    "0.15 × 480 = 72.", // 1
    "The LCD is 12: 9/12 + 8/12 = 17/12.", // 2
    "Multiply and divide first: 8 + 36 − 3 = 41.", // 3
    "850 × 0.80 = 680.", // 4
    "₱35 each × 12 = ₱420.", // 5
    "8 parts = 40, so 1 part = 5. Women = 5 × 5.", // 6
    "The sum is 430, and 430 ÷ 5 = 86.", // 7
    "60 kph × 7 = 420 km.", // 8
    "125/1000 = 1/8.", // 9
    "3x = 27, so x = 9.", // 10
    "I = Prt = 10,000 × 0.06 × 3.", // 11
    "They do 1/6 + 1/12 = 1/4 of the job per day.", // 12
    "18,000 × 1.12 = 20,160.", // 13
    "Area = length × width.", // 14
    "Each side is 12, so the perimeter is 4 × 12.", // 15
    "30 × 5/2 = 75.", // 16
    "49 − 9 = 40.", // 17
    "The increase of 10 ÷ the original 40 = 25%.", // 18
    "23 + 24 + 25 = 72.", // 19
    "3s + 12 = 2(s + 12), so s = 12.", // 20
    "9/2 × 4/3 = 6.", // 21
    "2.75 × 60 = 165.", // 22
    "150 ÷ 600 = 25%.", // 23
    "24 is the smallest multiple of both.", // 24
    "12 is the largest number that divides both.", // 25
    "The missing 2/5 is 20 L, so the full tank is 50 L.", // 26
    "60 worker-days ÷ 15 = 4.", // 27
    "−8 + 15 = 7.", // 28
    "3 of the 6 faces are even.", // 29
    "1,350 ÷ 0.90 = 1,500." // 30
  ],

  gram: [
    "With neither/nor, the verb agrees with the nearer subject (employees).", // 1
    "\"Each\" is singular.", // 2
    "The subject is \"list\", not \"requirements\".", // 3
    "Use \"since\" for a specific starting point.", // 4
    "A preposition takes the object form.", // 5
    "Use the subjunctive for a condition that is not true.", // 6
    "The past perfect marks what happened before another past event.", // 7
    "\"Its\" is possessive. \"It's\" means \"it is\".", // 8
    "\"Who\" refers to the plural \"employees\".", // 9
    "\"Datas\" is not a word, and the adverb \"carefully\" is needed.", // 10
    "\"Lay\" takes an object. \"Lie\" does not.", // 11
    "\"The number\" is singular; \"a number\" is plural.", // 12
    "\"Whom\" is the object of a preposition.", // 13
    "The comparative of \"well\" is \"better\".", // 14
    "\"Look forward to\" is followed by a gerund.", // 15
    "Two c's and two m's.", // 16
    "Two c's, two r's, and -ence.", // 17
    "\"Affect\" is the verb; \"effect\" is usually a noun.", // 18
    "Food is uncountable.", // 19
    "\"Discussed\" is enough without \"about\".", // 20
    "Items in a series should share the same form.", // 21
    "The correct pair is \"hardly … when\".", // 22
    "\"Furniture\" is uncountable and singular.", // 23
    "The idiom is \"interested in\".", // 24
    "A sum of money taken as a whole is singular." // 25
  ],

  vocab: [
    "Meticulous: very careful about details.", // 1
    "Abundant: available in large amounts.", // 2
    "Candid: honest and direct.", // 3
    "Mitigate: to make less severe.", // 4
    "Impartial: not taking sides.", // 5
    "Diligent: hardworking.", // 6
    "Obsolete: no longer in use.", // 7
    "Prudent: careful and wise in decisions.", // 8
    "Expedite: to make something happen faster.", // 9
    "Ambiguous: open to more than one meaning.", // 10
    "Benevolent: kind and generous.", // 11
    "Opaque: not letting light through; unclear.", // 12
    "Frugal: careful with money.", // 13
    "Verbose: using too many words.", // 14
    "Hostile: unfriendly or aggressive.", // 15
    "Temporary: lasting only for a while.", // 16
    "Arrogant: acting superior to others.", // 17
    "Scarce: in short supply.", // 18
    "It happens very seldom.", // 19
    "Staying up late to work or study.", // 20
    "Talking around the main point.", // 21
    "It looked bad at first but turned out well.", // 22
    "Latin \"bene\" means good.", // 23
    "Ante means before; anti means against.", // 24
    "A discrepancy is a mismatch." // 25
  ],

  fil: [
    "\"Bago\" shows that one action comes before another.", // 1
    "\"Nang\" introduces an adverb of manner.", // 2
    "\"Ng\" marks the direct object.", // 3
    "Use \"rito\" when the preceding word ends in a vowel, w, or y.", // 4
    "Use \"daw\" after a consonant (other than w and y).", // 5
    "A command focused on the object: isara.", // 6
    "Marikit means beautiful.", // 7
    "Masigasig means enthusiastic and hardworking.", // 8
    "Paham means wise or learned.", // 9
    "The opposite of humble is boastful.", // 10
    "Malubha means severe; banayad means mild.", // 11
    "An idiom for having no money.", // 12
    "It means generous and willing to help.", // 13
    "A firm statement or promise that will surely happen.", // 14
    "It means being jobless.", // 15
    "It describes how the action is done, so it is an adverb.", // 16
    "Hyphenate when the prefix ends in a consonant and the root starts with a vowel.", // 17
    "Subukin means to test. Subukan means to spy on.", // 18
    "Pahirin means to wipe away. Pahiran means to apply.", // 19
    "The sentence reads: \"Tapat dapat maging ang lingkod ng bayan.\"" // 20
  ],

  ana: [
    "The differences are 4, 6, 8, 10, 12.", // 1
    "Multiply by 3 each time.", // 2
    "Each number is the sum of the two before it.", // 3
    "Subtract 5, 10, 15, 20, 25.", // 4
    "These are perfect squares.", // 5
    "Multiply by 2, then add 1.", // 6
    "Each step moves 3 letters forward.", // 7
    "The first letter moves forward, the second backward.", // 8
    "The place where the item is kept.", // 9
    "The place of work.", // 10
    "An instrument and what it measures.", // 11
    "A tool and its action.", // 12
    "They are opposites.", // 13
    "A carrot is a vegetable; the others are fruits.", // 14
    "16, 36 and 64 are perfect squares; 27 is not.", // 15
    "The other statements do not follow for certain.", // 16
    "This is modus tollens.", // 17
    "Squares are included among rectangles.", // 18
    "Ana > Ben > Carl > Dan.", // 19
    "The order is Kim, Liza, Mo, Nico, Pia.", // 20
    "Each letter moves forward by 1.", // 21
    "100 mod 7 = 2.", // 22
    "North → East → South → East.", // 23
    "The speaker is the only son.", // 24
    "Feb +10, Mar −5, Apr +20.", // 25
    "18% of 500,000." // 26
  ],

  read: [
    "The paragraph centers on trust.", // 1
    "The second sentence states this.", // 2
    "This follows from the advice in the passage.", // 3
    "The passage encourages saving water.", // 4
    "The passage is about the benefits of reading.", // 5
    "The passage is about the effects of sleep.", // 6
    "Follow First, Next, Then, Finally.", // 7
    "Causes come before effects.", // 8
    "Problem, cause, remedy, result.", // 9
    "Follow the Filipino sequence words: muna, saka, pagkatapos, sa wakas.", // 10
    "Linger means to stay longer than needed.", // 11
    "\"Although\" shows contrast." // 12
  ],

  gen: [
    "It was ratified in 1987.", // 1
    "The Bill of Rights is in Article III.", // 2
    "It states that public office is a public trust.", // 3
    "RA 3019 is the Anti-Graft law; RA 7160 is the Local Government Code.", // 4
    "It was enacted in 1960.", // 5
    "See Section 5(a) of RA 6713.", // 6
    "It is not one of the listed norms.", // 7
    "Government personnel file it.", // 8
    "See Article VI.", // 9
    "See Article VII.", // 10
    "At least 40 years old on election day.", // 11
    "See Article VI, Section 3.", // 12
    "The courts interpret the law.", // 13
    "1 Chief Justice and 14 Associate Justices.", // 14
    "The three are the CSC, COMELEC and COA.", // 15
    "This is the job of the COA.", // 16
    "It is part of the Bill of Rights.", // 17
    "Habeas corpus challenges unlawful detention.", // 18
    "December 10, 1948.", // 19
    "It marks the date the UDHR was adopted.", // 20
    "RA 8749 covers air; RA 9275 covers water.", // 21
    "It was enacted in 1999.", // 22
    "It is a greenhouse gas.", // 23
    "The basic principle of waste management.", // 24
    "The Senate and the House, apart from initiative and referendum.", // 25
    "Congress can override it with a two-thirds vote of each House.", // 26
    "See Article V.", // 27
    "See Article XIV, Section 6.", // 28
    "It acts as protector of the people.", // 29
    "See Article XI, Section 1." // 30
  ]
};
