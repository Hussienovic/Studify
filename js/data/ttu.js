import { q } from './util.js';
export default {
  id: 'ttu', title: 'TTU', full: 'Research Methodology', semester: 1,
  lessons: [
    { id: 'research', title: 'What is research?', points: [
      'Research is an organised, systematic search for answers to a question. It moves from the known to the unknown and aims to find new facts and ideas.',
      'The word comes from the Middle French “recherche”: to go about seeking, to search closely, to search again.',
      'Scientific research is a set of systematic procedures that aims to solve a problem and widen knowledge, through experiments, case studies or focus groups.',
      'Academic research is done by scholars, mostly in universities. It is peer reviewed and shared in journals, books and conference proceedings.'] },
    { id: 'aims', title: 'Aims and characteristics', points: [
      'Aims: to understand an issue, to find cause and effect between variables, to create new ideas, and to improve quality.',
      'Good research is systematic, logical, empirical, objective, directed at solving a problem, valid and reliable.',
      'Empirical means it rests on observation and evidence. Valid means accurate. Reliable means consistent and stable.',
      'Bad research is biased, subjective and based on opinion, and can end in plagiarism and wrong conclusions. Good research is based on data and evidence.'] },
    { id: 'types', title: 'Types of research', points: [
      'Descriptive research describes a population or phenomenon: the “what” more than the “why”.',
      'Analytical research examines components and relationships to explain complex phenomena.',
      'Applied research aims at an immediate, practical solution. Fundamental (pure or basic) research builds theory and draws long-term conclusions.',
      'Quantitative research uses numerical data. Qualitative research uses non-numerical data, such as opinions and experiences. Empirical research rests on observation and experiment.'] },
    { id: 'sources', title: 'Sources of data', points: [
      'Primary sources are first-hand: government records, letters, diaries, surveys, interviews, speeches, recordings, photos.',
      'Secondary sources are second-hand and comment on, analyse or interpret primary ones: textbooks, encyclopedias, dictionaries, articles, biographies.'] }
  ],
  questions: [
    q('ttu-res-1', 'research', 'The word “research” comes from a Middle French word meaning…', 'To go about seeking', ['To write carefully', 'To measure results', 'To teach again']),
    q('ttu-res-2', 'research', 'Where are the results of academic research usually shared?', 'Journals, books and conference proceedings', ['Private diaries', 'Government records', 'Newspaper commentary']),
    q('ttu-aims-1', 'aims', 'Which feature means research rests on observed evidence?', 'Empirical', ['Objective', 'Valid', 'Logical']),
    q('ttu-aims-2', 'aims', 'Reliability in research is about…', 'How consistent and stable the results are', ['How original the topic is', 'How long the study took', 'How many people read it']),
    q('ttu-aims-3', 'aims', 'Which of these describes bad research?', 'Biased and based on personal opinion', ['Systematic and objective', 'Based on data and evidence', 'Clear and purposeful']),
    q('ttu-types-1', 'types', 'Which type of research aims at an immediate, practical solution?', 'Applied research', ['Fundamental research', 'Descriptive research', 'Qualitative research']),
    q('ttu-types-2', 'types', 'Fundamental research is also called…', 'Pure or basic research', ['Applied research', 'Empirical research', 'Analytical research']),
    q('ttu-types-3', 'types', 'Quantitative research collects…', 'Numerical data', ['Opinions and experiences', 'Only past letters', 'Creative works']),
    q('ttu-src-1', 'sources', 'Which of these is a primary source?', 'A diary', ['A textbook', 'An encyclopedia', 'A biography']),
    q('ttu-src-2', 'sources', 'Secondary sources usually…', 'Comment on or interpret primary sources', ['Give first-hand accounts', 'Record raw survey answers', 'Are never published'])
  ]
};
