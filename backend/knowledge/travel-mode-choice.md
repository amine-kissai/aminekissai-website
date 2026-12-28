---
title_en: Predicting how people travel, 2021 degree project
title_fr: Prédire comment les gens voyagent, projet de fin d'études 2021
url: /work/travel-mode-choice
---
# Travel mode choice (final-year project at JESA, 2021)
Amine's first machine learning project, as an engineering student: can machine learning predict travel choices better than the classical statistical model, the multinomial logit (MNL)? Tools: Python, scikit-learn, pandas, Seaborn, Plotly. The internship was fully remote because of Covid, in a field that was new to Amine.
Data: an existing survey of 21,390 travellers and 45 columns, because Covid made a new one impossible. Choices: car with or without the motorway, coach, train, plane, shared taxi. Nine columns were kept, such as age, job, reason, distance and cost. Owning a car was one of the clearest signals.
Correct predictions on new travellers (and on training data): gradient boosting 83% (92%), random forest 81% (97%), nearest neighbours 79% (85%), decision tree 63% (66%), support vector classifier 55% (54%). The gap for the random forest is a reminder to always check on new data.
Then Amine predicted the choices of 1,144 people in 2035. That data had no travel times or costs, so the models were trained again with six columns: 77% in cross-validation for the random forest, 74% for nearest neighbours. Both predicted more public transport than any other option.
Limits: the figure of around 46% for the classical model comes from a published study on another dataset, and nobody can check 2035 yet, so this does not prove that machine learning wins. The classical model can explain why people choose, while the random forest is a black box. Amine's conclusion: use machine learning to forecast, and keep the classical model to understand behaviour.
A line from the report: "L'apprentissage de l'apprentissage automatique est loin d'être automatique." (Learning machine learning is far from automatic.)
