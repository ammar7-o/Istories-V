// Interactive Markdown, Video, Iframe & Multi-Color Mark Showcase Stories
// Demonstrates Markdown formatting, embedded <video> and <iframe> players,
// color-coded ==[color]mark== / <mark class="mark-*"> highlights, and RTL support.

window.storiesData = {
    "sharedDictionary": "../../database/Dictionarys/shared.json",
    "stories": [
        {
            "id": 1001,
            "lang": "en",
            "title": "The Morning Habit Lab",
            "level": "intermediate",
            "levelcefr": "B1",
            "cover": "../imges/garden.jpg",
            "coverType": "image",
            "author": "Istories",
            "description": "A short guide-story demonstrating **Markdown headings**, *lists*, tables, local `<video>` playback, and ==[teal]color-coded marks== directly inside story content.",
            "tags": ["markdown", "habits", "interactive", "video", "marks"],
            "dictionaries": ["../../database/Dictionarys/main.json"],
            "content": [
                "# The Morning Habit Lab",
                "Most people think big changes require huge energy. In reality, a calm ==[yellow]routine== built from tiny steps creates lasting ==[teal]momentum== every single day.",
                "> \"Small daily improvements over time lead to stunning results.\" — ==[purple]Robin Sharma==",
                "![Morning study garden](../../imges/garden.jpg)",
                "## Three Steps Before Checking Your Phone\n\n- [x] Drink a full glass of ==[green]water== for instant hydration.\n- [x] Step near a window for two minutes of natural ==[orange]sunlight==.\n- [ ] Write down one clear ==[blue]priority== for the day.",
                "### Quick Vocabulary Color Guide\n\n| Word | Color Code | Meaning |\n| :--- | :--- | :--- |\n| ==[yellow]routine== | Yellow | Daily repeated habit |\n| ==[green]hydration== | Green | Drinking enough water |\n| ==[blue]priority== | Blue | Most important task |\n| ==[teal]momentum== | Teal | Forward energy and speed |",
                "## Watch the Quick Guided Clip\n\n@[video](../../videos/istories.mp4 \"IStories Quick Tour\")",
                "Notice how <mark class=\"mark-orange\">consistency</mark> beats intensity. You do not need `100%` perfection — even `15` focused minutes of reading each morning builds strong **vocabulary** and deep ~~stress-free~~ ==[pink]confidence==."
            ],
            "content-tr": [
                "مختبر العادات الصباحية",
                "يظن معظم الناس أن التغييرات الكبيرة تتطلب طاقة هائلة. في الواقع، الروتين الهادئ المبني على خطوات صغيرة يصنع زخمًا مستمرًا كل يوم.",
                "\"التحسينات اليومية الصغيرة تؤدي مع الوقت إلى نتائج مذهلة.\" — روبن شارما",
                "صورة حديقة الدراسة الصباحية",
                "ثلاث خطوات قبل تفقد هاتفك: اشرب كوبًا كاملًا من الماء، تعرض لدقيقتين من ضوء الشمس الطبيعي، واكتب أولوية واحدة واضحة ليومك.",
                "دليل ألوان المفردات السريع: روتين (أصفر)، ترطيب (أخضر)، أولوية (أزرق)، زخم (تركوازي).",
                "شاهد المقطع الإرشادي السريع",
                "لاحظ أن الاستمرارية تتفوق على الشدة. لا تحتاج إلى الكمال بنسبة 100% — حتى 15 دقيقة مركزة من القراءة كل صباح تبني مفردات قوية وثقة عميقة."
            ],
            "translations": {
                "routine": { "translation": "روتين / عادة يومية", "pos": "noun" },
                "momentum": { "translation": "زخم / قوة اندفاع", "pos": "noun" },
                "hydration": { "translation": "ترطيب الجسم", "pos": "noun" },
                "priority": { "translation": "أولوية", "pos": "noun" },
                "consistency": { "translation": "الاستمرارية / المواظبة", "pos": "noun" },
                "confidence": { "translation": "ثقة", "pos": "noun" },
                "vocabulary": { "translation": "مفردات", "pos": "noun" }
            },
            "wordCount": 146
        },
        {
            "id": 1002,
            "lang": "en",
            "title": "Describing the World Around Us",
            "level": "beginner",
            "levelcefr": "A2",
            "cover": "../imges/story1.jpg",
            "coverType": "image",
            "author": "Istories",
            "description": "Learn adjectives in context with embedded YouTube `<iframe>`, HTML `<video>`, and color-coded parts of speech.",
            "tags": ["markdown", "youtube", "iframe", "video", "adjectives"],
            "dictionaries": ["../../database/Dictionarys/main.json"],
            "content": [
                "# Exploring Adjectives in Real Scenes",
                "In this interactive lesson, colors help you spot grammar at a glance: ==[red]adjectives== describe things, ==[blue]nouns== name people or places, and ==[green]verbs== show action.",
                "## Watch & Listen First\n\n<iframe src=\"https://www.youtube.com/embed/77IK9T45kiU?rel=0\" title=\"Lesson 1: Adjectives\" allowfullscreen></iframe>",
                "1. Look at the ==[cyan]ocean== — the ==[red]calm== ==[blue]water== shines under the <span class=\"mark mark-amber\">golden</span> ==[blue]sun==.\n2. Inside the ==[pink]cozy== ==[blue]café==, a ==[green]smiling== ==[blue]baker== carries ==[red]warm== ==[blue]bread==.\n3. Even a ==[red]tiny== ==[blue]lantern== can brighten a ==[gray]dark== ==[blue]path==.",
                "## Local Video Practice\n\n<video controls poster=\"../../imges/story1.jpg\"><source src=\"../../videos/istories-2.mp4\" type=\"video/mp4\"></video>",
                "```text\nPattern: [Adjective] + [Noun]\nExample: \"a brave explorer\" / \"a peaceful garden\"\n```"
            ],
            "content-tr": [
                "استكشاف الصفات في مشاهد حقيقية",
                "في هذا الدرس التفاعلي، تساعدك الألوان على تمييز القواعد فورًا: الصفات (أحمر)، والأسماء (أزرق)، والأفعال (أخضر).",
                "شاهد واستمع أولًا",
                "1. انظر إلى المحيط — الماء الهادئ يلمع تحت الشمس الذهبية. 2. داخل المقهى الدافئ، يحمل الخباز المبتسم خبزًا دافئًا. 3. حتى فانوس صغير يمكنه إنارة طريق مظلم.",
                "تدريب بالفيديو المحلي",
                "النمط: [صفة] + [اسم] — مثال: مستكشف شجاع / حديقة هادئة"
            ],
            "translations": {
                "adjectives": { "translation": "الصفات", "pos": "noun" },
                "calm": { "translation": "هادئ", "pos": "adjective" },
                "golden": { "translation": "ذهبي", "pos": "adjective" },
                "cozy": { "translation": "مريح / دافئ", "pos": "adjective" },
                "smiling": { "translation": "مبتسم", "pos": "adjective" },
                "tiny": { "translation": "صغير جدًا", "pos": "adjective" },
                "lantern": { "translation": "فانوس", "pos": "noun" },
                "path": { "translation": "طريق / ممر", "pos": "noun" }
            },
            "wordCount": 124
        },
        {
            "id": 1003,
            "lang": "fr",
            "title": "Un Matin au Café",
            "level": "beginner",
            "levelcefr": "A2",
            "cover": "../imges/story3.jpeg",
            "coverType": "image",
            "author": "Istories",
            "description": "Une petite histoire en français avec des dialogues, des tableaux de phrases utiles et des surlignages colorés.",
            "tags": ["french", "markdown", "cafe", "dialogue", "marks"],
            "dictionaries": ["../../database/Dictionarys/french.json", "../../database/Dictionarys/main.json"],
            "content": [
                "# Un Matin au Café",
                "Il fait beau aujourd'hui à ==[blue]Paris==. Camille entre dans un petit café près du ==[green]jardin== pour prendre son petit-déjeuner.",
                "![Café du matin](../../imges/story3.jpeg)",
                "> — ==[teal]Bonjour== monsieur ! Je voudrais un ==[pink]croissant== et un ==[pink]café crème==, ==[teal]s'il vous plaît==.\n> — ==[teal]Bien sûr==, mademoiselle. Vous prenez autre chose ?\n> — Non, ==[teal]merci==. C'est combien ?",
                "Le serveur sourit et répond : « Ça fait ==[orange]quatre euros==, s'il vous plaît. » Camille s'assoit près de la fenêtre, ouvre son ==[purple]livre== préféré et savoure ce moment ==[yellow]tranquille==.",
                "## Expressions Utiles\n\n| Expression | Catégorie | Traduction |\n| :--- | :--- | :--- |\n| ==[teal]Bonjour== | Salutation | صباح الخير / مرحبًا |\n| ==[teal]S'il vous plaît== | Politesse | من فضلك |\n| ==[pink]Un croissant== | Nourriture | كرواسون |\n| ==[orange]C'est combien ?== | Prix | كم السعر؟ |"
            ],
            "content-tr": [
                "صباح في المقهى",
                "الطقس جميل اليوم في باريس. تدخل كاميل إلى مقهى صغير قرب الحديقة لتناول فطورها.",
                "صورة مقهى الصباح",
                "— مرحبًا سيدي! أريد كرواسون وقهوة بالحليب من فضلك. — بالتأكيد يا آنسة. هل تريدين شيئًا آخر؟ — لا، شكرًا. كم الحساب؟",
                "يبتسم النادل ويجيب: «أربعة يوروهات من فضلك.» تجلس كاميل قرب النافذة، تفتح كتابها المفضل وتستمتع بهذه اللحظة الهادئة.",
                "عبارات مفيدة: مرحبًا، من فضلك، كرواسون، كم السعر؟"
            ],
            "translations": {
                "bonjour": { "translation": "مرحبًا / صباح الخير", "pos": "interjection" },
                "jardin": { "translation": "حديقة", "pos": "noun" },
                "croissant": { "translation": "كرواسون", "pos": "noun" },
                "merci": { "translation": "شكرًا", "pos": "interjection" },
                "livre": { "translation": "كتاب", "pos": "noun" },
                "tranquille": { "translation": "هادئ", "pos": "adjective" }
            },
            "wordCount": 122
        },
        {
            "id": 1004,
            "lang": "ar",
            "dir": "rtl",
            "title": "رحلة إلى المكتبة الرقمية",
            "level": "intermediate",
            "levelcefr": "B1",
            "cover": "../imges/plant.jpg",
            "coverType": "image",
            "author": "Istories",
            "description": "قصة عربية تدعم تنسيق Markdown من اليمين إلى اليسار مع ألوان متعددة للتمييز والفيديو المدمج.",
            "tags": ["arabic", "rtl", "markdown", "video", "marks"],
            "content": [
                "# رحلة إلى المكتبة الرقمية",
                "في صباح هادئ، جلس سامي أمام مكتبه وفتح نافذة ==[teal]المعرفة==. لم يكن يبحث عن كتاب عادي، بل عن طريقة تجعل ==[blue]القراءة== اليومية عادة ممتعة.",
                "> «القراءة تصنع من الدقائق الصغيرة أبوابًا واسعة نحو ==[purple]الإلهام==.»",
                "![نبتة خضراء على المكتب](../../imges/plant.jpg)",
                "## خطوات سامي الذكية\n\n- اختيار قصة قصيرة تناسب مستواه.\n- تلوين الكلمات الجديدة حسب معناها: ==[green]الأفعال== بالأخضر، ==[orange]الصفات== بالبرتقالي، و==[rose]التعبيرات== بالوردي.\n- الاستماع إلى النطق الصحيح وتدوين ==[indigo]الملاحظات==.",
                "### فيديو مدمج داخل القصة\n\n@[youtube](https://www.youtube.com/watch?v=AZZCsweJaiw \"درس المفردات\")",
                "| الأداة | اللون | الفائدة |\n| :--- | :--- | :--- |\n| ==[teal]المعرفة== | تركوازي | الفهم العميق للنص |\n| ==[blue]القراءة== | أزرق | توسيع المفردات |\n| ==[purple]الإلهام== | بنفسجي | تحفيز الاستمرار |"
            ],
            "translations": {
                "المعرفة": { "translation": "Knowledge", "pos": "noun" },
                "القراءة": { "translation": "Reading", "pos": "noun" },
                "الإلهام": { "translation": "Inspiration", "pos": "noun" },
                "الملاحظات": { "translation": "Notes", "pos": "noun" },
                "الأفعال": { "translation": "Verbs", "pos": "noun" },
                "الصفات": { "translation": "Adjectives", "pos": "noun" }
            },
            "wordCount": 115
        }
    ]
};
