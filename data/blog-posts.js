/* ============================================================
   data/blog-posts.js — Blog posts (English, then Chinese).
   EDITING: add a post object to POSTS (newest first) with
   id, cat, date, title, excerpt and body (one string per
   paragraph). Add its Chinese version in POST_CHINESE under
   the same id. Optional: video/poster paths under assets/.
   ============================================================ */

export const POST_CATEGORIES = {
  "Stories":"#9E4A3F", "Teaching":"#35507A", "Science":"#4A5578", "Journey":"#55684C"
};
export const POSTS = [
  {id:"robot-or-human", cat:"Teaching", date:"Dec 17, 2026",
   title:"Robot or Human?",
   excerpt:"Who are you beyond the prestige of your university? On passion, passive learning, and becoming more human in the age of AI.",
   video:"assets/video/robot-or-human.mp4", poster:"assets/images/robot-or-human-poster.jpg",
   videoCap:"Watch: a narrated watercolour version of this essay (AI-generated visuals and voice).",
   videoCapZh:"观看：这篇文章的水彩配音版（AI 生成画面与配音）。",
   body:[
     "Who are you beyond the prestige of your university?",
     "Does a prestigious degree really matter that much? Once the prestige of your university fades, what truly defines you—the name on your diploma, or your own abilities, ideas, and creativity? Are you someone who actively defines yourself, or merely a well-trained machine programmed to complete assigned tasks?",
     "Recently, while helping a student explore potential career paths, I had the opportunity to speak with Tan Han Wei, a senior game designer at Tencent's Lightspeed Studios. He emphasised that academic qualifications are not the determining factor in entering the gaming industry. Practical experience, creativity, and the ability to explore independently are particularly important. Our conversation prompted me to reflect on education itself.",
     "Perhaps you have experienced this yourself, or know someone who has. They followed instructions, achieved excellent grades, and eventually graduated from a prestigious university. Yet when friends ask what they are passionate about, little comes to mind beyond eating, drinking, and entertainment. When an interviewer asks why they are interested in a particular industry, they struggle to demonstrate that interest through any self-initiated projects or independent exploration.",
     "Many parents prioritise academic performance and university rankings, unintentionally raising highly accomplished yet passive learners. If passion is merely a fabricated narrative for university applications, and interest is something performed to obtain a more prestigious title, neither is likely to translate into genuine competence.",
     "> True passion is what you willingly pursue when nobody asks you to, when there is no reward, and when the outcome is uncertain.",
     "Ironically, after decades of training people to follow instructions, execute tasks, and find standard answers, we have created machines that are increasingly capable of doing precisely those things.",
     "As machines become more human, humans risk becoming more machine-like.",
     "Society already has machines. Why should education continue producing people who behave like them?",
     "> In the age of artificial intelligence, perhaps what we need most is to become more human—to rediscover curiosity, imagination, independent thinking, and the desire to create.",
     "The purpose of education should not merely be to help students win one competition after another, but to guide them from passive learning towards active exploration, ultimately enabling them to define their own lives.",
     "One day, when there are no teachers assigning homework, no parents telling you what to do, no examinations, no rankings, and no prestigious university name to hide behind—",
     "> Who are you, and what do you genuinely want to do?",
     "— Binghan Liu, PhD, December 2026"
]},
  {id:"geminids-2026", cat:"Science", date:"Dec 12, 2026",
   title:"Look Up This Weekend: The Geminids",
   excerpt:"The most reliable meteor shower of the year peaks this weekend. No telescope needed — just a dark place, warm clothes, and a little patience.",
   body:[
     "Look up this weekend. The Geminid meteor shower — the most reliable of the year — peaks on the night of 13–14 December. In Asia, the night of 14–15 December may be even better.",
     "No telescope needed. Find a dark place, let your eyes adapt for half an hour, dress warmer than you think you need to, and watch the whole sky rather than one spot. The meteors seem to radiate from near Castor in Gemini, highest around 2 a.m., but they can appear anywhere.",
     "Under a truly dark sky, NASA expects roughly 40 to 50 meteors an hour. In a city you will see far fewer — mainly the brightest. But those are the ones you remember.",
     "A small wonder to carry with you: these streaks are not comet dust. They are grains from an asteroid, 3200 Phaethon, burning up about 100 kilometres above us. This year's waxing crescent Moon sets early, leaving the sky dark — a kind year for watching.",
     "> The little fish wonders what lies beyond the glass. This weekend, the sky answers a little.",
     "Explore. Learn. Chill — and if you see one, make a wish quietly, then ask yourself where that grain of dust has been travelling, and for how long."
   ]},
  {id:"shit-chocolate-ai", cat:"Teaching", date:"Dec 12, 2026",
   title:"Shit, Chocolate, and AI: A Lesson in Taste",
   excerpt:"They may look the same, but the taste is very different. On AI, education, and why young people still need to struggle.",
   video:"assets/video/dog-shit-chocolate-ai.mp4", poster:"assets/images/dog-shit-chocolate-ai-poster.jpg",
   videoCap:"Never confuse shit with chocolato. (Sound on — the accent is half the lesson.)",
   videoCapZh:"Never confuse shit with chocolato.（记得开声音——口音是这节课的一半。）",
   body:[
     "I recently came across a rather absurd video. Beneath its somewhat heavy-handed humour, though, lies an interesting truth about artificial intelligence: some things can look almost identical, yet differ enormously in quality.",
     "In the age of AI, one of the most precious human abilities may be taste — knowing what is good, what is meaningful, what is original, and what merely looks impressive.",
     "AI can write code, draft essays, design websites and solve maths problems in seconds. But judging whether what it gives you is actually any good is another matter entirely.",
     "And this is no longer hypothetical. In November 2026, the mathematician Levent Alpöge, working with Anthropic's Claude, released a proof of the Riemann Hypothesis — the 167-year-old conjecture about the distribution of prime numbers, and one of the Millennium Prize Problems. The proof runs to some 17 million lines of Lean code. Machines checked it within days; a version humans can actually read and understand does not yet exist, and digesting it may take mathematicians years. Fields medallist Shing-Tung Yau called this the most exciting and the most dangerous of times. To me, the lesson is clear: in this new era we should learn more actively, not less — because when answers arrive faster than understanding, taste and judgement become more precious, not less.",
     "For adults with some knowledge and experience behind them, AI is a wonderful tool. Years of learning, trying and failing have given us a measure of judgement.",
     "For young people who are still growing, though, I see things a little differently.",
     "I still encourage students to write imperfect code, to struggle over maths problems, to run experiments that fail, and even, now and then, to reach a completely wrong conclusion. An answer that seems obvious to an adult may be, for a young person, a remarkable discovery.",
     "Why deprive them of that experience?",
     "Taste is not something we are born with, nor something that can simply be downloaded. It comes from making things with your own hands, making mistakes again and again, recognising your own limits, and improving, over and over.",
     "I am not against using AI in education — quite the opposite. But I hope we use AI to expand young people's thinking, rather than to replace the experiences through which they gradually learn to think.",
     "AI can shorten the road to an answer, but that does not mean we should also shorten the road to understanding.",
     "> Sometimes, the process itself is the point. Never confuse shit with chocolato!"
   ]},
  {id:"mr-liu", cat:"Stories", date:"Dec 2026", sample:true,
   title:"Binghan, and his friends",
   excerpt:"Why this little site carries two names — mine, and my friends'. A short, honest story about learning together, without titles or hurry.",
   body:[
     "People sometimes ask why this site is not called something grander. The short answer: because nothing grander would be true. It is just me, and the friends I learn with.",
     "## A name, not a title",
     "Binghan is simply my name — the one friends use, and the one I would like you to use too. Whatever I have studied, and wherever I have studied it, matters less here than whether an explanation actually helps someone understand.",
     "A name makes no promises. It just says: a person is here, doing his best, and you are welcome to sit down.",
     "## Where the friends come in",
     "I tutored mathematics and physics part-time while studying, and later taught at an international high school in Vancouver. Year after year, the pattern repeated: I would explain something, a student would ask the question I had not thought of, and we would both understand it better. The students were never an audience. They were company.",
     "> A good classroom is not a stage. It is a table everyone sits around.",
     "## Why together",
     "These days I teach part-time and share what I make for free. “Binghan & Friends” says all of that honestly: one teacher, many fellow learners, no costume on top. Explore a little, learn a little, chill a little — in whatever order the day allows.",
     "If you are a student reading this: you do not need to inflate yourself to be taken seriously. Be plain about what you know, curious about what you do not, and kind to the people learning beside you. That is the whole secret, such as it is."
   ]},
  {id:"vancouver", cat:"Journey", date:"Dec 2026", sample:true,
   title:"From tutoring to teaching in Vancouver",
   excerpt:"Part-time tutoring while studying, years spent wondering about other worlds, then a real classroom in Vancouver. A plain account of the road so far, without embellishment.",
   body:[
     "This is the outline of my road so far, told the way I would tell a student who asked. The full version, with the details I still remember clearly, is coming.",
     "## Tutoring first",
     "Teaching came first, and it has stayed. While studying, I tutored mathematics and physics part-time — one student, one question, one stuck point at a time. It was humble work, and it taught me the most important thing I know: when someone does not understand, the problem is usually the explanation, not the student.",
     "## Wondering about other worlds",
     "For several years I studied the habitability of Earth-like exoplanets — how orbit and atmosphere decide whether a planet keeps its water and its climate. It taught me patience with hard questions, and respect for how much we do not know.",
     "## A classroom in Vancouver",
     "Later, I taught mathematics and physics at an international high school in Vancouver. The work was the real thing: lessons, homework, revision, and the slow joy of watching an idea land.",
     "## Now",
     "I teach part-time now, and I put the rest of my energy into this site — stories like this one, and free notes, questions and animations for whoever needs them, added to a little at a time. It is a quiet life. It is also, honestly, a good one."
   ]},
  {id:"exoplanets-calculus", cat:"Teaching", date:"Dec 2026", sample:true,
   title:"What studying exoplanets taught me about teaching calculus",
   excerpt:"A planet's climate is the sum of countless tiny changes. So is an integral. How thinking about habitable worlds changed the way I explain dx and dy — and why small steps deserve respect.",
   body:[
     "When I studied exoplanet habitability, the big question — could this world stay warm and wet for billions of years? — always broke down into small ones. A little more sunlight here. A little less heat escaping there. Climate, in the end, is bookkeeping: tiny changes, added up over enormous time.",
     "## Differentiation: one tiny step",
     "That is exactly how I now teach differentiation. Forget the formula for a moment. Take one tiny step, dx. How much did things change, dy? The ratio dy/dx is the derivative — the local answer to “how fast is this changing, right here?”",
     "## Integration: adding it all back",
     "And integration is the bookkeeping in reverse: add every tiny change back, and you recover the whole journey. That is why ∫ f′(x) dx = f(x) + C — and why C is not a mystery, just the place you started from. A planet's temperature today is its starting point plus every small push since. So is f(x).",
     "> Cut it small. Add it back. That sentence carries most of calculus — and a fair amount of climate science too.",
     "## The teaching lesson",
     "Students fear calculus when it arrives as symbols. They relax when it arrives as a story about small steps. The demo on this site's home page is built on that idea: drag the point, watch the tangent, watch the slices accumulate. First principles first; notation after."
   ]},
  {id:"fermi", cat:"Science", date:"Dec 2026", sample:true,
   title:"Where is everybody?",
   excerpt:"Hundreds of billions of stars. Countless worlds. Silence. A short essay on the Fermi paradox — a question I keep returning to, and the one I most enjoy leaving open in a classroom.",
   body:[
     "“Where is everybody?” The physicist Enrico Fermi is said to have asked it over lunch, and astronomy has been living with the question ever since.",
     "## The puzzle",
     "Our galaxy holds hundreds of billions of stars, and we now know planets are common — including rocky worlds in the zone where liquid water could exist. If life arises easily and intelligence follows, the sky should not be so quiet. Yet, so far, it is.",
     "## Why I love teaching it",
     "The Fermi paradox has no settled answer, and that is precisely its gift to a classroom. It lets students practise the real moves of science: estimate honestly, catalogue your assumptions, and notice how a conclusion changes when an assumption does. Whether Earth-like planets can stay habitable — a question I have spent years with — is one small piece of that much larger puzzle.",
     "> Some questions are valuable not because we can answer them, but because they teach us how to think while we cannot.",
     "Look at the JWST image on this site's home page — the Pillars of Creation, where new stars and, presumably, new worlds are forming right now. Somewhere in a picture like that, the answer may already exist. We just have not heard it yet."
   ]},
  {id:"classroom-notes", cat:"Teaching", date:"Dec 2026", sample:true,
   title:"Notes from a classroom",
   excerpt:"Why everything on this site is free, why every practice set comes with worked answers, and what I have learned about explaining hard ideas simply. An opening note for a series to come.",
   body:[
     "This post opens a series I intend to keep: short notes from the classroom — what worked, what did not, and what I am still figuring out.",
     "## Why free?",
     "The notes, practice questions and animations on this site are free because that is how I believe teaching material should travel. A student revising at midnight and a teacher preparing tomorrow's lesson should not meet a paywall. If something here helps, pass it on; that is the whole business model.",
     "## Why worked answers?",
     "Every practice set here is meant to come with an answer key that shows the working, not just the result. Checking your own reasoning against a clear solution is where much of the learning happens — small steps, honestly checked.",
     "## First principles, always",
     "My one rule, from tutoring days to now: start from first principles. Understand why before memorising how. A formula you can rebuild is a formula you own; a formula you only memorised is rented, and the rent comes due in the exam.",
     "More notes from the classroom will appear here as I write them. Thank you for reading — and for learning alongside me."
   ]}
];

/* ---------- Chinese versions of the posts ---------- */
export const POST_CATEGORY_CHINESE={"Stories":"故事","Teaching":"教学","Science":"科学","Journey":"旅程"};
export const POST_CHINESE={
"robot-or-human":{titleZh:"机器人，还是人？",
 excerptZh:"抛开大学的光环，你是谁？谈热爱、被动学习，以及在人工智能时代变得更像人。",
 bodyZh:[
  "抛开大学的光环，你是谁？",
  "一纸名校文凭，真的有那么重要吗？当大学的光环褪去，真正定义你的，是毕业证书上的名字，还是你自己的能力、想法与创造力？你是一个主动定义自己的人，还是一台训练有素、只会完成被分配任务的机器？",
  "最近，在帮助一位学生探索未来职业方向时，我有机会与腾讯光子工作室的资深游戏设计师 Tan Han Wei 交谈。他强调，学历并不是进入游戏行业的决定性因素。实践经验、创造力，以及独立探索的能力，才格外重要。这次谈话让我重新思考教育本身。",
  "也许你自己经历过，或认识这样的人：他们听从安排，成绩优异，最终从名校毕业。可当朋友问起他们热爱什么时，除了吃喝玩乐，几乎想不到别的。当面试官问他们为什么对某个行业感兴趣时，他们也很难用自己主动发起的项目或独立探索来证明这份兴趣。",
  "许多家长重视学业成绩和大学排名，却在无意中培养出高度出色、却十分被动的学习者。如果热爱只是为大学申请编造的故事，兴趣只是为了获得更响亮头衔而表演的东西，它们都不太可能转化为真正的能力。",
  "> 真正的热爱，是没有人要求你、没有任何回报、结果也不确定时，你依然愿意去追寻的东西。",
  "讽刺的是，几十年来我们训练人们服从指令、执行任务、寻找标准答案，如今我们创造出的机器，恰恰越来越擅长做这些事。",
  "当机器越来越像人，人却有变得越来越像机器的风险。",
  "社会已经有机器了。教育为什么还要继续生产行为像机器的人？",
  "> 在人工智能时代，我们最需要的，或许是变得更像人——重新找回好奇心、想象力、独立思考，以及创造的欲望。",
  "教育的目的，不应只是帮助学生赢下一场又一场比赛，而是引导他们从被动学习走向主动探索，最终能够定义自己的人生。",
  "终有一天，当没有老师布置作业，没有父母告诉你该做什么，没有考试，没有排名，也没有名校的名字可以躲在后面时——",
  "> 你是谁？你真正想做什么？",
  "— Binghan Liu, PhD，2026 年 12 月"
]},
"geminids-2026":{titleZh:"这个周末，抬头看看天：双子座流星雨",
 excerptZh:"一年中最可靠的流星雨将在这个周末达到极大。不需要望远镜——只要一个暗一点的地方、暖和的衣服，和一点耐心。",
 bodyZh:[
  "这个周末，抬头看看天。双子座流星雨——一年中最可靠的一场流星雨——将在 12 月 13 日至 14 日夜达到极大。在亚洲，14 日至 15 日夜可能更好。",
  "不需要望远镜。找一个暗一点的地方，让眼睛适应半小时，穿得比你以为需要的更暖和一些，然后看整片天空，而不是盯着一个点。流星看起来像是从双子座的北河二附近辐射出来的，凌晨 2 点左右位置最高，但它们可能出现在任何地方。",
  "在真正黑暗的天空下，NASA 预计每小时大约能看到 40 到 50 颗。在城市里能看到的会少得多——主要是最亮的几颗。但记住的往往正是它们。",
  "带一个小小的好奇心去看：这些光痕不是彗星的尘埃，而是小行星 3200 Phaethon 的尘粒，在我们头顶约 100 公里处燃烧。今年的娥眉月落得早，天空会保持黑暗——对观星者很友好的一年。",
  "> 鱼缸里的小鱼好奇玻璃之外的世界。这个周末，天空会回答一点点。",
  "一起探索，一起学习。如果你看到一颗，悄悄许个愿，然后问问自己：那一粒尘埃，已经旅行了多久，又去过哪里？"
 ]},
"shit-chocolate-ai":{titleZh:"翔、巧克力与 AI：关于品味的一课",
 excerptZh:"它们看起来可能一样，但味道可差远了。谈 AI、教育，以及为什么年轻人仍然需要亲身挣扎。",
 bodyZh:[
  "最近刷到了一个颇为荒诞的视频。抛开它略显重口味的幽默，其中倒是蕴含着一个关于人工智能的有趣道理：有些东西看起来极为相似，品质却可能天差地别。",
  "在人工智能时代，人类最珍贵的能力之一，或许是品味（Taste）——判断什么是好的，什么是有意义的，什么具有原创性，以及什么只是看起来很厉害。",
  "AI可以在几秒钟内编写代码、撰写文章、设计网站、解答数学问题。但判断它给出的东西究竟好不好，却是另一回事。",
  "这已经不是假设了。2026 年 11 月，数学家莱文特·阿尔珀格（Levent Alpöge）与 Anthropic 的 Claude 合作，公布了黎曼猜想的证明——这个关于素数分布的猜想已有 167 年历史，也是千禧年大奖难题之一。证明长达约 1700 万行 Lean 代码。机器在几天内就完成了核验；但人类能真正阅读、理解的版本还不存在，数学家们消化它可能需要数年。菲尔兹奖得主丘成桐称，这是最兴奋、也最危险的时代。在我看来，启示很明确：新时代里，我们应该更加积极地学习，而不是更少——因为当答案比理解来得更快时，品味与判断力只会变得更加珍贵。",
  "对于拥有一定知识和经验的成年人而言，AI是一个非常棒的工具。多年的学习、尝试与失败，让我们具备了一定的判断能力。",
  "但对于尚在成长中的年轻人，我有一些不同的看法。",
  "我仍然鼓励学生写出不完美的代码，在数学题中苦苦挣扎，经历失败的实验，甚至偶尔得出完全错误的结论。一个对于成年人而言显而易见的答案，对于年轻人来说，却可能是一次了不起的发现。",
  "为什么要剥夺他们这样的体验呢？",
  "品味并非与生俱来，也不是可以直接下载的东西。它来自亲手创造、不断犯错、认识不足，以及一次又一次的改进。",
  "我并不反对在教育中使用AI，恰恰相反。但我希望我们使用AI去拓展年轻人的思考，而不是替代那些让他们逐渐学会思考的经历。",
  "AI可以缩短抵达答案的路程，但这并不意味着我们也应该缩短抵达理解的过程。",
  "> 有时候，过程本身就是意义所在。Never Confuse shit with chocolato!"
 ]},
"mr-liu":{titleZh:"Binghan，和他的朋友们",
 excerptZh:"为什么这个小网站带着两个名字——我的，和我朋友们的。一个关于一起学习的小故事，不带头衔，也不慌张。",
 bodyZh:[
  "人们有时会问，为什么这个网站不取一个更宏大的名字。简短的回答是：因为更宏大的名字不会是真的。这里只有我，和与我一起学习的朋友们。",
  "## 一个名字，不是一个头衔",
  "Binghan 只是我的名字——朋友们这样叫我，我也希望你这样叫我。无论我学过什么、在哪里学的，在这里都不如一个问题重要：这个讲解，是否真的能帮一个人理解？",
  "一个名字不许诺什么。它只是说：这里有一个人，在尽力而为，而你随时可以坐下来。",
  "## 朋友们从哪里来",
  "读书时，我兼职辅导数学和物理；后来在温哥华的一所国际高中教书。年复一年，同样的事情反复发生：我讲解某个东西，一个学生问出了我没想过的问题，然后我们两个人都理解得更深了。学生从来不是观众。他们是同伴。",
  "> 一间好的教室不是舞台。它是一张大家围坐的桌子。",
  "## 为什么要一起",
  "如今我兼职教学，把做好的材料免费分享。“Binghan & Friends”诚实地说清了这一切：一位老师，许多同行的学习者，上面没有戏服。探索一点，学习一点，放松一点——按那一天允许的顺序来。",
  "如果你是正在读这篇文章的学生：你不需要把自己吹得很大，才会被认真对待。坦然面对你知道的，对你不知道的保持好奇，并善待在你身边学习的人。这就是全部的秘密，如果这也算秘密的话。"
 ]},
"vancouver":{titleZh:"从家教到在温哥华教书",
 excerptZh:"读书时兼职做家教，花了多年时间想着其他世界，然后走进温哥华一间真实的教室。一段平实的来路，不加修饰。",
 bodyZh:[
  "这是我一路走来的轮廓，就像我会对一个问起的学生讲述的那样。完整版，连同我至今记得清楚的细节，正在路上。",
  "## 先是家教",
  "教学来得很早，也一直留了下来。读书时，我兼职辅导数学和物理——一个学生，一个问题，一次卡住的地方。这是谦卑的工作，它教会了我所知道的最重要的一件事：当一个人不理解时，问题通常出在讲解上，而不是学生身上。",
  "## 想着其他世界",
  "有好几年，我研究类地系外行星的宜居性——轨道与大气如何决定一颗行星能否留住它的水和气候。它教会了我对难题的耐心，以及对我们所知之少的敬畏。",
  "## 温哥华的一间教室",
  "后来，我在温哥华的一所国际高中教数学和物理。那是实实在在的工作：备课、作业、复习，以及看着一个想法落地的、缓慢的喜悦。",
  "## 现在",
  "我现在兼职教学，把其余的精力放在这个网站上——像这样的故事，以及给任何需要的人的免费笔记、题目和动画，一点一点地添。这是一种安静的生活。说实话，也是一种很好的生活。"
 ]},
"exoplanets-calculus":{titleZh:"研究系外行星，教会了我如何教微积分",
 excerptZh:"一颗行星的气候，是无数微小变化的总和。积分也是。思考宜居世界，如何改变了我讲解 dx 与 dy 的方式——以及为什么小步子值得尊重。",
 bodyZh:[
  "当我研究系外行星的宜居性时，那个大问题——这个世界能保持温暖湿润数十亿年吗？——总是分解成小问题。这里多一点阳光。那里少一点热量逃逸。说到底，气候是一本账：微小的变化，在漫长的时间里累积。",
  "## 微分：一小步",
  "这正是我现在教微分的方式。先忘掉公式。走一小步，dx。事情变化了多少，dy？比值 dy/dx 就是导数——对“就在这里，变化得有多快？”的局部回答。",
  "## 积分：把一切加回去",
  "而积分是反过来记账：把每一个小变化加回去，你就找回了整段旅程。这就是为什么 ∫ f′(x) dx = f(x) + C——也是为什么 C 不是一个谜，只是你出发的地方。一颗行星今天的温度，是它的起点加上此后每一次小小的推动。f(x) 也是如此。",
  "> 切得小小的，再加回去。这一句话承载了微积分的大部分——也承载了相当一部分气候科学。",
  "## 教学上的领悟",
  "当微积分以符号的面貌到来时，学生害怕它。当它以一个关于小步子的故事到来时，他们放松了。这个网站首页的演示正是建立在这个想法上：拖动那个点，看切线，看切片累积。先第一性原理；符号在后。"
 ]},
"fermi":{titleZh:"他们都在哪里？",
 excerptZh:"数千亿颗恒星。无数的世界。一片寂静。一篇关于费米悖论的短文——一个我不断回到的的问题，也是我最喜欢在课堂上留着不答的问题。",
 bodyZh:[
  "“他们都在哪里？”据说物理学家恩里科·费米在午餐时问出了这句话，从此天文学一直与这个问题相伴。",
  "## 这个谜题",
  "我们的星系有数千亿颗恒星，而我们现在知道行星很常见——包括位于液态水可能存在区域的岩石世界。如果生命很容易出现、智慧随之而来，天空就不该如此安静。然而迄今为止，它就是这么安静。",
  "## 为什么我喜欢教它",
  "费米悖论没有定论，而这正是它给课堂的礼物。它让学生练习科学真正的动作：诚实地估算，说清你的假设，并注意到当一个假设改变时，结论如何改变。类地行星能否保持宜居——一个我花了多年时间的问题——只是那个大得多的谜题中的一小块。",
  "> 有些问题有价值，不是因为我们能回答它们，而是因为它们教我们在不能回答时如何思考。",
  "看看这个网站首页的 JWST 图像——创生之柱，新的恒星，以及想必还有新的世界，正在那里形成。在这样一幅图景的某处，答案也许已经存在。我们只是还没听见它。"
 ]},
"classroom-notes":{titleZh:"课堂笔记",
 excerptZh:"为什么这个网站上的一切都是免费的，为什么每套练习都带详细解答，以及我学到的、关于把难想法讲简单的一切。一个系列的开篇。",
 bodyZh:[
  "这篇文章开启一个我打算坚持写下去的系列：课堂短笔记——什么管用，什么不管用，以及我还在摸索什么。",
  "## 为什么免费？",
  "这个网站上的笔记、练习题和动画是免费的，因为我相信教学材料就应该这样传播。一个午夜复习的学生，和一位准备明天课程的老师，不该遇上付费墙。如果这里的什么东西有帮助，就把它传下去；这就是全部的商业模式。",
  "## 为什么要详细解答？",
  "这里的每套练习都应该配一把答案钥匙，展示推导过程，而不只是结果。把自己的推理与一个清晰的解答对照检查，是许多学习发生的地方——小步子，诚实地检查。",
  "## 永远先第一性原理",
  "我的一条规则，从做家教的日子到现在：从第一性原理出发。先理解为什么，再记住怎么做。一个你能重建的公式，是你拥有的公式；一个你只是背下来的公式，是租来的，而租金会在考试时到期。",
  "更多课堂笔记会在我写出来时出现在这里。谢谢你的阅读——也谢谢你与我一起学习。"
 ]}
};
POSTS.forEach(function(p){ var z=POST_CHINESE[p.id]; if(z){ p.titleZh=z.titleZh; p.excerptZh=z.excerptZh; p.bodyZh=z.bodyZh; } });
