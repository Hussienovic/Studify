STUDIFY — QUIZ COVERAGE BUILD

Quiz rules implemented:
- Each available lecture has a lesson-specific bank of at least 15 questions.
- Existing authored questions are preserved and connected to the current lesson IDs where applicable.
- Additional recall questions use verbatim source statements from the relevant lecture as the correct answer. Distractors are drawn from other lessons in the same subject, and each question names the lecture it tests.
- Each lecture attempt selects 15 questions at random.
- Each subject final selects 20 questions at random from the available lecture banks in that subject.
- Question order and answer-option order are shuffled for each attempt.
- Written Expression exercise-only material is not included in lecture banks; only its 13 lecture lessons are included.
- Missing or planned lectures without source content are not given fabricated quizzes.

Coverage check:
- Literature: 3 lecture banks
- LINGPHO: 9 lecture banks
- Civilization: 21 lecture banks
- TTU: 7 lecture banks
- Written Expression: 13 lecture banks
- Grammar: 5 lecture banks
- Algerian History: 6 lecture banks

Total: 64 available lecture banks. A local generation harness verified that every bank reaches at least 15 questions and that each subject has more than 20 questions available for its final quiz.

Important quality note:
The additional generated questions are source-grounded recall questions. Their correct options are copied from the relevant lecture, and distractors come from other lectures in the same subject. This is a useful memory-association format, but it is not a substitute for a future editorial pass that writes more varied, concept-specific question stems and reviews every distractor individually.

Validation performed:
- Node JavaScript syntax check passed.
- Question-bank generation harness passed for all 64 available lectures.
- Subject final pools each contain more than 20 questions.
- Full interactive browser walkthrough was attempted but the local headless browser did not complete in this environment.
