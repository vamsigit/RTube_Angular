import { Article } from './models';

// Written lesson notes that go with the videos.
// Nobody typed "3 min read" here: the ReadTime DIRECTIVE counts the words
// on screen and calculates it (see directives/read-time.ts).
export const articles: Article[] = [
  {
    id: 'html-notes',
    title: 'HTML in 10 Minutes: the written notes',
    author: 'CodeCampus',
    published: '2026-11-30',
    videoId: 'html-basics',
    paragraphs: [
      'HTML stands for HyperText Markup Language. It is not a programming language: it does not calculate anything. It describes the structure of a page, telling the browser which part is a heading, which part is a paragraph and which part is a link.',
      'Every element is written with tags. An opening tag like <p> starts the element and a closing tag like </p> ends it. Some elements, such as <img> and <br>, have no content and no closing tag. Attributes add extra information to a tag: an image needs a src attribute that says where the picture file lives, and an alt attribute that describes the picture for screen readers and for search engines.',
      'Links are made with the anchor tag. The href attribute holds the address. A link can point to another website, to another page of your own site, or to an element on the same page using a hash, like #comments. In our RTube project the menu at the top of every page is a group of anchor tags inside a nav element.',
      'Lists come in two kinds. An ordered list, ol, numbers its items: perfect for steps and playlists. An unordered list, ul, uses bullets: perfect for tags and menus. Each item inside either list is an li element.',
      'Finally, div and span are boxes with no meaning of their own. A div is a block box: it starts on a new line and takes the full width. A span is an inline box: it sits inside a line of text. We use them to group things so that CSS can style them, for example the video-card div that wraps a thumbnail, a title and a views line.',
      'Practise by building a page about yourself: a heading with your name, a paragraph about your branch, a photo with an alt text, a list of your skills and a link to your GitHub profile. If you can build that page without looking at notes, you are ready for CSS.',
    ],
  },
  {
    id: 'flexbox-notes',
    title: 'Flexbox cheat sheet',
    author: 'CodeCampus',
    published: '2026-11-12',
    videoId: 'css-flexbox',
    paragraphs: [
      'Write display: flex on a parent and its children line up in a row. That single line replaces floats, inline-block tricks and most of the clearfix hacks that older tutorials teach.',
      'justify-content moves the children along the main axis (left to right in a row). align-items moves them along the cross axis (top to bottom in a row). Change flex-direction to column and the two axes swap.',
      'gap puts equal space between children without adding margins to the first or last one. flex-wrap: wrap lets children move to the next line when the row is full, which is exactly how a responsive video grid works.',
    ],
  },
  {
    id: 'interview-notes',
    title: 'Infosys interview: a one-page checklist',
    author: 'CodeCampus',
    published: '2026-12-16',
    videoId: 'infosys-interview',
    paragraphs: [
      'Aptitude round: practise percentages, ratios, time and work, and number series every day for two weeks. Speed matters more than difficulty, so use a timer.',
      'Coding round: be comfortable with arrays, strings and simple recursion in one language. Read the question twice, write the brute-force answer first, then improve it. Always test with an empty input and a single element.',
      'HR round: prepare a two-minute introduction, one project you can explain in depth (RTube is a good one: you built it three times, in HTML, React and Angular), and honest answers about relocation and shifts.',
      'On the day: carry printed copies of your resume, reach thirty minutes early and keep your college ID card with you.',
    ],
  },
];
