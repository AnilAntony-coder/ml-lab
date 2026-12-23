// Session 2: Your first ML models (11:15 AM – 12:30 PM)
// Format: [topic, question, [option A, B, C, D], index of correct option (0-3), explanation]
window.QUIZ = {
  id: "session2",
  title: "Session 2 quiz: Your first ML models",
  subtitle: "Regression, classification, KNN, logistic regression, evaluation",
  questions: [
    ["Recipe", "In scikit-learn, which method makes a model learn from the training data?", ["predict()", "fit()", "score()", "train_test_split()"], 1, "model.fit(X_train, y_train) is the learning step. After that, predict() gives answers for new data."],
    ["Recipe", "What is the right order of the 4-step recipe?", ["Predict → choose → fit → evaluate", "Fit → choose → evaluate → predict", "Choose → fit → predict → evaluate", "Evaluate → fit → predict → choose"], 2, "First choose a model, then fit it on training data, then predict on test data, then evaluate the predictions."],
    ["Regression", "Which of these is a regression task?", ["Predicting if an email is spam", "Predicting the species of a flower", "Predicting a student's marks out of 100", "Grouping customers with no labels"], 2, "Regression predicts a number. Marks are a number; spam and species are categories."],
    ["Regression", "In ŷ = m·x + c, what is c?", ["The intercept: predicted value when x = 0", "The slope", "The error", "The number of examples"], 0, "c is where the line crosses the y-axis, so it is the prediction when x is 0. m is the slope."],
    ["Regression", "Our line is ŷ = 7·x + 29 (x = hours studied). What is the predicted mark for 5 hours?", ["35", "64", "41", "70"], 1, "ŷ = 7 × 5 + 29 = 35 + 29 = 64 marks."],
    ["Metrics", "Why do we square the errors in Mean Squared Error (MSE)?", ["To make the numbers smaller", "So negative and positive errors don't cancel, and big errors count more", "Because Python cannot add negative numbers", "To get the R² score"], 1, "An error of −5 and +5 would cancel to 0. Squaring makes both 25, and a big error like 10 becomes 100, so it is punished more."],
    ["Metrics", "Model A has R² = 0.90 and model B has R² = 0.45 on the same test data. Which is better?", ["Model B", "Both are equally good", "Model A", "We cannot compare R² scores"], 2, "R² closer to 1 is better. Model A explains much more of the variation in the data."],
    ["KNN", "In KNN with k = 5, a new flower's 5 nearest neighbours are 3 virginica and 2 versicolor. What does KNN predict?", ["Versicolor", "Setosa", "It cannot decide", "Virginica"], 3, "KNN takes a majority vote among the k neighbours. 3 votes beat 2, so the answer is virginica."],
    ["KNN", "What does the Euclidean distance measure?", ["The straight-line distance between two points", "The number of features", "The time taken to train", "The accuracy of the model"], 0, "d = √((a₁−b₁)² + (a₂−b₂)² + …) is the straight-line distance (Pythagoras) between two examples."],
    ["KNN", "What usually happens when k = 1 in KNN?", ["The model ignores all neighbours", "The model listens to only one neighbour and can be fooled by noise (overfitting)", "The model always predicts the most common class", "Training becomes impossible"], 1, "With one neighbour, a single odd point decides the answer. That makes the model too sensitive: overfitting."],
    ["Logistic regression", "Logistic regression is mainly used for…", ["Classification", "Regression of house prices", "Clustering", "Drawing graphs"], 0, "Despite the name, logistic regression predicts categories. The sigmoid turns a score into a probability."],
    ["Logistic regression", "σ(z) = 1 / (1 + e⁻ᶻ). What is σ(0)?", ["0", "1", "0.5", "e"], 2, "e⁰ = 1, so σ(0) = 1 / (1 + 1) = 0.5. A score of 0 means the model is exactly in the middle."],
    ["Logistic regression", "What does predict_proba() give you?", ["The predicted class only", "The probability for each class", "The accuracy", "The training time"], 1, "predict_proba() gives one probability per class, adding up to 1. In the lab, setosa got about 0.97."],
    ["Evaluation", "A classifier gets 27 out of 30 test flowers right. What is its accuracy?", ["0.27", "0.90", "0.30", "0.97"], 1, "Accuracy = correct ÷ total = 27 ÷ 30 = 0.90, or 90%."],
    ["Evaluation", "In a confusion matrix, what does a number outside the diagonal mean?", ["Correct predictions", "Missing values", "Mistakes: the true class and the predicted class are different", "The value of k"], 2, "Rows are true classes and columns are predicted classes. Off-diagonal cells count the mix-ups."]
  ]
};
