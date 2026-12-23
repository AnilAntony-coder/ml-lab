// Session 1: Python and data basics (9:00 – 11:00 AM)
// Format: [topic, question, [option A, B, C, D], index of correct option (0-3), explanation]
window.QUIZ = {
  id: "session1",
  title: "Session 1 quiz: Python and data basics",
  subtitle: "Colab, NumPy, Pandas, exploring data, train/test split",
  questions: [
    ["Colab", "In Google Colab, which keys run the current cell and move to the next one?", ["Ctrl + S", "Shift + Enter", "Alt + Tab", "Ctrl + Z"], 1, "Shift + Enter runs the cell and jumps to the next one. That is the fastest way to go through a notebook."],
    ["Colab", "How do you keep your own copy of a shared Colab notebook?", ["Close the browser tab", "Press Shift + Enter", "File → Save a copy in Drive", "Restart the runtime"], 2, "'Save a copy in Drive' puts a copy in your own Google Drive. Your changes are kept there."],
    ["Python", "What does this code print?  marks = [78, 85, 62]; print(len(marks))", ["3", "225", "85", "[78, 85, 62]"], 0, "len() counts how many items are in the list. The list has 3 marks, so it prints 3."],
    ["NumPy", "a = np.array([10, 20, 30]). What is a + 5?", ["[10, 20, 30, 5]", "An error", "[15, 25, 35]", "65"], 2, "NumPy adds 5 to every value at once, with no loop. This is why NumPy is fast for maths."],
    ["NumPy", "An array has shape (2, 3). What does that mean?", ["2 columns and 3 rows", "2 rows and 3 columns", "2 values and 3 missing", "It has 23 values"], 1, "Shape is written as (rows, columns). So (2, 3) means 2 rows and 3 columns: 6 numbers in total."],
    ["Statistics", "The marks are 70, 80 and 90. What is the mean?", ["70", "90", "240", "80"], 3, "Mean = (sum of values) ÷ (how many values) = (70 + 80 + 90) ÷ 3 = 240 ÷ 3 = 80."],
    ["Statistics", "Class A has standard deviation 2; class B has 15. What does this tell you?", ["Class B's marks are more spread out", "Class B scored higher", "Class A has more students", "Class A's marks are more spread out"], 0, "Standard deviation measures spread, not level. A bigger σ means marks are further from the average."],
    ["Pandas", "In a Pandas DataFrame, what does one row usually stand for?", ["One feature", "One example, such as one flower or one student", "One graph", "One Python library"], 1, "Each row is one example. Each column is one property of it, called a feature."],
    ["Pandas", "Which code keeps only the students with marks above 60?", ["df['marks'] + 60", "df.head(60)", "df[df['marks'] > 60]", "df.describe(60)"], 2, "df[condition] keeps only the rows where the condition is True. Here, rows where marks > 60."],
    ["Pandas", "What does df.describe() show?", ["The first 5 rows", "Count, mean, std, min, max and quartiles of number columns", "The column names only", "A scatter plot"], 1, "describe() gives a quick summary of every number column: count, mean, standard deviation, minimum, maximum and quartiles."],
    ["Iris data", "In the Iris dataset, what are the 4 flower measurements called?", ["Labels (y)", "Features (X)", "Clusters", "Predictions"], 1, "The measurements are the inputs, called features (X). The species we want to predict is the label (y)."],
    ["Cleaning", "What does df.isnull().sum() tell you?", ["How many empty (missing) cells each column has", "The total of each column", "How many rows have errors in their spelling", "The number of unique values"], 0, "isnull() marks every empty cell as True; sum() counts them per column. This is how we find missing values."],
    ["Cleaning", "A column has a few missing values. Which is a simple, common fix?", ["Delete the whole dataset", "Replace them with the word 'missing' in a number column", "Fill them with the column's mean", "Multiply the column by zero"], 2, "fillna(column.mean()) fills each gap with the average of that column, so the model can use all rows."],
    ["Graphs", "On the petal length vs petal width scatter plot, what did we see?", ["All points were mixed together", "The three species formed mostly separate groups", "There was only one flower", "The graph was empty"], 1, "Each species sits in its own area. That tells us a model can learn to separate them from petal size."],
    ["Train/test", "Why do we keep a test set that the model never sees during training?", ["To make the dataset bigger", "To check how well the model works on new, unseen data", "Because Python needs two files", "To store the missing values"], 1, "Like an exam with new questions: the test set shows if the model really learned the pattern or only memorised the training data."]
  ]
};
