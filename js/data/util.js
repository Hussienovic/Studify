// id must never change once published: it is how a student's history finds the question.
export const q = (id, lesson, text, a, w) => ({ id, lesson, text, a, w });
