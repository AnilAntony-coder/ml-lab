# ML Lab: session quizzes

Quizzes for the **Machine Learning Practical Orientation** (Dept. of CSE). There is one quiz for each session, with 15 multiple-choice questions each.

| Session | Time | Topics | Quiz |
|---|---|---|---|
| 1. Python and data basics | 9:00 – 11:00 AM | Colab, NumPy, Pandas, exploring data, train/test split | `session1/` |
| 2. Your first ML models | 11:15 AM – 12:30 PM | Regression, KNN, logistic regression, accuracy, confusion matrix | `session2/` |
| 3. A complete ML project | 1:00 – 4:00 PM | Scaling, cross-validation, precision and recall, tuning, K-Means | `session3/` |

## How the quiz works for students

1. Students open the quiz link and type their name and roll number.
2. Questions come one at a time, in a random order for each student. This makes copying from a neighbour harder.
3. After each answer, students see whether they were right, with a short explanation.
4. At the end they see their score and a full review. A **Copy result** button gives one line (quiz, name, roll number, score, time) to paste into a Google Form or a class chat.

Progress is kept in the browser, so an accidental refresh does not lose the student's answers.

## Put it online with GitHub Pages (free)

1. In this repository on GitHub, open **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**, then branch **main** and folder **/ (root)**. Click **Save**.
3. After a minute, the site is live at `https://anilantony-coder.github.io/ml-lab/`.
   - Session 1: `https://anilantony-coder.github.io/ml-lab/session1/`
   - Session 2: `https://anilantony-coder.github.io/ml-lab/session2/`
   - Session 3: `https://anilantony-coder.github.io/ml-lab/session3/`

The site is plain HTML, CSS and JavaScript with no build step, so it also works as a Render static site or on any web server.

## Edit the questions

Each session's questions are in `sessionN/questions.js`. Every question is one line:

```js
["Topic", "Question text?", ["Option A", "Option B", "Option C", "Option D"], 1, "Explanation shown after answering."],
```

- The number (here `1`) is the position of the correct option, **counting from 0**: 0 = A, 1 = B, 2 = C, 3 = D.
- On screen, the options are shuffled the same way for every student, so you do not need to spread the correct answers across A to D yourself.
- You can add or remove questions; the question count on the page updates by itself.

## Files

```
index.html          home page with links to the three quizzes
assets/style.css    shared look
assets/quiz.js      shared quiz engine
sessionN/index.html quiz page for session N
sessionN/questions.js  questions for session N
```
