# VectorLab — AP Physics 1

**[Open the complete interactive study guide](https://alex-ur88.github.io/AP-Physics/)**

An independent, student-created study companion covering Units 1–8. Includes 43 topic lessons, 200 multiple-choice questions, 32 written-response prompts, interactive numerical models, worked examples, and investigations.

## Using the guide

Start with the course map, choose a unit, and work through the lessons and practice. Progress is stored only in your browser at this site address: it does not sync across devices or transfer from a local preview. Clearing browser data clears saved progress. No student account is needed.

Lessons and read-only practice remain available without JavaScript. Interactive models, grading, and progress tracking require JavaScript.

## Accuracy and feedback

The guide uses original instructional questions and self-check rubrics, not official exam items or College Board scoring guidelines. Curriculum alignment was checked September 8, 2026; see the [curriculum map](CURRICULUM_MAP.md). This is a supplemental study resource, not a replacement for a teacher, laboratory course, or official released practice.

Development and content revision were AI-assisted. Automated tests check calculations, structure, and quiz behavior, but do not establish independent educator review of every lesson or an accessibility certification.

[Report a correction or technical issue](https://github.com/alex-ur88/AP-Physics/issues). A GitHub account is required to file an issue. Include the unit/topic and a description of the problem; do not post personal student information.

AP® is a College Board trademark. This project is not affiliated with or endorsed by College Board.

## Technical stack

HTML, custom CSS, vanilla JavaScript, SVG visualizations, JSON content, and a custom Node.js static-site generator. There are no third-party npm dependencies, application backend, or live AI service.

- `content/unit-2.json` through `content/unit-8.json`: lesson and assessment content.
- `unit-1.html` and `questions.js`: Unit 1 source.
- `build.mjs`: shared templates and static-site generation.
- `app.js` and `course.js`: quizzes and saved progress.
- `models.js`, `lab-definitions.js`, `lab-render.js`, and `labs.js`: physics calculations, controls, rendering, and browser events.
- `styles.css`, `course.css`, and `topic-diagrams.js`: presentation and diagrams.

## Build and test

Use Node.js 18 or newer. No package installation is required.

```sh
npm test
python3 tests/html_structure.py
npm run serve
```

The local preview is at `http://127.0.0.1:4180/`. To rebuild after editing source files, run `npm run build`. Do not hand-edit `dist/` or the generated root entry pages.

## Publishing updates

GitHub Pages serves `main` from the repository root. `.nojekyll` publishes the generated static files without Jekyll processing. The root `index.html` is the course map; its links use `dist/` for the unit pages. Legacy quiz URLs forward to the new Unit 1 practice section.

After changing source files, run the tests and HTML check, then commit the source **and** generated `dist/`, `index.html`, `CURRICULUM_MAP.md`, and legacy redirect pages. Pushing to `main` triggers Pages publication.

## Original version

The earlier guide remains in `AP_Physics_1_Guide.md`, with its original `images/`. It is archival material, not the updated study resource. The previous website and quizzes are also recoverable from Git history, including commit `97c318f490e18183645cb961ea30e798869cbfcd`.

