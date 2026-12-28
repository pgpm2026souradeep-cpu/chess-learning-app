/* More guided opening lessons. Same shape as OPENINGS in data.js: each move is "move|why it is played|arrows". Load after data.js. */
OPENINGS.push(
{id:'vienna', name:'Vienna Game', side:'w', level:'Next step', group:'White: 1.e4',
 idea:'You bring out the queenside knight first, which leaves your f-pawn free to move. Then you push f4 and attack the centre from the side.',
 main:`e4|You take space in the centre and open lines for your queen and bishop.|
e5|Black takes an equal share.|
Nc3|You protect e4 before anyone attacks it. The f-pawn is not blocked by a knight on f3, and that is the point.|c3e4
Nf6|Black develops, which means bringing a piece off its starting square, and looks at e4.|f6e4
f4|The Vienna Gambit. A gambit offers a pawn to gain time or space. You attack e5 from the side.|f4e5
d5|Black's best answer is to hit back in the centre at once.|d5e4
fxe5|You take, and your pawn attacks the f6 knight.|e5f6
Nxe4|The knight takes your pawn and settles in the centre.|
Nf3|You develop and stop the black queen from giving a check on h4.|f3h4
Be7|Black prepares to castle.|
d4|You protect the e5 pawn and open a path for your c1 bishop.|d4e5
O-O|Black's king is safe.|
Bd3|You develop and attack the strong knight on e4.|d3e4
f5|Black supports the knight with a pawn.|f5e4
exf6|This is en passant. When a pawn moves two squares and lands beside yours, you may take it as if it had moved one square, but only on the very next move.|
Nxf6|Black takes back.|
O-O|You castle, and your rook stands on the f-file with no pawn of yours in front of it. The position is about equal.|f1f3`,
 plan:['Put the f3 knight on e5, where it is hard to chase away.','Bring the c1 bishop to g5 to press on the f6 knight.','Aim the d3 bishop and the queen at h7.'],
 avoid:'Do not forget the queen check on h4. Once your f-pawn has moved, the line from h4 to your king is open, so play Nf3 early.',
 branches:[
 {name:'Black takes the f4 pawn', from:5, moves:`exf4|Many beginners take. Black no longer has a pawn on e5.|
e5|You chase the knight at once.|e5f6
Ng8|The knight has no good square, so it goes all the way home. You have gained a lot of time.|
Nf3|You develop and stop a queen check on h4.|f3h4
d6|Black attacks your advanced pawn.|d6e5
d4|You support it and open the c1 bishop, which now looks at the f4 pawn.|c1f4 d4e5
dxe5|Black takes.|
Qe2|You line up your queen with the black king. The e5 pawn cannot take on d4 now, because that would open the file and put its own king in check. You will win a pawn back and have more pieces out.|e2e8`},
 {name:'Black plays 2...Nc6', from:3, moves:`Nc6|Black develops the other knight.|
Bc4|Your bishop aims at f7, which only the king protects.|c4f7
Nf6|Black develops.|
d3|You protect e4 and the bishop, and open the way for the c1 bishop.|d3e4 d3c4
Bc5|Black does the same as you.|
f4|You still have this push, because your knight is not on f3 yet.|f4e5
d6|Black protects e5.|d6e5
Nf3|You develop and put more pressure on e5. The game is about equal, with clear attacking chances on the f-file.|f3e5`}]},

{id:'four-knights', name:'Four Knights Game', side:'w', level:'Start here', group:'White: 1.e4',
 idea:'Both sides bring out both knights, then the bishops, then castle. It follows the basic opening rules exactly, so it is a good first opening.',
 main:`e4|You take the centre.|
e5|Black does too.|
Nf3|You develop and attack e5.|f3e5
Nc6|Black develops and defends.|c6e5
Nc3|You bring out the second knight and protect e4.|c3e4
Nf6|All four knights are out, which gives the opening its name.|f6e4
Bb5|The bishop attacks the knight that defends e5.|b5c6
Bb4|Black copies the idea.|b4c3
O-O|Your king is safe after five moves.|
O-O|So is Black's.|
d3|You protect e4 and open the way for your c1 bishop.|d3e4
d6|Black does the same.|d6e5
Bg5|You pin the f6 knight. A pin means that a piece cannot move without exposing something more valuable behind it, here the queen.|g5f6 g5d8
Bxc3|Black trades to stop your knight from jumping to d5, where it would attack the pinned knight again.|
bxc3|You take back towards the centre. You now have the two bishops.|
Qe7|Black starts to free the pinned knight.|
Re1|Your rook supports e4 so that you can push d4.|e1e4
Nd8|This knight is on its way to e6, where it would attack your g5 bishop.|d8e6 e6g5
d4|You take more of the centre. You have a small space advantage.|d4e5`,
 plan:['Keep the bishop pair if you can. Two bishops grow stronger as the position opens.','Hold the centre pawns on d4 and e4.','If Black chases the g5 bishop with ...h6, step back to h4 and keep the pin.'],
 avoid:'Do not copy or be copied without thinking. When the position is a mirror image, the side to move often has a check or a capture that breaks it.',
 branches:[
 {name:'Black forgets about e5', from:7, moves:`a6|Black asks your bishop to decide.|a6b5
Bxc6|You remove the defender of e5.|
dxc6|Black takes back.|
Nxe5|This works here because your e4 pawn is protected by the other knight.|c3e4
Nxe4|Black takes a pawn too.|
Nxe4|You take the knight.|
Qd4|The queen attacks both of your knights. This is a fork, one piece attacking two things.|d4e4 d4e5
O-O|You castle calmly. You cannot save both knights, but look at the e-file.|f1e1
Qxe5|Black wins the piece back, and the queen now stands in front of its own king.|
Re1|Your rook looks through your knight at the queen, with the king behind it. When the knight moves away, the rook attacks the queen. Black must be careful.|e1e5`},
 {name:'Why 4.Bc4 lets Black fork you', from:6, demo:1, moves:`Bc4|It looks natural, like the Italian Game, but here it allows a trick.|
Nxe4|Black gives up a knight for a moment.|
Nxe4|You take it.|
d5|The fork. One pawn attacks your bishop and your knight.|d5c4 d5e4
Bd3|You protect the knight.|d3e4
dxe4|Black takes the knight back.|
Bxe4|You recover the pawn, so material is level.|
Bd6|Black has an easy game, and your first-move advantage has gone. That is why you play 4.Bb5 instead.|`}]},

{id:'bishops-opening', name:'Bishop\'s Opening', side:'w', level:'Start here', group:'White: 1.e4',
 idea:'You play the bishop to c4 on move 2. It often leads to the calm Italian positions, but it avoids several defences that need study, such as the Petrov.',
 main:`e4|You take the centre.|
e5|Black does the same.|
Bc4|The bishop goes straight to its best diagonal and looks at f7.|c4f7
Nf6|Black attacks e4.|f6e4
d3|You protect e4 with a pawn. Nothing is loose, so there is little for Black to attack.|d3e4
c6|Black prepares to push ...d5 with a pawn ready to take back.|c6d5
Nf3|You develop and attack e5.|f3e5
d5|Black takes the centre and attacks your bishop.|d5c4 d5e4
Bb3|You step back. The bishop still presses on d5.|b3d5
Bd6|Black protects e5.|d6e5
Nc3|You add a third attacker to d5.|c3d5 e4d5
dxe4|Black ends the pressure by trading.|
Ng5|You do not take back at once. The knight attacks e4, and together with the bishop it also attacks f7.|g5e4 g5f7 b3f7
O-O|Black protects f7 with the rook.|f8f7
Ncxe4|Now you win the pawn back.|
Nxe4|Black trades knights.|
Nxe4|You take back with an active knight in the centre. You are slightly better and everything is simple.|e4d6`,
 plan:['Castle, then bring the queen to h5 or f3.','Use the e4 knight. It attacks the d6 bishop and can support an attack.','Place a rook on e1 to press on the e5 pawn.'],
 avoid:'Do not bring the queen to h5 on move 3 hoping for a quick checkmate. A prepared opponent defends easily and gains time by chasing your queen.',
 branches:[
 {name:'Black plays 3...Nc6', from:5, moves:`Nc6|Black develops. You now get an Italian Game by a different road.|
Nf3|You develop and attack e5.|f3e5
Bc5|Black brings out the bishop.|
c3|You take the d4 square away from Black's knight and prepare to push d4 later.|c3d4
d6|Black protects e5.|d6e5
O-O|You are castled with a sound position. Continue with the plans from the Italian Game lesson.|`},
 {name:'Black plays 3...Bc5', from:5, moves:`Bc5|Black mirrors your bishop.|c5f2
Nf3|You attack e5.|f3e5
d6|Black protects it.|d6e5
c3|You prepare d4.|c3d4
O-O|Black castles.|
O-O|You castle too.|
Nc6|Black develops the last knight.|
Re1|The rook supports e4, so d4 becomes possible.|e1e4
a6|Black gives the bishop an escape square on a7.|c5a7
Bb3|You step back early. If a knight comes to a5, the bishop can go to c2 and avoid a trade.|
Ba7|Black does the same.|
h3|You stop Black from pinning your f3 knight with a bishop on g4.|h3g4
h6|Black does the same.|
Nbd2|The knight is on its way to f1 and then g3. The position is about equal.|d2f1`}]},

{id:'kings-gambit', name:'King\'s Gambit', side:'w', level:'Know it', group:'White: 1.e4',
 idea:'You offer the f-pawn on move 2 to pull Black\'s pawn out of the centre and open the f-file. It is exciting, but the engine slightly prefers Black, and your own king is less safe.',
 main:`e4|You take the centre.|
e5|Black does too.|
f4|The gambit. You offer a pawn to remove the e5 pawn from the centre.|f4e5
exf4|Black accepts.|
Nf3|You develop and stop the queen check on h4. This is the move you must not forget.|f3h4
d5|A good modern defence. Black gives a pawn back to develop quickly.|d5e4
exd5|You take.|
Nf6|Black develops and attacks d5 instead of taking back with the queen.|f6d5
Bc4|You develop and protect the pawn.|c4d5
Nxd5|Black takes it anyway, because the queen supports the knight.|d8d5
O-O|You castle early. In this opening your king needs it.|
Be7|Black prepares to castle.|
Bxd5|You trade off the knight that was protecting the f4 pawn.|
Qxd5|Black takes back with the queen.|
Nc3|You develop and attack the queen, which gains time.|c3d5
Qd8|The queen goes home.|
d4|You take the centre and uncover your bishop's attack on f4.|c1f4
O-O|Black castles.|
Bxf4|You have won the pawn back, and all your pieces can move. The engine calls it level.|f4c7`,
 plan:['Use the half-open f-file for your rook.','Put the knight on e5 or d5.','Bring the queen to d2 or d3 and connect the rooks.'],
 avoid:'Do not play this opening if you dislike an open king. Every line starts with one question: can Black check me on h4?',
 branches:[
 {name:'Black declines with 2...Bc5', from:3, moves:`Bc5|Black ignores the pawn. The bishop looks at g1, so you cannot castle for now.|c5g1
Nf3|You develop. The pawn on e5 is still not free, as the next line shows.|
d6|Black protects e5.|d6e5
c3|You prepare d4 to close the bishop's diagonal.|c3d4
Nf6|Black attacks e4.|f6e4
d4|You build a big centre and attack the bishop.|d4c5
exd4|Black trades.|
cxd4|You take back with a pawn.|d4c5
Bb6|The bishop retreats.|
Nc3|You protect e4 and develop. You have the bigger centre.|c3e4`},
 {name:'The trap after 2...Bc5', from:3, demo:1, moves:`Bc5|It looks as if Black forgot the e5 pawn.|
fxe5|This is a serious mistake. It opens the line from h4 to your king.|
Qh4+|Check.|h4e1
Ke2|If you block with g3 instead, the queen takes on e4 with check and then takes your h1 rook.|
Qxe4#|Checkmate on move 4. Always look at h4 before you take on e5.|e4e2`}]},

{id:'scotch-gambit', name:'Scotch Gambit', side:'w', level:'Next step', group:'White: 1.e4',
 idea:'You open the centre with d4, but instead of taking the pawn back you develop your bishop first. You get fast development and a few good traps.',
 main:`e4|You take the centre.|
e5|Black does the same.|
Nf3|You attack e5.|f3e5
Nc6|Black defends.|c6e5
d4|You challenge the centre.|d4e5
exd4|Black takes.|
Bc4|You leave the pawn for now and aim at f7. This is the gambit.|c4f7
Nf6|Black develops and attacks e4.|f6e4
e5|You push the pawn forward and attack the knight.|e5f6
d5|The best reply. Black ignores the threat and attacks your bishop.|d5c4
Bb5|You save the bishop and pin the c6 knight to the king.|b5c6 b5e8
Ne4|The knight jumps to a strong square.|
Nxd4|You take the pawn back and attack c6 a second time.|d4c6 b5c6
Bd7|Black defends and breaks the pin.|d7c6
Bxc6|You trade, which damages Black's pawns.|
bxc6|Black now has two pawns on the c-file, called doubled pawns. They are harder to protect.|
O-O|You castle.|
Bc5|Black develops and attacks your knight.|c5d4
f3|You chase the strong knight away.|f3e4
Ng5|It moves back.|
Be3|You protect the d4 knight. The position is about equal, and you have a clear plan with the f-pawn.|e3d4`,
 plan:['Push f4 to chase the g5 knight again.','Play Nb3 or Nd2 to fight for the c5 square.','Do not let Black push ...c5 and ...d4 for free.'],
 avoid:'Do not forget the d4 pawn completely. If Black gets time to protect it and castle, you are simply a pawn down.',
 branches:[
 {name:'Black plays 4...Bc5', from:7, moves:`Bc5|Black protects the d4 pawn and develops.|c5d4
c3|You offer another pawn to open the centre.|c3d4
Nf6|The safest reply. Black attacks e4.|f6e4
cxd4|You take back and attack the bishop.|d4c5
Bb4+|Black saves it with a check.|b4e1
Bd2|You block.|
Bxd2+|Black trades.|
Nbxd2|You take back and develop, and the knight protects e4.|d2e4
d5|Black must strike back at once, or your centre becomes too strong.|d5e4 d5c4
exd5|You trade.|
Nxd5|Black takes back.|
O-O|The position is level. Your pieces are active, but your d4 pawn has no neighbours to protect it.|`},
 {name:'Black gets greedy on c3', from:7, moves:`Bc5|Black protects the pawn.|c5d4
c3|You offer another pawn.|c3d4
dxc3|Black takes it. This is the mistake.|
Bxf7+|You give up the bishop to pull the king out.|f7e8
Kxf7|Black has to accept or lose the pawn for nothing.|
Qd5+|Check, and the queen also attacks the bishop on c5. That is a fork.|d5f7 d5c5
Kf8|The king moves.|
Qxc5+|You win the piece back with check. Material is close to level, but the black king can no longer castle.|c5f8`}]},

{id:'evans', name:'Evans Gambit', side:'w', level:'Know it', group:'White: 1.e4',
 idea:'In the Italian Game you offer the b-pawn to pull Black\'s bishop away. That gives you time to play c3 and d4 with a strong centre.',
 main:`e4|You take the centre.|
e5|Black does too.|
Nf3|You attack e5.|f3e5
Nc6|Black defends.|c6e5
Bc4|The bishop looks at f7.|c4f7
Bc5|Black mirrors you.|c5f2
b4|The Evans Gambit. You offer a pawn to pull the bishop to b4.|b4c5
Bxb4|Black accepts.|
c3|You attack the bishop and prepare d4 with the same move. That is what the pawn paid for.|c3b4 c3d4
Ba5|The bishop steps back and still presses on c3.|a5c3
d4|You open the centre while Black is behind in development.|d4e5
exd4|Black takes a second pawn.|
O-O|You castle first. Your king is safe, and the open lines help you.|
Nge7|Black hurries to castle.|
cxd4|You take back and own the centre.|
d5|Black strikes back before you roll forward.|d5e4 d5c4
exd5|You take.|
Nxd5|Black takes back.|
Qb3|You attack the d5 knight twice and also look at b7. You are a pawn down, but your pieces are more active.|b3d5 c4d5 b3b7`,
 plan:['Play Ba3. The bishop stops Black from castling on the kingside.','Put a rook on e1 against the king.','Keep the queens on. You gave a pawn for an attack, not for an endgame.'],
 avoid:'Do not play slowly. If Black castles and finishes developing, the missing pawn is all that is left.',
 branches:[
 {name:'Black declines with 4...Bb6', from:7, moves:`Bb6|Black refuses the pawn.|
a4|You threaten a5, which would leave the bishop without a good square.|a4a5 a5b6
a6|Black gives the bishop a retreat on a7.|b6a7
Nc3|You develop. You have gained space on the queenside for free.|
Nf6|Black attacks e4.|f6e4
Nd5|You jump into the centre and attack the bishop and the f6 knight.|d5b6 d5f6`},
 {name:'Black plays 6...d6', from:11, moves:`d6|A solid defence. Black gives back a pawn to stay safe.|d6e5
Qb3|You attack f7 twice, with the queen and the bishop.|b3f7 c4f7
Qd7|Black protects it.|d7f7
dxe5|You take a pawn back.|
Bb6|Black moves the bishop to safety. The game is about level, and both sides have chances.|`}]},

{id:'danish', name:'Danish Gambit', side:'w', level:'Know it', group:'White: 1.e4',
 idea:'You give up two pawns so that both your bishops point at the black king by move 5. The engine slightly prefers Black, but a beginner has to find good moves to survive.',
 main:`e4|You take the centre.|
e5|Black does the same.|
d4|You open the centre at once.|d4e5
exd4|Black takes.|
c3|You offer a second pawn.|c3d4
dxc3|Black takes it.|
Bc4|You develop instead of taking back, and offer a third pawn.|c4f7
cxb2|Black takes again.|
Bxb2|Now you take. You are two pawns down, but look at your bishops: they aim at f7 and g7.|b2g7 c4f7
d5|The best defence. Black returns a pawn to open lines.|d5c4
Bxd5|You take with the bishop.|d5f7
Nf6|Black attacks the bishop.|f6d5
Bxf7+|You give up the bishop to pull the king away from the queen.|f7e8
Kxf7|Black has to take.|
Qxd8|Now the queen has no defender, so you take it.|
Bb4+|A clever reply. The bishop moves away with check, and now the h8 rook attacks your queen.|b4e1 h8d8
Qd2|You bring the queen back to block, because it is lost anyway.|
Bxd2+|Black takes it.|
Nxd2|You take back. Count the pieces: material is level.|
Re8|Black attacks the e4 pawn.|e8e4
Ngf3|You develop. The game is equal, and the exposed black king matters less now that the queens are gone.|`,
 plan:['Castle and put your rooks on the c-file and d-file, where you have no pawns in the way.','Use the b2 bishop. The long diagonal is its home.','Push your e-pawn and f-pawn. You have more pawns on that side.'],
 avoid:'Do not play this gambit if you get upset when you are material down. If your attack ends without a result, you are losing.',
 branches:[
 {name:'Black declines with 3...d5', from:5, moves:`d5|A solid choice. Black hits back instead of taking pawns.|d5e4
exd5|You take.|
Qxd5|Black takes back.|
cxd4|You take the pawn on d4, so material is level.|
Nc6|Black develops and attacks d4.|c6d4 d5d4
Nf3|You protect it.|f3d4
Bg4|Black pins your knight to the queen.|g4f3 g4d1
Be2|You break the pin.|
Nf6|Black develops.|
Nc3|You develop and attack the queen. You are slightly better.|c3d5`},
 {name:'Black takes one piece too many', from:9, moves:`Nf6|Black develops and attacks e4.|f6e4
e5|You chase the knight and leave the bishop open to ...d5.|e5f6
d5|Black attacks your bishop instead of moving the knight.|d5c4
exf6|You take the knight.|f6g7
dxc4|Black takes your bishop. This is the mistake. A check on b4 first was better.|
Qxd8+|You trade queens, and the black king loses the right to castle.|
Kxd8|Black takes back.|
fxg7|The pawn attacks the rook and the f8 bishop at the same time.|g7h8 g7f8
Bb4+|Black saves the bishop with check.|
Nc3|You block and develop. The b2 bishop protects the knight.|b2c3
Rg8|Black stops the pawn for the moment.|g8g7
O-O-O+|You castle on the queenside, and the rook lands on d1 with check. You are clearly better: the g7 pawn ties up the rook, and the black king is stuck in the centre.|d1d8`}]},

{id:'smith-morra', name:'Smith-Morra Gambit', side:'w', level:'Next step', group:'White: 1.e4',
 idea:'Against the Sicilian you give one pawn for open lines and quick development. The plan is the same almost every time, so there is less to learn than in the main Sicilian lines.',
 main:`e4|You take the centre.|
c5|The Sicilian Defence. Black controls d4 from the side.|c5d4
d4|You open the centre immediately.|d4c5
cxd4|Black takes.|
c3|The gambit. You offer a pawn so that your knight can come to c3 at once.|c3d4
dxc3|Black accepts.|
Nxc3|You are a pawn down, but you have a knight out and open lines for both bishops.|
Nc6|Black develops.|
Nf3|You develop too.|
d6|Black stops you from pushing e5 easily.|d6e5
Bc4|The bishop takes its usual attacking square.|c4f7
e6|Black blocks the bishop's view of f7.|e6d5
O-O|You castle.|
Nf6|Black develops.|
Qe2|You clear the d1 square for your rook.|f1d1
Be7|Black prepares to castle.|
Rd1|The rook faces the black queen down the d-file. Your e5 push is now a threat.|d1d8 e4e5
e5|Black stops the push with a pawn. The cost is a weak square on d5.|e5d4
Be3|You develop your last bishop.|
O-O|Black castles.|
Rac1|Every piece of yours is in play. Black has an extra pawn, and the engine calls the position about even.|c1c6`,
 plan:['Use d5 for a knight. No black pawn can chase it from there.','Keep the rooks on c1 and d1, the two open files.','Look for b4 and b5 to push the c6 knight away.'],
 avoid:'Do not trade pieces just because you can. Each trade makes the extra black pawn more important.',
 branches:[
 {name:'The e5 trap', from:11, moves:`Nf6|A natural move, and a careless one if Black does not know what comes next.|
e5|You attack the knight and offer another pawn.|e5f6
Nxe5|This loses. Black should retreat the knight or block with ...d5.|
Nxe5|You take the knight.|
dxe5|Black takes back, which opens the d-file.|d1d8
Bxf7+|You give the bishop to pull the king away from the queen.|f7e8
Kxf7|Black has to take.|
Qxd8|The queen has no defender now. You have won a queen for a bishop.|`},
 {name:'Black takes e5 with the pawn', from:11, moves:`Nf6|The same careless move.|
e5|You attack the knight.|e5f6
dxe5|Better than taking with the knight, but still difficult.|
Qxd8+|You trade queens.|
Nxd8|Black takes back with the knight. If the king takes, your knight goes to g5 and attacks f7.|f3g5
Nb5|You threaten a check on c7 that also attacks the a8 rook.|b5c7 c7a8
Rb8|Black moves the rook out of the fork.|
Nxe5|You win a pawn back.|
e6|Black opens the f8 bishop.|
Nc7+|Check, and the king has to move.|c7e8
Ke7|Black can no longer castle.|
Be3|You develop and attack the a7 pawn. You are clearly more active.|e3a7`},
 {name:'Black declines with 3...Nf6', from:5, moves:`Nf6|Black attacks e4 instead of taking.|f6e4
e5|You chase the knight.|e5f6
Nd5|It settles in the centre.|
Nf3|You develop and leave the d4 pawn for later.|f3d4
Nc6|Black develops.|
Bc4|You attack the knight.|c4d5
Nb6|It moves and attacks your bishop.|b6c4
Bb3|You step back to a safe diagonal. You will take on d4 next, and the game is about level.|c3d4`}]},

{id:'alapin', name:'Beat the Sicilian with 2.c3', side:'w', level:'Start here', group:'White: 1.e4',
 idea:'You prepare d4 with a pawn ready to take back. You avoid the long lines that Sicilian players study most, and you get a normal centre.',
 main:`e4|You take the centre.|
c5|The Sicilian Defence.|c5d4
c3|You prepare d4. If Black trades there, you take back with the c-pawn and keep two centre pawns.|c3d4
d5|Black hits e4 at once. The usual reply of chasing the queen with a knight on c3 is not possible, because your pawn is there.|d5e4
exd5|You take.|
Qxd5|Black takes back.|
d4|You get your centre pawn.|d4c5
Nf6|Black develops.|
Nf3|You develop too.|
e6|Black opens the f8 bishop.|
Bd3|Your bishop points at the kingside.|d3h7
Nc6|Black adds pressure on d4.|c6d4
O-O|You castle.|
Be7|Black prepares to castle.|
c4|You attack the queen and gain space.|c4d5
Qd8|The queen retreats.|
dxc5|You take, because Black has to spend another move to take back.|
Bxc5|Black has moved this bishop twice.|
Nc3|You develop your last knight. You are slightly ahead in development and a little better.|`,
 plan:['Move the queen to e2 and a rook to d1.','Play a3 and b4 to chase the c5 bishop.','Use your three queenside pawns against two. In an endgame that can make a passed pawn, one with no enemy pawn in its way.'],
 avoid:'Do not leave d4 without protection. Black\'s whole plan is to attack that pawn, so count attackers and defenders on every move.',
 branches:[
 {name:'Black plays 2...Nf6', from:3, moves:`Nf6|Black attacks e4, since your knight cannot use c3.|f6e4
e5|You push past and attack the knight.|e5f6
Nd5|The knight is safe in the centre.|
d4|You build your centre.|d4c5
cxd4|Black trades.|
Nf3|You develop first. The d4 pawn will not run away.|f3d4
Nc6|Black attacks e5.|c6e5
Bc4|You attack the knight.|c4d5
Nb6|It moves and attacks the bishop.|b6c4
Bb3|You keep the bishop on a good diagonal.|b3f7
d5|Black takes space.|
exd6|This is en passant: you take a pawn that has just passed yours by moving two squares.|
Qxd6|Black takes back.|
O-O|You castle, and you will take on d4 next. The game is close to equal and easy to play.|f3d4`},
 {name:'Black plays 2...Nc6', from:3, moves:`Nc6|A common reply.|c6d4
d4|You carry out the plan.|d4c5
cxd4|Black trades.|
cxd4|You have two pawns side by side in the centre.|
d5|Black has to challenge them.|d5e4
exd5|You take.|
Qxd5|The queen comes out and looks at d4.|d5d4
Nf3|You protect d4.|f3d4
Bg4|Black pins the defender.|g4f3
Nc3|Now that the c-pawn has gone, your knight can use c3 and attack the queen.|c3d5
Bxf3|Black removes the defender of d4.|
gxf3|You take back and keep the queens on for the moment.|
Qxd4|Black wins a pawn.|
Qxd4|You trade queens.|
Nxd4|Black takes back and is a pawn up.|
Nb5|You attack the knight and threaten a check on c7 that forks king and rook. Black cannot meet everything, so you win the pawn back.|b5d4 b5c7`}]},

{id:'closed-sicilian', name:'Closed Sicilian', side:'w', level:'Next step', group:'White: 1.e4',
 idea:'You do not open the centre. You put the bishop on g2, build slowly, and attack on the kingside with the f-pawn.',
 main:`e4|You take the centre.|
c5|The Sicilian Defence.|c5d4
Nc3|You protect e4 and make no hurry to play d4.|c3e4
Nc6|Black controls d4.|c6d4
g3|You prepare to put the bishop on g2. A bishop placed there is called a fianchetto.|f1g2
g6|Black does the same.|f8g7
Bg2|The bishop supports e4 and guards your future king.|g2e4
Bg7|Black's bishop controls the long diagonal.|g7d4
d3|You support e4 and open the c1 bishop.|d3e4
d6|Black mirrors you.|
Be3|You develop and look at c5.|e3c5
e6|Black keeps control of d5.|e6d5
Qd2|Queen and bishop stand on one line. You can offer a bishop trade on h6.|d2h6
Rb8|Black prepares to push the b-pawn.|b7b5
Nge2|The knight goes here so that the f-pawn stays free.|f2f4
Nd4|Black jumps into the hole on d4.|
O-O|You castle.|
Ne7|Black develops and will castle too. The position is about equal, with play on both sides of the board.|`,
 plan:['Push f4, and later f5 if it is supported.','Trade the dark-squared bishops with Bh6 to weaken Black\'s king.','Black will push the b-pawn. Do not panic; your attack is closer to the king.'],
 avoid:'Do not open the centre too early. Your pieces are placed for a slow attack, and an open centre helps Black.',
 branches:[
 {name:'Black plays ...Nf6 and ...e5', from:11, moves:`Nf6|Black develops normally.|
h3|You stop the knight from jumping to g4 to attack your bishop.|h3g4
O-O|Black castles.|
Nge2|You keep the f-pawn free.|
e5|Black takes space and controls d4.|e5d4
O-O|You castle.|
Nd4|Black uses the outpost.|
f4|Your main plan has started. The position is close to equal.|f4e5`},
 {name:'Black plays ...e6 and ...d5', from:3, moves:`e6|Black plans to hit the centre.|e6d5
g3|You prepare the bishop move.|f1g2
d5|Black strikes.|d5e4
exd5|You trade.|
exd5|Black takes back.|
d4|Here you do open the centre, because d5 becomes a target.|d4c5
cxd4|Black takes.|
Qxd4|Your queen sits well in the centre and attacks d5.|d4d5
Nf6|Black protects it.|f6d5
Bg5|You attack the defender.|g5f6
Be7|Black breaks the pin.|
Bb5+|You give a check, and Black has to block it.|b5e8
Nc6|The knight blocks and seems to attack your queen, but it is pinned to the king.|
Bxf6|You remove the defender of d5.|
Bxf6|Black takes back and attacks your queen.|f6d4
Qc5|The queen steps aside, attacks d5, and stops Black from castling because it covers f8. The game is about equal, and Black has the harder moves to find.|c5d5 c5f8`}]},

{id:'caro-exchange', name:'Beat the Caro-Kann: Exchange', side:'w', level:'Start here', group:'White: 1.e4',
 idea:'You trade on d5 and put your bishop on d3 before Black\'s bishop can use f5. The plan is easy to remember, and there are few traps.',
 main:`e4|You take the centre.|
c6|The Caro-Kann. Black prepares ...d5.|c6d5
d4|You build a full centre.|
d5|Black challenges it.|d5e4
exd5|You trade.|
cxd5|Black takes back.|
Bd3|The key move. It takes f5 away from Black's light-squared bishop.|d3f5
Nc6|Black attacks d4.|c6d4
c3|You protect it with a pawn.|c3d4
Nf6|Black develops.|
Bf4|Your second bishop comes out to an active square.|f4c7
Bg4|Black's bishop finds another square and attacks your queen.|g4d1
Qb3|You step away and attack b7, which the bishop left behind.|b3b7
Qd7|Black protects b7.|d7b7
Nd2|You develop towards f3.|d2f3
e6|Black opens the f8 bishop.|
Ngf3|You develop the other knight.|
Bxf3|Black trades the bishop for your knight.|
Nxf3|You take back.|
Bd6|Black offers another trade.|d6f4
Bxd6|You accept.|
Qxd6|Black takes back.|
O-O|You castle. You are slightly better, with an easy plan.|`,
 plan:['Put a rook on e1 and a knight on e5.','Play a4 to gain space on the queenside.','Point the queen and the d3 bishop at the black king after it castles.'],
 avoid:'Look before you take the pawn on b7. After Black castles, a rook can come to b8, chase your queen, and win your b2 pawn in return, so you gain nothing.',
 branches:[
 {name:'Black attacks the queen with ...Na5', from:13, moves:`Na5|Black goes for the queen instead of protecting b7.|a5b3
Qa4+|You move with check.|a4e8
Bd7|Black blocks and attacks the queen again.|d7a4
Qc2|The queen lines up with the d3 bishop towards h7.|c2h7
e6|Black opens the other bishop.|
Nf3|You develop.|
Qb6|Black looks at b2.|b6b2
a4|You stop Black's plan of trading bishops on b5. The a5 knight is stuck at the edge. You are a little better.|a4b5`},
 {name:'Black plays 4...Nf6', from:7, moves:`Nf6|Black develops this knight first.|
c3|You make the centre solid.|c3d4
Bg4|Black's bishop comes out with an attack on your queen.|g4d1
Qb3|The same answer. You attack b7.|b3b7
Qc7|Black protects it.|c7b7
h3|You ask the bishop to decide.|h3g4
Bh5|It steps back.|
Ne2|You develop here so that your next move can be Bf4, which attacks the queen.|c1f4 f4c7`}]},

{id:'french-advance', name:'Beat the French: Advance', side:'w', level:'Start here', group:'White: 1.e4',
 idea:'You push e5 and take space. Black\'s light-squared bishop stays shut in, and your job is to keep the d4 pawn safe.',
 main:`e4|You take the centre.|
e6|The French Defence.|e6d5
d4|You build.|
d5|Black challenges e4.|d5e4
e5|You push past. The black bishop on c8 is now stuck behind its own pawns.|
c5|Black attacks the base of your pawn chain.|c5d4
c3|You support d4.|c3d4
Nc6|A second attacker.|c6d4
Nf3|A second defender.|f3d4
Qb6|The queen stands behind the c5 pawn to add pressure on d4, and it also looks at b2.|b6b2
a3|A useful small move. You plan b4 to gain space and end the pressure on d4.|b2b4
c4|Black stops b4, because the pawn could now take en passant. But the pressure on d4 has eased.|c4b3
Nbd2|You develop and look at c4.|d2c4
Na5|Black covers the b3 square.|a5b3
Be2|You prepare to castle.|
Bd7|Black develops the difficult bishop.|
O-O|You castle.|
Ne7|Black develops.|
Rb1|You prepare to push the b-pawn after all. You have more space and are slightly better.|b1b2`,
 plan:['Move the f3 knight, then push f4 and later f5.','Attack on the kingside, where your e5 pawn gives you space.','Break Black\'s queenside chain with b3 or b4 when it is ready.'],
 avoid:'Do not give up d4 by accident. Before every move, count how many pieces attack it and how many protect it.',
 branches:[
 {name:'The queen trap on d4', from:10, moves:`Bd3|You develop and seem to forget the d4 pawn.|
cxd4|Black trades first.|
cxd4|You take back.|
Nxd4|Black takes the pawn. This is the mistake. Black needed ...Bd7 first.|
Nxd4|You trade knights.|
Qxd4|Black thinks that a pawn has been won.|
Bb5+|The bishop moves away with check and uncovers your queen on d1. Black must answer the check, and you take the queen.|b5e8 d1d4`},
 {name:'Black plays 6...Nh6', from:11, moves:`Nh6|The knight heads for f5 to attack d4 again.|h6f5 f5d4
b4|You gain space and give Black a choice.|b4c5
cxd4|Black trades.|
cxd4|You take back.|
Nf5|The knight arrives.|f5d4
Bb2|You protect d4 again.|b2d4
Bd7|Black develops.|
g4|You chase the knight away from d4.|g4f5
Nh6|It has to go back.|
Rg1|You protect the g4 pawn. You have more space on both sides.|g1g4`}]},

{id:'beat-scandinavian', name:'Beat the Scandinavian', side:'w', level:'Start here', group:'White: 1.e4',
 idea:'Black brings the queen out on move 2. You attack it with natural developing moves and get ahead for free.',
 main:`e4|You take the centre.|
d5|The Scandinavian. Black attacks e4 immediately.|d5e4
exd5|You take. It is the simplest and best answer.|
Qxd5|Black takes back, and the queen is out early.|
Nc3|You develop and attack the queen. That is a free move for you.|c3d5
Qa5|The most common square.|
d4|You take the centre and open the c1 bishop.|
Nf6|Black develops.|
Nf3|You develop too.|
c6|Black gives the queen a way back.|a5c7
Bc4|The bishop looks at f7.|c4f7
Bf5|Black brings the bishop out before closing the diagonal.|
Bd2|A quiet move with a hidden point. When your c3 knight moves away, the bishop attacks the queen.|d2a5
e6|Black opens the other bishop.|
Qe2|You prepare to castle on the queenside.|
Bb4|Black puts pressure on your knight.|b4c3
O-O-O|You castle long. Your rook is already on the d-file.|
Nbd7|Black develops.|
a3|You ask the bishop what it wants to do. You are slightly better.|a3b4`,
 plan:['Put a knight on e5 and support it with f4 or a rook.','Watch for a knight jump from c3 that opens your d2 bishop against the queen.','Push the g-pawn if Black castles on the kingside.'],
 avoid:'Do not chase the queen with every move. One attack with development is good; pawn moves that only chase it are not.',
 branches:[
 {name:'Black retreats with 3...Qd8', from:5, moves:`Qd8|The queen goes home. Black has used two moves for nothing.|
d4|You take the centre.|
Nf6|Black develops.|
Nf3|You develop.|
Bg4|Black pins your knight to the queen.|g4f3 g4d1
h3|You ask the bishop to decide.|h3g4
Bxf3|Black trades.|
Qxf3|You take back with the queen, which attacks b7.|f3b7
c6|Black protects it.|c6b7
Be3|You support d4 and develop. You are clearly ahead, with the two bishops as well.|e3d4`},
 {name:'Black checks with 3...Qe5+', from:5, moves:`Qe5+|A check that beginners like.|e5e1
Be2|You block with a developing move.|
c6|Black gives the queen a square.|
Nf3|You develop and attack the queen again.|f3e5
Qc7|The queen moves for the third time.|
d4|You take the centre.|
Bf5|Black develops a piece at last.|
O-O|You are castled, and Black has barely started. You have a clear advantage.|`},
 {name:'Black plays 2...Nf6', from:3, moves:`Nf6|Black wants to take back with the knight instead of the queen.|f6d5
d4|You do not try to keep the pawn. You develop.|
Nxd5|Black takes back.|
Nf3|You develop.|
g6|Black prepares a fianchetto, which means a bishop on g7.|f8g7
c4|You gain space and attack the knight.|c4d5
Nb6|It moves to the side.|
Nc3|You develop.|
Bg7|The bishop looks at d4.|g7d4
h3|You stop ...Bg4, which would attack a defender of d4.|h3g4
O-O|Black castles.|
Be3|You support d4. You have the bigger centre and a comfortable game.|e3d4`}]},

{id:'beat-pirc', name:'Beat the Pirc and Modern', side:'w', level:'Next step', group:'White: 1.e4',
 idea:'When Black puts a bishop on g7 and waits, use one simple attack: bishop to e3, queen to d2, castle long, and push the h-pawn.',
 main:`e4|You take the centre.|
d6|The Pirc Defence. Black lets you build.|
d4|You accept the offer and take the whole centre.|
Nf6|Black attacks e4.|f6e4
Nc3|You protect it.|c3e4
g6|Black prepares a bishop on g7.|f8g7
Be3|The first piece of the plan.|
Bg7|Black finishes the fianchetto, the name for a bishop on g7 or b7.|g7d4
Qd2|Queen and bishop line up towards h6, so you can trade the g7 bishop.|d2h6
O-O|Black castles into the side where you will attack.|
O-O-O|You castle on the other side, so your kingside pawns are free to run.|
c6|Black prepares a queenside attack.|c6b5
f3|You make e4 solid and stop a knight jump to g4.|f3g4 f3e4
b5|Black starts.|b5b4
h4|Your attack starts too. The plan is h5 to open the h-file.|h4h5
h5|Black blocks the pawn.|
Bh6|You offer to trade the bishop that protects the king. You are clearly better.|h6g7`,
 plan:['Trade the g7 bishop with Bh6.','Open the h-file, if needed with g4.','Move your king to b1 when you have a quiet moment.'],
 avoid:'Do not waste time on the queenside. With kings on opposite sides, the faster attack usually wins, and defending moves should be few.',
 branches:[
 {name:'Black jumps to g4 too early', from:9, moves:`Ng4|Black wants to trade your e3 bishop.|g4e3
Bg5|You step away and keep the bishop.|
h6|Black chases it.|h6g5
Bh4|You keep looking at e7.|h4e7
g5|Black chases again, which weakens the kingside.|g5h4
Bg3|Your bishop is safe. Black has pushed the pawns that a king would need, so you are clearly better.|`},
 {name:'Against the Modern, 1...g6', from:1, moves:`g6|Black plays the bishop first and keeps the knight at home.|f8g7
d4|You take the centre.|
Bg7|The bishop looks at d4.|g7d4
Nc3|You develop.|
d6|Black controls e5.|d6e5
Be3|The same plan works.|
a6|Black prepares ...b5.|
Qd2|You line up towards h6.|d2h6
b5|Black gains space.|b5b4
f3|You make e4 solid.|f3e4
Bb7|Black develops the other bishop.|b7e4
h4|You start the attack. You are clearly better, with a big centre.|h4h5`}]},

{id:'beat-philidor', name:'Beat the Philidor', side:'w', level:'Start here', group:'White: 1.e4',
 idea:'Black protects e5 with the d-pawn, which shuts in the f8 bishop. You open the centre with d4 and enjoy more space. There are also two famous traps here.',
 main:`e4|You take the centre.|
e5|Black does too.|
Nf3|You attack e5.|f3e5
d6|The Philidor Defence. It protects the pawn, but it blocks the f8 bishop.|d6e5
d4|You attack e5 again before Black is ready.|d4e5 f3e5
exd4|Black gives up the centre.|
Nxd4|Your knight is strong in the middle.|
Nf6|Black attacks e4.|f6e4
Nc3|You protect it.|c3e4
Be7|Black prepares to castle.|
Bf4|You develop. The d2 square is free for your queen.|
O-O|Black castles.|
Qd2|You prepare to castle long.|
Nc6|Black attacks your knight.|c6d4
O-O-O|Your king is safe and your rook joins the d-file.|
Nxd4|Black trades.|
Qxd4|You take back with the queen in the centre.|
Be6|Black develops the last piece. You have more space and are better.|`,
 plan:['Push the kingside pawns with f3 and g4.','Put a knight on d5.','Press on the d6 pawn with the rook and queen.'],
 avoid:'Do not let Black finish developing for free. Your advantage here is space and time, so play with threats.',
 branches:[
 {name:'Black pins with 3...Bg4', from:5, moves:`Bg4|Black pins your knight, but this is a mistake here.|g4f3
dxe5|You take the pawn.|
Bxf3|Black has to trade, or simply stay a pawn down.|
Qxf3|You take back with the queen.|
dxe5|Black recovers the pawn.|
Bc4|You develop and threaten checkmate on f7.|f3f7 c4f7
Nf6|Black blocks.|
Qb3|You attack f7 again and b7 at the same time.|b3f7 b3b7
Qe7|Black protects f7 and can meet Qxb7 with a queen check on b4.|e7f7 e7b4
Nc3|You develop first. Taking on b7 is also good for you, but it lets Black trade queens.|
c6|Black protects b7 with the queen.|e7b7
Bg5|You pin the knight. Almost all your pieces are out, and Black is stuck. Paul Morphy reached this position in his well-known Opera Game of 1858.|g5f6`},
 {name:'Legal\'s Mate', from:4, moves:`Bc4|You aim at f7.|c4f7
Bg4|Black pins your knight to the queen.|g4f3
Nc3|You develop another attacker.|
g6|A wasted move. It lets you ignore the pin.|
Nxe5|You move the pinned knight and offer your queen.|
Bxd1|Black takes the queen and loses at once. Taking the knight was better, but then you win the g4 bishop.|
Bxf7+|Check. The king has one square.|f7e8
Ke7|Forced.|
Nd5#|Checkmate with three small pieces.|d5e7`},
 {name:'When Legal\'s Mate does not work', from:4, moves:`Bc4|You aim at f7.|c4f7
Bg4|Black pins the knight.|g4f3
Nc3|You develop.|
Nc6|Now a knight guards e5. If you play Nxe5 at once, the c6 knight takes back and also protects the g4 bishop, so you lose a piece.|c6e5
h3|First you ask the bishop to move.|h3g4
Bh5|This is the mistake. Once your knight leaves f3, your queen will attack h5, and nothing protects the bishop there.|
Nxe5|Now it works. If Black takes your queen, Bxf7+ and then Nd5 is Legal's Mate.|
Nxe5|Black takes the knight.|
Qxh5|You take the bishop.|
Nxc4|Black takes your bishop too.|
Qb5+|The queen gives check and attacks the c4 knight. You win it back and stay a pawn ahead.|b5e8 b5c4`}]},

{id:'beat-petrov', name:'Beat the Petrov', side:'w', level:'Next step', group:'White: 1.e4',
 idea:'Black copies you and attacks e4 instead of defending e5. You take, step back, and get a small lead. You also learn the trap that catches many copycats.',
 main:`e4|You take the centre.|
e5|Black does the same.|
Nf3|You attack e5.|f3e5
Nf6|The Petrov Defence. Black attacks e4 in return.|f6e4
Nxe5|You take the pawn.|
d6|The correct move. Black chases the knight before taking on e4.|d6e5
Nf3|You step back.|
Nxe4|Now Black takes, and material is level.|
d4|You take the centre.|
d5|Black supports the knight.|d5e4
Bd3|You develop and attack it.|d3e4
Bd6|Black develops.|
O-O|You castle.|
O-O|Black castles.|
c4|You attack the pawn that holds the knight in place.|c4d5
c6|Black supports it.|c6d5
Re1|You add another attacker to e4.|e1e4 d3e4
Bf5|Black protects the knight.|f5e4
Qb3|You press on d5 and b7 at once. You are slightly better.|b3d5 b3b7`,
 plan:['Bring the b1 knight to c3 to attack the centre again.','Trade on d5 when it leaves Black with a weak pawn.','Use the open e-file for your rooks.'],
 avoid:'Do not play 4.Nxf7 unless you have studied it. It gives a knight for two pawns, and the engine prefers Black.',
 branches:[
 {name:'The copycat trap', from:5, moves:`Nxe4|Black copies you. This is the mistake.|
Qe2|You attack the knight.|e2e4
Nf6|The knight runs away, which uncovers your queen's line to the king.|e2e8
Nc6+|Your knight moves away and the queen gives check. This is a discovered check. The knight attacks the black queen, and Black has no time to save it.|e2e8 c6d8`},
 {name:'Black answers with 4...Qe7', from:5, moves:`Nxe4|The same mistake.|
Qe2|You attack the knight.|e2e4
Qe7|A better try. Black attacks your knight in return.|e7e5
Qxe4|You take the knight.|
d6|Black attacks your knight. If the knight moves away, Black takes your queen.|d6e5
d4|You protect it.|d4e5
dxe5|Black takes.|
dxe5|You take back and are a pawn ahead.|
Nc6|Black attacks e5 twice.|c6e5 e7e5
Nc3|You develop and let the pawn go to gain time.|
Qxe5|Black takes it.|
Qxe5+|You trade queens.|
Nxe5|Black takes back.|
Nb5|You threaten a check on c7 that forks the king and the rook. You are better.|b5c7 c7a8`}]},

{id:'colle', name:'Colle System', side:'w', level:'Start here', group:'White: 1.d4 and others',
 idea:'A simple setup: pawns on d4, e3 and c3, bishop on d3, castle, and then push e4. You can play the same moves in most games.',
 main:`d4|You take the centre. Your queen already protects the pawn.|d1d4
d5|Black takes an equal share.|
Nf3|You develop and control e5.|f3e5
Nf6|Black develops.|
e3|You open the f1 bishop. The c1 bishop is shut in for now, and the later push e4 will free it.|
e6|Black does the same.|
Bd3|The bishop aims at h7 and supports e4.|d3h7 d3e4
c5|Black attacks d4.|c5d4
c3|You support it, so you can take back with a pawn.|c3d4
Nc6|More pressure on d4.|c6d4
Nbd2|The knight supports the coming push to e4.|d2e4
Bd6|Black develops.|
O-O|You castle.|
O-O|Black castles.|
dxc5|You trade first, so that e4 does not leave you with a weak pawn on d4.|
Bxc5|Black takes back.|
e4|The move you prepared. You fight for the centre, and the c1 bishop can come out once the d2 knight moves.|e4d5 e4e5
Qc7|Black covers e5.|c7e5
Qe2|You support the pawn.|e2e4
Bd6|Black watches e5 again.|d6e5
Re1|Your rook backs up the queen and the e-pawn. You are slightly better.|`,
 plan:['Push e5 when it attacks the f6 knight.','Aim the d3 bishop and the queen at h7.','Bring the d2 knight to f1 and then g3.'],
 avoid:'Do not play e4 before your pieces support it. Count first: the bishop, the d2 knight and the queen or rook should all help.',
 branches:[
 {name:'Black brings the bishop to f5', from:5, moves:`Bf5|Black develops the bishop outside the pawns. It also covers d3, where your own bishop wanted to go.|f5d3
c4|Change the plan. The bishop has left the queenside, so you attack there.|c4d5
e6|Black supports d5.|e6d5
Qb3|You attack b7.|b3b7
Qc8|Black protects it.|c8b7
Nc3|You develop and press on d5.|c3d5
c6|Black supports d5 again.|c6d5
Nh4|You go after the f5 bishop. You are slightly better.|h4f5`},
 {name:'Black plays ...Nbd7', from:7, moves:`Nbd7|A quieter choice.|
O-O|You castle.|
Be7|Black prepares to castle.|
Nbd2|You support e4.|d2e4
O-O|Black castles.|
e4|You get your push without a fight.|e4d5
dxe4|Black trades.|
Nxe4|You take back.|
Nxe4|Black trades again.|
Bxe4|Your bishop is active, and your d4 pawn gives you more space. The game is about equal.|e4b7`}]},

{id:'catalan', name:'Catalan Opening', side:'w', level:'Know it', group:'White: 1.d4 and others',
 idea:'You combine d4 and c4 with a bishop on g2. That bishop presses on d5 and b7 for the whole game.',
 main:`d4|You take the centre.|
Nf6|Black stops you from playing e4.|f6e4
c4|You take more space and control d5.|c4d5
e6|Black prepares ...d5.|e6d5
g3|You make room for the bishop on g2. This is called a fianchetto.|f1g2
d5|Black takes the centre.|d5c4
Bg2|The bishop looks down the long diagonal.|g2d5 g2b7
Be7|Black prepares to castle.|
Nf3|You develop.|
O-O|Black castles.|
O-O|You castle. The c4 pawn is not protected, but Black cannot keep it easily.|
dxc4|Black takes it.|
Qc2|You attack the pawn. There is no hurry.|c2c4
a6|Black wants to protect it with ...b5.|a6b5
a4|You stop that.|a4b5
Bd7|Black wants to place the bishop on the long diagonal.|d7c6
Qxc4|You win the pawn back.|
Bc6|The bishop faces yours.|c6g2
Bg5|You develop with pressure on the f6 knight. You are slightly better.|g5f6`,
 plan:['Keep the g2 bishop. It is your best piece.','Put rooks on c1 and d1.','Aim for the push e4 when it is supported.'],
 avoid:'Do not rush to protect the c4 pawn on move 5 or 6. Development comes first, and the pawn usually comes back.',
 branches:[
 {name:'Black protects the pawn with ...b5', from:13, moves:`b5|Black tries to keep the pawn and forgets the long diagonal.|b5c4
a4|You attack the support.|a4b5
c6|Black supports it again. This is the mistake.|c6b5
axb5|You trade.|
cxb5|The c-pawn has left c6, so nothing blocks your g2 bishop except your own knight.|
Ng5|The knight moves and makes two threats: Bxa8 wins the rook, and Qxh7 is checkmate if the f6 knight ever leaves.|g2a8 g5h7 c2h7
Nc6|Black blocks the diagonal with a piece.|
Bxc6|You take it. You are a knight ahead for one pawn, and the a8 rook is still attacked.|c6a8`},
 {name:'Black checks on b4', from:5, moves:`Bb4+|A common check.|b4e1
Bd2|You block and offer a trade.|d2b4
Be7|Black steps back. Your d2 bishop is not on its best square, and that was the idea.|
Bg2|You continue as normal.|
d5|Black takes the centre.|
Nf3|You develop.|
O-O|Black castles.|
O-O|You castle.|
c6|Black makes a solid wall.|c6d5
Qc2|You protect c4 and prepare e4. The game is close to equal.|c2c4 c2e4`},
 {name:'Black builds a wall with ...c6', from:11, moves:`c6|Black protects d5 again instead of taking on c4.|c6d5
Qc2|You protect c4.|c2c4
b6|Black prepares to develop the c8 bishop.|c8b7
Rd1|The rook supports the centre.|d1d4
Bb7|Black develops.|
Nc3|You develop your last knight.|c3d5
Nbd7|Black develops too.|
b3|You make c4 solid. You have more space, and you will push e4 next.|b3c4`}]},

{id:'jobava-london', name:'Jobava London', side:'w', level:'Next step', group:'White: 1.d4 and others',
 idea:'A sharper cousin of the London. The knight goes to c3 and often jumps to b5, where it attacks c7 together with the f4 bishop.',
 main:`d4|You take the centre.|
d5|Black does too.|
Nc3|The knight comes out in front of the c-pawn, on purpose. It eyes b5 and e4.|c3b5
Nf6|Black develops.|
Bf4|The bishop looks at c7.|f4c7
e6|A natural move, but the c8 bishop is now shut in.|
Nb5|You attack c7 with two pieces. The threat is to take there with check.|b5c7 f4c7
Na6|The knight protects c7 but sits on the edge.|a6c7
e3|You support d4 and open the f1 bishop.|
c6|Black chases the knight.|c6b5
Nc3|You go back. The a6 knight is now badly placed.|
Bd6|Black offers a trade.|d6f4
Bxd6|You accept.|
Qxd6|Black takes back.|
Nf3|You develop.|
O-O|Black castles.|
Bd3|You point at h7 and get ready to castle. The game is about equal, with easy moves for you.|d3h7`,
 plan:['Castle, then put the f3 knight on e5.','Push e4 when it is supported by the c3 knight and d3 bishop.','Look for Nb5 whenever c7 is weak.'],
 avoid:'Do not expect the Nb5 trick to win every time. If Black has played ...a6, that square is gone, so play a normal London.',
 branches:[
 {name:'Black allows the c7 attack', from:5, moves:`Nc6|A natural square, but the knight now blocks the c-pawn, so Black cannot chase you with ...c6.|
Nb5|You attack c7 twice, and no black piece protects it except the queen.|b5c7 f4c7
e5|Black tries to distract your bishop.|e5f4
dxe5|You take.|
Ne4|Black hopes for counterplay.|
Qxd5|You win another pawn and attack the e4 knight. You are winning.|d5e4 d5d8`},
 {name:'Black takes the b5 square away', from:5, moves:`a6|The careful move. No knight comes to b5 now.|a6b5
e3|You carry on as in a normal London.|e3d4
e6|Black opens the f8 bishop.|
Nf3|You develop.|
Bd6|Black offers a trade.|d6f4
Bg3|You keep the tension.|
O-O|Black castles.|
Bd3|You are ready to castle, and the game is equal.|d3h7`},
 {name:'Black strikes with 3...c5', from:5, moves:`c5|Black attacks d4 at once.|c5d4
e3|You support it.|e3d4
cxd4|Black trades.|
exd4|You take back.|
a6|Black covers b5.|a6b5
Bd3|You develop and control f5.|d3f5
Nc6|Black attacks d4.|c6d4
Nge2|You protect d4. If Black plays ...Bg4, you can answer with f3.|e2d4
e6|Black finishes the pawn setup.|
O-O|You castle. The position is equal.|`}]},

{id:'english', name:'English Opening', side:'w', level:'Know it', group:'White: 1.d4 and others',
 idea:'You start with the c-pawn and control d5 from the side. The game is often a Sicilian with colours reversed, and you have an extra move.',
 main:`c4|You control d5 without putting a pawn in the middle yet.|c4d5
e5|Black takes the centre.|
Nc3|You develop and control d5 again.|c3d5
Nf6|Black develops.|f6d5
g3|You prepare the bishop for the long diagonal. This is called a fianchetto.|f1g2
d5|Black opens the centre.|d5c4
cxd5|You trade a side pawn for a centre pawn.|
Nxd5|Black takes back.|
Bg2|The bishop attacks the knight.|g2d5
Nb6|The knight steps away.|
Nf3|You attack e5.|f3e5
Nc6|Black protects it.|c6e5
O-O|You castle.|
Be7|Black develops.|
d3|You open the c1 bishop and keep control of e4.|d3e4
O-O|Black castles.|
a3|You prepare b4.|a3b4
Be6|Black develops.|
b4|You gain space on the queenside. The g2 bishop will support that side when the f3 knight moves. The game is about equal.|b4b5`,
 plan:['Push b5 to chase the c6 knight, which protects e5.','Use the half-open c-file for a rook.','Put the c1 bishop on b2 to attack e5.'],
 avoid:'Do not forget the centre. If you only make side moves, Black will push pawns through the middle.',
 branches:[
 {name:'Black plays 3...Bb4', from:5, moves:`Bb4|Black plans to trade your knight.|b4c3
Bg2|You develop.|
O-O|Black castles.|
Nd5|The knight jumps away and attacks the bishop.|d5b4 d5f6
Bc5|The bishop steps back.|
e3|You take away the d4 square and open your e2 square for the other knight.|e3d4
c6|Black chases the knight.|c6d5
Nxf6+|You trade with check. Black should take back with the queen. The game is equal.|f6g8`},
 {name:'Black copies with 1...c5', from:1, moves:`c5|A symmetrical game.|
Nf3|You develop.|
Nf6|Black does too.|
Nc3|You control d5.|c3d5
Nc6|Black mirrors you.|
g3|You prepare the bishop.|f1g2
d5|Black breaks the symmetry.|d5c4
cxd5|You trade.|
Nxd5|Black takes back.|
Bg2|Your c3 knight attacks d5, and this bishop will join in when the f3 knight moves.|c3d5
Nc7|Black avoids trades.|
O-O|You castle.|
e5|Black takes space.|e5d4
d3|You keep the position flexible. It is about equal.|d3e4`}]},

{id:'kings-indian-attack', name:'King\'s Indian Attack', side:'w', level:'Next step', group:'White: 1.d4 and others',
 idea:'One setup against almost everything: knight f3, bishop g2, castle, pawn d3, knight d2, then push e4. The middlegame plan is an attack on the kingside.',
 main:`Nf3|You develop and wait to see what Black does.|f3e5
d5|Black takes the centre.|
g3|You prepare the bishop.|f1g2
Nf6|Black develops.|
Bg2|A bishop on g2 is called a fianchetto. It protects your king and controls the long diagonal.|g2d5
e6|Black builds a solid centre.|
O-O|You castle on move 4.|
Be7|Black prepares to castle.|
d3|You support the coming e4.|d3e4
O-O|Black castles.|
Nbd2|Another supporter of e4.|d2e4
c5|Black gains space.|c5d4
e4|The key push.|e4d5
Nc6|Black develops.|
Re1|The rook stands behind the e-pawn.|e1e4
b5|Black starts to attack on the queenside.|b5b4
e5|You gain space and chase the best defender of the black king.|e5f6
Nd7|The knight moves away.|
Nf1|Your knight begins a trip towards the kingside.|f1e3
a5|Black continues on the other side.|a5a4
h4|You gain space for the attack. The engine calls it even, but your plan is simple to follow.|h4h5`,
 plan:['Place the c1 bishop on f4 and the f1 knight on h2 or e3.','Push h5 and h6 to weaken Black\'s king.','Keep the e5 pawn protected. Your whole attack depends on it.'],
 avoid:'Do not open the queenside, where Black is stronger. Answer threats there briefly, then return to your attack.',
 branches:[
 {name:'Black trades on e4', from:13, moves:`dxe4|Black opens the centre.|
dxe4|You take back.|
Nc6|Black develops.|
e5|You push and chase the knight.|e5f6
Nd5|It goes to the centre.|
Qe2|You support e5 and free the d1 square. You are slightly better.|e2e5`},
 {name:'Black plays 1...c5 and ...e5', from:1, moves:`c5|Black heads for a Sicilian setup.|
g3|You keep to your plan.|f1g2
Nc6|Black develops.|
Bg2|You develop.|
g6|Black mirrors you.|f8g7
O-O|You castle.|
Bg7|Black's bishop is on the long diagonal too.|
d3|You prepare e4.|d3e4
e5|Black takes space.|e5d4
e4|You stop Black from pushing further in the centre.|e4d5
Nge7|Black prepares to castle.|
Nc3|Here the knight belongs on c3, because the d5 square is weak.|c3d5
O-O|Black castles.|
Nd2|The knight is going to c4, from where it looks at d6 and e5. The game is equal.|d2c4`}]},

{id:'beat-englund', name:'Beat the Englund Gambit', side:'w', level:'Start here', group:'White: 1.d4 and others',
 idea:'After 1.d4 some opponents play 1...e5 and hope for a quick trap. The gambit is unsound, but you must know one move. Learn it and you are winning.',
 main:`d4|You take the centre.|
e5|The Englund Gambit. Black offers a pawn for tricks.|e5d4
dxe5|Take it.|
Nc6|Black attacks the pawn.|c6e5
Nf3|You protect it.|f3e5
Qe7|A second attacker. It also prepares a check on b4.|e7e5 e7b4
Bf4|You protect the pawn again.|f4e5
Qb4+|The queen attacks your king, the f4 bishop and the b2 pawn.|b4e1 b4f4 b4b2
Bd2|You block the check and save the bishop.|
Qxb2|Black takes the pawn and threatens your a1 rook.|b2a1
Nc3|The move to remember. It protects the rook, because your queen now sees a1. Do not play Bc3.|d1a1
Bb4|Black adds pressure on c3.|b4c3
Rb1|You attack the queen.|b1b2
Qa3|It has few squares.|
Nd5|Your knight jumps forward, attacks b4 and threatens a check on c7.|d5b4 d5c7
Bxd2+|Black trades with check.|
Qxd2|You take back.|
Qxa2|Black grabs a pawn.|
Rd1|You move the rook away from the queen's attack. The threat on c7 remains, and most of Black's pieces are still at home. You are winning.|d5c7 c7a8`,
 plan:['Take on c7 with check when you can. It forks the king and the a8 rook.','Push e4 and bring the f1 bishop out.','Black\'s queen has used many moves. Open lines before the other pieces come out.'],
 avoid:'Do not play 6.Bc3. It looks natural, but it loses to a pin. The second line shows how.',
 branches:[
 {name:'The trap you must not fall into', from:10, demo:1, moves:`Bc3|It blocks the queen's attack on a1 and attacks the queen. It is also a losing mistake.|c3b2
Bb4|Your bishop is pinned to your king and cannot take the queen.|b4c3 b4e1
Qd2|You try to protect the bishop.|d2c3
Bxc3|Black takes it.|c3d2
Qxc3|If you take back with the queen, something worse happens.|
Qc1#|Checkmate along the first row. Play 6.Nc3 and none of this happens.|c1e1`},
 {name:'Black plays 2...d6', from:3, moves:`d6|A different version. Black wants quick development.|d6e5
exd6|You take again.|
Bxd6|Black has a bishop out and you have an extra pawn.|
Nf3|You develop.|
Nf6|So does Black.|
Bg5|You pin the knight to the queen.|g5f6 g5d8
h6|Black chases the bishop.|h6g5
Bh4|You keep the pin. You are a pawn up with a safe position.|h4d8`}]},

{id:'scandinavian', name:'Scandinavian Defence', side:'b', level:'Start here', group:'Black against 1.e4',
 idea:'You attack e4 on move 1, so White cannot choose many different systems. You lose a little time with the queen, but your setup is almost always the same.',
 main:`e4|White takes the centre.|
d5|You challenge it at once.|d5e4
exd5|White takes.|
Qxd5|You take back. The queen is out early, so know where it goes next.|
Nc3|White attacks the queen and develops.|c3d5
Qa5|A safe square. The queen also looks towards the white king through c3.|a5c3
d4|White takes the centre.|
Nf6|You develop.|
Nf3|White develops.|
c6|An important move. It gives your queen a way back to c7 or d8 and controls d5.|a5c7 c6d5
Bc4|White aims at f7.|c4f7
Bf5|You bring this bishop out before playing ...e6. If you played ...e6 first, it would be shut in.|
O-O|White castles.|
e6|You shut the c4 bishop out of f7 and open your f8 bishop.|f8e7
Bf4|White develops.|
Nbd7|You develop. The position is about equal and very solid.|d7b6`,
 plan:['Finish with ...Be7 and castle.','Move the knight to b6 or d5 to use the d5 square.','If White\'s bishop comes to d2, be ready to move your queen to c7 or d8.'],
 avoid:'Do not leave the queen on a5 without an exit. Until you play ...c6, moves such as Bd2 or b4 can become awkward.',
 branches:[
 {name:'White hides a threat with Bd2', from:12, moves:`Bd2|The bishop looks at your queen through the c3 knight.|d2a5
e6|You continue, because the queen has a retreat.|
Nd5|The knight jumps and uncovers the attack on your queen. This is a discovered attack.|d2a5
Qd8|You step back calmly. If you took the knight with a pawn, you would lose the queen.|
Nxf6+|White trades with check.|
Qxf6|You take back. White is a little better, but you have no weak points and no pieces in danger.|`},
 {name:'White plays 3.d4', from:4, moves:`d4|White does not attack the queen.|
e5|You hit the centre at once.|e5d4
dxe5|White takes, which helps you.|
Qxd1+|You trade queens with check.|
Kxd1|The white king can no longer castle.|
Nc6|You develop and attack e5.|c6e5
Nf3|White protects it.|f3e5
Bg4|You pin the defender to the king.|g4f3 g4d1
Be2|White breaks the pin.|
O-O-O+|You castle and give check with the rook. You will win the pawn back, and you are slightly better.|d8d1`},
 {name:'White pushes 2.e5', from:2, moves:`e5|White avoids the trade.|
Bf5|This is like a good French Defence, because your bishop is already outside the pawns.|
d4|White supports e5.|d4e5
e6|You close the chain behind the bishop.|e6d5
Nf3|White develops.|
c5|You attack the base of the chain.|c5d4
c3|White supports it.|c3d4
Nc6|You add pressure. The game is equal and comfortable for you.|c6d4`}]},

{id:'petrov', name:'Petrov Defence', side:'b', level:'Next step', group:'Black against 1.e4',
 idea:'Instead of defending e5 you attack e4. The game is often balanced and calm, but you must play the moves in the right order.',
 main:`e4|White takes the centre.|
e5|You do too.|
Nf3|White attacks e5.|f3e5
Nf6|You attack e4 instead of defending.|f6e4
Nxe5|White takes.|
d6|The move to remember. Chase the knight first. Taking on e4 now would walk into a trap.|d6e5
Nf3|The knight retreats.|
Nxe4|Now you take. Material is level.|
d4|White takes the centre.|
d5|You support your knight.|d5e4
Bd3|White attacks it.|d3e4
Bd6|You develop and look at h2.|d6h2
O-O|White castles.|
O-O|You castle.|
c4|White attacks d5 to weaken the knight's support.|c4d5
c6|You support it.|c6d5
cxd5|White trades.|
cxd5|You take back.|
Nc3|White attacks the knight.|c3e4
Nxc3|You trade it.|
bxc3|White takes back.|
Bg4|You pin the f3 knight to the queen. White is a tiny bit better, but your position is healthy.|g4f3 g4d1`,
 plan:['Develop the last knight to d7, then b6 or f6.','Put a rook on the open e-file or c-file.','Press on the c3 pawn. No other pawn can protect it.'],
 avoid:'Do not play 3...Nxe4 straight away. White answers 4.Qe2, and if your knight moves, Nc6 with a discovered check wins your queen.',
 branches:[
 {name:'White plays 3.d4', from:4, moves:`d4|White opens the centre instead of taking.|d4e5
Nxe4|Now you can take safely.|
Bd3|White attacks the knight.|d3e4
d5|You support it.|d5e4
Nxe5|White takes the pawn.|
Nd7|You challenge White's good knight.|d7e5
Nxd7|White trades.|
Bxd7|You take back and develop.|
O-O|White castles.|
Bd6|You develop. Your pieces are active, and the game is close to equal.|d6h2`},
 {name:'White plays 5.Nc3', from:8, moves:`Nc3|A popular modern choice.|c3e4
Nxc3|You trade.|
dxc3|White takes back with the d-pawn to open lines for the bishops.|
Be7|You develop quietly.|
Be3|White prepares to castle long.|
Nc6|You develop.|
Qd2|White continues.|
Be6|You develop your last bishop.|
O-O-O|White castles long.|
Qd7|You connect your pieces and can castle on either side. The same side as White is safer.|`},
 {name:'White sacrifices on f7', from:6, moves:`Nxf7|The Cochrane Gambit. White gives a knight for two pawns and an exposed king.|
Kxf7|You take it.|
Nc3|White develops and protects e4.|c3e4
c5|You take space and make d4 harder for White.|c5d4
Bc4+|White checks.|c4f7
Be6|You block and offer a trade. Trades help the side with more pieces.|e6c4
Bxe6+|White trades.|
Kxe6|Your king takes. It looks strange, but it can step back at once.|
d4|White opens the centre.|
Kf7|You go back to safety.|
dxc5|White takes a third pawn.|
Nc6|You develop. You have a knight for three pawns, and the engine slightly prefers you.|`}]},

{id:'pirc', name:'Pirc Defence', side:'b', level:'Know it', group:'Black against 1.e4',
 idea:'You let White build a centre, put your bishop on g7, castle quickly, and then attack that centre with ...e5 or ...c5.',
 main:`e4|White takes the centre.|
d6|You control e5 and open the c8 bishop.|d6e5
d4|White takes everything.|
Nf6|You attack e4, which makes White protect it.|f6e4
Nc3|White protects it.|c3e4
g6|You prepare the bishop.|f8g7
Nf3|White develops.|
Bg7|The bishop on g7, called a fianchetto, looks at the centre from a distance.|g7d4
Be2|White prepares to castle.|
O-O|You castle on move 5.|
O-O|White castles.|
Bg4|You attack the f3 knight, which protects d4.|g4f3
Be3|White supports d4.|e3d4
Nc6|You attack d4 again.|c6d4
Qd2|White adds support.|
e5|Your strike in the centre.|e5d4
d5|White closes it and attacks your knight.|d5c6
Ne7|The knight goes towards the kingside, where you will play.|e7g6
Rad1|White centralises a rook.|
Bd7|You save the bishop from being traded and make room for the f-pawn plan. White has more space and is slightly better.|`,
 plan:['Move the f6 knight, then push ...f5.','Keep the g7 bishop. It protects your king.','When the centre is closed, attack on the side where your pawns point, the kingside.'],
 avoid:'Do not wait too long. If you never play ...e5 or ...c5, White gets a free attack.',
 branches:[
 {name:'White plays the aggressive 4.f4', from:6, moves:`f4|White takes even more space and wants e5.|f4e5
Bg7|You develop.|
Nf3|White develops.|
c5|You attack the centre before it moves.|c5d4
dxc5|White takes.|
Qa5|You pin the c3 knight and attack c5. The e4 pawn is now less safe.|a5c3 a5c5
Bd3|White protects e4.|d3e4
Qxc5|You win the pawn back. The queen also stops White from castling, because it covers g1.|c5g1
Qe2|White prepares to castle.|
O-O|You castle.|
Be3|White chases the queen.|e3c5
Qa5|You step back and keep an eye on c3. White is a little better, but you have good play.|a5c3`},
 {name:'White threatens a quick mate', from:6, moves:`Bc4|White aims at f7.|c4f7
Bg7|You develop.|
Qf3|The queen joins in, but it blocks its own knight.|f3f7
O-O|You castle, and f7 is protected by the rook too.|f8f7
e5|White pushes.|e5f6
dxe5|You take.|
dxe5|White takes back and attacks the knight.|e5f6
Ng4|The knight attacks e5 and is safe from the pawn.|g4e5
e6|White tries to break open your king.|e6f7
Ne5|You fork the queen and the bishop. You are at least equal and have the easier moves.|e5f3 e5c4`},
 {name:'White plans to castle long', from:6, moves:`Be3|White prepares Qd2 and a kingside attack.|
c6|Do not castle into it yet. Start on the queenside.|c6b5
Qd2|White lines up towards h6.|d2h6
b5|You gain space and prepare to chase the c3 knight.|b5b4
f3|White makes e4 solid.|f3e4
Nbd7|You develop and keep your king in the middle until White's plan is clear. White has more space, but there is no direct attack.|`}]},

{id:'alekhine', name:'Alekhine\'s Defence', side:'b', level:'Know it', group:'Black against 1.e4',
 idea:'You invite White\'s pawns forward by attacking e4 with a knight. Then you attack those pawns, which can become too far advanced to protect.',
 main:`e4|White takes the centre.|
Nf6|You attack e4 on move 1.|f6e4
e5|White chases the knight.|e5f6
Nd5|It moves to the centre.|
d4|White supports the pawn.|d4e5
d6|You attack it.|d6e5
Nf3|White develops.|f3e5
dxe5|You trade, which removes White's strong pawn.|
Nxe5|White takes back with the knight.|
c6|A solid move. It supports your d5 knight.|c6d5
Be2|White develops.|
Bf5|You bring the bishop out before playing ...e6.|
O-O|White castles.|
Nd7|You challenge the e5 knight.|d7e5
Nf3|White avoids the trade.|
e6|You open the f8 bishop. White has a little more space, but your position has no weak points.|e6d5`,
 plan:['Develop the f8 bishop to d6 or e7 and castle.','Keep the d5 knight, or move it to f6 if White plays c4.','Look for ...c5 or ...e5 to challenge d4.'],
 avoid:'After 5.Nxe5, do not play 5...Nd7 at once. White can take on f7 with the knight and check from h5, and your king is dragged into the open. Play 5...c6 first.',
 branches:[
 {name:'White trades on d6', from:6, moves:`c4|White chases the knight again.|c4d5
Nb6|It moves to the side and looks at c4.|b6c4
exd6|White trades.|
exd6|You take back with the e-pawn, which opens your bishop.|
Nc3|White develops.|
Be7|You prepare to castle.|
Bd3|White develops.|
O-O|You castle.|
Nge2|White avoids a pin on f3.|
Nc6|You attack d4.|c6d4
O-O|White castles.|
Bg4|You pin the knight that protects d4.|g4e2
f3|White chases the bishop.|f3g4
Bh5|You keep it. White is slightly better because of the extra space.|h5g6`},
 {name:'White grabs space with four pawns', from:6, moves:`c4|White chases the knight.|c4d5
Nb6|It steps aside.|b6c4
f4|The Four Pawns Attack. It looks scary, but the pawns need protection.|f4e5
dxe5|You trade.|
fxe5|White takes back.|
Nc6|You attack d4 and e5.|c6d4 c6e5
Be3|White protects d4.|e3d4
Bf5|You develop outside the pawns.|
Nc3|White develops.|
e6|You control d5.|e6d5
Nf3|White supports the centre.|
Be7|You are ready to castle and then attack e5 with ...f6. White has more space, so stay active.|f7f6`},
 {name:'White protects with 2.Nc3', from:2, moves:`Nc3|White refuses to chase you.|c3e4
e5|You take your share of the centre. This is now a Vienna Game.|
f4|White attacks e5.|f4e5
d5|You strike in the centre at once. This is the best answer.|d5e4
fxe5|White takes and attacks your knight.|e5f6
Nxe4|You take e4. The game is equal.|e4c3`}]},

{id:'najdorf', name:'Sicilian Najdorf', side:'b', level:'Know it', group:'Black against 1.e4',
 idea:'You play the Sicilian and add the small move ...a6. It keeps white pieces off b5 and prepares ...e5 or ...b5. It needs study, so learn the ideas first.',
 main:`e4|White takes the centre.|
c5|You control d4 from the side.|c5d4
Nf3|White prepares d4.|f3d4
d6|You control e5.|d6e5
d4|White opens the centre.|
cxd4|You trade a side pawn for a centre pawn.|
Nxd4|White takes back.|
Nf6|You attack e4.|f6e4
Nc3|White protects it.|c3e4
a6|The Najdorf move. No white piece can use b5 now, so ...e5 becomes possible.|a6b5
Be2|A quiet choice.|
e5|You chase the knight and take space. The cost is a weak d5 square.|e5d4
Nb3|The knight steps back.|
Be7|You develop.|
O-O|White castles.|
O-O|You castle.|
Be3|White develops.|
Be6|You develop and guard d5.|e6d5
Qd2|White connects the pieces.|
Nbd7|You develop the last knight. The position is about equal.|d7b6`,
 plan:['Put a rook on c8, on the half-open c-file.','Push ...b5 to gain space.','Prepare ...d5. If it works, your weak point is gone.'],
 avoid:'Do not let a white knight settle on d5 for free. Keep the bishop on e6 and a knight ready to trade it.',
 branches:[
 {name:'White plays the English Attack', from:10, moves:`Be3|White plans f3, Qd2, castle long and g4.|
e5|You chase the knight.|e5d4
Nb3|It steps back.|
Be6|You guard d5.|e6d5
f3|White makes e4 solid.|f3e4
Be7|You develop.|
Qd2|White prepares to castle long.|
O-O|You castle.|
O-O-O|The kings are on opposite sides, so both players attack.|
Nbd7|You prepare ...b5. Speed matters now: push your queenside pawns.|b7b5`},
 {name:'White plays 6.Bg5', from:10, moves:`Bg5|The sharpest old line. White threatens to damage your pawns by taking on f6.|g5f6
e6|You protect the knight with the queen and keep a solid shape.|d8f6
f4|White wants e5.|f4e5
Be7|You break the pin.|
Qf3|White prepares to castle long.|
Qc7|You look down the c-file and control c4.|c7c4
O-O-O|White castles.|
Nbd7|You protect f6 again and prepare ...b5. This line is theory-heavy, so look it up before you play it in a serious game.|d7f6`},
 {name:'White plays 6.Bc4', from:10, moves:`Bc4|The bishop looks at f7.|c4f7
e6|You block it.|e6d5
Bb3|White steps back early.|
b5|You gain space and prepare to chase the c3 knight.|b5b4
O-O|White castles.|
Be7|You develop.|
Qf3|White prepares to swing the queen to g3.|f3g3
Qc7|You step off the d8 square and support the queenside. The game is equal.|`}]},

{id:'accelerated-dragon', name:'Accelerated Dragon', side:'b', level:'Next step', group:'Black against 1.e4',
 idea:'A Sicilian where you put the bishop on g7 as fast as possible and delay ...d6. In some lines you can then play ...d5 in one move.',
 main:`e4|White takes the centre.|
c5|You control d4.|c5d4
Nf3|White prepares d4.|f3d4
Nc6|You control d4 again.|c6d4
d4|White opens the centre.|
cxd4|You trade a side pawn for a centre pawn.|
Nxd4|White takes back.|
g6|You go straight for the fianchetto, a bishop on g7.|f8g7
Nc3|White develops.|
Bg7|Your bishop attacks the d4 knight.|g7d4
Be3|White protects it.|e3d4
Nf6|You attack e4.|f6e4
Bc4|White stops ...d5 and looks at f7.|c4d5 c4f7
O-O|You castle.|
Bb3|White steps back before you can attack the bishop.|
d6|Now you open the c8 bishop.|
f3|White makes e4 solid.|f3e4
Bd7|You develop.|
Qd2|White prepares to castle long.|
Nxd4|You trade to gain time.|
Bxd4|White takes back.|
b5|You start on the queenside. White is slightly better, but your plan is clear.|b5b4`,
 plan:['Push ...a5 and ...b4 to chase the c3 knight.','Use the c-file for a rook or the queen.','Keep your g7 bishop unless you get something real for it.'],
 avoid:'Do not play ...d5 just because the name of the opening promises it. If White\'s bishop is on c4, that square is covered.',
 branches:[
 {name:'White plays quietly with Be2', from:12, moves:`Be2|White does not stop your main idea.|
O-O|You castle.|
O-O|White castles.|
d5|The point of the opening. You free your game with one push.|d5e4
exd5|White takes.|
Nxd5|You take back.|
Nxd5|White trades.|
Qxd5|You take back in the centre.|
Bf3|White attacks the queen.|f3d5
Qc4|You step to an active square. The position is close to equal.|c4d4`},
 {name:'White clamps with 5.c4', from:8, moves:`c4|This setup is called the Maroczy Bind. White stops ...d5.|c4d5
Nf6|You attack e4.|f6e4
Nc3|White protects it.|c3e4
d6|You open the bishop.|
Be2|White develops.|
Nxd4|You have less space, so you trade a piece.|
Qxd4|White takes back.|
Bg7|Now the bishop looks at the queen, with your knight in between.|g7d4
Be3|White prepares to move the queen.|
O-O|You castle.|
Qd2|The queen steps off the diagonal.|
Be6|You attack c4. White has more space, but you have no weak points.|e6c4`}]},

{id:'answer-ruy-lopez', name:'Answer the Ruy Lopez', side:'b', level:'Next step', group:'Black against 1.e4',
 idea:'White puts a bishop on b5. You chase it with pawns, castle, and gain space on the queenside. One old trap here wins a whole piece.',
 main:`e4|White takes the centre.|
e5|You do too.|
Nf3|White attacks e5.|f3e5
Nc6|You defend.|c6e5
Bb5|The Ruy Lopez. White presses on your defender.|b5c6
a6|You ask the bishop to decide. White cannot win e5 yet. The Ruy Lopez lesson shows why.|a6b5
Ba4|The bishop keeps the pressure.|a4c6
Nf6|You attack e4.|f6e4
O-O|White castles.|
Be7|You prepare to castle.|
Re1|White protects e4, so taking on c6 and then e5 is now a real threat.|e1e4
b5|You end that threat by chasing the bishop.|b5a4
Bb3|It looks at f7.|b3f7
d6|You protect e5.|d6e5
c3|White prepares d4 and makes a home for the bishop on c2.|c3d4
O-O|You castle.|
h3|White stops ...Bg4.|h3g4
Na5|You attack the bishop and clear the way for your c-pawn.|a5b3
Bc2|White keeps it.|
c5|You gain space and control d4.|c5d4
d4|White takes the centre.|d4e5
Qc7|You support e5. White is slightly better, as usual in this opening, but you have a solid and active game.|`,
 plan:['Trade on d4 when it opens the c-file for your rook.','Bring the a5 knight back through c6 or c4.','Keep e5 protected. It is the anchor of your position.'],
 avoid:'Do not forget the b3 bishop. Before you castle, check f7 every move.',
 branches:[
 {name:'White takes on c6', from:6, moves:`Bxc6|The Exchange Variation.|
dxc6|You take back with the d-pawn, which opens your queen and bishop.|d8d4
O-O|White castles, so that e5 is now a real target.|f3e5
f6|You protect e5.|f6e5
d4|White opens the centre.|
exd4|You trade.|
Nxd4|White takes back.|
c5|You chase the knight.|c5d4
Nb3|It moves.|
Qxd1|You trade queens, which suits you because you have two bishops.|
Rxd1|White takes back.|
Bg4|You attack the rook.|g4d1
f3|White blocks.|f3g4
Be6|You step back to a good square. The game is about equal.|e6b3`},
 {name:'The Noah\'s Ark Trap', from:14, moves:`d4|White opens the centre too early.|d4e5
Nxd4|You take.|
Nxd4|White takes back.|
exd4|You take again.|
Qxd4|This is the mistake. White wins the pawn back but forgets the bishop on b3.|
c5|You attack the queen and gain time.|c5d4
Qe3|The queen moves.|
c4|The bishop on b3 is trapped by three pawns. You win a piece for a pawn or two.|c4b3`},
 {name:'White plays 5.d4', from:8, moves:`d4|White opens the centre at once.|d4e5
exd4|You take.|
O-O|White castles before taking back.|
Be7|You prepare to castle and do not get greedy.|
e5|White chases the knight.|e5f6
Ne4|It goes to a strong square.|
Nxd4|White takes the pawn.|d4c6
O-O|You castle. The game is equal.|`}]},

{id:'answer-scotch', name:'Answer the Scotch', side:'b', level:'Next step', group:'Black against 1.e4',
 idea:'White opens the centre on move 3. You attack the d4 knight with your bishop and queen, and develop quickly.',
 main:`e4|White takes the centre.|
e5|You do too.|
Nf3|White attacks e5.|f3e5
Nc6|You defend.|c6e5
d4|The Scotch.|d4e5
exd4|You take. It is simplest.|
Nxd4|White takes back.|
Bc5|You develop and attack the knight.|c5d4
Be3|White protects it.|e3d4
Qf6|Another attacker. An early queen move is fine here, because it makes a real threat on d4.|f6d4 c6d4
c3|White supports the knight. This pawn also takes c3 away from the other knight.|c3d4
Nge7|You develop on e7, because the queen is on f6.|
Bc4|White develops.|c4f7
Ne5|You attack the bishop.|e5c4
Be2|It steps back.|
Qg6|You attack e4 and g2.|g6e4 g6g2
O-O|White castles and protects g2.|g1g2
d6|You support your knight. You leave the e4 pawn alone for now, because your king is still in the middle.|d6e5
f3|White protects e4.|f3e4
O-O|You castle. White is slightly better, but you are active and safe.|`,
 plan:['Push ...f5 or ...d5 to attack e4.','Keep the e5 knight. It is well placed.','Watch the trade on d4 and take when it leaves White with a weak pawn.'],
 avoid:'Do not take pawns with the queen before you castle. In open positions a rook on the e-file punishes that quickly.',
 branches:[
 {name:'White trades on c6', from:8, moves:`Nxc6|White trades knights and attacks your queen.|c6d8
Qf6|You do not take back yet. You threaten checkmate on f2.|f6f2 c5f2
Qd2|White protects f2. The queen now blocks the c1 bishop.|d2f2
dxc6|Now you take back and open the c8 bishop.|
Nc3|White develops.|
Be6|You develop. Your pieces are easier to move, and you are at least equal.|`},
 {name:'White retreats with 5.Nb3', from:8, moves:`Nb3|The knight attacks your bishop.|b3c5
Bb6|You step back. The bishop still looks at f2.|b6f2
Nc3|White develops.|
Nf6|So do you.|f6e4
Qe2|White protects e4 and prepares to castle long.|
O-O|You castle.|
Be3|White wants to trade your bishop.|e3b6
Re8|Your rook looks at the white queen and king through e4. The game is about equal.|e8e4`},
 {name:'White plays the Scotch Gambit', from:6, moves:`Bc4|White develops instead of taking back.|c4f7
Nf6|You develop and attack e4.|f6e4
e5|White chases the knight.|e5f6
d5|Do not move the knight. Attack the bishop instead.|d5c4
Bb5|The bishop moves and pins your c6 knight.|b5c6
Ne4|Now your knight goes to a strong square.|
Nxd4|White wins the pawn back and attacks c6.|d4c6
Bd7|You break the pin. The game is about equal.|d7c6`}]},

{id:'answer-kings-gambit', name:'Answer the King\'s Gambit', side:'b', level:'Start here', group:'Black against 1.e4',
 idea:'White offers the f-pawn on move 2. Take it, then play ...d5 quickly. You give the pawn back and get a safe king and free pieces.',
 main:`e4|White takes the centre.|
e5|You do too.|
f4|The King's Gambit.|f4e5
exf4|Take it. White's king is now a little exposed.|
Nf3|White stops your queen check on h4.|f3h4
d5|You open lines for your pieces and do not cling to the pawn.|d5e4
exd5|White takes.|
Nf6|You develop and attack d5.|f6d5
Bc4|White protects it.|c4d5
Nxd5|You take, because your queen supports the knight.|d8d5
O-O|White castles.|
Be7|You prepare to castle.|
d4|White takes the centre and looks at f4.|c1f4
O-O|You castle. Your king is safer than White's.|
Bxd5|White trades the knight that protects f4.|
Qxd5|You take back.|
Bxf4|White wins the pawn back.|f4c7
c5|You attack the centre. You have two bishops, and the game is about equal.|c5d4`,
 plan:['Trade on d4 to open the centre for your bishops.','Develop the knight to c6 to attack d4.','Bring a rook to d8 or e8.'],
 avoid:'Do not try to keep the f4 pawn with ...g5 unless you have studied it. It can work, but it weakens your own king.',
 branches:[
 {name:'White checks with Bb5', from:8, moves:`Bb5+|White wants to keep the d5 pawn.|b5e8
c6|You block and offer a pawn for fast development.|c6d5
dxc6|White takes.|
Nxc6|You take back with a developing move.|
d4|White takes the centre.|
Bd6|You protect f4.|d6f4
O-O|White castles.|
O-O|You castle. All your pieces come out easily, and you are better.|`},
 {name:'White plays 3.Bc4', from:4, moves:`Bc4|White develops the bishop first.|c4f7
Nf6|You attack e4. The check on h4 is possible too, but developing is simpler.|f6e4
Nc3|White protects e4.|c3e4
c6|You prepare ...d5, which will attack the bishop.|c6d5
Bb3|White steps back early.|
d5|You take the centre.|d5e4
exd5|White trades.|
cxd5|You take back.|
d4|White stops your pawn.|
Bd6|You protect f4.|d6f4
Nf3|White develops.|
O-O|You castle. You still have the extra pawn and are better.|`},
 {name:'White forgets about the check', from:4, moves:`d4|White takes the centre and forgets h4.|
Qh4+|Check. No pawn or piece can block well, because your f4 pawn covers g3.|h4e1 f4g3
Ke2|The king has to move and can no longer castle.|
d5|You open lines while the king is in the middle.|d5e4
exd5|White takes.|
Bg4+|Another check, with a developing move.|g4e2
Nf3|White blocks and attacks your queen.|f3h4
Nd7|You develop. The f3 knight cannot take your queen, because your g4 bishop pins it to the king. You are clearly better.|g4f3`}]},

{id:'slav', name:'Slav Defence', side:'b', level:'Next step', group:'Black against 1.d4 and others',
 idea:'You support d5 with the c-pawn instead of the e-pawn. That keeps the diagonal of your c8 bishop open, which is the main difference from 2...e6.',
 main:`d4|White takes the centre.|
d5|You take your share.|
c4|The Queen's Gambit.|c4d5
c6|The Slav. You support d5 and leave the c8 bishop free.|c6d5
Nf3|White develops.|
Nf6|You develop.|f6d5
Nc3|White presses on d5.|c3d5
dxc4|You take now, because the c-pawn can support ...b5.|c6b5
a4|White stops ...b5.|a4b5
Bf5|Your bishop comes out and controls e4.|f5e4
e3|White opens the bishop towards c4.|f1c4
e6|You open your other bishop.|
Bxc4|White wins the pawn back.|
Bb4|You develop to a square that White's a-pawn can no longer attack.|b4c3
O-O|White castles.|
O-O|You castle.|
Qe2|White prepares e4.|e2e4
Nbd7|You develop.|
e4|White gets a big centre.|e4f5
Bg6|You step back and keep pressing on e4. White has more space, but your pieces are all in play.|g6e4`,
 plan:['Press on e4 with the g6 bishop, the f6 knight and sometimes ...Bxc3.','Push ...c5 or ...e5 to challenge the centre.','Use the b4 square. White\'s a4 push left it weak.'],
 avoid:'Do not try to keep the c4 pawn at any cost. Take it to gain time, then finish your development.',
 branches:[
 {name:'White trades on d5', from:4, moves:`cxd5|The Exchange Variation. It is quiet.|
cxd5|You take back.|
Nc3|White develops.|c3d5
Nf6|You develop.|
Bf4|White develops the bishop.|
Nc6|You develop.|
e3|White supports d4.|
Bf5|Your bishop comes out before ...e6.|
Nf3|White develops.|
e6|You finish the pawn setup.|
Bd3|White offers a trade.|d3f5
Bxd3|You accept.|
Qxd3|White takes back.|
Bd6|You offer another trade. The game is equal.|d6f4`},
 {name:'White plays the quiet 4.e3', from:6, moves:`e3|White protects c4 but shuts in the c1 bishop.|f1c4
Bf5|You develop yours outside the pawns.|
Nc3|White develops.|
e6|You finish the setup.|
Nh4|White hunts your bishop.|h4f5
Bg6|You let White take it.|
Nxg6|White trades.|
hxg6|You take back with the h-pawn, so your rook gets an open file.|h8h2
Bd3|White develops.|
Nbd7|You develop. Your position is solid, and White is only slightly better.|`}]},

{id:'nimzo-indian', name:'Nimzo-Indian Defence', side:'b', level:'Know it', group:'Black against 1.d4 and others',
 idea:'You pin the c3 knight with your bishop, so White cannot easily play e4. You may trade the bishop to give White doubled pawns.',
 main:`d4|White takes the centre.|
Nf6|You stop e4.|f6e4
c4|White takes space.|c4d5
e6|You open the f8 bishop.|f8b4
Nc3|White wants e4.|c3e4
Bb4|The Nimzo-Indian. The knight is pinned to the king, so it no longer controls e4.|b4c3 b4e1
e3|White develops quietly.|
O-O|You castle on move 4.|
Bd3|White develops.|
d5|You take the centre.|d5c4
Nf3|White develops.|
c5|You attack d4.|c5d4
O-O|White castles.|
dxc4|You trade, so White has to move the bishop a second time.|
Bxc4|White takes back.|
Nbd7|You develop.|
Qe2|White prepares e4.|e2e4
b6|You make room for the c8 bishop.|c8b7
Rd1|White puts a rook behind the d-pawn.|d1d4
cxd4|You trade on d4.|
exd4|White's d4 pawn is now isolated. That means that no neighbouring pawn can protect it.|
Bb7|Your bishop controls the long diagonal and the d5 square. White is slightly more active, and you have the healthier pawns.|b7d5`,
 plan:['Block the d4 pawn by placing a knight on d5.','Trade pieces. An isolated pawn is weaker in an endgame.','Put a rook on c8.'],
 avoid:'Do not trade on c3 without a reason. You give up a bishop, so wait until it damages White\'s pawns or wins time.',
 branches:[
 {name:'White plays 4.Qc2', from:6, moves:`Qc2|White wants to take back on c3 with the queen, so the pawns stay healthy.|c2c3 c2e4
O-O|You castle.|
a3|White asks the bishop to decide.|a3b4
Bxc3+|You trade.|
Qxc3|White has two bishops, but the queen has moved twice.|
b6|You prepare to control e4.|c8b7
Bg5|White pins your knight.|g5f6
Bb7|Your bishop joins the fight for e4.|b7e4
e3|White develops.|
d6|You control e5.|d6e5
Ne2|White develops.|
Nbd7|You develop. The game is about equal.|`},
 {name:'White plays 4.a3', from:6, moves:`a3|White spends a move to make you trade.|a3b4
Bxc3+|You trade.|
bxc3|White has doubled pawns on the c-file. The one on c4 will be your target.|
c5|You fix those pawns in place.|c5d4
e3|White develops.|
Nc6|You develop.|
Bd3|White prepares e4.|d3e4
O-O|You castle.|
Ne2|White develops.|
b6|You prepare your plan.|c8a6
O-O|White castles.|
Ba6|You attack c4. Your next step is ...Na5, which attacks it again. The game is about equal.|a6c4`}]},

{id:'queens-indian', name:'Queen\'s Indian Defence', side:'b', level:'Know it', group:'Black against 1.d4 and others',
 idea:'When White plays 3.Nf3, you put your bishop on b7. It controls e4 and d5 from a distance, and your position stays solid.',
 main:`d4|White takes the centre.|
Nf6|You stop e4.|f6e4
c4|White takes space.|c4d5
e6|You open the f8 bishop.|
Nf3|White avoids the pin on c3.|
b6|You prepare ...Bb7.|c8b7
g3|White wants to meet your bishop with one on g2.|f1g2
Bb7|You control the long diagonal.|b7e4
Bg2|The bishops face each other.|g2b7
Be7|You prepare to castle.|
O-O|White castles.|
O-O|You castle.|
Nc3|White wants e4.|c3e4
Ne4|You occupy the square instead.|e4c3
Qc2|White attacks the knight.|c2e4
Nxc3|You trade a pair of knights, which helps the side with less space.|
Qxc3|White takes back.|
c5|You attack d4.|c5d4
Rd1|White supports it.|d1d4
d6|You make a solid pawn chain. White is slightly better, but you have no weak points.|d6c5`,
 plan:['Develop the last knight to d7.','Keep control of e4 with the bishop and sometimes ...f5.','Trade on d4 to open the c-file for a rook.'],
 avoid:'Do not leave your b7 bishop unprotected when the diagonal opens. Many tricks in this opening use that.',
 branches:[
 {name:'White tries a trick with Ng5', from:16, moves:`Ng5|White threatens checkmate on h7 and uncovers the g2 bishop against yours. It looks strong but fails.|c2h7 g2b7
Nxe2+|You take a pawn with check, so White has no time for the mate.|e2g1
Qxe2|White takes the knight. The queen has left the diagonal to h7.|
Bxg2|Now you trade bishops.|
Kxg2|White takes back.|
Bxg5|You take the knight on g5. You are a whole piece ahead.|`},
 {name:'White plays 4.a3', from:6, moves:`a3|White stops ...Bb4 before developing the knight.|a3b4
Bb7|You develop.|
Nc3|White wants e4 or d5.|c3e4
d5|You stop both.|d5e4
cxd5|White trades.|
Nxd5|You take back with the knight and keep the diagonal open.|
e3|White develops.|
Be7|You prepare to castle.|
Bb5+|White gives a check to provoke a pawn move.|b5e8
c6|You block and attack the bishop.|c6b5
Bd3|It steps back.|
O-O|You castle. The game is about equal.|`},
 {name:'White plays 4.Nc3 and Bg5', from:6, moves:`Nc3|White develops and wants e4.|c3e4
Bb7|You control it.|b7e4
Bg5|White pins your knight.|g5f6
h6|You ask the bishop to decide.|h6g5
Bh4|It keeps the pin.|
Be7|You break the pin.|
e3|White develops.|
Ne4|You jump in and offer trades.|e4c3 e7h4
Bxe7|White trades.|
Qxe7|You take back. The game is equal and easy to play.|`}]},

{id:'grunfeld', name:'Grünfeld Defence', side:'b', level:'Know it', group:'Black against 1.d4 and others',
 idea:'You let White build a big pawn centre and then attack it with the g7 bishop, ...c5 and ...Nc6. It is active, but you must know the first moves well.',
 main:`d4|White takes the centre.|
Nf6|You stop e4.|f6e4
c4|White takes space.|c4d5
g6|You prepare the bishop.|f8g7
Nc3|White wants e4.|c3e4
d5|The Grünfeld move. You strike before White is ready.|d5c4
cxd5|White takes.|
Nxd5|You take back with the knight.|d5c3
e4|White builds the centre and attacks the knight.|e4d5
Nxc3|You trade it.|
bxc3|White has a big centre, and you have a target.|
Bg7|The bishop attacks d4 from a distance.|g7d4
Nf3|White supports d4.|f3d4
c5|You attack d4 with a pawn.|c5d4
Be3|White supports it again.|e3d4
Qa5|You attack c3 and look at the king behind it.|a5c3
Qd2|White protects c3.|d2c3
Nc6|You add another attacker to d4.|c6d4
Rc1|White protects c3 so that the queen is free.|c1c3
cxd4|You trade pawns.|
cxd4|White takes back.|
Qxd2+|You trade queens. White's king has to come forward.|
Kxd2|White takes back.|
O-O|You castle. White has a strong centre, and you have good pressure on it. The engine gives White a small plus.|f8d8`,
 plan:['Put a rook on d8 to press on d4.','Develop the c8 bishop to g4 to attack the f3 knight.','Keep attacking d4. The whole opening is about that pawn.'],
 avoid:'Do not play slowly. If White\'s centre stays safe for ten moves, you are simply worse.',
 branches:[
 {name:'White plays Bc4 and Ne2', from:12, moves:`Bc4|The classical setup.|c4f7
c5|You attack d4.|c5d4
Ne2|The knight goes here so that your bishop cannot pin it on f3.|e2d4
Nc6|You attack d4 again.|c6d4
Be3|White protects it.|e3d4
O-O|You castle.|
O-O|White castles.|
Bg4|You still develop with a question.|g4e2
f3|White answers it.|f3g4
Na5|You leave the bishop there for one move and attack the c4 bishop. White is slightly better.|a5c4`},
 {name:'White attacks d5 with the queen', from:6, moves:`Nf3|White develops first.|
Bg7|You develop.|
Qb3|White attacks d5 again.|b3d5
dxc4|You take, and White's queen has to take back.|
Qxc4|The queen is active, but it can be chased.|
O-O|You castle.|
e4|White has the full centre.|
a6|You prepare ...b5 to gain time against the queen.|a6b5
Be2|White develops.|
b5|You chase the queen.|b5c4
Qb3|It steps back.|
Nc6|You attack d4. The game is close to equal.|c6d4`}]},

{id:'dutch', name:'Dutch Defence: Stonewall', side:'b', level:'Next step', group:'Black against 1.d4 and others',
 idea:'You build a wall of pawns on f5, e6, d5 and c6. It controls e4, where your knight will sit, and you attack on the kingside.',
 main:`d4|White takes the centre.|
f5|The Dutch. You control e4 at once.|f5e4
g3|White prepares a bishop on g2, the best setup against you.|f1g2
Nf6|You control e4 again.|f6e4
Bg2|The bishop looks at the centre.|g2d5
e6|You start the wall.|e6d5
Nf3|White develops.|
d5|You take the centre.|d5e4
O-O|White castles.|
Bd6|Your bishop points at White's king.|d6h2
c4|White attacks d5.|c4d5
c6|The wall is complete: c6, d5, e6 and f5.|c6d5
b3|White wants to trade your good bishop from a3.|c1a3
Qe7|You stop that trade. The queen stands behind the bishop and helps it to control a3.|
Bb2|The bishop goes to the long diagonal instead.|
O-O|You castle.|
Nbd2|White develops.|
b6|You make room for your problem bishop.|c8b7
Ne5|White uses the weak e5 square.|
Bb7|You develop the last bishop. White is slightly better, but your structure is hard to break.|b7d5`,
 plan:['Put a knight on e4.','Bring the queen or a rook to the kingside.','Push ...c5 later to free the b7 bishop.'],
 avoid:'Do not chase the bishop with ...h6 and ...g5 after 2.Bg5 unless you know what you are doing. The first extra line shows the danger.',
 branches:[
 {name:'The quick mate you must avoid', from:2, demo:1, moves:`Bg5|White makes an early bishop move.|g5e7
h6|You chase it. This is still playable.|h6g5
Bh4|It steps back.|
g5|You chase again and think that the bishop is trapped.|g5h4
e4|White ignores you and opens a line for the queen.|d1h5
gxh4|Taking the bishop loses at once. Developing with ...Bg7 or ...Nf6 was necessary.|
Qh5#|Checkmate. Your king has no way out, because your own pieces and pawns are in the way.|h5e8`},
 {name:'How to meet 2.Bg5 safely', from:2, moves:`Bg5|The same early bishop move.|
g6|A calm answer. You prepare ...Bg7 and block the h5 square.|f8g7 g6h5
Nc3|White develops.|
Bg7|You develop.|g7d4
h4|White wants to open the h-file.|h4h5
h6|Now you may ask the bishop to move.|h6g5
Bf4|It steps back.|
Nf6|You develop.|f6e4
e3|White supports d4.|
d6|You take e5 away from White. The game is about equal.|d6e5`},
 {name:'White plays the Staunton Gambit', from:2, moves:`e4|White offers a pawn for quick development.|e4f5
fxe4|You accept.|
Nc3|White attacks e4.|c3e4
Nf6|You protect it.|f6e4
Bg5|White attacks the defender.|g5f6
Nc6|Do not cling to the pawn. You develop and attack d4.|c6d4
d5|White chases the knight.|d5c6
Ne5|It goes to the centre.|
Qd4|White attacks the knight.|d4e5
Nf7|You retreat and attack the g5 bishop.|f7g5
Bxf6|White trades.|
exf6|You take back and open the f8 bishop.|
Nxe4|White wins the pawn back.|
Be7|You are ready to castle. The game is about equal.|`}]},

{id:'benko', name:'Benko Gambit', side:'b', level:'Know it', group:'Black against 1.d4 and others',
 idea:'You give up a queenside pawn to open two files for your rooks. The pressure lasts a long time, even into the endgame. The engine prefers White, so you need activity.',
 main:`d4|White takes the centre.|
Nf6|You stop e4.|f6e4
c4|White takes space.|c4d5
c5|You attack d4.|c5d4
d5|White pushes past.|
b5|The Benko Gambit. You attack the base of White's pawns.|b5c4
cxb5|White takes.|
a6|You offer to open the a-file.|a6b5
bxa6|White takes again.|
g6|You prepare the bishop before taking back.|f8g7
Nc3|White develops.|
Bxa6|Now you take back. Your bishop controls the diagonal to f1.|a6f1
Nf3|White develops.|
d6|You stop e5.|d6e5
g3|White prepares a bishop on g2.|f1g2
Bg7|Your bishop looks down the long diagonal at b2.|g7b2
Bg2|White develops.|
O-O|You castle.|
O-O|White castles.|
Nbd7|You develop. White has an extra pawn, and you have open files on the a and b lines.|a8a2`,
 plan:['Put the queen on a5 or b6 and rooks on a8 and b8.','Press on the a2 and b2 pawns.','Bring a knight to e5 or c4. Trading queens is fine, because your pressure remains.'],
 avoid:'Do not play quietly. If your rooks do not use the open files, you are just a pawn down.',
 branches:[
 {name:'White plays e4 and moves the king', from:12, moves:`e4|White takes the full centre and allows a trade on f1.|
Bxf1|You trade bishops, and White can no longer castle.|
Kxf1|The king takes back.|
d6|You stop e5.|d6e5
Nf3|White develops.|
Bg7|You develop.|g7b2
g3|White makes a safe square for the king.|g1g2
O-O|You castle.|
Kg2|The king is safe, but it took White two extra moves.|
Nbd7|You have the same plan: the queen and rooks go to the a-file and b-file. White is better on paper.|a8a2`},
 {name:'A mate trap you must know', from:8, demo:1, moves:`Nc3|White offers the pawn back.|
axb5|You take.|
e4|White attacks b5 and builds the centre.|c3b5
b4|You chase the knight.|b4c3
Nb5|It jumps forward.|b5d6
Nxe4|This natural capture is the mistake.|
Qe2|White attacks the knight and lines up with your king.|e2e4 e2e8
Nf6|You save the knight.|
Nd6#|Checkmate. Your e7 pawn cannot take, because it is pinned to the king by the queen.|d6e8 e2e8`},
 {name:'The safe answer to that trap', from:8, moves:`Nc3|The same offer.|
axb5|You take.|
e4|White builds.|c3b5
b4|You chase the knight.|b4c3
Nb5|It jumps forward.|b5d6
d6|Stop here and block. Now there is no mate, and the knight has done nothing useful yet.|d6e5
Nf3|White develops.|
g6|You prepare the bishop.|f8g7
Bd3|White develops.|
Bg7|The game is equal, and you have your pawn back.|g7b2`}]},

{id:'queens-gambit-accepted', name:'Queen\'s Gambit Accepted', side:'b', level:'Start here', group:'Black against 1.d4 and others',
 idea:'You take the c4 pawn, but you do not try to keep it. While White wins it back, you develop and then attack d4 with ...c5.',
 main:`d4|White takes the centre.|
d5|You take your share.|
c4|The Queen's Gambit.|c4d5
dxc4|You accept.|
Nf3|White stops ...e5.|f3e5
Nf6|You stop e4.|f6e4
e3|White opens the bishop towards c4.|f1c4
e6|You develop calmly and let the pawn go.|
Bxc4|White wins it back.|
c5|You attack d4. This is your main idea.|c5d4
O-O|White castles.|
a6|You plan ...b5, which would attack the bishop and gain space.|a6b5
a4|White stops it.|a4b5
Nc6|You develop. The a4 push left a hole on b4 for this knight.|c6b4
Qe2|White prepares a rook move to d1.|f1d1
cxd4|You trade.|
Rd1|The rook joins the attack on d4, so White will win the pawn back.|d1d4
Be7|You develop instead of holding on.|
exd4|White takes back. The d4 pawn is isolated: no neighbouring pawn can protect it.|
O-O|You castle.|
Nc3|White develops.|c3d5
Nb4|Your knight uses the b4 square and guards d5. White is slightly more active, and you have a clear target.|b4d5`,
 plan:['Block the d-pawn with a knight on d5.','Develop the c8 bishop with ...b6 and ...Bb7.','Trade pieces, because the isolated pawn gets weaker.'],
 avoid:'Do not protect the c4 pawn with ...b5 on move 3. White attacks it with a4, and your queenside falls apart.',
 branches:[
 {name:'White takes the centre with 3.e4', from:4, moves:`e4|White takes the whole centre.|
Nf6|You attack e4 right away.|f6e4
e5|White chases the knight.|e5f6
Nd5|It has a safe square in the centre.|
Bxc4|White wins the pawn back.|c4d5
Nb6|You attack the bishop.|b6c4
Bb3|It steps back.|
Nc6|You attack d4.|c6d4
Nf3|White protects it.|f3d4
Bg4|You pin the defender. White has space, and you have real pressure. The engine gives White a small plus.|g4f3`},
 {name:'White plays 3.e3', from:4, moves:`e3|A modest move that attacks c4.|f1c4
e5|You strike the centre, because no knight on f3 stops you.|e5d4
Bxc4|White wins the pawn back.|c4f7
exd4|You trade.|
exd4|White has an isolated pawn.|
Nf6|You develop and guard h5 against queen tricks on f7.|f6h5
Nf3|White develops.|
Bd6|You develop.|d6h2
O-O|White castles.|
O-O|You castle. The game is close to equal.|`}]},

{id:'budapest', name:'Budapest Gambit', side:'b', level:'Next step', group:'Black against 1.d4 and others',
 idea:'You offer the e-pawn on move 2 and attack it with a knight. You usually win it back, and there is a beautiful mate if White is careless.',
 main:`d4|White takes the centre.|
Nf6|You develop.|
c4|White takes space.|
e5|The gambit.|e5d4
dxe5|White takes and attacks your knight.|e5f6
Ng4|You move it and attack e5.|g4e5
Bf4|White protects the pawn.|f4e5
Nc6|You attack it again.|c6e5
Nf3|White protects it again.|f3e5
Bb4+|You develop with check.|b4e1
Nbd2|White blocks.|
Qe7|A third attacker on e5. The queen also looks down the e-file at the white king.|e7e5
e3|The careful move. White lets the pawn go.|
Ngxe5|You win it back, so material is level.|
Nxe5|White trades.|
Nxe5|You take back.|
Be2|White prepares to castle.|
O-O|You castle.|
O-O|White castles.|
Bxd2|You trade the bishop before White chases it with a3.|
Qxd2|White takes back.|
d6|You support the knight and open the c8 bishop. White has two bishops and is a little better. You have a solid position.|d6e5`,
 plan:['Develop the c8 bishop and bring a rook to e8.','Keep the knight on e5. It attacks c4.','Play ...a5 or ...b6 to stop White from gaining space on the queenside.'],
 avoid:'Do not count on the trap alone. A good opponent plays 7.e3, so you need to be happy with the normal position too.',
 branches:[
 {name:'The smothered mate trap', from:12, moves:`a3|White asks your bishop to leave. It is a natural move.|a3b4
Ngxe5|You ignore the attack on the bishop.|e5d3
axb4|This is the mistake. White takes the bishop.|
Nd3#|Checkmate. The e2 pawn is pinned by your queen and cannot take, and the white king is boxed in by its own pieces.|d3e1 e7e1`},
 {name:'White protects with 4.Nf3', from:6, moves:`Nf3|White protects the pawn with the knight.|f3e5
Bc5|You attack f2.|c5f2 g4f2
e3|White closes the diagonal.|e3f2
Nc6|You attack e5 again.|c6e5
Be2|White develops.|
Ngxe5|You win the pawn back.|
Nxe5|White trades.|
Nxe5|You take back.|
O-O|White castles.|
O-O|You castle.|
Nc3|White develops.|
Re8|Your rook supports the e5 knight. White has more space and is slightly better.|e8e5`},
 {name:'White takes space with 4.e4', from:6, moves:`e4|White gives the pawn back for a big centre.|d1g4
Nxe5|You take it.|
f4|White chases the knight.|f4e5
Nec6|You step back. White's pawns look strong, but they left weak squares behind them.|
Nf3|White develops.|
Bc5|You take the open diagonal and stop White from castling for now.|c5g1
Nc3|White develops.|
d6|You open the c8 bishop. White has more space, and you have good squares for your pieces.|c8g4`}]},

{id:'answer-english', name:'Answer 1.c4 with 1...e5', side:'b', level:'Next step', group:'Black against 1.d4 and others',
 idea:'White controls d5 from the side. You take the centre with ...e5, develop both knights, and play ...d5 when it works.',
 main:`c4|The English Opening.|c4d5
e5|You take the centre.|
Nc3|White controls d5.|c3d5
Nf6|You control d5 and e4.|f6d5
Nf3|White attacks e5.|f3e5
Nc6|You defend.|c6e5
g3|White prepares a bishop on g2.|f1g2
d5|You open the centre.|d5c4
cxd5|White trades.|
Nxd5|You take back.|
Bg2|The c3 knight attacks yours, and this bishop will join in when the f3 knight moves.|c3d5
Nb6|You step away so that White gains nothing from a trade on d5.|
O-O|White castles.|
Be7|You develop.|
d3|White opens the c1 bishop.|
O-O|You castle.|
a3|White prepares b4.|a3b4
Be6|You develop and look at the queenside.|e6b3
b4|White gains space.|b4b5
f6|You make e5 solid, so White's plan of b5 does not win it. The game is about equal.|f6e5`,
 plan:['Put the queen on d7 and a rook on d8.','Jump to d4 with the c6 knight.','Watch the g2 bishop. It aims at b7 the whole game.'],
 avoid:'Do not leave the e5 pawn with only the c6 knight to protect it. White will chase that knight with b4 and b5.',
 branches:[
 {name:'White plays 4.e3', from:6, moves:`e3|White plans d4.|e3d4
Bb4|You press on the c3 knight.|b4c3
Qc2|White protects it.|c2c3
O-O|You castle.|
Nd5|White jumps in and attacks your bishop.|d5b4 d5f6
Re8|You protect e5 again and let White choose.|e8e5
Qf5|White attacks e5 and f6.|f5e5 f5f6
d6|You protect e5 and uncover your c8 bishop against the queen.|c8f5 d6e5
Nxf6+|White trades with check.|
gxf6|You take back with the pawn, because after the queen capture White trades queens and damages your pawns anyway. The game is about equal.|f6e5`},
 {name:'White plays 4.e4', from:6, moves:`e4|White fixes the centre and leaves a hole on d4.|c6d4
Bb4|You press on c3 and on e4 behind it.|b4c3
d3|White protects e4.|d3e4
d6|You protect e5.|d6e5
g3|White prepares the bishop.|f1g2
a5|You stop White from gaining space with a3 and b4.|a5b4
Bg2|White develops.|
O-O|You castle. The game is about equal, and d4 is a good square for your knight.|c6d4`},
 {name:'White starts with 2.g3', from:2, moves:`g3|White develops the bishop first.|f1g2
Nf6|You control d5.|f6d5
Bg2|The bishop also looks at d5.|g2d5
d5|You open the centre anyway.|d5c4
cxd5|White takes.|
Nxd5|You take back.|
Nc3|White attacks the knight.|c3d5
Nb6|You step away.|
Nf3|White attacks e5.|f3e5
Nc6|You protect it. This is the same position as the main line.|c6e5`}]}
);
