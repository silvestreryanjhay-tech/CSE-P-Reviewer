// New questions unlocked after passing a batch.
// Each category has [Batch 2, Batch 3].
// Format: [question, correct, wrong, wrong, wrong, explanation (Taglish), passage or "", explanation (English)]
// Leave the last two out if one explanation works for both languages.
const BATCHES = {
num: [[
["What is 35% of 200?","70","35","65","75","0.35 × 200 = 70."],
["What is 5/6 − 1/4?","7/12","2/1","1/2","5/12","10/12 − 3/12 = 7/12."],
["If 4 kg of rice costs ₱220, how much is 10 kg?","₱550","₱500","₱880","₱525","₱220 ÷ 4 = ₱55; × 10 = ₱550."],
["What is 2.4 × 0.5?","1.2","12","0.12","2.9","2.4 × 1/2 = 1.2."],
["The average of 4 numbers is 25. Three of them are 20, 22 and 28. What is the fourth?","30","25","35","28","4 × 25 = 100; 100 − 70 = 30."],
["A bus travels 180 km at 45 kph. How long is the trip?","4 hours","3 hours","5 hours","4.5 hours","180 ÷ 45 = 4."],
["What is 20% of 30% of 500?","30","50","250","60","30% of 500 = 150; 20% of 150 = 30."],
["Solve: 2(x + 5) = 24","7","9","12","17","x + 5 = 12, x = 7."]
],[
["What number is 25% more than 64?","80","89","72","84","64 × 1.25 = 80."],
["A ₱1,200 item has 12% VAT added. What is the total?","₱1,344","₱1,212","₱1,320","₱1,440","1,200 × 1.12 = 1,344."],
["What is 2³ × 3²?","72","36","54","48","8 × 9 = 72."],
["Divide ₱900 between two people in the ratio 4:5. What is the larger share?","₱500","₱400","₱450","₱720","9 parts = 900; 5 × 100 = 500."],
["A worker types 180 words in 3 minutes. How many words in 10 minutes?","600","540","1,800","480","60 × 10 = 600."],
["What is the area of a triangle with base 10 cm and height 8 cm?","40 cm²","80 cm²","18 cm²","36 cm²","1/2 × 10 × 8 = 40."],
["What is 3/8 as a percent?","37.5%","38%","35%","26.7%","3 ÷ 8 = 0.375."],
["A number decreased by 18 equals 3 times 9. What is the number?","45","9","27","63","x − 18 = 27, x = 45."]
]],
gram: [[
["Everyone ___ to bring a valid ID.","needs","need","are needing","have needed","Singular ang \"everyone\".","","\"Everyone\" is singular."],
["The report was written by Liza and ___.","me","I","myself","mine","Object ng \"by\".","","It is the object of \"by\"."],
["He has ___ finished his work.","already","all ready","already to","readily to","\"Already\" ay nangangahulugang tapos na.","","\"Already\" means by this time."],
["Bread and butter ___ his usual breakfast.","is","are","were","have been","Iisang pagkain ang tinutukoy.","","It refers to a single dish."],
["If it rains tomorrow, we ___ the activity.","will cancel","would have cancelled","cancelled","had cancelled","First conditional.","","This is the first conditional."],
["The man ___ car was towed filed a complaint.","whose","who's","whom","which","Possessive ang \"whose\".","","\"Whose\" shows possession."],
["She has lived in Cebu ___ five years.","for","since","from","by","\"For\" sa haba ng panahon.","","Use \"for\" with a length of time."],
["Choose the correct sentence.","He doesn't know the answer.","He don't know the answer.","He doesn't knows the answer.","He not know the answer.","\"Doesn't\" + base verb.","","Use \"doesn't\" plus the base verb."]
],[
["One of the windows ___ broken.","is","are","were","have been","\"One\" ang subject.","","The subject is \"one\"."],
["I would rather walk ___ ride.","than","then","that","to","\"Would rather … than\".","","The pair is \"would rather … than\"."],
["The news ___ surprising.","is","are","were","have been","Singular ang \"news\".","","\"News\" is singular."],
["She is the ___ of the two applicants.","more qualified","most qualified","qualifiedest","more qualify","Comparative kapag dalawa.","","Use the comparative for two."],
["Neither of the answers ___ correct.","is","are","were being","have been","Singular ang \"neither\".","","\"Neither\" is singular."],
["The employees must submit ___ forms today.","their","there","they're","theirs","Possessive ang \"their\".","","\"Their\" shows possession."],
["He was accused ___ negligence.","of","for","with","about","\"Accused of\".","","The idiom is \"accused of\"."],
["Which word is spelled correctly?","privilege","priviledge","privelege","privilage","Walang d.","","There is no d."]
]],
vocab: [[
["Synonym of LUCID","clear","dim","loose","lucky","Lucid: malinaw.","","Lucid means clear."],
["Synonym of ADEPT","skilled","clumsy","adopted","eager","Adept: bihasa.","","Adept means highly skilled."],
["Synonym of CONCUR","agree","argue","occur","conclude","Concur: sumang-ayon.","","Concur means agree."],
["Synonym of TEDIOUS","boring","exciting","tender","brief","Tedious: nakakabagot.","","Tedious means tiresome."],
["Antonym of OPTIMISTIC","pessimistic","hopeful","cheerful","certain","Positibo laban sa negatibo.","","Positive against negative outlook."],
["Antonym of MANDATORY","optional","required","official","urgent","Mandatory: sapilitan.","","Mandatory means required."],
["Antonym of EXPAND","contract","extend","explain","increase","Contract: lumiit.","","Contract means become smaller."],
["Meaning of \"call it a day\"","stop working","name a date","wake up early","make a phone call","Tumigil na sa gawain.","","It means to stop work."]
],[
["Synonym of INTEGRITY","honesty","popularity","strength","unity","Integrity: katapatan.","","Integrity means honesty."],
["Synonym of AUGMENT","increase","argue","reduce","announce","Augment: dagdagan.","","Augment means add to."],
["Synonym of PERTINENT","relevant","persistent","rude","certain","Pertinent: may kaugnayan.","","Pertinent means related to the matter."],
["Synonym of APATHY","indifference","sympathy","anger","ability","Apathy: walang pakialam.","","Apathy means lack of interest."],
["Antonym of GENUINE","fake","real","general","gentle","Genuine: tunay.","","Genuine means real."],
["Antonym of PRAISE","criticize","admire","pray","reward","Praise: purihin.","","Praise means express approval."],
["Antonym of RIGID","flexible","stiff","strict","firm","Rigid: matigas.","","Rigid means unbending."],
["Meaning of \"the last straw\"","the final problem that ends one's patience","the cheapest item","a farming task","the best chance","Ubos na ang pasensya.","","The problem that exhausts patience."]
]],
fil: [[
["\"Aalis ___ ako mamaya.\"","din","rin","raw","nang","\"Din\" dahil katinig (s) ang dulo ng \"aalis\".","","Use \"din\" because \"aalis\" ends in a consonant."],
["Kasingkahulugan ng MARANGAL","kagalang-galang","mayaman","maingay","mahina","Marangal: may dangal.","","Marangal means honorable."],
["Kasingkahulugan ng BALAKID","hadlang","tulong","daan","gantimpala","Balakid: sagabal.","","Balakid means obstacle."],
["Kasalungat ng MATIPID","gastador","masinop","maingat","mahirap","Gastador: magastos.","","The opposite of thrifty is wasteful."],
["Kahulugan ng \"pusong mamon\"","madaling maawa","matigas ang loob","mahilig sa tinapay","maramot","Malambot ang puso.","","It means soft-hearted."],
["Kahulugan ng \"anak-pawis\"","manggagawa","mayaman","sakitin","atleta","Mula sa uring manggagawa.","","It means a member of the working class."],
["\"Nagluto ___ hapunan si Nanay.\"","ng","nang","sa","ay","Pananda ng layon.","","\"Ng\" marks the object."],
["Alin ang pangngalan?","katapatan","tapat","matapat","tapatin","Ang \"katapatan\" ay pangalan ng katangian.","","It names a quality, so it is a noun."]
],[
["\"Maganda ___ umaga.\"","ang","ng","nang","sa","\"Maganda ang umaga.\"","","The sentence means the morning is beautiful."],
["Kasingkahulugan ng ALINTANA","pansin","alinlangan","alaala","alitan","Alintana: pagpansin.","","Alintana means notice or concern."],
["Kasingkahulugan ng YUMABONG","lumago","nalanta","yumuko","umalis","Yumabong: lumago.","","Yumabong means flourished."],
["Kasalungat ng PAYAPA","magulo","tahimik","mapanatag","maayos","Payapa: tahimik.","","Payapa means peaceful."],
["Kahulugan ng \"balat-sibuyas\"","maramdamin","makinis ang balat","mahilig magluto","matapang","Madaling masaktan.","","It means easily hurt."],
["Kahulugan ng \"di-mahulugang karayom\"","siksikan sa tao","tahimik","mahirap manahi","walang tao","Napakaraming tao.","","It means very crowded."],
["Anong uri ng pang-uri ang \"pinakamataas\"?","pasukdol","lantay","pahambing","pamilang","Pinaka- ay pasukdol.","","Pinaka- marks the superlative."],
["\"___ ka ba sa pulong bukas?\"","Dadalo","Dadaluhan","Dinaluhan","Padalo","Aktor-pokus, hinaharap.","","Actor focus, future tense."]
]],
ana: [[
["4, 8, 16, 32, ___","64","48","40","60","×2."],
["81, 72, 63, 54, ___","45","46","44","36","−9."],
["2, 3, 5, 7, 11, ___","13","12","14","15","Prime numbers."],
["A, C, F, J, ___","O","M","N","P","+2, +3, +4, +5."],
["GLOVE : HAND :: SOCK : ___","foot","shoe","leg","toe","Isinusuot sa.","","It is worn on it."],
["BIRD : NEST :: BEE : ___","hive","honey","flower","sting","Tirahan.","","It is the home."],
["All nurses wear white. Ana is a nurse. Therefore:","Ana wears white.","Ana does not wear white.","All who wear white are nurses.","Ana is a doctor.","Direktang hinuha.","","This follows directly."],
["Which does not belong?","Triangle","Cube","Sphere","Cylinder","Flat ang triangle; solid ang iba.","","A triangle is flat; the others are solids."]
],[
["1, 8, 27, 64, ___","125","100","81","216","Cubes: 5³ = 125."],
["7, 10, 8, 11, 9, ___","12","10","13","8","+3, −2 salitan.","","Alternate +3 and −2."],
["3, 6, 18, 72, ___","360","144","216","288","×2, ×3, ×4, ×5."],
["Z, X, V, T, ___","R","S","Q","U","−2 letra.","","Move back 2 letters."],
["SEED : PLANT :: EGG : ___","bird","shell","nest","yolk","Pinagmulan.","","One grows into the other."],
["AUTHOR : NOVEL :: COMPOSER : ___","symphony","piano","orchestra","stage","Gumagawa at likha.","","A maker and the work."],
["Some teachers are singers. All singers are artists. Therefore:","Some teachers are artists.","All teachers are artists.","No teacher is an artist.","All artists are singers.","Ang mga gurong kumakanta ay artist.","","The teachers who sing are artists."],
["Jo is older than Kai. Lei is younger than Kai. Who is the youngest?","Lei","Jo","Kai","Cannot be determined","Jo > Kai > Lei."]
]],
read: [[
["What is the main idea?","Exercise benefits both body and mind.","Gyms are expensive.","Running is the only exercise.","Sleep replaces exercise.","Parehong katawan at isip ang binanggit.","Regular exercise strengthens the heart and muscles. It also lowers stress and helps people think more clearly.","Both body and mind are mentioned."],
["Which is stated in the passage?","Exercise lowers stress.","Exercise cures all illness.","Exercise is only for athletes.","Exercise harms the heart.","Nasa ikalawang pangungusap.","Regular exercise strengthens the heart and muscles. It also lowers stress and helps people think more clearly.","It is in the second sentence."],
["Arrange.\nA. Then rinse the rice.\nB. Measure the rice first.\nC. Finally, cook until done.\nD. Next, add the right amount of water.","B-A-D-C","A-B-C-D","D-B-A-C","B-D-C-A","First, Then, Next, Finally."],
["\"The policy was met with skepticism.\" Skepticism means","doubt","joy","support","silence","Pagdududa.","","It means doubt."],
["What can be inferred?","The office values punctuality.","The office opens late.","No one is ever late.","Attendance is not recorded.","May patakaran laban sa pagiging huli.","Employees who arrive late three times in a month receive a written reminder.","A rule against lateness shows it matters."],
["Ano ang pangunahing ideya?","Mahalaga ang pagtatanim ng puno.","Mahal ang kahoy.","Mainit sa lungsod.","Madaling magputol ng puno.","Pakinabang ng puno ang paksa.","Ang mga puno ay nagbibigay ng lilim at sariwang hangin. Pinipigilan din ng mga ugat nito ang pagguho ng lupa.","The passage is about the benefits of trees."],
["Arrange.\nA. So she reviewed every night.\nB. Mia wanted to pass the exam.\nC. In the end, she passed.\nD. She also took practice tests.","B-A-D-C","A-B-C-D","C-D-A-B","D-C-B-A","Layunin, kilos, dagdag, resulta.","","Goal, action, addition, result."],
["\"He is frugal; he rarely buys what he does not need.\" Frugal means","thrifty","generous","careless","wealthy","Matipid.","","It means careful with money."]
],[
["What is the author's purpose?","To remind readers to verify information","To sell phones","To praise rumors","To teach typing","Hinihikayat ang pagsusuri.","Before sharing a post, check its source and date. A false story spreads quickly and can harm real people.","It urges readers to check."],
["Which is the best title?","Think Before You Share","The History of Phones","How to Gain Followers","Writing Long Posts","Tungkol sa pag-verify.","Before sharing a post, check its source and date. A false story spreads quickly and can harm real people.","The passage is about checking posts."],
["Arrange.\nA. This causes heavy traffic.\nB. Many people drive to work alone.\nC. Carpooling can reduce it.\nD. The roads fill up quickly.","B-D-A-C","C-A-B-D","A-D-C-B","D-C-B-A","Sanhi, epekto, solusyon.","","Cause, effect, solution."],
["\"The instructions were concise.\" This means they were","short and clear","long and detailed","confusing","missing","Maikli at malinaw.","","Concise means brief and clear."],
["What can be inferred?","Applicants should file early.","Filing never closes.","Slots are unlimited.","Only one office accepts forms.","Limitado ang slots.","Applications are accepted until all slots are filled.","Slots are limited."],
["Ano ang ipinahihiwatig ng talata?","May bunga ang pagtitiyaga.","Suwerte lang ang kailangan.","Walang silbi ang pag-aaral.","Madali ang lahat ng pagsusulit.","Nagtiyaga bago nagtagumpay.","Dalawang beses bumagsak si Leo, ngunit hindi siya huminto. Sa ikatlong subok, pumasa siya.","He persisted and then succeeded."],
["Arrange.\nA. After that, seal the envelope.\nB. First, write the letter.\nC. Lastly, mail it.\nD. Then place it inside an envelope.","B-D-A-C","A-B-C-D","D-B-C-A","C-A-D-B","First, Then, After that, Lastly."],
["\"Despite the delay, morale remained high.\" Morale means","spirit or confidence","good manners","money","schedule","Sigla ng loob.","","It means the group's spirit."]
]],
gen: [[
["Which article of the Constitution covers Citizenship?","Article IV","Article III","Article VI","Article X","Article IV.","","See Article IV."],
["Members of the House of Representatives serve a term of","3 years","6 years","4 years","5 years","Article VI, Section 7.","","See Article VI, Section 7."],
["Who is the head of the executive branch?","President","Senate President","Chief Justice","House Speaker","Article VII.","","See Article VII."],
["RA 10173 is the","Data Privacy Act","Cybercrime Prevention Act","E-Commerce Act","Freedom of Information Act","Ipinasa noong 2012.","","It was enacted in 2012."],
["RA 11032 is known as the","Ease of Doing Business Act","Clean Air Act","Local Government Code","Magna Carta of Women","Pinalitan ang Anti-Red Tape Act.","","It amended the Anti-Red Tape Act."],
["The smallest political unit in the Philippines is the","barangay","municipality","province","district","Local Government Code.","","See the Local Government Code."],
["Which agency is mainly responsible for environmental protection?","DENR","DOH","DILG","DTI","Department of Environment and Natural Resources."],
["The right to vote is called","suffrage","sovereignty","sanction","statute","Article V.","","See Article V."]
],[
["Who appoints the members of the Supreme Court?","President","Congress","The voters","Chief Justice","Mula sa listahan ng Judicial and Bar Council.","","From a list by the Judicial and Bar Council."],
["The Vice President's term is","6 years","3 years","4 years","9 years","Article VII.","","See Article VII."],
["RA 7160 is the","Local Government Code","Anti-Graft Act","Data Privacy Act","Clean Water Act","1991.","","It was enacted in 1991."],
["Which has the sole power to initiate impeachment?","House of Representatives","Senate","Supreme Court","Ombudsman","Ang Senado naman ang lumilitis.","","The Senate then tries the case."],
["Which body administers elections?","COMELEC","COA","CSC","DILG","Commission on Elections."],
["Independence Day of the Philippines is","June 12","July 4","August 30","December 30","Proklamasyon noong 1898.","","It was proclaimed in 1898."],
["The central personnel agency of the government is the","Civil Service Commission","Department of Labor and Employment","Office of the President","Commission on Audit","Article IX-B.","","See Article IX-B."],
["Climate change refers mainly to","long-term shifts in temperature and weather patterns","daily changes in weather","the change of seasons","a single strong typhoon","Pangmatagalan.","","It is measured over long periods."]
]]
};

// Add the new batches to the question bank and remember each batch's size
for (const [key, extra] of Object.entries(BATCHES)) {
  C[key].batches = [C[key].q.length, ...extra.map(b => b.length)];
  C[key].q.push(...extra.flat());
}
