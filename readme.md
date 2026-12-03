# IStories - Interactive Language Learning Platform
## منصة IStories - تعلم اللغات التفاعلي

<div align="center">
  <img src="https://img.shields.io/badge/Status-Active-success" alt="Status: Active">
  <img src="https://img.shields.io/badge/Version-6.7-blue" alt="Version: 6.7">
  <img src="https://img.shields.io/badge/PWA-Offline_Ready-09d9ba" alt="PWA: Offline Ready">
  <img src="https://img.shields.io/badge/License-MIT-green" alt="License: MIT">
  <img src="https://img.shields.io/badge/Author-Ammar_Chacal-orange" alt="Author: Ammar Chacal">
</div>
<div align="center">
  <img align="center" width="180px" src="icon.png" alt="IStories Logo">
</div>

## 📖 Overview | نظرة عامة
**IStories** is an offline-ready Progressive Web App (PWA) for learning languages through interactive stories. It combines a rich Markdown & multimedia reader, multi-color text highlighting, instant word & phrase dictionaries, flashcards, vocabulary management, quizzes, and a built-in Stories Studio — with full English & Arabic (RTL) interface support.

**IStories** هي منصة ويب تقدمية (PWA) تعمل بدون اتصال لتعلم اللغات عبر القصص التفاعلية. تجمع المنصة بين قارئ متقدم يدعم Markdown والوسائط المتعددة، وتلوين الكلمات بعدة ألوان، وقاموس فوري للكلمات والعبارات، وبطاقات تعليمية، وإدارة للمفردات، واختبارات، واستوديو متكامل لإنشاء القصص — مع دعم كامل للواجهة الإنجليزية والعربية (RTL).

---

## 🌟 Features | الميزات

### 📖 **Interactive Reader | القارئ التفاعلي**
<table>
<tr>
<th width="50%">English</th>
<th width="50%">العربية</th>
</tr>
<tr>
<td>

- **Full Markdown Support in Stories & Descriptions**: Headings (`#`–`######`), **bold**, *italic*, ~~strikethrough~~, inline `` `code` `` & fenced code blocks, blockquotes (`>`), nested & task lists (`- [x]`), GFM tables, links, and images.
- **Embedded Videos, Audio & Iframes**: Play local or remote `<video>` / `<audio>` files and embed responsive `<iframe>` lessons (YouTube, Vimeo, or custom embeds) via HTML or shorthands (`@[video](url)`, `@[youtube](url)`, `@[vimeo](url)`, `@[iframe](url)`, `@[audio](url)`).
- **Multi-Color Marks & Reader Highlighting**:
  - Authors can highlight text using 16 named colors (`==[blue]text==`, `==text=={green}`, `<mark class="mark-pink">`, `<span class="mark mark-teal">`) or any custom hex color (`==[#ff4d6d]text==`).
  - Readers can select any word or phrase and apply persistent per-story highlight colors directly from the Dictionary popup swatch bar.
- **Clickable Words & Phrase Lookup**: Tap any word (including inside bold, headings, tables, lists, and marks) or select multi-word phrases for instant dictionary definitions, custom translations, and Pixabay photo previews.
- **Clean Reading Defaults**: **No translated words** is enabled by default so un-translated words remain clean without clutter.
- **Paragraph Translations & TTS**: Optional per-paragraph bundled (`content-tr`), AI, or Google translations, plus smart Text-to-Speech that reads clean text without Markdown symbols.
- **Clean Print / PDF Export**: Print styles automatically switch Dark Mode pages to crisp paper-white, remove UI chrome and black media frames, and keep colored marks readable.

</td>
<td>

- **دعم كامل لـ Markdown في القصص والوصف**: العناوين (`#`–`######`)، النص **العريض** و*المائل* و~~المشطوب~~، الشيفرات البرمجية، الاقتباسات (`>`)، القوائم المتداخلة وقوائم المهام (`- [x]`)، الجداول، الروابط، والصور.
- **دعم الفيديو والصوت والإطارات المدمجة (`<iframe>` / `<video>`)**: تشغيل ملفات الفيديو والصوت المحلية أو الخارجية وتضمين الدروس التفاعلية (YouTube، Vimeo، أو أي `iframe`) باستخدام HTML أو الاختصارات (`@[video]`، `@[youtube]`، `@[vimeo]`، `@[iframe]`، `@[audio]`).
- **علامات التمييز متعددة الألوان (Marks)**:
  - يمكن للكاتب تلوين أي جزء في القصة بـ 16 لونًا جاهزًا (`==[blue]text==` أو `==text=={green}` أو `<mark class="mark-pink">`) أو أي لون مخصص (`==[#ff4d6d]text==`).
  - يمكن للقارئ تحديد أي كلمة أو عبارة وتظليلها بألوان متعددة من داخل نافذة القاموس مع الحفظ التلقائي لكل قصة.
- **نقر الكلمات وترجمة العبارات**: النقر على أي كلمة (حتى داخل العناوين والقوائم والعلامات الملونة) أو تحديد عبارة لعرض الترجمة والصور التوضيحية.
- **تفعيل إخفاء تمييز الكلمات غير المترجمة افتراضيًا** (`No translated words`) لتجربة قراءة صافية ومريحة.
- **ترجمة الفقرات والنطق الصوتي (TTS)**: دعم الترجمة المضمنة (`content-tr`) والترجمة الآلية، مع نطق صوتي يتجاهل رموز Markdown والوسائط تلقائيًا.
- **طباعة وتصدير PDF نظيف**: تنسيق الطباعة يحوّل الوضع الداكن تلقائيًا إلى ورق أبيض واضح ويزيل أشرطة الواجهة والمربعات السوداء للفيديو والإطارات.

</td>
</tr>
</table>

### 📚 **Story Library, Bases & Store | مكتبة القصص والقواعد والمتجر**
<table>
<tr>
<th width="50%">English</th>
<th width="50%">العربية</th>
</tr>
<tr>
<td>

- **Multi-language & CEFR Filtering**: Stories across 20+ languages with automatic RTL/LTR direction detection, difficulty levels (`beginner`, `intermediate`, `advanced`), and CEFR badges (`A1`–`C2`).
- **Interactive & Markdown Showcase Base**: Built-in `Interactive & Markdown` base (`interactive-stories.js`) demonstrating English, French, and Arabic RTL stories with Markdown, videos, iframes, and multi-color marks.
- **Story Bases Manager** (`main/bases/`): Switch between built-in bases (`database/data.json`), import local `.js`/`.json` bases, or add online story sources.
- **My Stories & Store**: Dedicated **My Stories** manager (`main/myStories/`) and **Story Store** (`store/`) for browsing, importing, and organizing collections.

</td>
<td>

- **قصص متعددة اللغات ومستويات CEFR**: دعم أكثر من 20 لغة مع اكتشاف تلقائي لاتجاه النص (RTL/LTR)، ومستويات الصعوبة (`A1`–`C2`).
- **قاعدة القصص التفاعلية (`Interactive & Markdown`)**: قصص نموذجية بالإنجليزية والفرنسية والعربية تستعرض تنسيق Markdown والفيديو و`iframe` والألوان المتعددة.
- **إدارة قواعد القصص** (`main/bases/`): التبديل بين القواعد المدمجة واستيراد ملفات `.js`/`.json` المحلية أو إضافة مصادر عبر الإنترنت.
- **قصصي والمتجر**: صفحة مخصصة لإدارة قصصك (`main/myStories/`) ومتجر للقصص (`store/`).

</td>
</tr>
</table>

### 🎨 **Stories Studio | استوديو القصص**
<table>
<tr>
<th width="50%">English</th>
<th width="50%">العربية</th>
</tr>
<tr>
<td>

- **Markdown & Media Toolbar**: Quick-insert buttons on both **Create** and **Edit** forms for Bold, Italic, Headings, Quotes, Lists, Code, **Mark Color Selector**, `@[video]`, `@[youtube]`, and `@[iframe]`.
- **Smart Block Grouping**: Multi-line Markdown blocks (code fences, lists, blockquotes, tables) stay grouped cleanly while plain paragraphs split per line.
- **Live Rich Preview**: Preview Markdown formatting, colored marks, videos, and iframes identically to the Reader before saving.
- **Import Studio & JSON Support**: Import from files, pasted JSON (with comment stripping), or built-in databases, and export/download JSON templates.

</td>
<td>

- **شريط أدوات Markdown والوسائط**: أزرار إدراج سريع في نموذجي الإنشاء والتعديل للخط العريض والمائل والعناوين والاقتباسات والقوائم والكود وقائمة اختيار ألوان التمييز والفيديو وYouTube و`iframe`.
- **تجميع ذكي للفقرات**: الحفاظ على كتل Markdown متعددة الأسطر (الجداول، القوائم، الاقتباسات، كتل الكود) متماسكة عند الحفظ.
- **معاينة مباشرة غنية**: معاينة تنسيق Markdown والعلامات الملونة والفيديو و`iframe` تمامًا كما تظهر في القارئ قبل الحفظ.
- **استوديو الاستيراد وJSON**: استيراد القصص من الملفات أو نصوص JSON أو القواعد المدمجة مع قوالب جاهزة للتنزيل.

</td>
</tr>
</table>

### 🗂️ **Vocabulary, Flashcards, Quizzes & Tools | المفردات والبطاقات والاختبارات والأدوات**
<table>
<tr>
<th width="50%">English</th>
<th width="50%">العربية</th>
</tr>
<tr>
<td>

- **Vocabulary Manager** (`main/vocabulary/`): Save words from any story, filter by language/status (`Saved → Learning → Mastered`), paginate cleanly (200 words/page), speak words aloud, and import/export CSV/JSON.
- **Flashcards** (`main/flashcard/`): Interactive flip-card practice with filters, audio pronunciation, and progress tracking.
- **Quiz System** (`main/quiz/`): Built-in and user-created quizzes supporting Multiple Choice, True/False, Fill-in-the-Blank, Matching, Drag & Drop, and Short Answer.
- **Language Tools** (`tools/`): Built-in Text Analyzer and Translator utilities.

</td>
<td>

- **مدير المفردات** (`main/vocabulary/`): حفظ الكلمات، والتصفية حسب اللغة أو الحالة (محفوظة ← قيد التعلم ← متقنة)، وتقسيم الصفحات (200 كلمة)، والنطق الصوتي، واستيراد/تصدير CSV وJSON.
- **البطاقات التعليمية** (`main/flashcard/`): بطاقات تفاعلية للمراجعة مع النطق الصوتي وتتبع التقدم.
- **نظام الاختبارات** (`main/quiz/`): اختبارات مدمجة ومخصصة بأنواع أسئلة متعددة (اختيار متعدد، صح/خطأ، إكمال الفراغ، توصيل، سحب وإفلات، إجابة قصيرة).
- **أدوات مساعدة** (`tools/`): محلل النصوص وأداة الترجمة.

</td>
</tr>
</table>

### ⚙️ **Themes, UI, Scrollbars & Shortcuts | المظهر والواجهة وشريط التمرير والاختصارات**
<table>
<tr>
<th width="50%">English</th>
<th width="50%">العربية</th>
</tr>
<tr>
<td>

- **Teal & Cream Light Theme + Dark Mode**: Cohesive palette across every page with customizable primary/secondary accent colors and reader fonts.
- **Unified Custom Scrollbars**: Project-wide themed scrollbars (`main/nav/theme.css`) adapting automatically to Light Mode, Dark Mode, and compact panels (sidebar, textareas, code blocks).
- **Bilingual UI (English / Arabic)**: Switch interface language anytime with automatic RTL layout support (`main/nav/i18n.js`).
- **Centralized Settings & Shortcuts**: Manage all preferences in `main/settings/`, configure custom keyboard shortcuts (`main/nav/shortcuts.js`), and view the visual **Help & Guide** (`main/help/`).

</td>
<td>

- **سمة فاتحة متناسقة ووضع داكن**: ألوان موحدة في جميع الصفحات مع إمكانية تخصيص الألوان الأساسية والثانوية وخطوط القراءة.
- **شريط تمرير مخصص للمشروع بالكامل**: تصميم متناسق لشريط التمرير في جميع الصفحات (`main/nav/theme.css`) يتكيف تلقائيًا مع الوضع الفاتح والداكن والقوائم الجانبية ومربعات النصوص.
- **واجهة ثنائية اللغة (العربية / الإنجليزية)**: تبديل لغة الواجهة مع دعم كامل لاتجاه RTL (`main/nav/i18n.js`).
- **إعدادات موحدة واختصارات لوحة المفاتيح**: إدارة الإعدادات من صفحة واحدة (`main/settings/`) وتخصيص الاختصارات ودليل الاستخدام المصور (`main/help/`).

</td>
</tr>
</table>

---

## ✍️ Story Markdown, Media & Mark Syntax | دليل كتابة Markdown والوسائط والألوان

You can use Markdown, HTML media tags, and colored marks directly inside a story's `content` array (or in Stories Studio):

```json
{
  "title": "My Interactive Story",
  "lang": "en",
  "level": "beginner",
  "levelcefr": "A2",
  "content": [
    "# Chapter 1: A New Morning",
    "This has **bold**, *italic*, ~~old~~, `inline code`, and ==[blue]colored marks==.",
    "More colors: ==[yellow]sun==, ==[green]nature==, ==[pink]joy==, ==[teal]focus==, ==[#e11d48]custom hex==.",
    "> \"Learning a little every day goes a long way.\"",
    "- [x] Read one story\n- [ ] Save 5 new words",
    "| Word | Meaning |\n| :--- | :--- |\n| ==[teal]focus== | تركيز |",
    "@[video](../../videos/istories.mp4 \"Lesson Clip\")",
    "@[youtube](https://www.youtube.com/watch?v=77IK9T45kiU)",
    "<iframe src=\"https://www.youtube.com/embed/77IK9T45kiU?rel=0\" allowfullscreen></iframe>",
    "<video controls poster=\"../../imges/story1.jpg\"><source src=\"../../videos/istories-2.mp4\" type=\"video/mp4\"></video>"
  ]
}
```

**Supported named mark colors:**
`yellow`, `orange`, `amber`, `red`, `rose`, `pink`, `purple`, `indigo`, `blue`, `cyan`, `teal`, `green`, `lime`, `brown`, `gray`, `slate` (or any hex/RGB/HSL color via `==[#hex]text==` or `<mark data-color="#hex">text</mark>`).

**Supported mark variants:**
`<mark class="mark-blue mark-solid">`, `<mark class="mark-green mark-outline">`, `<mark class="mark-pink mark-underline">`.

---

## 🚀 Technical Features | الميزات التقنية

<table>
<tr>
<th width="50%">English</th>
<th width="50%">العربية</th>
</tr>
<tr>
<td>

### **Architecture & Storage**
- **Pure Client-side PWA**: Zero backend required; includes Service Worker (`sw.js`) and `manifest.json` for offline usage.
- **IndexedDB + localStorage**: Large user collections (`userStories`, `userDictionaries`, local story bases) are persisted in IndexedDB via `localForage` (`main/nav/storage.js`) alongside lightweight preferences in `localStorage`.
- **Safe Markdown & Media Sanitizer**: Built-in `window.IStoriesMarkdown` (`main/nav/common.js`) with zero external runtime dependencies, stripping unsafe scripts/handlers while preserving clickable word tokenization.

</td>
<td>

### **الهيكلية والتخزين**
- **تطبيق ويب تقدمي (PWA) كامل على جهة العميل**: لا يحتاج لخادم خلفي، مع Service Worker (`sw.js`) للعمل دون اتصال.
- **تخزين IndexedDB + localStorage**: حفظ القصص والقواميس الكبيرة عبر `localForage` (`main/nav/storage.js`) مع الإعدادات السريعة في `localStorage`.
- **محلل آمن لـ Markdown والوسائط**: محرك `window.IStoriesMarkdown` المدمج في `main/nav/common.js` بدون مكتبات خارجية، ينقّي الأكواد الضارة ويحافظ على تفاعلية النقر على الكلمات.

</td>
</tr>
</table>

---

## 🔧 Installation & Usage | التثبيت والاستخدام

<table>
<tr>
<th width="50%">English</th>
<th width="50%">العربية</th>
</tr>
<tr>
<td>

### **Quick Start**
1. Clone or download the project files.
2. Serve locally (recommended so Service Worker, `fetch` for story bases/dictionaries, and ES modules work cleanly):
```bash
git clone https://github.com/ammarchacal/istories.git
cd istories
python3 -m http.server 8000
# or: npx serve
```
3. Open `http://localhost:8000` in any modern web browser.

</td>
<td>

### **بداية سريعة**
1. انسخ أو حمّل ملفات المشروع.
2. شغّل خادمًا محليًا (موصى به لعمل Service Worker وتحميل القواعد والقواميس بسلاسة):
```bash
git clone https://github.com/ammarchacal/istories.git
cd istories
python3 -m http.server 8000
# أو: npx serve
```
3. افتح `http://localhost:8000` في أي متصفح حديث.

</td>
</tr>
</table>

---

## 👨‍💻 Author | المؤلف

**Ammar Chacal**  
Language Learning Enthusiast & Full-stack Developer  
Passionate about creating accessible language learning tools that combine technology with effective pedagogical approaches.

**عمار شقل**  
متحمس لتعلم اللغات ومطور ويب  
شغوف بإنشاء أدوات تعلم لغات سهلة الوصول تجمع بين التكنولوجيا ونهج التدريس الفعال.

## 📄 License | الترخيص

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

هذا المشروع مرخص تحت رخصة MIT - انظر ملف [LICENSE](LICENSE) للتفاصيل.

---

<div align="center">

**IStories - Learn Languages Through Stories**  
**منصة IStories - تعلم اللغات من خلال القصص**

*Made with ❤️ by Ammar Chacal*  
*من صنع ❤️ عمار شقل*

</div>
