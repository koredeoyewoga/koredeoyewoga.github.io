/* NLP-009 Singles Playroom: SAMPLE CONTENT.
   Every person, number, question and course here is invented demo data.
   Assessment questions are placeholders pending specialist review (PID SG-03). */
window.SEED = (() => {
  const L = (q) => ({ t: q });
  const likertBands = (low, mid, high) => [
    { min: 0, max: 39, label: "A growth area", text: low.t, recs: low.r },
    { min: 40, max: 74, label: "Developing", text: mid.t, recs: mid.r },
    { min: 75, max: 100, label: "A strength", text: high.t, recs: high.r },
  ];
  const A = (id, title, area, blurb, qs, low, mid, high) => ({ id, title, area, blurb, minutes: 4, kind: "likert", questions: qs.map(L), bands: likertBands(low, mid, high), version: 1 });

  const assessments = [
    A("identity-in-christ", "Identity in Christ", "Spiritual", "How secure you feel in who God says you are.",
      ["I believe my worth does not depend on my relationship status.", "I can name what Scripture says about who I am.", "I rarely compare my life with married friends.", "I feel loved by God on ordinary days, not just good ones."],
      { t: "You may be carrying some pressure to prove your worth. That is common, and it is a gentle place to start.", r: ["c-identity-1", "p-affirm", "a-letter"] },
      { t: "You have a real foundation, with some days that feel shakier than others.", r: ["c-identity-1", "p-affirm"] },
      { t: "Your sense of identity is settled. Consider helping others in your circle with theirs.", r: ["p-serve"] }),
    A("spiritual-development", "Spiritual development", "Spiritual", "Your rhythms of prayer, Scripture and fellowship.",
      ["I pray most days.", "I read Scripture regularly.", "I belong to a church community I am known in.", "I sense God growing my character this year."],
      { t: "Your spiritual rhythms may have thinned out. Small daily steps help more than big plans.", r: ["d-30", "p-prayer"] },
      { t: "You have some steady rhythms to build on.", r: ["d-30"] },
      { t: "Your rhythms are strong. A 90-day plan could stretch you further.", r: ["d-90"] }),
    { id: "love-languages", title: "Love languages", area: "Relational", blurb: "How you most naturally give and receive love.", minutes: 3, kind: "choice", version: 1,
      questions: [
        { t: "I feel most cared for when someone...", options: ["Tells me what they appreciate about me", "Spends unhurried time with me", "Helps me with something practical", "Gives me a thoughtful gift", "Offers a warm hug"] },
        { t: "When I want to show love, I usually...", options: ["Write or say encouraging words", "Make time to be together", "Do something useful for them", "Pick out something meaningful", "Show affection appropriately"] },
        { t: "What hurts most is when someone...", options: ["Is harsh or critical", "Is always distracted", "Leaves me to do everything", "Forgets special days", "Is cold or distant"] },
      ], labels: ["Words of affirmation", "Quality time", "Acts of service", "Gifts", "Physical touch"],
      text: "Love languages are preferences, not strengths or weaknesses. Knowing yours helps you ask for what you need and notice how others show care.", recs: ["c-relate-1"] },
    A("marriage-readiness", "Relationship and marriage readiness", "Relational", "Practical and emotional readiness for a lifelong covenant.",
      ["I can describe what a healthy marriage looks like to me.", "I handle disagreement without shutting down or exploding.", "I am comfortable discussing money openly.", "My expectations of a spouse are realistic."],
      { t: "There is good work to do before marriage, and this programme is built for exactly that.", r: ["c-marriage-1", "a-expect", "m-relationship"] },
      { t: "You are on your way. A few areas would benefit from focus.", r: ["c-marriage-1", "a-expect"] },
      { t: "You show strong readiness. Keep growing alongside your circle.", r: ["c-marriage-1"] }),
    A("childhood-parenting", "Childhood and parenting", "Personal", "How your upbringing shapes you, and your views on raising children.",
      ["I understand how my upbringing affects how I relate to others.", "I have made peace with difficult parts of my childhood.", "I have thought about the kind of parent I would want to be.", "I can talk about my family without strong distress."],
      { t: "Your story may still have tender places. A mentor or counsellor can walk through this with you.", r: ["m-counsel", "a-story"] },
      { t: "You have reflected on your story and are still processing parts of it.", r: ["a-story"] },
      { t: "You have done meaningful reflection on your story.", r: [] }),
    A("emotional-wounds", "Emotional healing", "Personal", "Past hurts and how freely you can move forward.",
      ["I have forgiven people who hurt me, or I am in the process.", "Past relationships rarely affect my present choices.", "I can name my emotions and express them well.", "I seek help when I am struggling."],
      { t: "Some past hurts may still be close. You do not have to carry them alone; consider speaking with a counsellor.", r: ["m-counsel", "c-heal-1", "p-journal"] },
      { t: "You are healing, with some areas still in progress.", r: ["c-heal-1", "p-journal"] },
      { t: "You show real emotional freedom.", r: [] }),
    A("attachment", "Attachment and relating styles", "Relational", "How you connect, rely on others and respond to closeness.",
      ["I am comfortable depending on others and having them depend on me.", "I do not worry much about being abandoned.", "I do not feel I must fix other people's problems.", "I am comfortable with closeness in friendships."],
      { t: "Closeness may feel complicated for you right now. This is something many people grow in.", r: ["c-relate-1", "m-relationship"] },
      { t: "You relate in mostly secure ways, with some patterns worth noticing.", r: ["c-relate-1"] },
      { t: "You relate in secure, healthy ways.", r: [] }),
    A("relational-patterns", "Relational patterns", "Relational", "Repeating patterns in how you choose and handle relationships.",
      ["I notice when I repeat unhelpful relationship patterns.", "I set healthy boundaries.", "I choose friends who are good for me.", "I can end unhealthy relationships."],
      { t: "Some patterns may be repeating. Naming them is the first step.", r: ["a-patterns", "c-relate-1"] },
      { t: "You are aware of your patterns and working on some.", r: ["a-patterns"] },
      { t: "You show healthy relational choices.", r: [] }),
    A("wholeness", "Self-love and wholeness", "Personal", "Caring for yourself as someone God values.",
      ["I take care of my body, rest and health.", "I speak kindly to myself.", "I feel whole as a single person.", "I make time for things that restore me."],
      { t: "You may be running on empty. Rest and self-care are part of stewardship, not selfishness.", r: ["p-sabbath", "c-identity-1"] },
      { t: "You care for yourself reasonably well, with room to grow.", r: ["p-sabbath"] },
      { t: "You show healthy self-care and wholeness.", r: [] }),
    A("fears", "Fears about money, relationships and marriage", "Personal", "Worries that might quietly shape your decisions.",
      ["Fear of being hurt does not stop me from forming close relationships.", "I am not anxious about money in a relationship.", "I do not fear that marriage will take away my freedom.", "I can trust God with my future."],
      { t: "Some fears may be holding you back. Bringing them into the light helps loosen their grip.", r: ["a-fears", "m-spiritual"] },
      { t: "Some fears are present but manageable.", r: ["a-fears"] },
      { t: "You approach the future with peace.", r: [] }),
    A("financial-attitudes", "Money and financial attitudes", "Financial", "How you think about earning, saving, giving and sharing money.",
      ["I live within a budget.", "I am honest about debts and spending.", "I give generously and regularly.", "I could discuss finances openly with a future spouse."],
      { t: "Building calm, healthy money habits now will serve you in any future.", r: ["c-money-1", "a-budget"] },
      { t: "You have some good money habits to build on.", r: ["c-money-1"] },
      { t: "You handle money wisely.", r: [] }),
    A("friendships", "Friendships", "Relational", "The depth and health of your friendships.",
      ["I have at least two close friends I can call on.", "My friends know the real me.", "I invest time in friendships.", "I have friends of different life stages."],
      { t: "Deeper friendships could make a big difference. Your growth circle is a great place to start.", r: ["p-reachout", "g-circle"] },
      { t: "You have some good friendships to deepen.", r: ["p-reachout"] },
      { t: "Your friendships are a real strength.", r: [] }),
    A("opposite-sex", "Relating to the opposite sex", "Relational", "Healthy, honouring friendships and interactions.",
      ["I am comfortable in mixed-gender groups.", "I keep healthy boundaries with the opposite sex.", "I do not see every interaction as romantic.", "I can be a good friend to the opposite sex."],
      { t: "Mixed settings may feel awkward. Gatherings are a safe place to practise.", r: ["e-gathering", "c-relate-1"] },
      { t: "You relate reasonably well, with some areas to grow.", r: ["e-gathering"] },
      { t: "You relate to the opposite sex in healthy, honouring ways.", r: [] }),
    A("in-laws", "In-laws and extended family", "Relational", "Expectations about family, culture and boundaries.",
      ["I have thought about how I would relate to a spouse's family.", "I can set loving boundaries with my own family.", "I am open to different family cultures.", "I would put a spouse first while honouring parents."],
      { t: "This area may be new to think about. A short course can help.", r: ["c-marriage-1"] },
      { t: "You have given this some thought.", r: [] },
      { t: "You show mature thinking about family.", r: [] }),
    { id: "lifestyle-preferences", title: "Lifestyle and preferences", area: "Personal", blurb: "What matters to you in daily life. There are no right answers.", minutes: 3, kind: "preferences", version: 1,
      questions: [
        { t: "A good weekend looks like...", options: ["Out with lots of people", "A few close friends", "Quiet time at home", "Outdoors and active"] },
        { t: "Where would you like to live long term?", options: ["City", "Town", "Countryside", "Open to anywhere"] },
        { t: "Children in your future?", options: ["Would love children", "Open to children", "Not planning children", "Unsure"] },
        { t: "Church involvement", options: ["Serve in ministry", "Attend and belong", "Exploring", "Leading"] },
      ], text: "These are your choices, not deficits. They help you know yourself and are never scored." },
  ];

  const catalogue = {
    "c-identity-1": { title: "Lesson: Whole in Christ", type: "lesson", freq: "once", ref: "identity-1" },
    "c-relate-1": { title: "Lesson: Healthy connection", type: "lesson", freq: "once", ref: "relate-1" },
    "c-marriage-1": { title: "Lesson: What covenant means", type: "lesson", freq: "once", ref: "marriage-1" },
    "c-heal-1": { title: "Lesson: Forgiveness and freedom", type: "lesson", freq: "once", ref: "heal-1" },
    "c-money-1": { title: "Lesson: Money with purpose", type: "lesson", freq: "once", ref: "money-1" },
    "p-affirm": { title: "Read one truth about your identity", type: "practice", freq: "daily" },
    "p-prayer": { title: "Ten minutes of prayer", type: "practice", freq: "daily" },
    "p-journal": { title: "Journal one feeling and one gratitude", type: "practice", freq: "daily" },
    "p-sabbath": { title: "Take a restful half-day", type: "practice", freq: "weekly" },
    "p-reachout": { title: "Reach out to a friend", type: "practice", freq: "weekly" },
    "p-serve": { title: "Encourage someone in your circle", type: "practice", freq: "weekly" },
    "d-30": { title: "30-day devotional: Whole in Him", type: "devotional", freq: "daily", ref: "d-30" },
    "d-90": { title: "90-day journey: Rooted", type: "devotional", freq: "daily", ref: "d-90" },
    "a-letter": { title: "Assignment: Letter to my future self", type: "assignment", freq: "once" },
    "a-expect": { title: "Assignment: My marriage expectations", type: "assignment", freq: "once" },
    "a-story": { title: "Assignment: My family story timeline", type: "assignment", freq: "once" },
    "a-patterns": { title: "Assignment: Naming my patterns", type: "assignment", freq: "once" },
    "a-fears": { title: "Assignment: Bringing fears into the light", type: "assignment", freq: "once" },
    "a-budget": { title: "Assignment: My monthly budget", type: "assignment", freq: "once" },
    "m-counsel": { title: "Consider a counselling conversation", type: "support", freq: "once" },
    "m-relationship": { title: "Book a relationship mentor", type: "support", freq: "once" },
    "m-spiritual": { title: "Book a spiritual mentor", type: "support", freq: "once" },
    "g-circle": { title: "Join a growth circle", type: "community", freq: "once" },
    "e-gathering": { title: "Attend a local gathering", type: "community", freq: "once" },
  };

  const courses = [
    { id: "singles-foundations", title: "Singles Foundations", category: "Identity", compulsory: true, level: "Start here", lessons: [
      { id: "sf-1", title: "You are whole, not half", mins: 12, kind: "video" },
      { id: "sf-2", title: "Singleness as a calling and a season", mins: 15, kind: "video" },
      { id: "sf-3", title: "Community: you were not made to do this alone", mins: 10, kind: "reading" },
      { id: "sf-4", title: "Setting your personal goals", mins: 8, kind: "worksheet" } ] },
    { id: "identity", title: "Identity in Christ", category: "Identity", lessons: [
      { id: "identity-1", title: "Whole in Christ", mins: 14, kind: "video" },
      { id: "identity-2", title: "Silencing comparison", mins: 11, kind: "audio" },
      { id: "identity-3", title: "Living from approval, not for it", mins: 13, kind: "video" } ] },
    { id: "relationships", title: "Healthy Relationships", category: "Relational", lessons: [
      { id: "relate-1", title: "Healthy connection", mins: 16, kind: "video" },
      { id: "relate-2", title: "Boundaries that honour", mins: 12, kind: "reading" },
      { id: "relate-3", title: "Friendship across differences", mins: 10, kind: "audio" } ] },
    { id: "marriage-prep", title: "Preparing for Covenant", category: "Marriage", lessons: [
      { id: "marriage-1", title: "What covenant means", mins: 18, kind: "video" },
      { id: "marriage-2", title: "Expectations and reality", mins: 14, kind: "video" },
      { id: "marriage-3", title: "Blended families and step-parenting", mins: 16, kind: "video" } ] },
    { id: "healing", title: "Healing and Wholeness", category: "Emotional", lessons: [
      { id: "heal-1", title: "Forgiveness and freedom", mins: 15, kind: "video" },
      { id: "heal-2", title: "Grief, loss and hope", mins: 17, kind: "audio" },
      { id: "heal-3", title: "Rest as worship", mins: 9, kind: "reading" } ] },
    { id: "money", title: "Money with Purpose", category: "Financial", lessons: [
      { id: "money-1", title: "Money with purpose", mins: 13, kind: "video" },
      { id: "money-2", title: "Budgeting that works", mins: 11, kind: "worksheet" },
      { id: "money-3", title: "Generosity and contentment", mins: 10, kind: "audio" } ] },
  ];

  const liveSessions = [
    { id: "live-1", title: "Live: Thriving single, Q&A", host: "Pastor Ruth A.", at: "2026-12-14T19:00:00", mins: 60 },
    { id: "live-2", title: "Live: Money talks before marriage", host: "Kwame O.", at: "2026-12-18T19:30:00", mins: 75 },
    { id: "live-3", title: "Live: Single parents, strength for the season", host: "Sister Joy M.", at: "2027-01-07T20:00:00", mins: 60 },
  ];

  const devotional30 = ["Made on purpose", "Loved before you achieved", "Fearfully and wonderfully", "Not forgotten", "Enough in Him", "Seasons and timing", "Contentment learned", "Peace that guards", "Rest for the weary", "A new name", "Chosen and called", "Friendship with God", "Hope that anchors", "Joy in the waiting", "Strength in weakness", "The God who sees", "Planted by streams", "Mercy every morning", "Courage for today", "Your body, a temple", "Words that build", "Forgiving freely", "Belonging to a family", "Serving with gladness", "Guarding your heart", "Trusting the plan", "Generous living", "Faithful in little", "Love that is patient", "Whole and flourishing"];

  const communities = [
    { id: "c-global", name: "NLP Singles Global", kind: "Location", members: 4210, desc: "Everyone in the Singles programme, worldwide." },
    { id: "c-uk", name: "NLP Singles UK", kind: "Location", members: 1830, desc: "Singles across the United Kingdom." },
    { id: "c-birmingham", name: "Birmingham Singles", kind: "Location", members: 312, city: "Birmingham", desc: "West Midlands singles: gatherings, prayer and friendship." },
    { id: "c-london", name: "London Singles", kind: "Location", members: 641, city: "London", desc: "London-wide singles community." },
    { id: "c-manchester", name: "Manchester Singles", kind: "Location", members: 205, city: "Manchester", desc: "North West singles community." },
    { id: "c-parents", name: "Single Parents Circle", kind: "Shared need", members: 188, for: "single-parent", desc: "Encouragement and practical help for single parents." },
    { id: "c-widowed", name: "Widowed and Hopeful", kind: "Shared need", members: 64, for: "widowed", desc: "A gentle space for those who have lost a spouse." },
    { id: "c-divorced", name: "New Beginnings", kind: "Shared need", members: 121, for: "divorced", desc: "Healing and hope after divorce." },
    { id: "c-mature", name: "Mature Singles", kind: "Shared need", members: 240, for: "mature-singles", desc: "Fellowship for older single adults." },
    { id: "c-flourish", name: "Flourishing in Singleness", kind: "Shared need", members: 97, for: "choosing-to-remain-unmarried", desc: "For those called to a full, single life." },
    { id: "c-blended", name: "Blended Family Prep", kind: "Shared need", members: 58, for: "considering-partner-with-children", desc: "Preparing to love a partner and their children." },
  ];

  const posts = [
    { id: "p1", community: "c-birmingham", author: "Leader Tomi", role: "Community leader", at: "2026-12-08T09:12:00", text: "Thursday's Connection Centre in Erdington has 4 places left. Bring a friend from your circle!", announcement: true, replies: [] },
    { id: "p2", community: "c-birmingham", author: "Esther", at: "2026-12-08T20:40:00", text: "Day 12 of the devotional hit me today: 'Joy in the waiting'. Anyone else?", replies: [{ author: "Samuel", text: "Same here. Really needed it." }] },
    { id: "p3", community: "c-global", author: "Programme team", role: "Programme admin", at: "2026-12-07T12:00:00", text: "Our next live session is 'Thriving single, Q&A' on Sunday at 7pm. Join from the Learn tab.", announcement: true, replies: [] },
    { id: "p4", community: "c-parents", author: "Mercy", at: "2026-12-06T18:05:00", text: "Any tips for carving out quiet time with two under 5s?", replies: [{ author: "Joy", text: "Early mornings and the 10-minute audio lessons saved me." }] },
  ];

  const circle = { id: "gc-7", name: "Growth Circle 7, Birmingham", host: "Tomi", meets: "Tuesdays, 8pm (video)", members: ["Esther", "Abi", "Ruth", "Funmi"], partner: "Abi" };
  const circleM = { id: "gc-3", name: "Growth Circle 3, Birmingham", host: "Daniel", meets: "Tuesdays, 8pm (video)", members: ["Samuel", "Tobi", "Kofi", "Femi"], partner: "Tobi" };

  const mentors = [
    { id: "mt-1", name: "Pastor Ruth Adeyemi", type: "Pastoral leader", focus: "Identity, calling, singleness", fee: 0, modes: ["virtual", "physical"], city: "Birmingham", group: true, rating: "Leads the Singles ministry" },
    { id: "mt-2", name: "Kwame Osei", type: "Relationship mentor", focus: "Marriage readiness, communication", fee: 0, modes: ["virtual"], city: "London", group: true, rating: "Married 18 years" },
    { id: "mt-3", name: "Dr Grace Ibe", type: "Counsellor", focus: "Emotional healing, grief, attachment", fee: 35, modes: ["virtual", "physical"], city: "Birmingham", group: false, rating: "Registered counsellor (sample)" },
    { id: "mt-4", name: "Sister Joy Mensah", type: "Spiritual mentor", focus: "Prayer, single parenting", fee: 0, modes: ["virtual", "physical"], city: "Manchester", group: true, rating: "Single parent ministry lead" },
    { id: "mt-5", name: "Elder Samuel Bello", type: "Spiritual mentor", focus: "Spiritual growth, men's accountability", fee: 0, modes: ["virtual"], city: "Birmingham", group: true, rating: "Elder, 20 years" },
    { id: "mt-6", name: "Adaeze Nwosu", type: "Relevant professional", focus: "Financial coaching", fee: 25, modes: ["virtual"], city: "London", group: true, rating: "Chartered planner (sample)" },
  ];

  const slotDays = ["2026-12-11", "2026-12-12", "2026-12-15", "2026-12-17"];
  const slots = {};
  mentors.forEach((m, i) => { slots[m.id] = slotDays.flatMap((d, j) => ["10:00", "18:30"].map((t, k) => ({ id: `${m.id}-${j}-${k}`, at: `${d}T${t}:00`, full: (i + j + k) % 3 === 0 }))); });

  const events = [
    { id: "ev-erd", type: "Connection centre", title: "Connection Centre: Thursday evening", area: "Erdington, Birmingham", city: "Birmingham", at: "2026-12-17T19:00:00", capacity: 12, taken: 8, price: 0, host: "Tomi (vetted host)", linkedGroup: "Erdington connection group" },
    { id: "ev-sol", type: "Night of worship", title: "Singles Night of Worship", area: "Solihull", city: "Birmingham", at: "2026-12-19T18:30:00", capacity: 200, taken: 146, price: 0 },
    { id: "ev-edg", type: "Workshop", title: "Workshop: Money and marriage", area: "Edgbaston, Birmingham", city: "Birmingham", at: "2026-12-20T10:00:00", capacity: 40, taken: 40, price: 10 },
    { id: "ev-conf", type: "Conference", title: "NLP Singles Conference 2027", area: "ICC Birmingham", city: "Birmingham", at: "2027-03-20T09:00:00", capacity: 1500, taken: 612, price: 45, seating: true },
    { id: "ev-lon", type: "Social", title: "Christmas Social and Games Night", area: "Peckham, London", city: "London", at: "2026-12-21T18:00:00", capacity: 60, taken: 22, price: 5 },
    { id: "ev-man", type: "Connection centre", title: "Connection Centre: Sunday lunch", area: "Didsbury, Manchester", city: "Manchester", at: "2026-12-14T13:00:00", capacity: 10, taken: 6, price: 0, host: "Joy (vetted host)" },
    { id: "ev-net", type: "Networking", title: "Professionals Breakfast", area: "Birmingham city centre", city: "Birmingham", at: "2027-01-09T08:00:00", capacity: 50, taken: 18, price: 12 },
    { id: "ev-past", type: "Night of worship", title: "Advent Night of Worship", area: "Solihull", city: "Birmingham", at: "2026-12-01T19:00:00", capacity: 200, taken: 188, price: 0, past: true },
  ];

  const members = [
    ["Blessing", "F", "Birmingham", ["never-married", "seeking-marriage"], "seeking-marriage", 62, "blessing.o@example.org", "+44 7700 900101"],
    ["Samuel", "M", "Birmingham", ["never-married", "undecided"], "undecided", 40, "samuel.b@example.org", "+44 7700 900102"],
    ["Mercy", "F", "Birmingham", ["single-parent", "divorced"], "undecided", 75, "mercy.a@example.org", "+44 7700 900103"],
    ["Ruth", "F", "London", ["widowed", "mature-singles"], "continued-singleness", 88, "ruth.k@example.org", "+44 7700 900104"],
    ["Daniel", "M", "Manchester", ["never-married", "seeking-marriage"], "seeking-marriage", 92, "daniel.e@example.org", "+44 7700 900105"],
    ["Abi", "F", "Birmingham", ["choosing-to-remain-unmarried"], "continued-singleness", 55, "abi.f@example.org", "+44 7700 900106"],
    ["Kofi", "M", "London", ["mature-financially-established", "seeking-marriage"], "seeking-marriage", 30, "kofi.n@example.org", "+44 7700 900107"],
    ["Funmi", "F", "Birmingham", ["considering-partner-with-children", "seeking-marriage"], "seeking-marriage", 70, "funmi.o@example.org", "+44 7700 900108"],
    ["Tobi", "M", "Birmingham", ["in-relationship"], "in-relationship", 45, "tobi.s@example.org", "+44 7700 900109"],
    ["Esther", "F", "Birmingham", ["never-married"], "undecided", 81, "esther.d@example.org", "+44 7700 900110"],
  ].map(([nickname, g, city, cats, pathway, pip, email, phone], i) => ({ id: `m-${i + 2}`, nickname, gender: g, city, categories: cats, pathway, pip, email, phone, joined: `2026-${String(7 + (i % 5)).padStart(2, "0")}-0${(i % 8) + 1}` }));

  const metrics = {
    total: 4210, mau: 2386, mauPrev: 2210, satisfaction: 4.6,
    byCategory: [["Never married", 2110], ["Seeking marriage", 1980], ["Undecided", 760], ["Single parent", 540], ["Divorced", 410], ["Mature singles", 380], ["Choosing to remain unmarried", 290], ["Mature, financially established", 260], ["Widowed", 140], ["Considering partner with children", 120], ["Already in a relationship", 95]],
    byCity: [["London", 641], ["Birmingham", 312], ["Manchester", 205], ["Leeds", 118], ["Lagos (online)", 960], ["Other", 1974]],
    monthly: [["Jul", 1320], ["Aug", 1610], ["Sep", 1880], ["Oct", 2050], ["Nov", 2210], ["Dec", 2386]],
    funnel: [["Registered", 4210], ["Baseline done", 3105], ["PIP 50%+", 1920], ["Reassessed", 860], ["Eligible for Dating", 310], ["Opted in to Dating", 205]],
    completion: [["Assessments", 74], ["Personal programme", 46], ["Learning", 58], ["Assignments", 39], ["Mentorship participation", 22]],
    gatherings: [["Connection centres", 64, 512, 431], ["Nights of worship", 6, 980, 862], ["Workshops", 9, 290, 251], ["Conferences", 1, 1500, 1388]],
  };

  return { assessments, catalogue, courses, liveSessions, devotional30, communities, posts, circle, circleM, mentors, slots, events, members, metrics };
})();
