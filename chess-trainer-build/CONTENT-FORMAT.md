# Content formats for the chess app

General: plain scripts, one top-level statement, no imports. Text is shown as plain text (HTML is escaped). Never use the character | inside a note. SAN must match chess.js 0.10.3 exactly (chess.js in the app folder): include + and #. FENs need all six fields. Beginner wording: explain each chess term the first time in a lesson, or link the idea to a word in the Basics page.

## lessons2.js (opening lessons)
    OPENINGS.push({id:'...', ...}, ...);
Same object shape as OPENINGS in data.js: id, name, side 'w'|'b', level, idea, main, plan[3], avoid, branches[{name, from, moves, demo?}].
- `from` = how many half-moves of the main line the branch reuses. The first branch move must differ from the main line at that point.
- ids: lowercase a-z, 0-9 and hyphen, unique against data.js and against: home lessons library puzzles calculate engine games play basics about course coach pos-*
- `level`: one of 'Start here', 'Next step', 'Know it' .
- optional `group`: heading in the lesson list. Without it: "Openings with White/Black".

## course.js (the course) - the course thread's own format, adopted
    const COURSE = [{id:'c-hanging', unit:'Tactics'|'Middlegame'|'Endgames', name, goal, steps:[...], remember:[strings], quiz:[...]}]
- step: {title, text, fen, arrows?:'e2e4 c4f7', line?:`move|note|arrows` per line, flip?:1}
- quiz move: {type:'move', fen, ask, hint, sol, accept?:{SAN:note}, wrong?:{SAN:reason}}. sol alternates learner move and reply.
- quiz choice: {type:'choice', ask, fen?, arrows?, options, answer:index, why}
- quiz square (optional extra): {type:'square', fen, ask, squares:['e5'], why}; any listed square is right
- ids start with 'c-' and stay fixed. Saved in chess-done as the id.
