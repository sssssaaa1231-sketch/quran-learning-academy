قرآن لرننگ اکیڈمی — مکمل پیپر اور ریکارڈ سسٹم

اس پیکج میں:
- صرف پرچوں کا ہوم پیج
- طالبہ کا نام اور رول نمبر
- MCQ ٹیسٹ، خودکار نمبر اور جواب کی وضاحت
- Google Sheet میں نتائج محفوظ کرنے کا بیک اینڈ
- ایڈمن پاس ورڈ کے ذریعے نتائج دیکھنے کا سیکشن

اہم: صرف GitHub پر فائلیں اپلوڈ کرنے سے نتائج مستقل محفوظ نہیں ہوں گے۔ Google Sheet اور Apps Script کا ایک مرتبہ سیٹ اپ ضروری ہے۔

حصہ 1 — Google Sheet بنائیں:
1. اپنے Google اکاؤنٹ میں https://sheets.google.com کھولیں۔
2. Blank spreadsheet بنائیں، نام رکھیں Quran Academy Results۔
3. URL میں /d/ اور /edit کے درمیان والا Spreadsheet ID کاپی کریں۔

حصہ 2 — Apps Script:
1. https://script.google.com کھولیں، New project بنائیں۔
2. Code.gs میں پہلے سے موجود کوڈ ختم کرکے اس پیکج کی Code.gs فائل کا پورا کوڈ پیسٹ کریں۔
3. Project Settings > Script Properties میں دو properties شامل کریں:
   SHEET_ID = آپ کی Google Sheet ID
   ADMIN_PASSWORD = اپنا مضبوط اور خفیہ ایڈمن پاس ورڈ
4. Deploy > New deployment > Select type > Web app
5. Execute as: Me
6. Who has access: Anyone
7. Deploy کریں اور Web app URL کاپی کریں (یہ /exec پر ختم ہوتا ہے)۔
8. Google اجازت مانگے تو اپنے اکاؤنٹ سے اجازت دیں۔

حصہ 3 — GitHub:
1. ZIP extract کریں۔
2. یہ فائلیں اپنی GitHub repository کی main branch کے root میں upload/replace کریں:
   index.html, style.css, app.js, papers.js, config.js
3. Code.gs کو GitHub پر اپلوڈ کرنا ضروری نہیں؛ اسے Apps Script میں رکھنا ہے۔
4. GitHub میں config.js کھولیں، Edit کریں اور API_URL کے خالی quotes میں Web app URL ڈالیں:
   API_URL: "https://script.google.com/macros/s/...../exec"
5. Commit changes کریں۔

ٹیسٹ:
- ویب سائٹ کھولیں، پرچہ منتخب کریں، طالبہ نام اور رول نمبر لکھیں، سوالات حل کرکے پرچہ جمع کروائیں۔
- Admin حصے میں اپنا ADMIN_PASSWORD ڈال کر نتائج دیکھیں۔
- Google Sheet میں بھی ہر submission کی قطار محفوظ ہوگی۔

روزانہ نیا پرچہ:
صرف papers.js میں papers فہرست کے اندر نیا object شامل کریں۔ id منفرد رکھیں، مثلاً "3"۔
ہر سوال:
{q:"سوال؟", options:["جواب 1","جواب 2","جواب 3","جواب 4"], answer:0, explanation:"وضاحت"}
answer: پہلا آپشن 0، دوسرا 1، تیسرا 2، چوتھا 3۔

پرائیویسی/حفاظت:
- ایڈمن پاس ورڈ کسی طالبہ کے ساتھ شیئر نہ کریں۔
- Google Sheet کو Public نہ کریں۔
- Anyone access صرف Apps Script web app endpoint کے لیے ہے؛ Sheet خود private رکھیں۔
- یہ بنیادی حاضری/نتائج کا نظام ہے؛ یہ طالبہ کی شناخت کی تصدیق نہیں کرتا۔ نام اور رول نمبر طالبہ خود درج کرتی ہے۔
