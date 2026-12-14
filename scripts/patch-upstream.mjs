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
fs.writeFileSync(path.join(root, "packages/web/src/i18n.tsx"), "import { createContext, useContext, useEffect, useState, type ReactNode } from \"react\"\ntype Language = \"ar\" | \"en\"\nconst translations: Record<string, string> = {\n  \"Mic\": \"الميكروفون\",\n  \"Volume\": \"مستوى الصوت\",\n  \"Sync\": \"المزامنة\",\n  \"Clap\": \"صفّق\",\n  \"Mic level\": \"مستوى الميكروفون\",\n  \"Opening your mic…\": \"جارٍ فتح الميكروفون…\",\n  \"(skipped)\": \"(تم التخطي)\",\n  \"Steps\": \"الخطوات\",\n  \"Start the beat\": \"تشغيل الإيقاع\",\n  \"Keep your headphones on, and clap loudly near your mic.\": \"أبقِ سماعات الرأس مرتداة وصفّق بقوة بالقرب من الميكروفون.\",\n  \"Listening for your claps\": \"جارٍ التقاط تصفيقك\",\n  \"Your headphones and mic add a tiny delay. You'll hear a steady beat: listen to the first\": \"تضيف السماعات والميكروفون تأخيراً بسيطاً. ستسمع إيقاعاً ثابتاً: استمع أولاً إلى\",\n  \"Press Start the beat. Listen to\": \"اضغط Start the beat. استمع إلى\",\n  \"Clap to the beat\": \"صفّق مع الإيقاع\",\n  \"Clap loudly, close to your mic.\": \"صفّق بقوة بالقرب من الميكروفون.\",\n  \"Your claps weren't loud or steady enough to time.\": \"لم يكن التصفيق مرتفعاً أو منتظماً بما يكفي لقياس التأخير.\",\n  \"Clap loudly near your mic, right on each high beat, and try again, or skip this step.\": \"صفّق بقوة قرب الميكروفون مع كل نبضة عالية، ثم حاول مجدداً أو تخطَّ الخطوة.\",\n  \"We couldn't catch your claps\": \"لم نتمكن من التقاط تصفيقك\",\n  \"Play chimes\": \"تشغيل النقرات\",\n  \"Shh… listening\": \"شش… جارٍ الاستماع\",\n  \"Every computer adds a tiny delay between the video and your mic. We'll play 5 quick chimes and time how long they take to come back.\": \"كل جهاز يضيف تأخيراً بسيطاً بين الفيديو والميكروفون. سنشغّل خمس نقرات ونقيس وقت وصولها إلى الميكروفون.\",\n  \"Press Play chimes. Turn your sound up and stay quiet while they play.\": \"اضغط Play chimes، وارفع الصوت وابقَ هادئاً أثناء تشغيل النقرات.\",\n  \"Playing chimes. Stay quiet.\": \"النقرات تعمل الآن. ابقَ هادئاً.\",\n  \"Sync your timing\": \"مزامنة التوقيت\",\n  \"Or skip this, and we'll use a typical timing that suits most setups.\": \"أو تخطَّ هذه الخطوة وسنستخدم توقيتاً افتراضياً مناسباً لمعظم الأجهزة.\",\n  \"Check the sound is coming out of your speakers. On headphones? Go back and pick Headphones.\": \"تأكد أن الصوت يخرج من السماعات. إذا كنت تستخدم سماعات رأس فارجع واختر Headphones.\",\n  \"Turn your sound up.\": \"ارفع مستوى الصوت.\",\n  \"The chimes didn't come back clearly.\": \"لم تصل النقرات إلى الميكروفون بوضوح.\",\n  \"Turn your sound up, check it's coming out of your speakers, and try again, or skip this step.\": \"ارفع الصوت وتأكد أنه يخرج من السماعات ثم حاول مجدداً، أو تخطَّ هذه الخطوة.\",\n  \"We couldn't hear the chimes\": \"لم نتمكن من سماع النقرات\",\n  \"Start over\": \"البدء من جديد\",\n  \"Run this again any time from the settings cog.\": \"يمكنك إعادة المعايرة في أي وقت من زر الإعدادات.\",\n  \"Test your mic\": \"اختبر الميكروفون\",\n  \"You're all set!\": \"أنت جاهز!\",\n  \"Press Start, then count out loud, like you're chatting with a friend:\": \"اضغط Start ثم عدّ بصوت طبيعي كأنك تتحدث مع صديق:\",\n  \"Count out loud now:\": \"ابدأ العدّ بصوت واضح:\",\n  \"Press Start, then count out loud: one, two, three.\": \"اضغط Start ثم عدّ بصوت واضح: واحد، اثنان، ثلاثة.\",\n  \"Set your volume\": \"اضبط مستوى صوتك\",\n  \"Volume set\": \"تم ضبط مستوى الصوت\",\n  \"We didn't hear you count. Get closer to your mic, speak up a little, and try again.\": \"لم نسمع العدّ. اقترب من الميكروفون وارفع صوتك قليلاً ثم حاول مجدداً.\",\n  \"We didn't hear you\": \"لم نسمع صوتك\",\n  \"If your browser asks to use your mic, tap Allow.\": \"إذا طلب المتصفح إذن الميكروفون، اضغط Allow.\",\n  \"Sounds good.\": \"الصوت واضح وممتاز.\",\n  \"Stay quiet for a moment.\": \"ابقَ هادئاً للحظة.\",\n  \"Checking your mic\": \"جارٍ فحص الميكروفون\",\n  \"We can't hear your mic\": \"لا نستطيع سماع الميكروفون\",\n  \"Or earbuds\": \"أو سماعات الأذن\",\n  \"Laptop or desk speakers\": \"سماعات اللابتوب أو المكتب\",\n  \"What will you hear the game through?\": \"من أين ستسمع صوت اللعبة؟\",\n  \"We sync your timing\": \"نزامن توقيت صوتك\",\n  \"You count to three\": \"تعدّ إلى ثلاثة\",\n  \"We check we can hear you\": \"نتأكد أن الميكروفون يلتقط صوتك\",\n  \"It takes about 20 seconds. You'll sound as loud as everyone else, and your lines will land right on cue.\": \"يستغرق الأمر نحو 20 ثانية. سنضبط مستوى صوتك وتوقيت جملك.\",\n  \"Set up your mic\": \"إعداد الميكروفون\",\n  \"Before your first game\": \"قبل أول لعبة\",\n  \"Choose how you listen\": \"اختر طريقة الاستماع\",\n  \"Speakers\": \"مكبرات الصوت\",\n  \"Headphones\": \"سماعات الرأس\",\n  \"Check your mic\": \"اختبر الميكروفون\",\n  \"Found your mic\": \"تم العثور على الميكروفون\",\n  \"Say a few words\": \"قل بضع كلمات\",\n  \"Speak normally\": \"تحدث بشكل طبيعي\",\n  \"Your voice is too quiet\": \"صوتك منخفض جداً\",\n  \"Your voice is clipping\": \"صوتك مرتفع ويتعرض للتشويش\",\n  \"Mic volume\": \"مستوى صوت الميكروفون\",\n  \"Sync your mic\": \"مزامنة الميكروفون\",\n  \"Listen for the clicks\": \"استمع للنقرات\",\n  \"Clap along with the beat\": \"صفّق مع الإيقاع\",\n  \"Measuring timing\": \"جارٍ قياس التأخير\",\n  \"Your mic is ready\": \"الميكروفون جاهز\",\n  \"Run mic setup\": \"معايرة الميكروفون\",\n  \"Try again\": \"حاول مرة أخرى\",\n  \"Use typical timing\": \"استخدم التوقيت الافتراضي\",\n  \"Later\": \"لاحقاً\",\n  \"Cancel\": \"إلغاء\",\n  \"Done\": \"تم\",\n  \"Next\": \"التالي\",\n  \"Back\": \"رجوع\",\n  \"Retry\": \"إعادة المحاولة\",\n  \"Microphone\": \"الميكروفون\",\n  \"Audio output\": \"مخرج الصوت\",\n  \"Bluetooth\": \"بلوتوث\",\n  \"Wired headphones\": \"سماعات سلكية\",\n  \"Your mic is a little late\": \"الميكروفون لديك متأخر قليلاً\",\n  \"Your timing is saved on this device\": \"تم حفظ التوقيت على هذا الجهاز\",\n  \"Room code\": \"رمز الغرفة\",\n  \"Copy invite link\": \"نسخ رابط الدعوة\",\n  \"Reconnecting...\": \"جارٍ إعادة الاتصال...\",\n  \"Connection lost\": \"انقطع الاتصال\",\n  \"Trying to reconnect\": \"محاولة إعادة الاتصال\",\n  \"Back online\": \"عاد الاتصال\",\n  \"Your recording is saved\": \"تم حفظ تسجيلك\",\n  \"Recording saved locally\": \"تم حفظ التسجيل محلياً\",\n  \"Keep this tab open\": \"أبقِ هذه الصفحة مفتوحة\",\n  \"Export your scene\": \"تصدير المشهد\",\n  \"Save scene\": \"حفظ المشهد\",\n  \"Add a line\": \"إضافة جملة\",\n  \"Delete line\": \"حذف الجملة\",\n  \"Undo\": \"تراجع\",\n  \"Redo\": \"إعادة\",\n  \"Zoom in\": \"تكبير\",\n  \"Zoom out\": \"تصغير\",\n  \"Timeline\": \"الخط الزمني\",\n  \"Roles\": \"الشخصيات\",\n  \"Line\": \"الجملة\",\n  \"Start\": \"البداية\",\n  \"End\": \"النهاية\",\n  \"Playhead\": \"رأس التشغيل\",\n  \"Play this line\": \"تشغيل هذه الجملة\",\n  \"Play it without the voice\": \"تشغيلها بدون الصوت الأصلي\",\n  \"Private · On-device\": \"خاص · على جهازك\",\n  \"Scene editor\": \"محرر المشاهد\",\n  \"Drop a video or .dubbl file\": \"أفلت فيديو أو ملف مشهد هنا\",\n  \"Choose file\": \"اختر ملفاً\",\n  \"Or add a direct video link\": \"أو أضف رابط فيديو مباشر\",\n  \"Import link\": \"استيراد الرابط\",\n  \"Loading...\": \"جارٍ التحميل...\",\n  \"Direct MP4/WebM/MOV/MKV links only. The video host must allow CORS. YouTube page links are not direct video files.\": \"روابط ملفات MP4 وWebM وMOV وMKV المباشرة فقط. يجب أن يسمح موقع الفيديو بالوصول الخارجي. روابط صفحات يوتيوب لا تُعد روابط ملفات مباشرة.\",\n  \"Clip language\": \"لغة المقطع\",\n  \"English / الإنجليزية\": \"الإنجليزية / English\",\n  \"العربية / Arabic\": \"العربية / Arabic\",\n  \"Dub over movie scenes with friends\": \"دبلج المشاهد مع أصحابك\",\n  \"A free party game in your browser: pick a scene, record your lines, then watch everyone's takes play as one dub.\": \"لعبة دبلجة جماعية مجانية: اختر مشهداً، وزّع الشخصيات، سجّل بصوتك، ثم شاهدوا النتيجة معاً.\",\n  \"Your name\": \"اسمك\", \"Nickname\": \"اسم اللاعب\", \"Add your name first, so friends know it's you.\": \"اكتب اسمك أولاً ليعرف أصحابك أنك أنت.\",\n  \"Shuffle\": \"تغيير عشوائي\", \"Done\": \"تم\", \"Edit\": \"تعديل\", \"Edit avatar\": \"تعديل الصورة\", \"Play\": \"اللعب\",\n  \"Join a friend\": \"انضم إلى أصحابك\", \"Room code\": \"رمز الغرفة\", \"Joining...\": \"جارٍ الدخول...\", \"Join\": \"دخول\",\n  \"Type the room code from your friend's screen.\": \"اكتب رمز الغرفة الذي أرسله لك صاحبك.\", \"or\": \"أو\", \"Host a game\": \"إنشاء غرفة\",\n  \"Pick the scenes, then send friends your room code. Or play Solo to try it out.\": \"اختر المشاهد وأرسل الرمز لأصحابك، أو جرّب اللعب الفردي.\",\n  \"Tutorial\": \"شرح اللعبة\", \"Custom scene editor\": \"محرر المشاهد\", \"Scene library\": \"مكتبة المشاهد\",\n  \"Settings\": \"الإعدادات\", \"Cancel\": \"إلغاء\", \"Later\": \"لاحقاً\", \"Before your first game\": \"قبل أول لعبة\",\n  \"Game Mode\": \"وضع اللعب\", \"Game Settings\": \"إعدادات اللعبة\", \"Leave\": \"مغادرة\", \"Close lobby\": \"إغلاق الغرفة\",\n  \"Pick\": \"اختيار\", \"Random\": \"عشوائي\", \"Timed\": \"بوقت\", \"Untimed\": \"بدون وقت\", \"Roles\": \"الشخصيات\",\n  \"Recording\": \"التسجيل\", \"Waiting for other players\": \"بانتظار بقية اللاعبين\", \"That's time!\": \"انتهى الوقت!\",\n  \"Collecting the last takes...\": \"نجمع آخر التسجيلات...\", \"All your lines are in.\": \"انتهيت من تسجيل كل جملك.\",\n  \"Spectating\": \"مشاهد\", \"Time left\": \"الوقت المتبقي\", \"Vote for the best dub\": \"صوّت لأفضل دبلجة\",\n  \"Your vote\": \"تصويتك\", \"Opening the scene...\": \"جارٍ فتح المشهد...\", \"Your browser didn't start the video by itself.\": \"لم يبدأ الفيديو تلقائياً. اضغط تشغيل.\",\n  \"Listen out for\": \"انتبه للشخصيات\", \"Game over\": \"انتهت اللعبة\", \"Disconnected\": \"انقطع الاتصال\",\n  \"Leave room\": \"مغادرة الغرفة\", \"Close room\": \"إغلاق الغرفة\", \"Back to the game\": \"العودة إلى اللعبة\",\n  \"Scene editor\": \"محرر المشاهد\", \"Private · On-device\": \"خاص · على جهازك\",\n  \"Drop a video or .dubbl file\": \"أفلت فيديو أو ملف .dubbl هنا\", \"Choose file\": \"اختر ملفاً\",\n  \"Drop to open\": \"أفلت الملف لفتحه\", \"Create scene\": \"إنشاء مشهد\", \"Opening scene...\": \"جارٍ فتح المشهد...\",\n  \"Adding scenes\": \"إضافة مشاهد\", \"Yours\": \"مشاهدك\", \"This file\": \"هذا الملف\", \"Skip\": \"تخطي\",\n  \"Keep both\": \"الاحتفاظ بالاثنين\", \"Modified\": \"آخر تعديل\", \"Lines\": \"الجمل\", \"Length\": \"المدة\", \"Quality\": \"الجودة\", \"Size\": \"الحجم\",\n  \"فردي\": \"Solo\", \"جماعي\": \"Collaborate\", \"مواجهة\": \"Versus\", \"مواجهة جماعية\": \"Team Versus\",\n  \"دبلج المشاهد مع أصحابك\": \"Dub over movie scenes with friends\",\n  \"لعبة دبلجة جماعية مجانية: اختر مشهداً، وزّع الشخصيات، سجّل بصوتك، ثم شاهدوا النتيجة معاً.\": \"A free party game in your browser: pick a scene, record your lines, then watch everyone's takes play as one dub.\",\n  \"اسمك\": \"Your name\", \"اسم اللاعب\": \"Nickname\", \"انضم إلى أصحابك\": \"Join a friend\", \"رمز الغرفة\": \"Room code\",\n  \"إنشاء غرفة\": \"Host a game\", \"مكتبة المشاهد\": \"Scene library\", \"شرح اللعبة\": \"Tutorial\", \"محرر المشاهد\": \"Custom scene editor\",\n  \"وضع اللعب\": \"Game Mode\", \"إعدادات اللعبة\": \"Game Settings\", \"مغادرة\": \"Leave\", \"إغلاق الغرفة\": \"Close lobby\",\n  \"اختيار\": \"Pick\", \"عشوائي\": \"Random\", \"بوقت\": \"Timed\", \"بدون وقت\": \"Untimed\", \"الشخصيات\": \"Roles\",\n  \"التسجيل\": \"Recording\", \"بانتظار بقية اللاعبين\": \"Waiting for other players\", \"انتهى الوقت!\": \"That's time!\",\n  \"نجمع آخر التسجيلات...\": \"Collecting the last takes...\", \"صوّت لأفضل دبلجة\": \"Vote for the best dub\",\n  \"جارٍ فتح المشهد...\": \"Opening the scene...\", \"انتهت اللعبة\": \"Game over\", \"انقطع الاتصال\": \"Disconnected\",\n  \"Getting the scene from the host...\": \"جارٍ جلب المشهد من المضيف...\",\n  \"Setting up the studio...\": \"جارٍ تجهيز استوديو التسجيل...\",\n  \"The browser paused the sound. Tap to try again.\": \"أوقف المتصفح الصوت مؤقتاً. اضغط للمحاولة مرة أخرى.\",\n  \"Original\": \"الصوت الأصلي\", \"Your take\": \"تسجيلك\", \"Getting ready\": \"جارٍ الاستعداد\",\n  \"Allow microphone access to record.\": \"اسمح باستخدام الميكروفون حتى تتمكن من التسجيل.\",\n  \"That take was very quiet. Check your microphone is the right one.\": \"كان التسجيل منخفض الصوت جداً. تأكد من اختيار الميكروفون الصحيح.\",\n  \"Locked in\": \"تم التأكيد\", \"Lock in\": \"تأكيد الاختيار\", \"Up next\": \"التالي\",\n  \"Finish with lines unrecorded?\": \"هل تريد الإنهاء مع وجود جمل لم تسجلها؟\",\n  \"Previous\": \"السابق\", \"Stop\": \"إيقاف\", \"Re-record\": \"إعادة التسجيل\", \"Record\": \"تسجيل\",\n  \"Listen\": \"استماع\", \"Sending\": \"جارٍ الإرسال\", \"Finish\": \"إنهاء\", \"Next\": \"التالي\",\n  \"Microphone access is blocked. Allow it from the address bar, then try again.\": \"إذن الميكروفون محظور. اسمح به من شريط العنوان ثم حاول مجدداً.\",\n  \"No microphone found.\": \"لم يتم العثور على ميكروفون.\",\n  \"Skip voted\": \"تم التصويت على التخطي\", \"Ready!\": \"جاهز!\",\n  \"Players\": \"اللاعبون\", \"You\": \"أنت\", \"The scene\": \"المشهد\", \"Vote\": \"تصويت\", \"Votes\": \"الأصوات\",\n  \"1 take\": \"تسجيل واحد\", \"that line plays\": \"تُشغّل تلك الجملة\", \"those lines play\": \"تُشغّل تلك الجمل\",\n}\nconst LanguageContext = createContext<{ language: Language; toggle: () => void }>({ language: \"ar\", toggle: () => {} })\nconst reverse = new Map(Object.entries(translations).map(([en, ar]) => [ar, en]))\nconst originals = new WeakMap<Text, string>()\nfunction translate(value: string, language: Language): string {\n  const trimmed = value.trim()\n  const result = language === \"ar\" ? (translations[trimmed] ?? trimmed) : (reverse.get(trimmed) ?? trimmed)\n  return value.slice(0, value.length - value.trimStart().length) + result + value.slice(value.trimEnd().length)\n}\nfunction translateDocument(language: Language) {\n  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)\n  let node: Node | null\n  while ((node = walker.nextNode())) {\n    const text = node as Text\n    const parent = text.parentElement\n    if (!parent || parent.closest(\"script,style,noscript,textarea,[data-no-translate]\")) continue\n    if (!originals.has(text)) originals.set(text, text.nodeValue ?? \"\")\n    const next = translate(originals.get(text) ?? \"\", language)\n    if (text.nodeValue !== next) text.nodeValue = next\n  }\n  document.querySelectorAll<HTMLElement>(\"input,button,[title],[aria-label],[alt]\").forEach((el) => {\n    for (const attr of [\"placeholder\", \"title\", \"aria-label\", \"alt\"]) {\n      const current = el.getAttribute(attr)\n      if (!current) continue\n      const key = \"data-gz-\" + attr\n      if (!el.hasAttribute(key)) el.setAttribute(key, current)\n      const next = translate(el.getAttribute(key) ?? current, language)\n      if (current !== next) el.setAttribute(attr, next)\n    }\n  })\n}\nexport function LanguageProvider({ children }: { children: ReactNode }) {\n  const [language, setLanguage] = useState<Language>(() => {\n    try { return localStorage.getItem(\"godzilla-dub-language\") === \"en\" ? \"en\" : \"ar\" } catch { return \"ar\" }\n  })\n  useEffect(() => {\n    document.documentElement.lang = language\n    document.documentElement.dir = language === \"ar\" ? \"rtl\" : \"ltr\"\n    let applying = false\n    const apply = () => { if (applying) return; applying = true; translateDocument(language); applying = false }\n    apply()\n    const observer = new MutationObserver(apply)\n    observer.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: [\"placeholder\", \"title\", \"aria-label\", \"alt\"] })\n    try { localStorage.setItem(\"godzilla-dub-language\", language) } catch {}\n    return () => observer.disconnect()\n  }, [language])\n  const toggle = () => setLanguage((current) => current === \"ar\" ? \"en\" : \"ar\")\n  return <LanguageContext.Provider value={{ language, toggle }}>{children}</LanguageContext.Provider>\n}\nexport function LanguageToggle() {\n  const { language, toggle } = useContext(LanguageContext)\n  return <button type=\"button\" onClick={toggle} aria-label={language === \"ar\" ? \"Switch to English\" : \"التبديل إلى العربية\"} style={{ position: \"fixed\", zIndex: 10000, top: \"42%\", left: 0, right: \"auto\", writingMode: \"vertical-rl\", border: \"1px solid rgba(255,255,255,.25)\", borderRadius: \"0 12px 12px 0\", padding: \"12px 7px\", background: \"#151724\", color: \"#caff4a\", fontWeight: 800, cursor: \"pointer\", boxShadow: \"0 4px 18px #0004\" }}>{language === \"ar\" ? \"EN\" : \"عربي\"}</button>\n}\n");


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



// Keep the generated translation object valid when later additions repeat an existing key.
const i18nPath = path.join(root, "packages/web/src/i18n.tsx");
const i18nLines = fs.readFileSync(i18nPath, "utf8").split("\n");
const seenTranslationKeys = new Set();
let insideTranslations = false;
const cleanI18nLines = i18nLines.filter((line) => {
  if (line.startsWith("const translations:")) insideTranslations = true;
  if (!insideTranslations) return true;
  const match = line.match(/^\s*("(?:\\.|[^"\\])*")\s*:/);
  if (match) {
    const key = JSON.parse(match[1]);
    if (seenTranslationKeys.has(key)) return false;
    seenTranslationKeys.add(key);
  }
  if (insideTranslations && line.trim() === "}") insideTranslations = false;
  return true;
});
fs.writeFileSync(i18nPath, cleanI18nLines.join("\n"));

const i18nSource = fs.readFileSync(i18nPath, "utf8");
const translationBlock = i18nSource.match(/const translations: Record<string, string> = \{([\s\S]*?)\n\}/);
if (!translationBlock) throw new Error("Could not find generated translation dictionary");
const uniqueTranslations = new Map();
for (const match of translationBlock[1].matchAll(/("(?:\\.|[^"\\])*")\s*:\s*("(?:\\.|[^"\\])*")/g)) {
  const key = JSON.parse(match[1]);
  const value = JSON.parse(match[2]);
  if (!uniqueTranslations.has(key)) uniqueTranslations.set(key, value);
}
const uniqueBlock = "const translations: Record<string, string> = {\n" +
  [...uniqueTranslations].map(([key, value]) => "  " + JSON.stringify(key) + ": " + JSON.stringify(value) + ",").join("\n") +
  "\n}";
fs.writeFileSync(i18nPath, i18nSource.replace(translationBlock[0], uniqueBlock));


// Mobile editor usability improvements for phones and tablets.
const editorCssPath = path.join(root, "packages/web/src/scene-editor/editor.css");
fs.appendFileSync(editorCssPath, "\n/* GODZILLA DUB: mobile-first editor layout and touch targets. */\n@media (max-width: 760px) {\n  .dt-editor-page { padding: 12px; border-radius: 14px; }\n  .ed, .ed-launcher { gap: 12px; }\n  .ed-launcher { padding: 8px 0 16px; }\n  .ed-title { font-size: clamp(26px, 7vw, 36px); }\n  .ed-launcher-head { align-items: flex-start; }\n  .ed-privacy-pill { font-size: 11px; }\n  .ed-workspace { padding: 12px; }\n  .ed-dropzone { min-height: 190px; padding: 18px 12px; }\n  .ed-top { flex-wrap: wrap; align-items: stretch; }\n  .ed-titles { flex: 1 1 100%; }\n  .ed-name { width: 100%; max-width: 100%; font-size: 27px; }\n  .ed-source { width: 100%; }\n  .ed-top-actions { width: 100%; justify-content: flex-start; flex-wrap: wrap; }\n  .ed-quality { align-items: stretch; width: 100%; margin-top: 0; }\n  .ed-quality-row { flex-wrap: wrap; }\n  .ed-quality-hint { text-align: start; }\n  .ed-stage {\n    display: flex;\n    flex-direction: column;\n    height: auto;\n    min-height: 0;\n    gap: 10px;\n  }\n  .ed-screen { width: 100%; height: clamp(190px, 34vh, 300px); min-height: 190px; flex: none; }\n  .ed-list { min-height: 130px; max-height: 240px; }\n  .ed-list-items { max-height: 190px; overflow-y: auto; -webkit-overflow-scrolling: touch; }\n  .ed-transport { flex-wrap: wrap; gap: 8px; }\n  .ed-message { flex: 1 1 100%; white-space: normal; }\n  .ed-hint { display: none; }\n  .ed-timeline { overflow-x: auto; overscroll-behavior-x: contain; padding-bottom: 4px; }\n  .ed-track { min-width: 520px; }\n  .ed-ruler, .ed-thumb-strip { min-width: 520px; }\n  .ed-interval-editor { gap: 10px; }\n  .ed-ie-row { flex-wrap: wrap; align-items: center; gap: 8px; }\n  .ed-time { flex: 1 1 120px; min-width: 0; }\n  .ed-time-label { min-width: 0; }\n  .ed-time-input.dt-input { width: 100%; min-width: 0; }\n  .ed-ie-length { margin-inline-start: auto; }\n  .ed-ie-actions { display: flex; flex-wrap: wrap; gap: 6px; }\n  .ed-ie-roles { flex-wrap: wrap; }\n  .ed-role-pick { min-height: 40px; }\n  .ed-zoom { overflow: hidden; }\n  .ed-zoom-handle { width: 20px; height: 42px; margin-top: -21px; }\n  .ed-thumb-marker { width: 30px; height: 24px; }\n  .ed-thumb-strip { height: 24px; }\n  .ed-trim-panel { padding: 12px; }\n  .ed-trim-panel-head, .ed-trim-panel-actions { flex-wrap: wrap; }\n  .ed-proc-card { padding: 14px; }\n  .ed-proc-top, .ed-proc-headline, .ed-proc-footer { flex-wrap: wrap; }\n  .ed-stepper-list { gap: 4px; }\n  .ed-stage-dot { width: 34px; height: 34px; }\n  .ed-stage-label { font-size: 11px; }\n  .ed-url-import { min-width: 0; }\n  .ed-url-import input { min-width: 0; width: 100%; }\n  .ed-url-import form { width: 100%; }\n  .ed-url-import button { min-height: 42px; }\n}\n@media (max-width: 420px) {\n  .dt-editor-page { padding: 9px; }\n  .ed-stage-dot { width: 29px; height: 29px; }\n  .ed-stage-label { font-size: 10px; }\n  .ed-ie-row { align-items: stretch; }\n  .ed-time { flex-basis: calc(50% - 6px); }\n  .ed-time-input.dt-input { font-size: 16px; }\n  .ed-proc-heading { font-size: 20px; }\n  .ed-roles { gap: 6px; }\n}\n@media (pointer: coarse) {\n  .ed-role-delete, .ed-lock, .ed-thumb-marker, .ed-zoom-handle,\n  .ed-interval, .ed-quality-opt, .ed-role-pick {\n    touch-action: manipulation;\n  }\n  .ed-role-delete, .ed-lock { min-width: 40px; min-height: 40px; }\n  .ed-thumb-marker { min-width: 32px; min-height: 28px; }\n}\n");


// GODZILLA DUB: opt-in video saving and manual/automatic temporary-export cleanup.
replaceRequired("packages/web/src/download/DownloadDub.tsx", [
  ['import type { ReactNode } from "react"', 'import { useState, type ReactNode } from "react"'],
  ['export function DownloadDub({ dub, scene, getTake, compact = false, label }: DownloadDubProps) {',
   'export function DownloadDub({ dub, scene, getTake, compact = false, label }: DownloadDubProps) {\n  const [autoSave, setAutoSave] = useState(() => localStorage.getItem("godzilla-dub-auto-save") === "true")'],
  ['      {!compact && <h3 className="dl-title">Keep it</h3>}',
   '      <label className="godzilla-save-choice"><input type="checkbox" checked={autoSave} onChange={(event) => { const enabled = event.target.checked; setAutoSave(enabled); localStorage.setItem("godzilla-dub-auto-save", String(enabled)) }} /> <span>حفظ الفيديو تلقائياً على جهازي / Auto-save video to my device</span></label>\n      {!compact && <h3 className="dl-title">Keep it</h3>}'],
]);
replaceRequired("packages/web/src/download/dub-downloads.ts", [
  ['      this.save(url, entry.request.fileName)',
   '      if (typeof localStorage !== "undefined" && localStorage.getItem("godzilla-dub-auto-save") === "true") this.save(url, entry.request.fileName)'],
]);
replaceRequired("packages/web/src/download/DubList.tsx", [
  ['import { DownloadDub } from "./DownloadDub"',
   'import { DownloadDub } from "./DownloadDub"\nimport { useDubDownloads } from "./dub-downloads-context"'],
  ['export function DubList({ dubs, getTake }: DubListProps) {\n  return (\n    <div className="dl-list">',
   'export function DubList({ dubs, getTake }: DubListProps) {\n  const downloads = useDubDownloads()\n  return (\n    <>\n      <div className="godzilla-clean-row"><button type="button" onClick={() => downloads.clear()}>تنظيف الفيديوهات المؤقتة الآن / Clear temporary videos</button></div>\n      <div className="dl-list">'],
  ['    </div>\n  )\n}',
   '      </div>\n    </>\n  )\n}'],
]);
const cleanupCss = `
/* GODZILLA DUB: explicit save choice and temporary-export cleanup. */
.godzilla-save-choice { display:flex; align-items:center; gap:9px; margin:8px 0 12px; color:var(--dt-muted, #aaa); font-size:13px; line-height:1.5; }
.godzilla-save-choice input { width:18px; height:18px; accent-color:var(--dt-accent, #caff4a); }
.godzilla-clean-row { display:flex; justify-content:flex-end; margin:8px 0; }
.godzilla-clean-row button { min-height:38px; padding:7px 12px; border:1px solid rgba(255,255,255,.18); border-radius:10px; background:transparent; color:inherit; font:inherit; cursor:pointer; }
.godzilla-clean-row button:active { opacity:.7; }
`;
fs.appendFileSync(path.join(root, "packages/web/src/download/download.css"), "\n" + css);
console.log("Added opt-in video saving and manual temporary-export cleanup.");

replaceRequired("packages/web/src/download/dub-downloads.ts", [
  ['  /** Stops everything and lets every file go, e.g. on leaving the room. The store can be used again after. */\n  clear(): void {',
   '  /** Immediately releases every temporary export on explicit user request. */\n  clearNow(): void {\n    for (const [key, entry] of this.entries) {\n      this.entries.delete(key)\n      const queued = this.waiting.indexOf(key)\n      if (queued >= 0) this.waiting.splice(queued, 1)\n      entry.controller?.abort()\n      if (entry.job.state === "ready") this.revokeUrl(entry.job.url)\n    }\n    this.listed = null\n    this.emit()\n  }\n\n  /** Stops everything and lets every file go, e.g. on leaving the room. The store can be used again after. */\n  clear(): void {'],
]);
replaceRequired("packages/web/src/download/DubList.tsx", [
  ['onClick={() => downloads.clear()}', 'onClick={() => downloads.clearNow()}'],
]);
replaceRequired("packages/web/src/download/DownloadDub.tsx", [
  ['<span className="dl-done">Saved!</span>', '<span className="dl-done">{autoSave ? "Saved!" : "Ready to save"}</span>'],
]);


// GODZILLA DUB: allow a player to delete their own take during the dubbing phase.
replaceRequired("packages/shared/src/actions.ts", [
  ['export interface SetDoneDubbingIntent {', 'export interface DeleteTakeIntent { type: "DELETE_TAKE"; clipId: string }\n\nexport interface SetDoneDubbingIntent {'],
  ['  | SubmitTakeIntent\n  | SetDoneDubbingIntent', '  | SubmitTakeIntent\n  | DeleteTakeIntent\n  | SetDoneDubbingIntent'],
  ['export interface TakeReceivedAction {', 'export interface TakeDeletedAction { type: "TAKE_DELETED"; clipId: string }\n\nexport interface TakeReceivedAction {'],
  ['  | TakeReceivedAction\n  | StartRevealAction', '  | TakeReceivedAction\n  | TakeDeletedAction\n  | StartRevealAction'],
]);
replaceRequired("packages/shared/src/reducer.ts", [
  ['    case "TAKE_RECEIVED":\n      return { ...state, dubs: { ...state.dubs, [action.clipId]: action.dub } }',
   '    case "TAKE_RECEIVED":\n      return { ...state, dubs: { ...state.dubs, [action.clipId]: action.dub } }\n\n    case "TAKE_DELETED": {\n      const dubs = { ...state.dubs }; delete dubs[action.clipId]; return { ...state, dubs };\n    }'],
]);
replaceRequired("packages/shared/src/take-store.ts", [
  ['  clear(): void {\n    this.byClip.clear()\n  }',
   '  delete(clipId: string): void { this.byClip.delete(clipId) }\n\n  clear(): void {\n    this.byClip.clear()\n  }'],
]);
replaceRequired("packages/shared/src/take-uploader.ts", [
  ['  /**\n   * Cancels pending resends and timeouts. Not final:',
   '  /** Invalidates an in-flight or queued take after the player deletes it. */\n  remove(clipId: string): void {\n    this.generations.set(clipId, (this.generations.get(clipId) ?? 0) + 1)\n    this.cancelResend(clipId)\n    this.entries.delete(clipId)\n    this.onChange()\n  }\n\n  /**\n   * Cancels pending resends and timeouts. Not final:'],
]);
replaceRequired("packages/shared/src/game-client.ts", [
  ['  /** Offers a take that failed to send again, getting it ready again first if it never got that far. */',
   '  /** Deletes this player\'s current take of a line and asks the host to remove it from the shared round. */\n  deleteTake(clipId: string): void {\n    if (this.closed || this.view.state?.phase !== "dubbing" || !this.ownId) return\n    this.ownTakes.delete(`${this.roundIndex}:${clipId}`)\n    this.preparers.delete(clipId)\n    this.uploader.remove(clipId)\n    this.session.submit({ type: "DELETE_TAKE", clipId })\n  }\n\n  /** Offers a take that failed to send again, getting it ready again first if it never got that far. */'],
]);
replaceRequired("packages/shared/src/host-session.ts", [
  ['      case "SUBMIT_TAKE":\n        return this.receiveTake(senderId, intent, (sha256, maxBytes) => {',
   '      case "DELETE_TAKE":\n        return this.deleteTake(senderId, intent.clipId)\n      case "SUBMIT_TAKE":\n        return this.receiveTake(senderId, intent, (sha256, maxBytes) => {'],
  ['  /**\n   * A take of one of the player\'s lines. Checks what it can straight away,',
   '  /** Removes only the sender\'s own line while the dubbing phase is still open. */\n  private deleteTake(playerId: PlayerId, clipId: unknown): void {\n    if (this.state.phase !== "dubbing" || typeof clipId !== "string" || clipId.length > 128) return\n    const role = roleOfClip(this.state, clipId)\n    if (!role || !this.state.cast.some((c) => c.roleId === role.id && c.playerId === playerId)) return\n    if (this.state.dubbing?.done.includes(playerId)) return\n    this.takesInFlight.delete(clipId)\n    const old = this.state.dubs[clipId]\n    if (!old || old.playerId !== playerId) return\n    this.dispatch({ type: "TAKE_DELETED", clipId })\n    if (!Object.values(allDubs(this.state)).some((d) => d.sha256 === old.sha256)) this.takeFiles.delete(old.sha256)\n  }\n\n  /**\n   * A take of one of the player\'s lines. Checks what it can straight away,'],
]);
replaceRequired("packages/web/src/screens/DubbingDesk.tsx", [
  ['  const [confirmFinish, setConfirmFinish] = useState(false)',
   '  const [confirmFinish, setConfirmFinish] = useState(false)\n  const [confirmDelete, setConfirmDelete] = useState(false)'],
  ['  function listen() {\n    if (!line || !take) return',
   '  function deleteCurrentTake() {\n    if (!line || !take) return\n    client.deleteTake(line.id)\n    setTakes((prev) => { const next = new Map(prev); next.delete(line.id); return next })\n    setConfirmDelete(false)\n    setMessage("Recording deleted. You can record this line again.")\n  }\n\n  function listen() {\n    if (!line || !take) return'],
  ['          <IconButton icon="play" label="Listen" caption disabled={busy || !take} onClick={listen} clickSound={false} />',
   '          <IconButton icon="play" label="Listen" caption disabled={busy || !take} onClick={listen} clickSound={false} />\n          {take && <IconButton icon="trash" label={confirmDelete ? "Confirm delete" : "Delete recording"} caption variant="red" disabled={busy} onClick={() => confirmDelete ? deleteCurrentTake() : setConfirmDelete(true)} clickSound={false} />}'],
  ['      {confirmFinish && (',
   '      {confirmDelete && take && (\n        <div className="dt-desk-confirm" role="alertdialog" aria-label="Delete this recording?">\n          <p><strong>Delete this recording?</strong> This removes your take from the shared round. You can record it again.</p>\n          <div className="dt-desk-confirm-actions">\n            <Button variant="ghost" size="sm" onClick={() => setConfirmDelete(false)} clickSound={false}>Cancel</Button>\n            <Button variant="red" size="sm" onClick={deleteCurrentTake} clickSound={false}>Delete recording</Button>\n          </div>\n        </div>\n      )}\n\n      {confirmFinish && ('],
]);
replaceOptional("packages/web/src/i18n.tsx", [
  ['  "Delete line": "حذف الجملة",', '  "Delete line": "حذف الجملة",\n  "Delete recording": "حذف التسجيل",\n  "Confirm delete": "تأكيد الحذف",\n  "Recording deleted. You can record this line again.": "تم حذف التسجيل. يمكنك تسجيل هذه الجملة مجدداً.",\n  "Delete this recording?": "هل تريد حذف هذا التسجيل؟",'],
]);
replaceRequired("packages/web/src/screens/DubbingDesk.tsx", [
  ['          {take && <IconButton icon="trash" label={confirmDelete ? "Confirm delete" : "Delete recording"} caption variant="red" disabled={busy} onClick={() => confirmDelete ? deleteCurrentTake() : setConfirmDelete(true)} clickSound={false} />}',
   '          {take && <IconButton icon="trash" label="Delete recording" caption variant="red" disabled={busy} onClick={() => setConfirmDelete(true)} clickSound={false} />}'],
]);
fs.appendFileSync(path.join(root, "packages/web/src/screens/dubbing.css"), `
/* GODZILLA DUB: make room for the extra delete action on narrow touch screens. */
@container stage (max-width: 560px) {
  .dt-desk-controls { flex-wrap: wrap; justify-content: center; gap: 8px; }
  .dt-desk-controls .dt-icon-btn-wrap:not(:has(.dt-desk-record)) { margin-top: 0; }
  .dt-desk-controls .dt-icon-btn { width: 42px; height: 44px; }
  .dt-desk-controls .dt-icon-btn.dt-desk-record { width: 64px; height: 64px; }
}
`);


// GODZILLA DUB: a fully manual scene path that skips all voice/speech models.
replaceRequired("packages/web/src/scene-editor/ImportPanel.tsx", [
  ['import { TrimBar } from "./TrimBar"',
   'import { TrimBar } from "./TrimBar"\nimport { encodeStem, prepareVideo } from "./convert-media"\nimport { videoDuration } from "./load-scene"'],
  ['  const [videoLanguage, setVideoLanguage] = useState<"ar" | "en">("ar")',
   '  const [videoLanguage, setVideoLanguage] = useState<"ar" | "en">("ar")\n  const [manualBusy, setManualBusy] = useState(false)'],
  ['  // Window-wide drag feedback while not running so dropping anywhere opens or swaps the file.\n',
   '  async function createManualScene() {\n    if (view.kind !== "staged" || manualBusy) return\n    const file = view.file\n    const keep = stagedTrim && !isWholeVideo(stagedTrim.range, stagedTrim.durationMs) ? stagedTrim.range : null\n    setManualBusy(true)\n    try {\n      const prepared = await prepareVideo(file, () => {}, keep)\n      const url = URL.createObjectURL(new Blob([prepared.bytes as BlobPart], { type: prepared.type }))\n      let duration: number\n      try { duration = await videoDuration(url, file.name) } finally { URL.revokeObjectURL(url) }\n      const sampleRate = 48000\n      const frames = Math.max(1, Math.ceil(duration * sampleRate))\n      const silence = new OfflineAudioContext(2, frames, sampleRate).createBuffer(2, frames, sampleRate)\n      let originalMix = silence\n      try {\n        const decoder = new OfflineAudioContext(2, frames, sampleRate)\n        const decoded = await decoder.decodeAudioData(prepared.bytes.slice().buffer)\n        originalMix = decoder.createBuffer(2, frames, sampleRate)\n        const left = decoded.getChannelData(0)\n        const right = decoded.numberOfChannels > 1 ? decoded.getChannelData(1) : left\n        originalMix.copyToChannel(left.subarray(0, frames), 0)\n        originalMix.copyToChannel(right.subarray(0, frames), 1)\n      } catch {\n        throw new Error("This video has no audio track the browser can decode. Use the automatic scene option or choose a video with audio.")\n      }\n      const voice = await encodeStem(silence, "voice")\n      const noVoice = await encodeStem(originalMix, "no-voice")\n      const draft: AutoSceneDraft = { media: { original: prepared, voice, noVoice }, roles: [], clips: [], summary: "Manual mode: original soundtrack is kept as-is (original dialogue is not separated). Add roles and mark every dialogue line yourself on the timeline. No AI models were used." }\n      setView({ kind: "idle", error: null })\n      onAutoReady(draft, oneLine(prettySceneName(file.name), TEXT_LIMITS.sceneTitle) || "New scene")\n    } catch (e) {\n      setView({ kind: "staged", file, error: "Could not prepare the manual scene. " + (e instanceof Error ? e.message : String(e)) })\n    } finally { setManualBusy(false) }\n  }\n\n  // Window-wide drag feedback while not running so dropping anywhere opens or swaps the file.\n'],
  ['                <div className="ed-staged-actions">\n                  <Button\n                    variant="mint"',
   '                <div className="ed-staged-actions">\n                  <Button variant="ghost" size="lg" disabled={loading || manualBusy || (!stagedTrim && noPreview !== view.file) || stagedProblem !== null} onClick={() => void createManualScene()}>{manualBusy ? "Preparing manual scene..." : "Manual cut (no AI)"}</Button>\n                  <Button\n                    variant="mint"'],
]);


// GODZILLA DUB: rebuild the mobile file chooser around native label activation.
// The previous 2px input + scripted click was unreliable on Android. A real
// label activates the associated native file input directly, without JS click().
replaceRequired("packages/web/src/scene-editor/ImportPanel.tsx", [
  ['        hidden\n        onChange={(e) => {',
   '        id="godzilla-scene-file"\n        className="ed-native-file-input"\n        onChange={(e) => {'],
  ['                <button\n                  type="button"\n                  className={`ed-dropzone${draggingOver ? " is-over" : ""}${loading ? " is-loading" : ""}`}\n                  disabled={loading}\n                  onClick={() => inputRef.current?.click()}',
   '                <label\n                  htmlFor="godzilla-scene-file"\n                  className={`ed-dropzone${draggingOver ? " is-over" : ""}${loading ? " is-loading" : ""}`}'],
  ['</button>', '</label>'],
]);
fs.appendFileSync(path.join(root, "packages/web/src/scene-editor/editor.css"), `
/* GODZILLA DUB: direct Android file-picker activation and refreshed non-green CTA. */
.ed-launcher { position: relative; }
.ed-native-file-input {
  position: absolute !important;
  width: 1px !important;
  height: 1px !important;
  padding: 0 !important;
  margin: -1px !important;
  overflow: hidden !important;
  clip: rect(0, 0, 0, 0) !important;
  white-space: nowrap !important;
  border: 0 !important;
}
.ed-dropzone { cursor: pointer; }
.ed-drop-cta {
  background: #6654d9 !important;
  border-color: #8c7df0 !important;
  color: #fff !important;
}
.ed-dropzone:focus-visible { outline: 3px solid #a99cff; outline-offset: 4px; }
`);
console.log("Rebuilt the scene upload control using native label activation and a purple CTA.");


// GODZILLA DUB: robust Android video intake.
// Android document providers sometimes return a valid video with an empty or
// generic MIME type and a filename without a familiar extension. Inspect the
// container signature before rejecting it, and give the browser a usable name.
replaceRequired("packages/web/src/scene-editor/ImportPanel.tsx", [
  ['export function ImportPanel({ error, loading, onAutoReady, onOpenDubbl }: ImportPanelProps) {',
`async function normalizePickedVideo(file: File): Promise<File> {
  if (!file || file.size <= 0) {
    throw new Error("The selected file is empty or Android could not provide its contents. Save the video to this device first, then choose it again.")
  }
  const name = (file.name || "").trim()
  const lowerName = name.toLowerCase()
  if (lowerName.endsWith(DUBBL_EXTENSION)) return file
  const knownExtension = /\\.(mp4|mov|mkv|webm|m4v|avi|ogv)$/i.test(name)
  const mime = (file.type || "").toLowerCase()
  let detected = ""
  if (!knownExtension && !mime.startsWith("video/")) {
    const bytes = new Uint8Array(await file.slice(0, 32).arrayBuffer())
    const ascii = (start: number, end: number) => String.fromCharCode(...bytes.slice(start, end))
    if (ascii(4, 8) === "ftyp") detected = "mp4"
    else if (bytes[0] === 0x1a && bytes[1] === 0x45 && bytes[2] === 0xdf && bytes[3] === 0xa3) detected = "mkv"
    else if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "AVI ") detected = "avi"
    else if (ascii(0, 4) === "OggS") detected = "ogv"
    if (!detected) {
      throw new Error("Android returned this file without a recognizable video type. Choose an MP4, MOV, MKV or WebM saved locally on your device.")
    }
  }
  if (knownExtension) return file
  const mimeExtension: Record<string, string> = {
    "video/mp4": "mp4",
    "video/quicktime": "mov",
    "video/webm": "webm",
    "video/x-matroska": "mkv",
    "video/x-msvideo": "avi",
    "video/ogg": "ogv",
  }
  const extension = detected || mimeExtension[mime] || ""
  if (!extension) return file
  const base = name.replace(/\\.[^.]*$/, "").trim() || "video"
  const normalizedType = mime.startsWith("video/") ? mime : ({
    mp4: "video/mp4", mov: "video/quicktime", mkv: "video/x-matroska",
    webm: "video/webm", avi: "video/x-msvideo", ogv: "video/ogg",
  } as Record<string, string>)[extension] || "video/mp4"
  return new File([file], base + "." + extension, { type: normalizedType, lastModified: file.lastModified || Date.now() })
}

export function ImportPanel({ error, loading, onAutoReady, onOpenDubbl }: ImportPanelProps) {`],
  ['    (file: File) => {
      if (loading || view.kind === "running") return
      const kind = classifyLauncherFile(file)',
`    async (file: File) => {
      if (loading || view.kind === "running") return
      let picked = file
      try {
        if (!file.name.toLowerCase().endsWith(DUBBL_EXTENSION)) picked = await normalizePickedVideo(file)
      } catch (e) {
        setView((prev) => ({
          ...(prev.kind === "staged" ? { kind: "staged", file: prev.file } : { kind: "idle" }),
          error: e instanceof Error ? e.message : String(e),
        }))
        return
      }
      const kind = classifyLauncherFile(picked)`],
  ['        onOpenDubbl(file)',
   '        onOpenDubbl(picked)'],
  ['        setView({ kind: "staged", file, error: null })',
   '        setView({ kind: "staged", file: picked, error: null })'],
]);
fs.appendFileSync(path.join(root, "packages/web/src/scene-editor/editor.css"), `
/* GODZILLA DUB: mobile upload feedback and a clear purple primary action. */
.ed-drop-cta { background:#6654d9 !important; border-color:#9b8df5 !important; color:#fff !important; }
.ed-native-file-input:focus-visible + .ed-launcher-body .ed-dropzone { outline:3px solid #a99cff; outline-offset:4px; }
.ed-launcher-alert { overflow-wrap:anywhere; }
`);
console.log("Added Android MIME/extension/signature detection before rejecting a picked video.");
