import { Video } from './models';

// =========================================================
// The ONLY place video facts live (same as React's data/videos.js).
// New in Angular: the array is TYPED as Video[], so every object
// must have the fields listed in models.ts.
//
// React kept the formatted description as JSX. Angular templates
// cannot live inside data, so formatted text is an HTML STRING
// shown with [innerHTML]. Angular SANITIZES it: <strong> stays,
// but a <script> or onerror=... would be removed (no XSS).
// =========================================================
export const initialVideos: Video[] = [
  {
    id: 'html-basics',
    title: 'HTML in 10 Minutes',
    channel: 'CodeCampus',
    views: '1.2M',
    age: '2 weeks ago',
    duration: '10:24',
    thumb: '/images/thumbs/html-basics.jpg',
    videoFile: '/videos/html-basics.mp4',
    youtubeId: 'Kog-Ood-T04',
    likes: 9800,
    category: 'Web Development',
    description: 'Learn the basics of HTML in just 10 minutes.',
    descriptionHtml:
      'Learn the <strong>basics of HTML</strong> in just 10 minutes. Perfect for <em>first-year</em> students ' +
      'and anyone preparing for placements. <mark>NEW:</mark> notes PDF added below.',
    bonusHtml:
      'Bonus examples from the video: water is H<sub>2</sub>O, area is m<sup>2</sup>, and a tag looks like ' +
      '&lt;p&gt;. Course fee: <del>&#8377;499</del> <ins>FREE</ins>.',
    notesFile: '/html-notes.pdf',
    chapters: [
      '00:00 Introduction',
      '01:30 What is HTML?',
      '03:10 Tags and attributes',
      '05:45 Links and images',
      '08:20 Lists, div and span',
    ],
    tags: ['html', 'webdevelopment', 'placements'],
    comments: [
      { user: 'Priya_ECE', age: '2 days ago', text: 'Finally understood div vs span. Thank you!' },
      { user: 'Ravi.codes', age: '5 days ago', text: 'Chapter 05:45 was the best part.' },
      { user: 'Anu K', age: '1 week ago', text: 'Please make a CSS video next.' },
    ],
  },
  {
    id: 'css-flexbox',
    title: 'CSS Flexbox Made Easy',
    channel: 'CodeCampus',
    views: '845K',
    age: '1 month ago',
    duration: '14:02',
    thumb: '/images/thumbs/css-flexbox.jpg',
    likes: 6100,
    category: 'Web Development',
    description: 'display:flex, justify-content, align-items and gap - explained with a real video grid.',
    chapters: ['00:00 Why flexbox?', '02:40 Main axis vs cross axis', '07:15 gap and wrap', '11:00 Building the RTube grid'],
    tags: ['css', 'flexbox', 'webdevelopment'],
    comments: [{ user: 'Anu K', age: '3 days ago', text: 'You made the CSS video! Thanks.' }],
  },
  {
    id: 'js-basics',
    title: 'JavaScript for Beginners',
    channel: 'CodeCampus',
    views: '2.1M',
    age: '3 months ago',
    duration: '22:45',
    thumb: '/images/thumbs/js-basics.jpg',
    likes: 15400,
    category: 'Web Development',
    description: 'Variables, data types, functions, arrays and the DOM - everything you need before Angular.',
    chapters: ['00:00 Setup', '04:10 Variables and types', '10:30 Functions', '16:20 Arrays and objects', '20:00 The DOM'],
    tags: ['javascript', 'beginners'],
    comments: [],
  },
  {
    id: 'infosys-interview',
    title: 'Cracking the Infosys Interview',
    channel: 'CodeCampus',
    views: '530K',
    age: '5 days ago',
    duration: '18:30',
    thumb: '/images/thumbs/infosys-interview.jpg',
    isNew: true,
    likes: 4200,
    category: 'Placement Preparation',
    description: 'Aptitude, coding round and HR round - what to expect and how to prepare.',
    chapters: ['00:00 The 3 rounds', '05:00 Aptitude tips', '11:40 Coding round', '16:10 HR round'],
    tags: ['placements', 'infosys', 'interview'],
    comments: [{ user: 'Kiran_MECH', age: '1 day ago', text: 'Got selected! This helped a lot.' }],
  },
  {
    id: 'git-github',
    title: 'Git & GitHub in 15 Minutes',
    channel: 'CodeCampus',
    views: '312K',
    age: '2 months ago',
    duration: '15:11',
    thumb: '/images/thumbs/git-github.jpg',
    likes: 2900,
    category: 'Tools (Git, VS Code)',
    description: 'init, add, commit, push - and how to put your RTube project on GitHub.',
    chapters: ['00:00 What is Git?', '03:30 First commit', '08:45 Pushing to GitHub', '12:30 Pull requests'],
    tags: ['git', 'github', 'tools'],
    comments: [],
  },
  {
    id: 'dsa-arrays',
    title: 'DSA: Arrays Explained',
    channel: 'CodeCampus',
    views: '678K',
    age: '3 weeks ago',
    duration: '12:08',
    thumb: '/images/thumbs/dsa-arrays.jpg',
    likes: 5300,
    category: 'Data Structures & Algorithms',
    description: 'Indexing, traversal and the two-pointer technique with interview examples.',
    chapters: ['00:00 Part 1: Basics', '06:20 Part 2: Two-pointer technique'],
    tags: ['dsa', 'arrays', 'placements'],
    comments: [],
  },
];

export const CATEGORIES = [
  'Web Development',
  'Data Structures & Algorithms',
  'Placement Preparation',
  'Tools (Git, VS Code)',
];

// Used when an uploaded video has no thumbnail of its own.
export const DEFAULT_THUMB = '/images/banner.jpg';
