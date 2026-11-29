import { q } from './util.js';
export default {
  id: 'literature', title: 'Literature', full: 'Study of Literary Texts', semester: 1,
  lessons: [
    { id: 'forms', title: 'Literary forms and genres', points: [
      'Non-fiction is factual writing meant to inform, such as political essays and biographies. Fiction is invented: novels, short stories, plays.',
      'Prose follows ordinary sentences and paragraphs. Verse is arranged in lines (each line is a verse) and has a pattern, a rhythm and sometimes rhyme.',
      'Drama is fiction performed by actors. Tragedy follows a tragic hero to a serious, often sad ending. Comedy ends in a light, often happy way.',
      'Epic poetry is a long narrative poem about a hero, 3,000 to 12,000 lines. Lyric poetry is short and expresses the poet’s own thoughts and feelings.'] },
    { id: 'fiction', title: 'Elements of fiction', points: [
      'Plot is the order of events: exposition, rising action, climax, falling action, resolution. Some stories end open, or on a cliffhanger.',
      'Conflict drives the story. External conflict comes from outside (an enemy, survival). Internal conflict is inside the character (guilt, fear, doubt).',
      'The protagonist is the main character. The antagonist stands against the protagonist.',
      'Setting is the time and place. Theme is the central idea, either major or minor.',
      'First-person point of view uses “I”. Third person uses “he”, “she”, “they”, and the narrator is omniscient (knows everything) or limited (follows one character).'] },
    { id: 'figures', title: 'Figures of speech', points: [
      'Metaphor compares two unlike things directly: “This soldier is a true lion.” Simile uses “like” or “as”: “strong as an ox.”',
      'Personification gives human qualities to a thing: “The sun stared at us.”',
      'Hyperbole exaggerates on purpose: “I’m dying of thirst.” Understatement does the opposite and plays a situation down.',
      'Oxymoron joins two words that contradict each other: “a silent scream.” Synecdoche uses a part for the whole: “young brains” for students.'] }
  ],
  questions: [
    q('lit-forms-1', 'forms', 'Which kind of writing is factual and meant to inform?', 'Non-fiction', ['Fiction', 'Drama', 'Epic poetry']),
    q('lit-forms-2', 'forms', 'What is each line of a poem called?', 'A verse', ['A paragraph', 'A scene', 'A chapter']),
    q('lit-forms-3', 'forms', 'A play that follows a tragic hero and ends seriously, often sadly, is a…', 'Tragedy', ['Comedy', 'Lyric poem', 'Novel']),
    q('lit-forms-4', 'forms', 'Which poetry is long, narrative and built around a hero’s adventures?', 'Epic poetry', ['Lyric poetry', 'Comedy', 'Prose']),
    q('lit-fiction-1', 'fiction', 'What is the highest point of tension in a plot?', 'The climax', ['The exposition', 'The rising action', 'The resolution']),
    q('lit-fiction-2', 'fiction', 'A character fighting guilt or fear is facing…', 'Internal conflict', ['External conflict', 'A change of setting', 'A minor theme']),
    q('lit-fiction-3', 'fiction', 'A story told by a character who says “I” uses…', 'First-person point of view', ['Third-person omniscient', 'Third-person limited', 'No narrator']),
    q('lit-fiction-4', 'fiction', 'Which narrator knows the thoughts of every character?', 'The omniscient narrator', ['The limited narrator', 'The protagonist only', 'The antagonist']),
    q('lit-fiction-5', 'fiction', 'The time and place of the events make up the…', 'Setting', ['Plot', 'Theme', 'Conflict']),
    q('lit-figures-1', 'figures', '“The sun stared at us” is an example of…', 'Personification', ['Simile', 'Hyperbole', 'Oxymoron']),
    q('lit-figures-2', 'figures', '“He is strong as an ox” is a…', 'Simile', ['Metaphor', 'Understatement', 'Synecdoche']),
    q('lit-figures-3', 'figures', '“A silent scream” is a…', 'Oxymoron', ['Hyperbole', 'Metaphor', 'Personification']),
    q('lit-figures-4', 'figures', '“I’m dying of thirst” is a…', 'Hyperbole', ['Understatement', 'Simile', 'Synecdoche'])
  ]
};
