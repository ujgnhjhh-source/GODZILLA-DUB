import fs from "node:fs";
import path from "node:path";

const root = path.resolve(process.argv[2] || "upstream");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const write = (p, value) => fs.writeFileSync(path.join(root, p), value);
function replaceRequired(file, pairs) {
  let value = read(file);
  for (const [from, to] of pairs) {
    if (!value.includes(from)) throw new Error(`Expected text not found in ${file}: ${from}`);
    value = value.replace(from, to);
  }
  write(file, value);
}


function replaceOptional(file, pairs) {
  let value = read(file);
  for (const [from, to] of pairs) value = value.replaceAll(from, to);
  write(file, value);
}

replaceRequired("packages/web/vite.config.ts", [
  ["export default defineConfig({", "export default defineConfig({\n  base: '/GODZILLA-DUB/',"],
]);

replaceRequired("packages/web/index.html", [
  ['<html lang="en">', '<html lang="ar" dir="rtl">'],
  ["<title>Dubbltake – Play online now</title>", "<title>GODZILLA DUB — دبلجها واضحك</title>"],
  ["A free party game for dubbing scenes with friends. Play it in your browser now! Peer-to-peer so all your dubs stay between you and your friends.", "لعبة دبلجة جماعية مجانية في المتصفح. اجمع أصحابك ووزّعوا الشخصيات وسجّلوا أصواتكم."],
  ['<link rel="canonical" href="https://dubbltake.io/" />', '<link rel="canonical" href="https://ujgnhjhh-source.github.io/GODZILLA-DUB/" />'],
  ['content="dubbltake.io"', 'content="GODZILLA DUB"'],
  ['content="https://dubbltake.io/"', 'content="https://ujgnhjhh-source.github.io/GODZILLA-DUB/"'],
  ['content="Dubbltake – Play online now"', 'content="GODZILLA DUB — دبلجها واضحك"'],
  ['content="https://dubbltake.io/og-image.png"', 'content="https://ujgnhjhh-source.github.io/GODZILLA-DUB/og-image.png"'],
]);

replaceRequired("packages/web/src/ui/AppFrame.tsx", [
  ['<span className="dt-wordmark-a">dubbl</span>\n      <span className="dt-wordmark-b">take</span>\n      <span className="dt-wordmark-c">.io</span>', '<span className="dt-wordmark-a">GODZILLA</span>\n      <span className="dt-wordmark-b">DUB</span>'],
]);

replaceRequired("packages/web/src/screens/Landing.tsx", [
  ["Dub over movie scenes with friends", "دبلج المشاهد مع أصحابك"],
  ["A free party game in your browser: pick a scene, record your lines, then watch everyone's takes play as one dub.", "لعبة دبلجة جماعية مجانية: اختر مشهداً، وزّع الشخصيات، سجّل بصوتك، ثم شاهدوا النتيجة معاً."],
  ["Your name", "اسمك"],
  ['placeholder="Nickname"', 'placeholder="اسم اللاعب"'],
  ["Join a friend", "انضم إلى أصحابك"],
  ["Shuffle", "تغيير عشوائي"],
  ['{editing ? "Done" : "Edit"}', '{editing ? "تم" : "تعديل"}'],
  ["Add your name first, so friends know it's you.", "اكتب اسمك أولاً ليعرف أصحابك أنك أنت."],
]);

replaceRequired("packages/web/src/screens/Lobby.tsx", [
  ['{ id: "mode", label: "Game Mode" }', '{ id: "mode", label: "وضع اللعب" }'],
  ['{ id: "settings", label: "Game Settings" }', '{ id: "settings", label: "إعدادات اللعبة" }'],
  ['const label = !isHost ? "Leave" : confirming ? "Sure? Close it" : "Close lobby"', 'const label = !isHost ? "مغادرة" : confirming ? "متأكد؟ أغلقها" : "إغلاق الغرفة"'],
  ['{ value: "vote", label: "Pick",', '{ value: "vote", label: "اختيار",'],
  ['{ value: "random", label: "Random",', '{ value: "random", label: "عشوائي",'],
  ['{ value: "timed", label: "Timed",', '{ value: "timed", label: "بوقت",'],
  ['{ value: "untimed", label: "Untimed",', '{ value: "untimed", label: "بدون وقت",'],
  ['name="Roles"', 'name="الشخصيات"'],
  ['name="Recording"', 'name="التسجيل"'],
]);

const cssPath = "packages/web/src/index.css";
let css = read(cssPath);
css += `\n\n/* GODZILLA DUB Arabic-first layout */\nhtml[dir="rtl"] { direction: rtl; }\nhtml[dir="rtl"] body { direction: rtl; font-family: system-ui, -apple-system, "Segoe UI", sans-serif; }\n`;
write(cssPath, css);
fs.writeFileSync(path.join(root, "packages/web/public/.nojekyll"), "");
fs.copyFileSync(path.join(root, "LICENSE"), path.join(root, "packages/web/public/LICENSE"));
write("packages/web/public/site.webmanifest", JSON.stringify({
  name: "GODZILLA DUB",
  short_name: "GODZILLA",
  start_url: "/GODZILLA-DUB/",
  display: "standalone",
  background_color: "#151724",
  theme_color: "#151724",
  icons: [{ src: "/GODZILLA-DUB/favicon.svg", sizes: "any", type: "image/svg+xml" }],
}, null, 2));
replaceOptional("packages/web/index.html", [
  ['    <link rel="icon" href="/favicon-48.png" type="image/png" sizes="48x48" />\n', ""],
  ['    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />\n', ""],
  ['    <meta property="og:image" content="https://ujgnhjhh-source.github.io/GODZILLA-DUB/og-image.png" />\n', ""],
  ['    <meta property="og:image:width" content="1200" />\n', ""],
  ['    <meta property="og:image:height" content="630" />\n', ""],
  ['    <meta property="og:image:alt" content="شعار GODZILLA DUB — اجمع أصحابك ودبلجوا المشاهد معاً" />\n', ""],
  ['          "image": "https://dubbltake.io/og-image.png",\n', ""],
]);
fs.writeFileSync(
  path.join(root, "packages/web/public/favicon.svg"),
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#151724"/><path d="M11 39c3-12 13-22 27-22 7 0 13 3 17 8l-5 5 5 5-9 3-2 10H25l-3-8-11-1z" fill="#caff4a"/><circle cx="43" cy="27" r="3" fill="#151724"/><path d="M8 47l13-4 6 7-15 4z" fill="#caff4a"/></svg>',
);
console.log("Patched pinned MIT-licensed Dubbltake source for GODZILLA DUB.");

replaceOptional("packages/web/index.html", [
  ['content="A free party game for dubbing scenes with friends. Play it in your browser now! Peer-to-peer so all your dubs stay between you and your friends."', 'content="لعبة دبلجة جماعية مجانية في المتصفح. اجمع أصحابك وابدأوا اللعب معاً."'],
  ['content="The dubbltake.io logo with a clapperboard: Grab friends and dub over your favorite clips!"', 'content="شعار GODZILLA DUB — اجمع أصحابك ودبلجوا المشاهد معاً"'],
  ['"name": "dubbltake.io"', '"name": "GODZILLA DUB"'],
  ['"url": "https://dubbltake.io/"', '"url": "https://ujgnhjhh-source.github.io/GODZILLA-DUB/"'],
  ['"description": "A free party game in your browser: pick a scene, record your lines, then watch everyone\'s takes play as one dub."', '"description": "لعبة دبلجة جماعية مجانية في المتصفح."'],
]);

replaceOptional("packages/web/src/screens/Landing.tsx", [
  ["Shuffle", "تغيير عشوائي"],
  ["Edit avatar", "تعديل الصورة"],
  ['aria-label="Play"', 'aria-label="اللعب"'],
  ["Room code", "رمز الغرفة"],
  ['{joining ? "Joining..." : "Join"}', '{joining ? "جارٍ الدخول..." : "دخول"}'],
  ["Type the room code from your friend's screen.", "اكتب رمز الغرفة الذي أرسله لك صاحبك."],
  ["<span>or</span>", "<span>أو</span>"],
  ["Host a game", "إنشاء غرفة"],
  ["Pick the scenes, then send friends your room code. Or play Solo to try it out.", "اختر المشاهد وأرسل الرمز لأصحابك، أو جرّب اللعب الفردي."],
  ["              Tutorial\n", "              شرح اللعبة\n"],
  ["Custom scene editor", "محرر المشاهد"],
  ["Scene library", "مكتبة المشاهد"],
  ['"Before your first game"', '"قبل أول لعبة"'],
  ['"Cancel"', '"إلغاء"'],
  ['"Later"', '"لاحقاً"'],
]);

replaceOptional("packages/shared/src/modes.ts", [
  ['name: "Solo"', 'name: "فردي"'],
  ['name: "Collaborate"', 'name: "جماعي"'],
  ['name: "Versus"', 'name: "مواجهة"'],
  ['name: "Team Versus"', 'name: "مواجهة جماعية"'],
]);

replaceOptional("packages/web/src/screens/WaitingRoom.tsx", [
  ['"Waiting for other players"', '"بانتظار بقية اللاعبين"'],
  ['"That\'s time!"', '"انتهى الوقت!"'],
  ['"Collecting the last takes..."', '"نجمع آخر التسجيلات..."'],
  ['"All your lines are in."', '"انتهيت من تسجيل كل جملك."'],
  ["You're spectating this one. Watch the cast's progress, then vote on the dub.", "أنت متفرج في هذه الجولة. تابع تقدم اللاعبين ثم صوّت."],
  ['>Spectating<', '>مشاهد<'],
  ['label="Time left"', 'label="الوقت المتبقي"'],
  ['>You<', '>أنت<'],
]);

replaceOptional("packages/web/src/screens/Voting.tsx", [
  ['title="Vote for the best dub"', 'title="صوّت لأفضل دبلجة"'],
  ['>Your vote<', '>تصويتك<'],
  ['>You<', '>أنت<'],
]);

replaceOptional("packages/web/src/screens/WatchOriginal.tsx", [
  ["Opening the scene...", "جارٍ فتح المشهد..."],
  ["Your browser didn't start the video by itself.", "لم يبدأ الفيديو تلقائياً. اضغط تشغيل."],
  ["Listen out for", "انتبه للشخصيات"],
]);

replaceOptional("packages/web/src/screens/GameEnded.tsx", [
  [">Game over<", ">انتهت اللعبة<"],
  ["The host left, so the room is closed. Thanks for playing!", "غادر المضيف، لذلك أُغلقت الغرفة. شكراً للعب!"],
  [">Disconnected<", ">انقطع الاتصال<"],
  ["Lost the connection to the host. If the room is still open, you can re-join and carry on where you left off.", "انقطع اتصالك بالمضيف. إذا كانت الغرفة ما زالت مفتوحة، يمكنك العودة ومتابعة اللعب."],
  ["You can still download the dubs, made from the takes that reached you.", "لا يزال بإمكانك تنزيل التسجيلات التي وصلتك."],
]);

replaceRequired("packages/web/src/main.tsx", [
  ["import App from './App.tsx'", "import App from './App.tsx'\nimport { LanguageProvider, LanguageToggle } from './i18n'"],
  ["    <App />", "    <LanguageProvider><LanguageToggle /><App /></LanguageProvider>"],
]);
fs.writeFileSync(path.join(root, "packages/web/src/i18n.tsx"), "import { createContext, useContext, useEffect, useState, type ReactNode } from \"react\"\ntype Language = \"ar\" | \"en\"\nconst translations: Record<string, string> = {\n  \"Dub over movie scenes with friends\": \"دبلج المشاهد مع أصحابك\",\n  \"A free party game in your browser: pick a scene, record your lines, then watch everyone's takes play as one dub.\": \"لعبة دبلجة جماعية مجانية: اختر مشهداً، وزّع الشخصيات، سجّل بصوتك، ثم شاهدوا النتيجة معاً.\",\n  \"Your name\": \"اسمك\", \"Nickname\": \"اسم اللاعب\", \"Add your name first, so friends know it's you.\": \"اكتب اسمك أولاً ليعرف أصحابك أنك أنت.\",\n  \"Shuffle\": \"تغيير عشوائي\", \"Done\": \"تم\", \"Edit\": \"تعديل\", \"Edit avatar\": \"تعديل الصورة\", \"Play\": \"اللعب\",\n  \"Join a friend\": \"انضم إلى أصحابك\", \"Room code\": \"رمز الغرفة\", \"Joining...\": \"جارٍ الدخول...\", \"Join\": \"دخول\",\n  \"Type the room code from your friend's screen.\": \"اكتب رمز الغرفة الذي أرسله لك صاحبك.\", \"or\": \"أو\", \"Host a game\": \"إنشاء غرفة\",\n  \"Pick the scenes, then send friends your room code. Or play Solo to try it out.\": \"اختر المشاهد وأرسل الرمز لأصحابك، أو جرّب اللعب الفردي.\",\n  \"Tutorial\": \"شرح اللعبة\", \"Custom scene editor\": \"محرر المشاهد\", \"Scene library\": \"مكتبة المشاهد\",\n  \"Settings\": \"الإعدادات\", \"Cancel\": \"إلغاء\", \"Later\": \"لاحقاً\", \"Before your first game\": \"قبل أول لعبة\",\n  \"Game Mode\": \"وضع اللعب\", \"Game Settings\": \"إعدادات اللعبة\", \"Leave\": \"مغادرة\", \"Close lobby\": \"إغلاق الغرفة\",\n  \"Pick\": \"اختيار\", \"Random\": \"عشوائي\", \"Timed\": \"بوقت\", \"Untimed\": \"بدون وقت\", \"Roles\": \"الشخصيات\",\n  \"Recording\": \"التسجيل\", \"Waiting for other players\": \"بانتظار بقية اللاعبين\", \"That's time!\": \"انتهى الوقت!\",\n  \"Collecting the last takes...\": \"نجمع آخر التسجيلات...\", \"All your lines are in.\": \"انتهيت من تسجيل كل جملك.\",\n  \"Spectating\": \"مشاهد\", \"Time left\": \"الوقت المتبقي\", \"Vote for the best dub\": \"صوّت لأفضل دبلجة\",\n  \"Your vote\": \"تصويتك\", \"Opening the scene...\": \"جارٍ فتح المشهد...\", \"Your browser didn't start the video by itself.\": \"لم يبدأ الفيديو تلقائياً. اضغط تشغيل.\",\n  \"Listen out for\": \"انتبه للشخصيات\", \"Game over\": \"انتهت اللعبة\", \"Disconnected\": \"انقطع الاتصال\",\n  \"Leave room\": \"مغادرة الغرفة\", \"Close room\": \"إغلاق الغرفة\", \"Back to the game\": \"العودة إلى اللعبة\",\n  \"Scene editor\": \"محرر المشاهد\", \"Private · On-device\": \"خاص · على جهازك\",\n  \"Drop a video or .dubbl file\": \"أفلت فيديو أو ملف .dubbl هنا\", \"Choose file\": \"اختر ملفاً\",\n  \"Drop to open\": \"أفلت الملف لفتحه\", \"Create scene\": \"إنشاء مشهد\", \"Opening scene...\": \"جارٍ فتح المشهد...\",\n  \"Adding scenes\": \"إضافة مشاهد\", \"Yours\": \"مشاهدك\", \"This file\": \"هذا الملف\", \"Skip\": \"تخطي\",\n  \"Keep both\": \"الاحتفاظ بالاثنين\", \"Modified\": \"آخر تعديل\", \"Lines\": \"الجمل\", \"Length\": \"المدة\", \"Quality\": \"الجودة\", \"Size\": \"الحجم\",\n  \"فردي\": \"Solo\", \"جماعي\": \"Collaborate\", \"مواجهة\": \"Versus\", \"مواجهة جماعية\": \"Team Versus\",\n  \"دبلج المشاهد مع أصحابك\": \"Dub over movie scenes with friends\",\n  \"لعبة دبلجة جماعية مجانية: اختر مشهداً، وزّع الشخصيات، سجّل بصوتك، ثم شاهدوا النتيجة معاً.\": \"A free party game in your browser: pick a scene, record your lines, then watch everyone's takes play as one dub.\",\n  \"اسمك\": \"Your name\", \"اسم اللاعب\": \"Nickname\", \"انضم إلى أصحابك\": \"Join a friend\", \"رمز الغرفة\": \"Room code\",\n  \"إنشاء غرفة\": \"Host a game\", \"مكتبة المشاهد\": \"Scene library\", \"شرح اللعبة\": \"Tutorial\", \"محرر المشاهد\": \"Custom scene editor\",\n  \"وضع اللعب\": \"Game Mode\", \"إعدادات اللعبة\": \"Game Settings\", \"مغادرة\": \"Leave\", \"إغلاق الغرفة\": \"Close lobby\",\n  \"اختيار\": \"Pick\", \"عشوائي\": \"Random\", \"بوقت\": \"Timed\", \"بدون وقت\": \"Untimed\", \"الشخصيات\": \"Roles\",\n  \"التسجيل\": \"Recording\", \"بانتظار بقية اللاعبين\": \"Waiting for other players\", \"انتهى الوقت!\": \"That's time!\",\n  \"نجمع آخر التسجيلات...\": \"Collecting the last takes...\", \"صوّت لأفضل دبلجة\": \"Vote for the best dub\",\n  \"جارٍ فتح المشهد...\": \"Opening the scene...\", \"انتهت اللعبة\": \"Game over\", \"انقطع الاتصال\": \"Disconnected\",\n  \"Getting the scene from the host...\": \"جارٍ جلب المشهد من المضيف...\",\n  \"Setting up the studio...\": \"جارٍ تجهيز استوديو التسجيل...\",\n  \"The browser paused the sound. Tap to try again.\": \"أوقف المتصفح الصوت مؤقتاً. اضغط للمحاولة مرة أخرى.\",\n  \"Original\": \"الصوت الأصلي\", \"Your take\": \"تسجيلك\", \"Getting ready\": \"جارٍ الاستعداد\",\n  \"Allow microphone access to record.\": \"اسمح باستخدام الميكروفون حتى تتمكن من التسجيل.\",\n  \"That take was very quiet. Check your microphone is the right one.\": \"كان التسجيل منخفض الصوت جداً. تأكد من اختيار الميكروفون الصحيح.\",\n  \"Locked in\": \"تم التأكيد\", \"Lock in\": \"تأكيد الاختيار\", \"Up next\": \"التالي\",\n  \"Finish with lines unrecorded?\": \"هل تريد الإنهاء مع وجود جمل لم تسجلها؟\",\n  \"Previous\": \"السابق\", \"Stop\": \"إيقاف\", \"Re-record\": \"إعادة التسجيل\", \"Record\": \"تسجيل\",\n  \"Listen\": \"استماع\", \"Sending\": \"جارٍ الإرسال\", \"Finish\": \"إنهاء\", \"Next\": \"التالي\",\n  \"Microphone access is blocked. Allow it from the address bar, then try again.\": \"إذن الميكروفون محظور. اسمح به من شريط العنوان ثم حاول مجدداً.\",\n  \"No microphone found.\": \"لم يتم العثور على ميكروفون.\",\n  \"Skip voted\": \"تم التصويت على التخطي\", \"Skip\": \"تخطي\", \"Ready!\": \"جاهز!\",\n  \"Players\": \"اللاعبون\", \"You\": \"أنت\", \"The scene\": \"المشهد\", \"Vote\": \"تصويت\", \"Votes\": \"الأصوات\",\n  \"1 take\": \"تسجيل واحد\", \"that line plays\": \"تُشغّل تلك الجملة\", \"those lines play\": \"تُشغّل تلك الجمل\",\n}\nconst LanguageContext = createContext<{ language: Language; toggle: () => void }>({ language: \"ar\", toggle: () => {} })\nconst reverse = new Map(Object.entries(translations).map(([en, ar]) => [ar, en]))\nconst originals = new WeakMap<Text, string>()\nfunction translate(value: string, language: Language): string {\n  const trimmed = value.trim()\n  const result = language === \"ar\" ? (translations[trimmed] ?? trimmed) : (reverse.get(trimmed) ?? trimmed)\n  return value.slice(0, value.length - value.trimStart().length) + result + value.slice(value.trimEnd().length)\n}\nfunction translateDocument(language: Language) {\n  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)\n  let node: Node | null\n  while ((node = walker.nextNode())) {\n    const text = node as Text\n    const parent = text.parentElement\n    if (!parent || parent.closest(\"script,style,noscript,textarea,[data-no-translate]\")) continue\n    if (!originals.has(text)) originals.set(text, text.nodeValue ?? \"\")\n    const next = translate(originals.get(text) ?? \"\", language)\n    if (text.nodeValue !== next) text.nodeValue = next\n  }\n  document.querySelectorAll<HTMLElement>(\"input,button,[title],[aria-label],[alt]\").forEach((el) => {\n    for (const attr of [\"placeholder\", \"title\", \"aria-label\", \"alt\"]) {\n      const current = el.getAttribute(attr)\n      if (!current) continue\n      const key = \"data-gz-\" + attr\n      if (!el.hasAttribute(key)) el.setAttribute(key, current)\n      const next = translate(el.getAttribute(key) ?? current, language)\n      if (current !== next) el.setAttribute(attr, next)\n    }\n  })\n}\nexport function LanguageProvider({ children }: { children: ReactNode }) {\n  const [language, setLanguage] = useState<Language>(() => {\n    try { return localStorage.getItem(\"godzilla-dub-language\") === \"en\" ? \"en\" : \"ar\" } catch { return \"ar\" }\n  })\n  useEffect(() => {\n    document.documentElement.lang = language\n    document.documentElement.dir = language === \"ar\" ? \"rtl\" : \"ltr\"\n    let applying = false\n    const apply = () => { if (applying) return; applying = true; translateDocument(language); applying = false }\n    apply()\n    const observer = new MutationObserver(apply)\n    observer.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: [\"placeholder\", \"title\", \"aria-label\", \"alt\"] })\n    try { localStorage.setItem(\"godzilla-dub-language\", language) } catch {}\n    return () => observer.disconnect()\n  }, [language])\n  const toggle = () => setLanguage((current) => current === \"ar\" ? \"en\" : \"ar\")\n  return <LanguageContext.Provider value={{ language, toggle }}>{children}</LanguageContext.Provider>\n}\nexport function LanguageToggle() {\n  const { language, toggle } = useContext(LanguageContext)\n  return <button type=\"button\" onClick={toggle} aria-label={language === \"ar\" ? \"Switch to English\" : \"التبديل إلى العربية\"} style={{ position: \"fixed\", zIndex: 10000, top: \"12px\", right: \"12px\", border: \"1px solid rgba(255,255,255,.25)\", borderRadius: \"999px\", padding: \"8px 13px\", background: \"#151724\", color: \"#caff4a\", fontWeight: 800, cursor: \"pointer\", boxShadow: \"0 4px 18px #0004\" }}>{language === \"ar\" ? \"EN\" : \"عربي\"}</button>\n}\n");


replaceRequired("packages/web/src/scene-editor/ImportPanel.tsx", [
  ["  const [noPreview, setNoPreview] = useState<File | null>(null)\n",
   "  const [noPreview, setNoPreview] = useState<File | null>(null)\n  const [videoUrl, setVideoUrl] = useState(\"\")\n  const [urlLoading, setUrlLoading] = useState(false)\n  const [videoLanguage, setVideoLanguage] = useState<\"ar\" | \"en\">(\"ar\")\n"],
  ["  // Window-wide drag feedback while not running so dropping anywhere opens or swaps the file.\n",
   "  async function importVideoUrl() {\n    if (urlLoading || !videoUrl.trim()) return\n    setUrlLoading(true)\n    try {\n      const parsed = new URL(videoUrl.trim())\n      if (parsed.protocol !== \"https:\" && parsed.protocol !== \"http:\") throw new Error(\"Use a direct HTTPS or HTTP video URL.\")\n      if (/(youtube\\.com|youtu\\.be|vimeo\\.com|tiktok\\.com)$/i.test(parsed.hostname.replace(/^www\\./, \"\"))) throw new Error(\"This is a video-page link, not a direct media file. Use a direct MP4 or WebM file URL.\")\n      const response = await fetch(parsed.toString(), { mode: \"cors\" })\n      if (!response.ok) throw new Error(\"The video host did not allow the download. Try a direct link with CORS enabled.\")\n      const type = (response.headers.get(\"content-type\") || \"\").split(\";\")[0].trim().toLowerCase()\n      const extension = parsed.pathname.toLowerCase().split(\".\").pop() || \"\"\n      const allowed = [\"mp4\", \"webm\", \"mov\", \"mkv\", \"m4v\"]\n      if (!type.startsWith(\"video/\") && !(type === \"application/octet-stream\" && allowed.includes(extension))) throw new Error(\"The link did not return a supported video file. Use a direct MP4, WebM, MOV or MKV URL.\")\n      const declared = Number(response.headers.get(\"content-length\") || 0)\n      if (declared > 80 * 1024 * 1024) throw new Error(\"The video is larger than 80 MB. Please use a shorter or smaller clip.\")\n      const blob = await response.blob()\n      if (blob.size > 80 * 1024 * 1024) throw new Error(\"The video is larger than 80 MB. Please use a shorter or smaller clip.\")\n      const ext = allowed.includes(extension) ? extension : type.includes(\"webm\") ? \"webm\" : type.includes(\"quicktime\") ? \"mov\" : \"mp4\"\n      const mime = type.startsWith(\"video/\") ? type : ext === \"webm\" ? \"video/webm\" : \"video/mp4\"\n      const file = new File([blob], \"GODZILLA-DUB-\" + videoLanguage.toUpperCase() + \".\" + ext, { type: mime })\n      setVideoUrl(\"\")\n      handleFile(file)\n    } catch (error) {\n      setView({ kind: \"idle\", error: error instanceof Error ? error.message : String(error) })\n    } finally {\n      setUrlLoading(false)\n    }\n  }\n\n  // Window-wide drag feedback while not running so dropping anywhere opens or swaps the file.\n"],
  ["const title = oneLine(prettySceneName(file.name), TEXT_LIMITS.sceneTitle) || \"New scene\"",
   "const baseTitle = oneLine(prettySceneName(file.name), TEXT_LIMITS.sceneTitle) || \"New scene\"\n        const title = oneLine((videoLanguage === \"ar\" ? \"AR · \" : \"EN · \") + baseTitle, TEXT_LIMITS.sceneTitle)"],
  ["    [onAutoReady],", "    [onAutoReady, videoLanguage],"],
  ["              </section>\n            ) : (\n              <section className={\`ed-workspace ed-staged",
   "                <div className=\"ed-url-import\" style={{ width: \"100%\", display: \"grid\", gap: 8, marginTop: 14 }}>\n                  <label htmlFor=\"godzilla-video-url\">Or add a direct video link</label>\n                  <form onSubmit={(event) => { event.preventDefault(); void importVideoUrl() }} style={{ display: \"flex\", gap: 8, flexWrap: \"wrap\" }}>\n                    <input id=\"godzilla-video-url\" className=\"dt-input\" type=\"url\" inputMode=\"url\" placeholder=\"https://example.com/clip.mp4\" value={videoUrl} onChange={(event) => setVideoUrl(event.target.value)} style={{ flex: \"1 1 220px\", minWidth: 0 }} />\n                    <Button variant=\"ghost\" size=\"md\" type=\"submit\" disabled={urlLoading || !videoUrl.trim()}>{urlLoading ? \"Loading...\" : \"Import link\"}</Button>\n                  </form>\n                  <small>Direct MP4/WebM/MOV/MKV links only. The video host must allow CORS. YouTube page links are not direct video files.</small>\n                  <label htmlFor=\"godzilla-video-language\">Clip language</label>\n                  <select id=\"godzilla-video-language\" value={videoLanguage} onChange={(event) => setVideoLanguage(event.target.value as \"ar\" | \"en\")}><option value=\"ar\">العربية / Arabic</option><option value=\"en\">English / الإنجليزية</option></select>\n                </div>\n              </section>\n            ) : (\n              <section className={\`ed-workspace ed-staged"],
  ["                <SpeakerPicker value={speakers} onChange={setSpeakers} disabled={loading} />",
   "                <label className=\"ed-language-select\">Clip language\n                  <select value={videoLanguage} onChange={(event) => setVideoLanguage(event.target.value as \"ar\" | \"en\")} disabled={loading}><option value=\"ar\">العربية / Arabic</option><option value=\"en\">English / الإنجليزية</option></select>\n                </label>\n                <SpeakerPicker value={speakers} onChange={setSpeakers} disabled={loading} />"],
]);

