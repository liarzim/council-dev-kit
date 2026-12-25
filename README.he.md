<div dir="rtl">

# council-dev-kit

[English](README.md)

דרך בטוחה יותר לבנות תוכנה עם AI: ‏AI אחד כותב את הקוד, **Gemini בודק כל Pull Request**, וכללים ו-Skills משותפים מכוונים את העבודה. השימוש חופשי. כל אחד מביא מפתח Gemini משלו ומשלם ל-Google על השימוש.

## מה יש כאן

| חלק | מה הוא עושה |
|---|---|
| `setup-project` | כותב כללי עבודה שכל כלי AI בפרויקט קורא, בשפה וברמה שלך |
| `connect-council` | מחבר את הפרויקט למועצה: Gemini כותב ביקורת על כל Pull Request |
| `improve-request` | הופך רעיון גולמי לבקשה ברורה, ומסביר מה היה חסר |
| `review-project` | בוחן פרויקט קיים בתשע תחנות, ואומר מה לעשות קודם |

## התקנה

צריך חשבון GitHub ופרויקט שנמצא ב-GitHub.

**Claude Code.** בטרמינל:

</div>

```bash
claude plugin marketplace add liarzim/council-dev-kit
claude plugin install council-dev-kit@council-dev-kit
```

<div dir="rtl">

הפקודה הראשונה מוסיפה את המאגר לרשימת המקורות, והשנייה מתקינה ממנו. פותחים שיחה חדשה בתיקיית הפרויקט וכותבים "תקין את הכללים בפרויקט", ואחר כך "חבר את המועצה".

**כלים אחרים.** מורידים את המאגר (Code ואז Download ZIP) ומעתיקים את התיקיות שבתוך `plugin/skills` לתיקייה שממנה הכלי קורא Skills. ב-Antigravity זו `.agents/skills/` בתוך הפרויקט.

**בלי שום כלי.** רק המועצה:

1. מעתיקים את [`council.yml`](plugin/skills/connect-council/assets/council.yml) אל `.github/workflows/council.yml` בפרויקט.
2. מעתיקים את [`council.json`](plugin/skills/connect-council/assets/council.json) אל `.github/council.json`, ממלאים, ומשנים את `language` ל-`he`.
3. יוצרים מפתח ב-[Google AI Studio](https://aistudio.google.com/apikey), מחברים אותו לחיוב וקובעים תקרת הוצאה חודשית.
4. בפרויקט ב-GitHub: ‏Settings, ‏Secrets and variables, ‏Actions, ‏New repository secret. השם הוא `GEMINI_API_KEY`.
5. פותחים Pull Request. ‏Gemini כותב את הביקורת כתגובה.

## ההגדרות ב-`council.json`

| שדה | משמעות |
|---|---|
| `language` | ‏`he` או `en`, שפת הביקורת |
| `about` | מה הפרויקט עושה ומי משתמש בו |
| `focus` | הטעויות שיזיקו הכי הרבה |
| `neverSend` | נתיבים שלא נשלחים ל-Google:‏ `folder/`, ‏`*.dat`, או נתיב מדויק אחד |

## הקוד שלך ו-Google

- הביקורת רצה ב-GitHub Actions שלך. שום דבר לא מגיע למי שכתב את הערכה.
- קובצי הקוד שהשתנו נשלחים ל-Google במלואם. לא נשלחים: ‏Markdown, קובצי env, גיליונות, PDF, תמונות, מסמכים, מסדי נתונים, גיבויים, קובצי מפתחות, קובצי Docker Compose והנתיבים שב-`neverSend`.
- אם שינוי מוסיף משהו שנראה כמו סיסמה או מפתח, הביקורת נעצרת ושום דבר לא נשלח. **המסנן מזהה תבניות נפוצות, לא הכול.**
- כדאי להשתמש במפתח בתשלום. בשימוש ללא תשלום Google רשאית להשתמש בתוכן לשיפור מוצריה, ואנשים עשויים לקרוא אותו. ראו [את התנאים של Google](https://ai.google.dev/gemini-api/terms).
- בפרויקט של מקום העבודה צריך לקבל קודם אישור מהמעסיק.

## כדאי לדעת

- סימון אדום אומר שלא הייתה ביקורת. גם בסימון ירוק יכולים להיות ממצאים, ולכן קוראים את התגובה.
- שינויים של פחות מ-10 שורות מדולגים, אלא אם הם נוגעים במסד הנתונים, בכניסה, בהרשאות או בקוד שרת.
- עד 4 ביקורות אוטומטיות לכל Pull Request. אפשר להפעיל עוד ידנית מהלשונית Actions.
- ‏Pull Request שמגיע מ-fork לא נבדק, כדי שזרים לא ישתמשו במפתח שלך.
- ‏Gemini יכול לטעות ולפספס. הוא לא מחליף בדיקה שלך.

## גרסאות

הפרויקט משתמש בגרסה קבועה, למשל `@v1.0.0`, ולכן עדכון כאן לא משנה אותו. כדי לעדכן, משנים את המספר ב-`council.yml`. להגדרה המחמירה ביותר כותבים SHA מלא של commit במקום הגרסה. עדכון ה-Skills:

</div>

```bash
claude plugin update council-dev-kit@council-dev-kit
```

<div dir="rtl">

## הסרה

מוחקים את `council.yml` ואת `council.json`, מוחקים את הסוד ב-GitHub ואת המפתח ב-Google AI Studio. הסרת ה-Skills:

</div>

```bash
claude plugin uninstall council-dev-kit@council-dev-kit
```

<div dir="rtl">

## רישיון

[MIT](LICENSE). בלי אחריות ובלי התחייבות לתמיכה.

</div>
