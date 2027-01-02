// Every page of the film, in order. k: card, photo, clip, quotes, thanks. say: narrator script. m: listed in Chapters.
const FILM = [
 {
  "k": "clip",
  "id": "v-open",
  "i": "p-v-open",
  "p": "50% 0%",
  "t": "He had just won",
  "w": "Nov. 27. Florida 26, FSU 10",
  "v": "open",
  "who": "Jon Sumrall",
  "c": "Video: Florida Athletics. Edit: GatorBait Media"
 },
 {
  "k": "card",
  "id": "n-own",
  "i": "p-n-own",
  "p": "50% 0%",
  "t": "They used to own this sport",
  "l": [
   "From 1990 to 2010, nobody in major college football won more games than Florida.",
   "Three national championships.",
   "Then it stopped."
  ],
  "say": "From 1990 to 2010, nobody in major college football won more games than Florida. Three national championships. Then it stopped.",
  "m": 1
 },
 {
  "k": "photo",
  "id": "n-four",
  "t": "Four coaches, four exits",
  "w": "2011 to 2025",
  "x": "Will Muschamp. Jim McElwain. Dan Mullen. Billy Napier. None of them made it to a fifth season. There were good years. They never held. Then came four losing seasons in five. The last one, in 2025, was 4-8.",
  "i": "f-bad",
  "c": "Photo: Chris Spears, GatorBait Media",
  "p": "50% 60%",
  "say": "Will Muschamp. Jim McElwain. Dan Mullen. Billy Napier. None of them made it to a fifth season. There were good years. They never held. Then came four losing seasons in five. The last one, in 2025, was 4-8.",
  "m": 1
 },
 {
  "k": "card",
  "id": "n-second",
  "i": "p-n-second",
  "p": "50% 0%",
  "t": "Not the first choice",
  "l": [
   "November 30, 2025.",
   "The fans wanted Lane Kiffin. He picked LSU.",
   "Florida hired Jon Sumrall of Tulane. The Associated Press said fans would see him as a \"consolation prize.\""
  ],
  "say": "November 30, 2025. The fans wanted Lane Kiffin. He picked LSU. Florida hired Jon Sumrall of Tulane. The Associated Press said fans would see him as a \"consolation prize.\"",
  "m": 1
 },
 {
  "k": "clip",
  "id": "v-tulane",
  "i": "p-v-tulane",
  "p": "50% 0%",
  "t": "He already knew",
  "w": "Looking back at the 2025 FSU game. Nov. 23, 2026",
  "v": "tulane",
  "who": "Jon Sumrall",
  "c": "Video: Florida Athletics. Edit: GatorBait Media"
 },
 {
  "k": "photo",
  "id": "n-plane",
  "t": "\"Don't get off the plane\"",
  "w": "Dec. 1, 2025. Gainesville",
  "x": "On the flight in, he went over the Gator Chomp with his family. \"If you're scared,\" he told his kids, \"don't get off the plane.\" That afternoon, Steve Spurrier sat in the third row. His advice was short. \"Just win a whole bunch,\" Spurrier said.",
  "i": "f-plane",
  "c": "Photo courtesy of Bobby D'Alessio",
  "p": "32% 50%",
  "say": "On the flight in, he went over the Gator Chomp with his family. \"If you're scared,\" he told his kids, \"don't get off the plane.\" That afternoon, Steve Spurrier sat in the third row. His advice was short. \"Just win a whole bunch,\" Spurrier said.",
  "m": 1
 },
 {
  "k": "photo",
  "id": "n-dad",
  "t": "His father",
  "w": "Dec. 1 to Dec. 20, 2025",
  "x": "George Sumrall was there that day to see his son become the Gators' coach. Seventeen days later, he was gone. He was 77. Two days after that, his son coached Tulane in the playoff.",
  "i": "f-dad",
  "c": "Family photo",
  "p": "48% 45%",
  "say": "George Sumrall was there that day to see his son become the Gators' coach. Seventeen days later, he was gone. He was 77. Two days after that, his son coached Tulane in the playoff.",
  "m": 1
 },
 {
  "k": "photo",
  "id": "n-talk",
  "t": "\"We better be\"",
  "w": "Spring and summer, 2026",
  "x": "All spring and summer he talked, and Florida listened. Would the Gators be bowl eligible? \"We better be,\" he said. At SEC Media Days, he went further. \"If we don't improve, we're going to get our ass beat.\"",
  "i": "f-spring",
  "c": "Photo: Chris Spears, GatorBait Media",
  "p": "40% 40%",
  "say": "All spring and summer he talked, and Florida listened. Would the Gators be bowl eligible? \"We better be,\" he said. At SEC Media Days, he went further. \"If we don't improve, we're going to get our ass beat.\"",
  "m": 1
 },
 {
  "k": "card",
  "id": "n-act1",
  "i": "p-n-act1",
  "p": "50% 0%",
  "t": "September",
  "l": [
   "September.",
   "He won. He wasn't happy."
  ],
  "say": "September. He won. He wasn't happy.",
  "m": 0
 },
 {
  "k": "photo",
  "id": "ch-01",
  "t": "Opening night",
  "w": "Florida Atlantic. Sept. 5. The Swamp",
  "x": "His first night as Florida's coach ended with 66 points and a warning. The offense scored on 10 of 11 trips. The defense, he said, was \"atrocious at times, quite honestly.\" By five o'clock the next day, in his mind, Florida would be 0-0 again.",
  "i": "s-01",
  "c": "Photo: Chris Spears, GatorBait Media",
  "p": "50% 0%",
  "say": "His first night as Florida's coach ended with 66 points and a warning. The offense scored on 10 of 11 trips. The defense, he said, was \"atrocious at times, quite honestly.\" By five o'clock the next day, in his mind, Florida would be 0-0 again.",
  "m": 1,
  "n": 1,
  "o": "Florida Atlantic",
  "r": "1-0",
  "u": "https://www.gatorbaitmedia.com/post/goal-met-gators-are-1-0-after",
  "s": [
   66,
   21
  ]
 },
 {
  "k": "photo",
  "id": "ch-02",
  "t": "Not good enough",
  "w": "Campbell. Sept. 12. The Swamp",
  "x": "Vernell Brown III took back-to-back punts to the house, 64 yards and then 70. Florida won by 49. The coach was not impressed. \"Where we are right now is not good enough,\" Sumrall said.",
  "i": "s-02",
  "c": "Photo courtesy UAA and Ethan Caruso, FloridaGators.com",
  "p": "50% 28%",
  "say": "Vernell Brown III took back-to-back punts to the house, 64 yards and then 70. Florida won by 49. The coach was not impressed. \"Where we are right now is not good enough,\" Sumrall said.",
  "m": 1,
  "n": 2,
  "o": "Campbell",
  "r": "2-0",
  "u": "https://www.gatorbaitmedia.com/post/no-sugar-coating-from-sumrall-gators-have-to-get-better-in-a-hurry",
  "s": [
   52,
   3
  ]
 },
 {
  "k": "photo",
  "id": "ch-03",
  "t": "Work the cut",
  "w": "Auburn. Sept. 19. Jordan-Hare Stadium",
  "x": "Sumrall grew up in Alabama and keeps a picture of Pat Dye in his office. His first SEC win came on Pat Dye Field, in spite of 16 penalties. All night, over the headset, he repeated the same three words.",
  "i": "s-03",
  "c": "Photo: Chris Spears, GatorBait Media",
  "p": "50% 0%",
  "say": "Sumrall grew up in Alabama and keeps a picture of Pat Dye in his office. His first SEC win came on Pat Dye Field, in spite of 16 penalties. All night, over the headset, he repeated the same three words.",
  "m": 1,
  "n": 3,
  "o": "Auburn",
  "r": "3-0",
  "u": "https://www.gatorbaitmedia.com/post/jon-sumrall-postgame-florida-auburn",
  "s": [
   44,
   39
  ]
 },
 {
  "k": "clip",
  "id": "v-cut",
  "i": "p-v-cut",
  "p": "50% 0%",
  "at": "50% 92%",
  "t": "\"Work the cut\"",
  "w": "After Auburn. Sept. 19",
  "v": "cut",
  "who": "Jon Sumrall",
  "c": "Video: Florida Athletics. Edit: GatorBait Media"
 },
 {
  "k": "photo",
  "id": "ch-04",
  "t": "Not fully awake",
  "w": "Ole Miss. Sept. 26. The Swamp",
  "x": "The No. 4 team in the country came to The Swamp and gave up 52. Florida was 4-0. Sumrall had talked about waking a beast. Was it up? \"It's not asleep,\" he said, \"but it ain't fully awake yet.\"",
  "i": "s-04",
  "c": "Photo: Chris Spears, GatorBait Media",
  "p": "50% 28%",
  "say": "The No. 4 team in the country came to The Swamp and gave up 52. Florida was 4-0. Sumrall had talked about waking a beast. Was it up? \"It's not asleep,\" he said, \"but it ain't fully awake yet.\"",
  "m": 1,
  "n": 4,
  "o": "Ole Miss",
  "r": "4-0",
  "u": "https://www.gatorbaitmedia.com/post/sumrall-postgame-press-conference-ole-miss-not-fully-awake",
  "s": [
   52,
   28
  ]
 },
 {
  "k": "card",
  "id": "n-act2",
  "i": "p-n-act2",
  "p": "50% 0%",
  "t": "The fall",
  "l": [
   "4-0. Ranked No. 8.",
   "Then it came apart."
  ],
  "say": "Four and oh. Ranked number eight. Then it came apart.",
  "m": 0
 },
 {
  "k": "photo",
  "id": "ch-05",
  "t": "We earned the loss",
  "w": "Missouri. Oct. 3. Columbia, Mo.",
  "x": "In Columbia, Missouri, it was 10-10 late in the first half. Missouri scored the next 35 points. \"Starts with the coaching, starts with me,\" Sumrall said. \"They deserved the win. We earned the loss.\"",
  "i": "s-05",
  "c": "Photo courtesy UAA and Hannah White, FloridaGators.com",
  "p": "50% 28%",
  "say": "In Columbia, Missouri, it was 10-10 late in the first half. Missouri scored the next 35 points. \"Starts with the coaching, starts with me,\" Sumrall said. \"They deserved the win. We earned the loss.\"",
  "m": 1,
  "n": 5,
  "o": "Missouri",
  "r": "4-1",
  "u": "https://www.gatorbaitmedia.com/post/we-earned-the-loss-sumrall-owns-the-mauling-in-columbia",
  "s": [
   17,
   45
  ]
 },
 {
  "k": "photo",
  "id": "ch-06",
  "t": "Broken dreams",
  "w": "South Carolina. Oct. 10. The Swamp",
  "x": "Homecoming. South Carolina won by 19. Two weeks after climbing to No. 8, the Gators were out of the polls. \"Disappointing football today by us,\" Sumrall said. \"No excuse for it.\"",
  "i": "s-06",
  "c": "Photo: Chris Spears, GatorBait Media",
  "p": "50% 0%",
  "say": "Homecoming. South Carolina won by 19. Two weeks after climbing to No. 8, the Gators were out of the polls. \"Disappointing football today by us,\" Sumrall said. \"No excuse for it.\"",
  "m": 1,
  "n": 6,
  "o": "South Carolina",
  "r": "4-2",
  "u": "https://www.gatorbaitmedia.com/post/an-anatomy-of-total-gator-collapse-a-swamp-strewn-with-broken-dreams",
  "s": [
   19,
   38
  ]
 },
 {
  "k": "clip",
  "id": "v-exposed",
  "i": "p-v-exposed",
  "p": "50% 0%",
  "t": "\"We've been exposed\"",
  "w": "After South Carolina. Oct. 10",
  "v": "exposed",
  "who": "Jon Sumrall",
  "c": "Video: Florida Athletics. Edit: GatorBait Media"
 },
 {
  "k": "card",
  "id": "n-next",
  "i": "p-n-next",
  "p": "100% 30%",
  "m": 0,
  "l": [
   "Next: No. 7 Texas, in Austin.",
   "Florida's quarterback had never started a college game."
  ],
  "say": "Next: number seven Texas, in Austin. Florida's quarterback had never started a college game.",
  "t": "Next: Texas"
 },
 {
  "k": "clip",
  "id": "v-dust",
  "i": "p-v-dust",
  "p": "50% 0%",
  "t": "\"Dust ourselves off\"",
  "w": "Texas week. October",
  "v": "dust",
  "who": "Jon Sumrall",
  "c": "Video: Florida Athletics. Edit: GatorBait Media"
 },
 {
  "k": "photo",
  "id": "ch-07",
  "t": "The exorcism",
  "w": "Texas. Oct. 17. Austin",
  "x": "Tramell Jones Jr. won his first start. A defense that ranked last in the SEC sacked Arch Manning five times. Florida beat No. 7 Texas on the road. \"We still suck,\" Sumrall said. \"We just suck less.\"",
  "i": "s-07",
  "c": "Photo courtesy UAA and Hannah White, FloridaGators.com",
  "p": "50% 28%",
  "say": "Tramell Jones Jr. won his first start. A defense that ranked last in the SEC sacked Arch Manning five times. Florida beat No. 7 Texas on the road. \"We still suck,\" Sumrall said. \"We just suck less.\"",
  "m": 1,
  "n": 7,
  "o": "Texas",
  "r": "5-2",
  "u": "https://www.gatorbaitmedia.com/post/it-was-a-good-day-for-an-exorcism-in-austin",
  "s": [
   27,
   24
  ],
  "read": 1
 },
 {
  "k": "photo",
  "id": "ch-08",
  "t": "They didn't need our help",
  "w": "Georgia. Oct. 31. Atlanta",
  "x": "Georgia led 24-0 at the half. Florida turned it over four times. \"They didn't need our help tonight,\" Sumrall said, \"but we gave it to them.\"",
  "i": "s-08",
  "c": "Photo: Chris Spears, GatorBait Media",
  "p": "50% 0%",
  "say": "Georgia led 24-0 at the half. Florida turned it over four times. \"They didn't need our help tonight,\" Sumrall said, \"but we gave it to them.\"",
  "m": 1,
  "n": 8,
  "o": "Georgia",
  "r": "5-3",
  "u": "https://www.gatorbaitmedia.com/post/autopsy-cause-of-gators-defeat-self-inflicted-wounds",
  "s": [
   8,
   27
  ]
 },
 {
  "k": "photo",
  "id": "ch-09",
  "t": "The low point",
  "w": "Oklahoma. Nov. 7. The Swamp",
  "x": "Oklahoma 23, Florida 7. The Gators hadn't scored so few in The Swamp since 2015. A team that started 4-0 was 5-4. \"We're not where I want us to be,\" Sumrall said.",
  "i": "s-09",
  "c": "Photo courtesy UAA and Emma Brugna, FloridaGators.com",
  "p": "50% 28%",
  "say": "Oklahoma 23, Florida 7. The Gators hadn't scored so few in The Swamp since 2015. A team that started 4-0 was 5-4. \"We're not where I want us to be,\" Sumrall said.",
  "m": 1,
  "n": 9,
  "o": "Oklahoma",
  "r": "5-4",
  "u": "https://www.gatorbaitmedia.com/post/football-relevance-at-stake-for-both-florida-and-kentucky",
  "s": [
   7,
   23
  ]
 },
 {
  "k": "quotes",
  "id": "n-said",
  "i": "p-n-said",
  "p": "50% 0%",
  "t": "What they said",
  "m": 1,
  "w": "The week of Nov. 8",
  "l": [
   [
    "I'm fully done with Jon Sumrall.",
    "A fan on X"
   ],
   [
    "In over his head.",
    "Another fan on X"
   ],
   [
    "I want Billy Napier back!",
    "And another, quoted by Buddy Martin"
   ]
  ],
  "x": "Then Tim Tebow picked against Florida. So did Paul Finebaum.",
  "say": "\"I'm fully done with Jon Sumrall,\" one fan wrote. \"In over his head,\" wrote another. A third: \"I want Billy Napier back!\" Then Tim Tebow picked against Florida. So did Paul Finebaum."
 },
 {
  "k": "card",
  "id": "n-act3",
  "i": "p-n-act3",
  "p": "50% 0%",
  "t": "November",
  "l": [
   "Three games left.",
   "Everybody had an opinion.",
   "Urban Meyer had sent a text."
  ],
  "say": "Three games left. Everybody had an opinion. Urban Meyer had sent a text.",
  "m": 0
 },
 {
  "k": "clip",
  "id": "v-meyer",
  "i": "p-v-meyer",
  "t": "\"Finish this thing strong\"",
  "w": "On Urban Meyer. Nov. 23",
  "v": "meyer",
  "who": "Jon Sumrall",
  "c": "Video: Florida Athletics. Edit: GatorBait Media"
 },
 {
  "k": "photo",
  "id": "ch-10",
  "t": "Philo's legs",
  "w": "Kentucky. Nov. 14. Lexington",
  "x": "Saturday night in Lexington, against No. 11 Kentucky. Sumrall went back to Aaron Philo, the quarterback he had benched against Georgia. Florida was behind at the half. Philo finished with 102 yards rushing and the winning score. Six wins. Bowl eligible. \"We're still a long way away from the finished product,\" Sumrall said.",
  "i": "s-10",
  "c": "Photo courtesy UAA, FloridaGators.com",
  "p": "50% 28%",
  "say": "Saturday night in Lexington, against No. 11 Kentucky. Sumrall went back to Aaron Philo, the quarterback he had benched against Georgia. Florida was behind at the half. Philo finished with 102 yards rushing and the winning score. Six wins. Bowl eligible. \"We're still a long way away from the finished product,\" Sumrall said.",
  "m": 1,
  "n": 10,
  "o": "Kentucky",
  "r": "6-4",
  "u": "https://www.gatorbaitmedia.com/post/blackout-funeral-philo-runs-gators-past-kentucky-21-14",
  "s": [
   21,
   14
  ]
 },
 {
  "k": "photo",
  "id": "ch-11",
  "t": "A train wreck at times",
  "w": "Vanderbilt. Nov. 21. The Swamp",
  "x": "Senior Day, and Florida was down seven to Vanderbilt at the half. Jadan Baugh won it with 2:18 left. \"We are a train wreck at times,\" Sumrall said, \"but I love what we're trying to get done.\"",
  "i": "s-11",
  "c": "Photo: Chris Spears, GatorBait Media",
  "p": "50% 0%",
  "say": "Senior Day, and Florida was down seven to Vanderbilt at the half. Jadan Baugh won it with two eighteen left. \"We are a train wreck at times,\" Sumrall said, \"but I love what we're trying to get done.\"",
  "m": 1,
  "n": 11,
  "o": "Vanderbilt",
  "r": "7-4",
  "u": "https://www.gatorbaitmedia.com/post/sumrall-after-the-comeback-we-are-a-train-wreck-at-times",
  "s": [
   34,
   27
  ]
 },
 {
  "k": "clip",
  "id": "v-seven",
  "i": "p-v-seven",
  "p": "50% 0%",
  "t": "\"Better than six\"",
  "w": "On seven wins. Nov. 23",
  "v": "seven",
  "who": "Jon Sumrall",
  "c": "Video: Florida Athletics. Edit: GatorBait Media"
 },
 {
  "k": "clip",
  "id": "v-show",
  "i": "p-v-show",
  "p": "50% 0%",
  "t": "Rivalry week on our show",
  "w": "Buddy Martin, Loren Meadows, Ben Troupe and Shane Matthews",
  "v": "../vid/rivalry-week",
  "who": "GatorBait Media",
  "c": "Music: \"Legionnaire\" by Scott Buckley, CC BY 4.0"
 },
 {
  "k": "photo",
  "id": "ch-12",
  "t": "One day off",
  "w": "Florida State. Nov. 27. Tallahassee",
  "x": "Six sacks. Two interceptions by J'Vari Flowers. A third straight win over Florida State. A 4-8 team was now 8-4. Sumrall gave himself one day off. \"I'm going to see my wife and kids,\" he said, \"and like be a dad for a day.\"",
  "i": "s-12",
  "c": "Photo: Chris Spears, GatorBait Media",
  "p": "50% 0%",
  "say": "Six sacks. Two interceptions by J'Vari Flowers. A third straight win over Florida State. A 4-8 team was now 8-4. Sumrall gave himself one day off. \"I'm going to see my wife and kids,\" he said, \"and like be a dad for a day.\"",
  "m": 1,
  "n": 12,
  "o": "Florida State",
  "r": "8-4",
  "u": "https://www.gatorbaitmedia.com/post/for-sumrall-the-reward-of-beating-fsu-is-one-day-off",
  "s": [
   26,
   10
  ]
 },
 {
  "k": "clip",
  "id": "v-legacy",
  "i": "p-v-legacy",
  "p": "50% 0%",
  "t": "\"Leave a legacy\"",
  "w": "On Jadan Baugh. Nov. 27",
  "v": "legacy",
  "who": "Jon Sumrall",
  "c": "Video: Florida Athletics. Edit: GatorBait Media. Photos: Chris Spears"
 },
 {
  "k": "clip",
  "id": "v-peace",
  "i": "p-v-peace",
  "p": "50% 0%",
  "t": "\"I'm not at peace with 8-4\"",
  "w": "After Florida State. Nov. 27",
  "v": "peace",
  "who": "Jon Sumrall",
  "c": "Video: Florida Athletics. Edit: GatorBait Media. Photos: Chris Spears"
 },
 {
  "k": "photo",
  "id": "ch-13",
  "t": "Going for it",
  "w": "Nebraska. Dec. 31. ReliaQuest Bowl, Tampa",
  "x": "Florida went to Tampa without Jadan Baugh, its All-American running back, and still led by 10 late. Nebraska scored. Up three with just over two minutes left, Sumrall had fourth-and-1 at his own 44. At Auburn, a fourth-and-1 gamble had become a touchdown. He went for it again. This time Nebraska stopped it, scored, and won 22-18.",
  "i": "s-13",
  "c": "Photo: Chris Spears, GatorBait Media",
  "p": "46% 20%",
  "say": "Florida went to Tampa without Jadan Baugh, its All-American running back, and still led by 10 late. Nebraska scored. Up three with just over two minutes left, Sumrall had fourth-and-1 at his own 44. At Auburn, a fourth-and-1 gamble had become a touchdown. He went for it again. This time Nebraska stopped it, scored, and won 22-18.",
  "m": 1,
  "n": 13,
  "o": "Nebraska",
  "r": "8-5",
  "u": "https://www.gatorbaitmedia.com/post/florida-nebraska-reliaquest-bowl-recap",
  "s": [
   18,
   22
  ]
 },
 {
  "k": "clip",
  "id": "v-own",
  "i": "p-v-own",
  "p": "50% 0%",
  "t": "\"It's on me\"",
  "w": "After Nebraska. Dec. 31",
  "v": "own",
  "who": "Jon Sumrall",
  "c": "Video: Florida Athletics. Edit: GatorBait Media"
 },
 {
  "k": "clip",
  "id": "v-walk",
  "i": "p-v-walk",
  "t": "The walk off",
  "w": "After the final whistle, in his hometown of Tampa",
  "v": "walk",
  "who": "Dallas Wilson, No. 6",
  "c": "GatorBait Media video"
 },
 {
  "k": "photo",
  "id": "n-philo",
  "t": "Is Philo the guy?",
  "w": "The question for 2027",
  "x": "When Aaron Philo got his job back in November, Florida won three straight. In Tampa he hit 23 of 31 passes, but he lost two fumbles, one of them on the final drive. Is he the quarterback for Year Two? It's one of the big questions of the winter.",
  "i": "f-philo",
  "c": "Photo: Chris Spears, GatorBait Media",
  "p": "50% 0%",
  "say": "When Aaron Philo got his job back in November, Florida won three straight. In Tampa he hit 23 of 31 passes, but he lost two fumbles, one of them on the final drive. Is he the quarterback for Year Two? It's one of the big questions of the winter.",
  "m": 1
 },
 {
  "k": "card",
  "id": "n-end",
  "i": "p-n-end",
  "p": "50% 0%",
  "t": "The ending",
  "l": [
   "4-8 became 8-5.",
   "Florida's first winning SEC record since 2020.",
   "It wasn't enough.",
   "He said so before anybody else did.",
   "Year One is over."
  ],
  "say": "4-8 became 8-5. Florida's first winning SEC record since 2020. It wasn't enough. He said so before anybody else did. Year One is over.",
  "m": 1
 },
 {
  "k": "ask",
  "id": "ask",
  "i": "p-ask",
  "p": "50% 0%",
  "t": "Year Two starts Jan. 4",
  "x": "The transfer portal opens Jan. 4. All Access members get every story we write about what comes next.",
  "l": ["Every story and every column", "Recruiting and the transfer portal", "GatorBait Magazine"],
  "m": false
 },
 {
  "k": "thanks",
  "id": "t-franz",
  "t": "Franz Beard",
  "r": "Columnist",
  "x": "For Thoughts of the Day, for the exorcism in Austin, and for telling it straight on the bad weeks too.",
  "i": "t-franz",
  "p": "50% 22%",
  "last": false,
  "m": true
 },
 {
  "k": "thanks",
  "id": "t-chris",
  "t": "Chris Spears",
  "r": "Photographer",
  "x": "For standing on the sideline so everybody else could see it. The cover is his. So is this one, from the win at Florida State.",
  "i": "t-chris",
  "p": "50% 0%",
  "last": false,
  "m": false
 },
 {
  "k": "thanks",
  "id": "t-loren",
  "t": "Loren Meadows",
  "r": "Game analyst",
  "x": "For breaking down the games before they kicked off and after they ended.",
  "i": "t-loren",
  "p": "50% 25%",
  "last": false,
  "m": false
 },
 {
  "k": "thanks",
  "id": "t-eddie",
  "t": "Eddie Gilley",
  "r": "Writer",
  "x": "For covering the Gators all season long, football and everything else.",
  "i": "t-eddie",
  "p": "50% 20%",
  "last": false,
  "m": false
 },
 {
  "k": "thanks",
  "id": "t-carlton",
  "t": "Carlton Reese",
  "r": "Writer",
  "x": "For \"Contenders, Not Hopefuls,\" and for writing it like it mattered.",
  "i": "t-carlton",
  "p": "50% 20%",
  "last": false,
  "m": false
 },
 {
  "k": "thanks",
  "id": "t-buddy",
  "t": "Buddy Martin",
  "r": "Editor-in-Chief",
  "x": "Nearing his seventh decade of covering Gator football, and he was there again when the lights came on.",
  "i": "t-buddy",
  "p": "62% 30%",
  "last": false,
  "m": false
 },
 {
  "k": "thanks",
  "id": "t-brenden",
  "t": "Brenden Martin",
  "r": "Owner and Executive Producer",
  "x": "For building the site, the show and this magazine.",
  "i": "t-brenden",
  "p": "40% 30%",
  "last": false,
  "m": false
 },
 {
  "k": "thanks",
  "id": "t-family",
  "t": "A wonderful year",
  "r": "",
  "x": "GatorBait is a family-owned operation: a father, a son and the people you just met. If this season meant something to you, help us tell the next one. Thank you for reading.",
  "i": "t-family",
  "p": "50% 5%",
  "last": true,
  "m": false,
  "c": ""
 }
];
