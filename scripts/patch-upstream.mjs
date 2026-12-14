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
