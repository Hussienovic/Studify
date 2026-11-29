import literature from './literature.js';
import civilization from './civilization.js';
import ttu from './ttu.js';
export const subjects = [literature, civilization, ttu];
export const bySlug = id => subjects.find(s => s.id === id);
export const allQuestions = () => subjects.flatMap(s => s.questions.map(q => ({ ...q, subject: s.id })));
