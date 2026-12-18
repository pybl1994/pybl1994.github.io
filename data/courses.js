/* ============================================================
   data/courses.js — the Learning Resources catalogue.
   EDITING: add a course by adding one line to COURSES below
   (s = subject id, level, title, desc) and, optionally, its
   Chinese title/description in COURSE_CHINESE further down,
   keyed "Level|English title". DOCS are the sample PDFs shown
   on every course page; point `file` at a real PDF in
   assets/documents/ when notes are ready.
   ============================================================ */

export const SUBJECTS = [
  {id:"astronomy", name:"Astronomy", zh:"天文学", sym:"★", color:"#202D46", sig:false,
   desc:"Planets, stars, galaxies — and how we know what we know about them."},
  {id:"climatology", name:"Climatology", zh:"气候学", sym:"°C", color:"#47626B", sig:false,
   desc:"Weather, climate, and the models used to understand both."},
  {id:"physics", name:"Physics", zh:"物理", sym:"F=ma", color:"#4A5578", sig:false,
   desc:"Forces, energy, waves, electricity and the very small."},
  {id:"mathematics", name:"Mathematics", zh:"数学", sym:"∑", color:"#35507A", sig:false,
   desc:"Algebra, geometry, functions, probability and calculus."},
  {id:"chemistry", name:"Chemistry", zh:"化学", sym:"H₂O", color:"#55684C", sig:false,
   desc:"Atoms, bonds and reactions: how matter changes."},
  {id:"biology", name:"Biology", zh:"生物", sym:"DNA", color:"#5F7260", sig:false,
   desc:"Cells, genes, organisms and ecosystems."}
];


export const COURSES = [
  {s:"mathematics", level:"High School", title:"Algebra", desc:"Equations, inequalities, polynomials and systems — fluent symbolic manipulation."},
  {s:"mathematics", level:"High School", title:"Geometry", desc:"Triangles, circles, proofs and coordinate geometry, built from axioms up."},
  {s:"mathematics", level:"High School", title:"Functions & Trigonometry", desc:"Linear, quadratic, exponential and trigonometric functions and their graphs."},
  {s:"mathematics", level:"High School", title:"Probability & Statistics", desc:"Counting, chance, distributions and reading data without fooling yourself."},
  {s:"mathematics", level:"High School", title:"Pre-Calculus", desc:"Limits, sequences and rates of change — the bridge into calculus."},
  {s:"mathematics", level:"University", title:"Calculus I — Differentiation & Integration", desc:"Limits, derivatives, integrals and the Fundamental Theorem: ∫ f′(x) dx = f(x) + C.", featured:true},
  {s:"mathematics", level:"University", title:"Calculus II — Series & Multivariable", desc:"Sequences, series, partial derivatives, gradients and multiple integrals."},
  {s:"mathematics", level:"University", title:"Linear Algebra", desc:"Vectors, matrices, eigenvalues and the geometry of linear transformations."},
  {s:"mathematics", level:"University", title:"Probability & Statistics", desc:"Random variables, expectation, inference and hypothesis testing."},
  {s:"mathematics", level:"University", title:"Differential Equations", desc:"Modelling change: first-order, second-order and systems of equations."},
  {s:"physics", level:"High School", title:"Mechanics", desc:"Kinematics, Newton's laws, energy and momentum."},
  {s:"physics", level:"High School", title:"Electricity & Magnetism", desc:"Circuits, electric fields, magnets and electromagnetic induction."},
  {s:"physics", level:"High School", title:"Waves & Optics", desc:"Sound, light, interference, lenses and the wave nature of things."},
  {s:"physics", level:"University", title:"Classical Mechanics", desc:"Lagrangians, oscillations, rigid bodies and gravitation."},
  {s:"physics", level:"University", title:"Electromagnetism", desc:"Maxwell's equations, fields, potentials and electromagnetic waves."},
  {s:"physics", level:"University", title:"Thermodynamics & Statistical Mechanics", desc:"Heat, entropy and how macroscopic laws emerge from microscopic chance."},
  {s:"physics", level:"University", title:"Quantum Mechanics", desc:"Wavefunctions, operators, the Schrödinger equation and measurement."},
  {s:"chemistry", level:"High School", title:"Atomic Structure & Periodic Table", desc:"Electrons, orbitals and the patterns behind the periodic table."},
  {s:"chemistry", level:"High School", title:"Chemical Bonding", desc:"Ionic, covalent and metallic bonds; shapes of molecules."},
  {s:"chemistry", level:"High School", title:"Stoichiometry & Reactions", desc:"Moles, balancing equations, acids, bases and redox."},
  {s:"chemistry", level:"High School", title:"Introduction to Organic Chemistry", desc:"Hydrocarbons, functional groups and simple reaction pathways."},
  {s:"chemistry", level:"University", title:"General Chemistry", desc:"Equilibrium, kinetics, electrochemistry and thermodynamics of reactions."},
  {s:"chemistry", level:"University", title:"Organic Chemistry", desc:"Mechanisms, stereochemistry, synthesis and spectroscopy."},
  {s:"chemistry", level:"University", title:"Physical Chemistry", desc:"Quantum chemistry, statistical thermodynamics and kinetics."},
  {s:"chemistry", level:"University", title:"Analytical & Inorganic Chemistry", desc:"Measurement, separation, coordination compounds and solid-state chemistry."},
  {s:"biology", level:"High School", title:"Cell Biology", desc:"Cell structure, membranes, respiration and photosynthesis."},
  {s:"biology", level:"High School", title:"Genetics & Inheritance", desc:"DNA, genes, Mendelian inheritance and variation."},
  {s:"biology", level:"High School", title:"Ecology & Environment", desc:"Ecosystems, food webs, cycles of matter and human impact."},
  {s:"biology", level:"High School", title:"Human Physiology", desc:"Circulation, nerves, hormones and homeostasis."},
  {s:"biology", level:"University", title:"Molecular Biology", desc:"Replication, transcription, translation and gene regulation."},
  {s:"biology", level:"University", title:"Biochemistry", desc:"Proteins, enzymes, metabolism and energy currencies of the cell."},
  {s:"biology", level:"University", title:"Microbiology & Immunology", desc:"Bacteria, viruses and how immune systems recognise invaders."},
  {s:"biology", level:"University", title:"Ecology & Evolution", desc:"Population dynamics, natural selection and speciation."},
  {s:"astronomy", level:"High School", title:"The Solar System", desc:"Planets, moons, orbits and why seasons and eclipses happen."},
  {s:"astronomy", level:"High School", title:"Stars & Galaxies", desc:"How stars shine, live and die; the scale of the Milky Way."},
  {s:"astronomy", level:"University", title:"Introduction to Astronomy", desc:"Telescopes, magnitudes, coordinates and observing the sky."},
  {s:"astronomy", level:"University", title:"Stellar Astrophysics", desc:"Stellar structure, nucleosynthesis and stellar evolution."},
  {s:"astronomy", level:"University", title:"Planetary Science & Exoplanets", desc:"Formation of planetary systems, exoplanet detection and habitability — a field close to Binghan's heart."},
  {s:"astronomy", level:"University", title:"Cosmology", desc:"The expanding universe, dark matter, dark energy and the Big Bang."},
  {s:"climatology", level:"High School", title:"Weather & the Atmosphere", desc:"Air pressure, fronts, storms and reading a weather map."},
  {s:"climatology", level:"High School", title:"Climate Zones & Climate Change", desc:"Why climates differ by latitude, and the evidence for warming."},
  {s:"climatology", level:"University", title:"Atmospheric Science", desc:"Radiation balance, atmospheric dynamics and the general circulation."},
  {s:"climatology", level:"University", title:"Climate Dynamics", desc:"Ocean–atmosphere coupling, ENSO, feedbacks and tipping points."},
  {s:"climatology", level:"University", title:"Paleoclimatology", desc:"Ice cores, tree rings and reconstructing climates of the past."},
  {s:"climatology", level:"University", title:"Climate Modelling", desc:"How climate models are built, tested and used — from Earth to exoplanets."}
];

export const DOCS = [
  {file:"assets/documents/sample-notes.pdf", name:"Chapter Notes", kind:"Notes · PDF", desc:"Key ideas and worked examples for each chapter. (Sample document)"},
  {file:"assets/documents/sample-problems.pdf", name:"Practice Questions", kind:"Worksheet · PDF", desc:"Practice questions for each chapter, from warm-up to challenge. (Sample document)"},
  {file:"assets/documents/sample-solutions.pdf", name:"Answer Key & Worked Solutions", kind:"Answer key · PDF", desc:"Answers with step-by-step working. Try the questions first, then check. (Sample document)"}
];

export const DEMO_INFO = {
  mathematics:{title:"Interactive demo — the moving tangent", slider:"Point x", hint:"Drag x: the tangent line's slope is the derivative f′(x). The shaded area is the integral accumulating."},
  physics:{title:"Interactive demo — projectile motion", slider:"Launch speed", hint:"Change the launch speed and watch the trajectory, range and peak height respond."},
  chemistry:{title:"Interactive demo — particles & temperature", slider:"Temperature", hint:"Raise the temperature: particles move faster and collide harder — reaction rates climb."},
  biology:{title:"Interactive demo — population growth", slider:"Growth rate", hint:"Adjust the growth rate: populations grow exponentially until resources set a carrying capacity."},
  astronomy:{title:"Interactive demo — orbits & Kepler's laws", slider:"Orbit size", hint:"Widen the orbit: the planet slows down. Period grows as the 3/2 power of distance."},
  climatology:{title:"Interactive demo — Earth's energy balance", slider:"Greenhouse gases", hint:"Add greenhouse gases: less heat escapes to space, so surface temperature rises to a new balance."}
};

export const PREREQ = {
  "mathematics|High School":"Comfortable arithmetic and basic algebra; curiosity about patterns.",
  "mathematics|University":"High-school functions and trigonometry; pre-calculus or equivalent.",
  "physics|High School":"Algebra and basic trigonometry; no prior physics assumed.",
  "physics|University":"High-school mechanics and calculus (differentiation and integration).",
  "chemistry|High School":"Basic algebra and the idea of atoms; no prior chemistry assumed.",
  "chemistry|University":"High-school chemistry: bonding, moles and simple reactions.",
  "biology|High School":"General science at middle-school level; no prior biology assumed.",
  "biology|University":"High-school cell biology and genetics; basic chemistry helps.",
  "astronomy|High School":"Basic algebra and a sense of scale; a clear night sky helps.",
  "astronomy|University":"High-school physics and mathematics; calculus for the modelling topics.",
  "climatology|High School":"General science and map-reading; no prior climate study assumed.",
  "climatology|University":"High-school physics and mathematics; introductory calculus for dynamics."
};


export const CHAPTERS = {
  "mathematics|High School":["Core ideas & vocabulary","Key methods, step by step","Graphs & visual reasoning","Applications & word problems","Review & mixed practice"],
  "mathematics|University":["Definitions & first principles","Main theorems & derivations","Techniques & worked examples","Applications & modelling","Review & exam-style practice"],
  "physics|High School":["Observing the phenomenon","The model & its equations","Worked examples","Experiments & data","Review & mixed practice"],
  "physics|University":["Foundations & assumptions","Derivations from first principles","Canonical problems","Applications & extensions","Review & exam-style practice"],
  "chemistry|High School":["Key ideas & vocabulary","Patterns & explanations","Calculations step by step","Practical work & observations","Review & mixed practice"],
  "chemistry|University":["Foundations & theory","Mechanisms & models","Worked examples","Laboratory & data analysis","Review & exam-style practice"],
  "biology|High School":["Structures & functions","Processes step by step","Diagrams & data questions","Everyday applications","Review & mixed practice"],
  "biology|University":["Molecular foundations","Pathways & regulation","Evidence & experiments","Applications & case studies","Review & exam-style practice"],
  "astronomy|High School":["What we observe","How astronomers measure it","Scales, sizes & distances","Stories from current missions","Review & mixed practice"],
  "astronomy|University":["Observations & instruments","Physical models & derivations","Worked problems","Current research frontiers","Review & exam-style practice"],
  "climatology|High School":["What we observe","How the system works","Maps, graphs & data","Climate in everyday life","Review & mixed practice"],
  "climatology|University":["Foundations & observations","Dynamics & governing equations","Models & simulations","Case studies & evidence","Review & exam-style practice"]
};


/* ---------- Chinese content for the catalogue ---------- */
var SUBJECT_DESC_CHINESE={
 astronomy:"行星、恒星、星系——以及我们如何知道关于它们的这一切。",
 climatology:"天气、气候，以及用来理解它们的模型。",
 physics:"力、能量、波、电，以及极微小的世界。",
 mathematics:"代数、几何、函数、概率与微积分。",
 chemistry:"原子、化学键与反应：物质如何变化。",
 biology:"细胞、基因、生物体与生态系统。"};
SUBJECTS.forEach(function(sub){ sub.descZh=SUBJECT_DESC_CHINESE[sub.id]||sub.desc; });
var COURSE_CHINESE={
"High School|Algebra":["代数","方程、不等式、多项式与方程组——熟练地运用符号。"],
"High School|Geometry":["几何","三角形、圆、证明与坐标几何，从公理一步步建起来。"],
"High School|Functions & Trigonometry":["函数与三角学","一次、二次、指数与三角函数，以及它们的图像。"],
"High School|Probability & Statistics":["概率与统计","计数、随机、分布，以及如何读数据而不自欺。"],
"High School|Pre-Calculus":["微积分预备","极限、数列与变化率——通往微积分的桥。"],
"University|Calculus I — Differentiation & Integration":["微积分 I —— 微分与积分","极限、导数、积分与微积分基本定理：∫ f′(x) dx = f(x) + C。"],
"University|Calculus II — Series & Multivariable":["微积分 II —— 级数与多元微积分","数列、级数、偏导数、梯度与重积分。"],
"University|Linear Algebra":["线性代数","向量、矩阵、特征值，以及线性变换的几何。"],
"University|Probability & Statistics":["概率与统计","随机变量、期望、推断与假设检验。"],
"University|Differential Equations":["微分方程","为变化建模：一阶、二阶方程与方程组。"],
"High School|Mechanics":["力学","运动学、牛顿定律、能量与动量。"],
"High School|Electricity & Magnetism":["电与磁","电路、电场、磁体与电磁感应。"],
"High School|Waves & Optics":["波与光学","声音、光、干涉、透镜，以及事物的波动本质。"],
"University|Classical Mechanics":["经典力学","拉格朗日量、振动、刚体与引力。"],
"University|Electromagnetism":["电磁学","麦克斯韦方程组、场、势与电磁波。"],
"University|Thermodynamics & Statistical Mechanics":["热力学与统计力学","热、熵，以及宏观规律如何从微观的随机中浮现。"],
"University|Quantum Mechanics":["量子力学","波函数、算符、薛定谔方程与测量。"],
"High School|Atomic Structure & Periodic Table":["原子结构与元素周期表","电子、轨道，以及周期表背后的规律。"],
"High School|Chemical Bonding":["化学键","离子键、共价键与金属键；分子的形状。"],
"High School|Stoichiometry & Reactions":["化学计量与反应","摩尔、配平化学方程式、酸、碱与氧化还原。"],
"High School|Introduction to Organic Chemistry":["有机化学入门","烃、官能团与简单的反应路径。"],
"University|General Chemistry":["普通化学","平衡、动力学、电化学与反应的热力学。"],
"University|Organic Chemistry":["有机化学","反应机理、立体化学、合成与波谱。"],
"University|Physical Chemistry":["物理化学","量子化学、统计热力学与动力学。"],
"University|Analytical & Inorganic Chemistry":["分析化学与无机化学","测量、分离、配合物与固态化学。"],
"High School|Cell Biology":["细胞生物学","细胞结构、细胞膜、呼吸作用与光合作用。"],
"High School|Genetics & Inheritance":["遗传与继承","DNA、基因、孟德尔遗传与变异。"],
"High School|Ecology & Environment":["生态与环境","生态系统、食物网、物质循环与人类的影响。"],
"High School|Human Physiology":["人体生理学","循环、神经、激素与稳态。"],
"University|Molecular Biology":["分子生物学","复制、转录、翻译与基因调控。"],
"University|Biochemistry":["生物化学","蛋白质、酶、代谢，以及细胞的能量货币。"],
"University|Microbiology & Immunology":["微生物学与免疫学","细菌、病毒，以及免疫系统如何识别入侵者。"],
"University|Ecology & Evolution":["生态学与进化","种群动态、自然选择与物种形成。"],
"High School|The Solar System":["太阳系","行星、卫星、轨道，以及四季与日月食为何发生。"],
"High School|Stars & Galaxies":["恒星与星系","恒星如何发光、生存与死亡；银河系的尺度。"],
"University|Introduction to Astronomy":["天文学导论","望远镜、星等、坐标与观测星空。"],
"University|Stellar Astrophysics":["恒星天体物理","恒星结构、核合成与恒星演化。"],
"University|Planetary Science & Exoplanets":["行星科学与系外行星","行星系统的形成、系外行星的探测与宜居性——一个离 Binghan 心很近的领域。"],
"University|Cosmology":["宇宙学","膨胀的宇宙、暗物质、暗能量与大爆炸。"],
"High School|Weather & the Atmosphere":["天气与大气","气压、锋面、风暴，以及如何读天气图。"],
"High School|Climate Zones & Climate Change":["气候带与气候变化","气候为何随纬度而不同，以及变暖的证据。"],
"University|Atmospheric Science":["大气科学","辐射平衡、大气动力学与大气环流。"],
"University|Climate Dynamics":["气候动力学","海洋—大气耦合、ENSO、反馈与临界点。"],
"University|Paleoclimatology":["古气候学","冰芯、树木年轮，以及重建过去的气候。"],
"University|Climate Modelling":["气候模拟","气候模型如何构建、检验与使用——从地球到系外行星。"]};
COURSES.forEach(function(c){ var z=COURSE_CHINESE[c.level+"|"+c.title]; if(z){ c.titleZh=z[0]; c.descZh=z[1]; } });
var DOC_CHINESE=[
 {name:"章节笔记",kind:"笔记 · PDF",desc:"每一章的核心想法与例题。（样例文件）"},
 {name:"练习题",kind:"练习 · PDF",desc:"每一章的练习题，从热身到挑战。（样例文件）"},
 {name:"答案与详细解答",kind:"答案 · PDF",desc:"带一步步推导的答案。先自己做，再对照检查。（样例文件）"}];
DOCS.forEach(function(d,i){ d.nameZh=DOC_CHINESE[i].name; d.kindZh=DOC_CHINESE[i].kind; d.descZh=DOC_CHINESE[i].desc; });
var DEMO_CHINESE={
 mathematics:{title:"互动演示——移动的切线",slider:"点 x",hint:"拖动 x：切线的斜率就是导数 f′(x)。阴影面积是不断累积的积分。"},
 physics:{title:"互动演示——抛体运动",slider:"发射速度",hint:"改变发射速度，看轨迹、射程与最高点如何响应。"},
 chemistry:{title:"互动演示——粒子与温度",slider:"温度",hint:"升高温度：粒子运动更快、碰撞更猛——反应速率随之上升。"},
 biology:{title:"互动演示——种群增长",slider:"增长率",hint:"调整增长率：种群先指数增长，直到资源给出一个环境容纳量。"},
 astronomy:{title:"互动演示——轨道与开普勒定律",slider:"轨道大小",hint:"把轨道放宽：行星变慢了。周期按距离的 3/2 次方增长。"},
 climatology:{title:"互动演示——地球的能量平衡",slider:"温室气体",hint:"增加温室气体：逃向太空的热量变少，地表温度升到一个新的平衡。"}};
Object.keys(DEMO_CHINESE).forEach(function(k){ var d=DEMO_INFO[k],z=DEMO_CHINESE[k]; d.titleZh=z.title; d.sliderZh=z.slider; d.hintZh=z.hint; });
export const PREREQ_CHINESE={
 "mathematics|High School":"熟练的算术与基础代数；对规律的好奇心。",
 "mathematics|University":"高中的函数与三角学；微积分预备或同等基础。",
 "physics|High School":"代数与基础三角学；不要求先学过物理。",
 "physics|University":"高中的力学与微积分（微分与积分）。",
 "chemistry|High School":"基础代数与原子的概念；不要求先学过化学。",
 "chemistry|University":"高中的化学：化学键、摩尔与简单反应。",
 "biology|High School":"初中水平的综合科学；不要求先学过生物。",
 "biology|University":"高中的细胞生物学与遗传学；懂一点化学有帮助。",
 "astronomy|High School":"基础代数与一点尺度感；一片晴朗的夜空会有帮助。",
 "astronomy|University":"高中的物理与数学；建模部分需要微积分。",
 "climatology|High School":"综合科学与读图能力；不要求先学过气候。",
 "climatology|University":"高中的物理与数学；动力学部分需要入门微积分。"};
export const CHAPTERS_CHINESE={
 "mathematics|High School":["核心概念与词汇","关键方法，一步一步来","图像与直观推理","应用与文字题","复习与综合练习"],
 "mathematics|University":["定义与第一性原理","主要定理与推导","技巧与例题","应用与建模","复习与考试风格练习"],
 "physics|High School":["观察现象","模型与它的方程","例题讲解","实验与数据","复习与综合练习"],
 "physics|University":["基础与假设","从第一性原理推导","经典问题","应用与拓展","复习与考试风格练习"],
 "chemistry|High School":["核心概念与词汇","规律与解释","计算，一步一步来","实验操作与观察","复习与综合练习"],
 "chemistry|University":["基础与理论","机理与模型","例题讲解","实验与数据分析","复习与考试风格练习"],
 "biology|High School":["结构与功能","过程，一步一步来","图示与数据题","日常生活中的应用","复习与综合练习"],
 "biology|University":["分子基础","通路与调控","证据与实验","应用与案例","复习与考试风格练习"],
 "astronomy|High School":["我们观察到了什么","天文学家如何测量它","尺度、大小与距离","当前任务的故事","复习与综合练习"],
 "astronomy|University":["观测与仪器","物理模型与推导","习题讲解","当前研究前沿","复习与考试风格练习"],
 "climatology|High School":["我们观察到了什么","这个系统如何运作","地图、图表与数据","日常生活中的气候","复习与综合练习"],
 "climatology|University":["基础与观测","动力学与控制方程","模型与模拟","案例与证据","复习与考试风格练习"]};
