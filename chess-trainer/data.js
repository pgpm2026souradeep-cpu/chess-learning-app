/* Lesson content. Each move is "move|why it is played|arrows". Branches reuse the first `from` half-moves of the main line. */
const OPENINGS = [
{id:'italian', name:'Italian Game', side:'w', level:'Start here', group:'White: 1.e4',
 idea:'Put a pawn in the centre, bring out a knight and a bishop, and castle by move 6. The bishop on c4 looks at f7, the weakest square near the black king.',
 main:`e4|Your pawn takes space in the centre. It also opens a path for your queen and your light-squared bishop.|
e5|Black claims an equal share of the centre.|
Nf3|You bring out a knight and attack the e5 pawn at the same time. A move that does two jobs is usually a good move.|f3e5
Nc6|Black defends the pawn and brings out a knight too.|c6e5
Bc4|The bishop aims at f7. At the start of the game only the king protects that pawn, so it is Black's weakest point.|c4f7
Bc5|Black copies you and looks at f2, your own weakest point.|c5f2
c3|A quiet helper move. It prepares to push a pawn to d4 later, with a pawn ready to take back.|c3d4
Nf6|Black develops and attacks your e4 pawn.|f6e4
d3|You protect e4 and open the way for your other bishop. This calm version is easier to handle than a sharp early d4.|d3e4
d6|Black does the same and protects e5.|d6e5
O-O|Your king is safe, and the rook joins the game. Castling early prevents many quick losses.|
O-O|Black castles too. The opening is nearly over.|
Re1|The rook supports e4 and gets ready for the day the centre opens.|e1e4
a6|Black makes room for the c5 bishop to step back to a7. Now you have a safe, healthy position and need a plan.|c5a7`,
 plan:['Bring the last knight over: Nb1 to d2, then f1, then g3, where it eyes f5.','Play h3 so that nothing can pin your f3 knight from g4.','Push d4 when your pieces support it.'],
 avoid:'Do not move the f3 knight to g5 just because f7 looks weak. If Black has castled, trading two pieces for a rook and a pawn on f7 usually does not pay.',
 branches:[
 {name:'The Fried Liver Attack', from:5, moves:`Nf6|Black brings out the other knight. This leaves the d8 queen blocking nothing and g5 available to your knight.|
Ng5|The knight and bishop now both attack f7. One defender against two attackers is a real threat.|g5f7 c4f7
d5|Black's best answer. It blocks your bishop.|d5c4
exd5|You take, and attack the c6 knight.|d5c6
Nxd5|This natural recapture is the mistake. Moving the other knight to a5 is the move Black should know.|
Nxf7|You give up a knight to drag the king out. It also forks the queen and the rook, so Black has to take.|f7d8 f7h8
Kxf7|Black accepts.|
Qf3+|Check, and a second attacker on the d5 knight.|f3f7 f3d5
Ke6|The only move that keeps the knight protected. The king is now in the middle of the board.|e6d5
Nc3|Another piece piles onto the pinned knight. White is a knight down for a pawn, but the exposed king is hard to defend.|c3d5`},
 {name:'A trap set for you: 3...Nd4', from:5, moves:`Nd4|A trick. Black offers the e5 pawn and hopes that you grab it with the knight, because then ...Qg5 hits your knight and g2 together.|d4f3
Nxd4|The simple cure. Trade the knight instead of taking the pawn.|f3d4
exd4|Black's pawn is pulled away from the centre.|
O-O|You are castled and ahead in development. Black has spent time on a trick and has no pieces out.|`}]},

{id:'london', name:'London System', side:'w', level:'Start here', group:'White: 1.d4 and others',
 idea:'You build the same solid shape against almost everything: pawns on d4, e3 and c3, with the bishop outside them on f4. There is little to memorise.',
 main:`d4|You take the centre with the d-pawn. The queen already protects it, so it is hard to attack early.|d1d4
d5|Black takes an equal share.|
Bf4|The bishop comes out first. If you played e3 first, your own pawn would lock it in.|f4c7
Nf6|A normal developing move.|
e3|This supports d4 and opens the way for the other bishop.|e3d4
c5|Black attacks d4 from the side. This is Black's most active plan.|c5d4
c3|Now if Black takes on d4 you can take back with a pawn and keep the centre.|c3d4
Nc6|More pressure on d4.|c6d4
Nd2|The knight goes to d2, not c3, because the c3 square is used by a pawn. It supports e4 later.|d2e4
e6|Black opens a path for the dark-squared bishop.|
Ngf3|You develop and keep an eye on e5, your best square in this opening.|f3e5
Bd6|Black offers to trade your strong bishop.|d6f4
Bg3|You step back. If Black takes, you take back with the h-pawn and your rook gets an open file.|h2g3
O-O|Black castles.|
Bd3|The bishop points straight at h7. This is the usual attacking setup for White.|d3h7`,
 plan:['Put a knight on e5 and support it with f4.','Aim the queen and the d3 bishop at h7.','If Black trades on g3, use the open h-file for your rook.'],
 avoid:'Do not play the same moves without looking. If Black attacks b2 or d4, answer that first.',
 branches:[{name:'Black attacks b2 with the queen', from:7, moves:`Qb6|The queen attacks b2, which your bishop left behind.|b6b2
Qb3|You protect b2 and offer a queen trade. If Black takes, you take back with the a-pawn and open a file for your rook.|b3b6`}]},

{id:'scotch', name:'Scotch Game', side:'w', level:'Next step', group:'White: 1.e4',
 idea:'You open the centre on move 3. Pieces come out quickly and the plans are clear, so it is good practice for tactics.',
 main:`e4|You take the centre and open lines.|
e5|Black answers in the same way.|
Nf3|You attack e5.|f3e5
Nc6|Black defends it.|c6e5
d4|You challenge the centre at once.|d4e5
exd4|Black takes. If Black ignored it, you would win the e5 pawn or gain space.|
Nxd4|Your knight is strong in the middle, and both your bishops can come out.|
Nf6|Black develops and attacks e4.|f6e4
Nc3|You protect e4 and develop.|c3e4
Bb4|Black pins your knight to the king. A pinned knight cannot move, so it no longer protects e4.|b4c3
Nxc6|Your pinned knight no longer guards e4, so Black threatens to take it. Trade knights first, then the bishop can come to d3 to protect e4.|d4c6
bxc6|Black takes back towards the centre.|
Bd3|The bishop protects e4 and you are ready to castle.|d3e4
d5|Black strikes in the centre.|d5e4
exd5|You trade the pawns.|
cxd5|Black takes back.|
O-O|Your king is safe and the pin no longer matters.|
O-O|The position is about equal and open. Every piece has a clear job.|`,
 plan:['Bring the c1 bishop to g5 to pin the f6 knight.','Move a rook to e1, the open file.','Press on the c7 and d5 pawns. Black has no b-pawn to help protect them.'],
 avoid:'Do not leave e4 without protection after ...Bb4. That pin is Black\'s main weapon.',
 branches:[{name:'Black trades knights early', from:7, moves:`Nxd4|Black trades at once. Many beginners play this.|
Qxd4|Normally an early queen can be chased by a knight on c6. That knight has just been traded, so your queen sits safely in the centre.|d4g7 d4a7
d6|Black opens a path for the c8 bishop.|
Nc3|You develop. You have more space and an easier game.|`}]},

{id:'queens-gambit', name:'Queen\'s Gambit', side:'w', level:'Next step', group:'White: 1.d4 and others',
 idea:'You offer the c-pawn to pull Black\'s d-pawn away from the centre. It is not a true sacrifice, because Black can rarely keep the pawn.',
 main:`d4|You take the centre.|
d5|Black stops you from playing e4 easily.|d5e4
c4|The gambit. You attack d5 from the side with a less valuable pawn.|c4d5
e6|Black supports d5. The cost is that the c8 bishop is now shut in.|e6d5
Nc3|More pressure on d5.|c3d5
Nf6|Black adds a defender.|f6d5
Bg5|You pin the knight to the queen, which weakens its grip on d5.|g5f6
Be7|Black breaks the pin.|
e3|You support d4 and free your last bishop.|
O-O|Black castles.|
Nf3|You develop your last knight.|
Nbd7|Black develops here so that the c-pawn stays free to move.|
Rc1|The rook goes to the c-file, which will probably open.|c1c7
c6|Black builds a solid wall.|c6d5
Bd3|All your minor pieces are out, and you can castle next.|`,
 plan:['Castle, then look for the push e4.','Use the c-file for your rook.','Trade on d5, then push your b-pawn to b5 to weaken Black\'s queenside.'],
 avoid:'Do not hurry to win back the pawn if Black takes on c4. Develop first; you will usually get it back.',
 branches:[{name:'Black takes and holds on to the pawn', from:3, moves:`dxc4|Black accepts the pawn.|
e3|You open your bishop so it attacks c4.|f1c4
b5|Black tries to keep the extra pawn. This is the mistake.|b5c4
a4|You attack the base of the chain.|a4b5
c6|Black supports it.|c6b5
axb5|You trade first.|
cxb5|Black takes back, and the long diagonal to a8 is now empty.|
Qf3|The queen attacks the a8 rook, and Black cannot save everything. Black will have to give up a piece.|f3a8`}]},

{id:'ruy-lopez', name:'Ruy Lopez', side:'w', level:'Know it', group:'White: 1.e4',
 idea:'Like the Italian, but the bishop goes to b5 and presses on the knight that protects e5. It is a deep opening, so learn the first moves and the idea for now.',
 main:`e4|You take the centre.|
e5|Black does too.|
Nf3|You attack e5.|f3e5
Nc6|The knight defends e5.|c6e5
Bb5|You put pressure on the defender of e5.|b5c6
a6|Black asks the bishop what it wants to do.|a6b5
Ba4|You keep the pressure and keep the bishop.|a4c6
Nf6|Black attacks e4.|f6e4
O-O|You castle and let Black take e4 if they want. You can win the pawn back with the rook on the e-file.|
Be7|Black prepares to castle.|
Re1|Now e4 is protected, so your threat to take c6 and then e5 is real.|e1e4
b5|Black drives the bishop back.|b5a4
Bb3|The bishop lands on a good diagonal that points at f7.|b3f7
d6|Black protects e5.|d6e5
c3|You prepare d4 and give the bishop a square on c2.|c3d4
O-O|Black castles.|
h3|You stop a bishop from coming to g4 to pin your knight. Next you will push d4.|h3g4`,
 plan:['Push d4 and build a big centre.','Walk the b1 knight to d2, f1 and g3.','Keep your b3 bishop. It is one of your best pieces.'],
 avoid:'Do not think that Bxc6 followed by Nxe5 wins a free pawn on move 4. The second line below shows why.',
 branches:[{name:'Why taking on c6 does not win a pawn', from:6, demo:1, moves:`Bxc6|You remove the defender of e5.|
dxc6|Black takes back with the d-pawn, which opens the queen's path.|d8d4
Nxe5|You take the pawn, but look at the open d-file.|
Qd4|The queen attacks your knight and your e4 pawn together. This is a fork.|d4e5 d4e4
Nf3|You save the knight and attack the queen.|f3d4
Qxe4+|Black wins the pawn back with check. Nobody is ahead in material, and Black has the two bishops.|e4e1`}]},

{id:'early-queen', name:'Stop the early queen attack', side:'b', level:'Start here', group:'Black against 1.e4',
 idea:'At your level many opponents bring the queen out on move 2 and hope for a four-move checkmate. Stay calm, protect f7, and win time by attacking the queen.',
 main:`e4|White opens normally.|
e5|You take your share of the centre.|
Qh5|The queen comes out early. It attacks e5 and looks at f7.|h5e5 h5f7
Nc6|Protect e5 first, with a developing move.|c6e5
Bc4|Now White threatens Qxf7 checkmate.|h5f7 c4f7
g6|You block the queen's path to f7 and attack it.|g6h5
Qf3|The queen moves again and renews the threat on f7.|f3f7
Nf6|The knight blocks the file. You have two knights out, and White has moved the queen twice.|f6e4
Ne2|White develops, but the queen is taking the knight's best square.|
Bg7|Your king can castle next. You have the easier game.|`,
 plan:['Castle quickly.','Keep ...Nd4 in mind. It would hit the f3 queen and the c2 pawn, but for now the e2 knight covers that square.','Push ...d6 and develop your c8 bishop.'],
 avoid:'Do not answer 3.Bc4 with 3...Nf6. It attacks the queen but allows 4.Qxf7 checkmate.',
 branches:[{name:'White keeps attacking f7', from:8, moves:`Qb3|The queen lines up behind the bishop, and both attack f7.|b3f7 c4f7
Nd4|You ignore it and hit the queen.|d4b3 d4c2
Bxf7+|White takes the pawn with check.|
Ke7|The king steps up. It looks strange, but White's queen and bishop are both in trouble.|e7f7
Qc4|The queen saves itself and keeps protecting the bishop.|c4f7
b5|You chase the queen again. It has no safe square that still protects the bishop, so you win a piece.|b5c4`}]},

{id:'two-knights', name:'Two Knights Defence', side:'b', level:'Start here', group:'Black against 1.e4',
 idea:'Your answer to the Italian Game. You develop with an attack on e4, and you learn the one line that saves you from the Fried Liver.',
 main:`e4|White takes the centre.|
e5|You do the same.|
Nf3|White attacks e5.|f3e5
Nc6|You defend and develop.|c6e5
Bc4|The Italian Game.|c4f7
Nf6|You attack e4 at once.|f6e4
Ng5|The sharpest try. Two pieces attack f7.|g5f7 c4f7
d5|You block the bishop and open your own.|d5c4
exd5|White takes.|
Na5|The key move. Do not take back on d5. Attack the bishop instead.|a5c4
Bb5+|White checks to save the bishop.|b5e8
c6|You block and attack the bishop again.|c6b5
dxc6|White takes a second pawn.|
bxc6|You take back and hit the bishop once more. You are one pawn down, but well ahead in development.|c6b5
Be2|The bishop retreats.|
h6|Now you chase the knight.|h6g5
Nf3|It retreats too.|
e4|And you chase it again. White keeps moving the same pieces.|e4f3
Ne5|The knight finds a square.|
Bd6|You develop with another attack. You have active pieces for the pawn.|d6e5`,
 plan:['Castle and use your lead in development before White catches up.','Bring the a5 knight back into play, for example through b7.','Aim your bishops at the white king.'],
 avoid:'Do not play 5...Nxd5 unless you have studied it. It allows the Fried Liver Attack shown in the Italian Game lesson.',
 branches:[{name:'White plays quietly with d3', from:6, moves:`d3|White protects e4. You will meet this often.|d3e4
Be7|A solid square. You are ready to castle.|
O-O|White castles.|
O-O|So do you.|
Re1|White supports e4.|
d6|You protect e5 and free the c8 bishop. The position is about equal.|d6e5`}]},

{id:'caro-kann', name:'Caro-Kann Defence', side:'b', level:'Start here', group:'Black against 1.e4',
 idea:'You prepare ...d5 with the c-pawn, so your light-squared bishop can come out before you close the door with ...e6. It is solid and has few early traps.',
 main:`e4|White takes the centre.|
c6|A small move with a big point: next you play ...d5 and can take back with a pawn.|c6d5
d4|White builds a full centre.|
d5|You challenge it at once.|d5e4
e5|White pushes past and gains space. This is the Advance Variation.|
Bf5|Bring this bishop out now. After ...e6 it would be stuck behind your pawns.|
Nf3|White develops.|
e6|You lock in a strong chain with the bad bishop already outside it.|e6d5
Be2|White prepares to castle.|
Nd7|You support a later ...c5.|d7c5
O-O|White castles.|
Ne7|This knight usually goes to f6, but White's pawn covers that square. From e7 it can go to g6, or to c6 once your c-pawn has moved.|e7g6`,
 plan:['Push ...c5 to attack the d4 pawn, the base of White\'s chain.','Finish development and castle.','Keep your f5 bishop, or trade it for White\'s good d3 bishop.'],
 avoid:'Do not play ...e6 before your bishop has left c8. That gives away the main benefit of this opening.',
 branches:[
 {name:'White trades on d5', from:4, moves:`exd5|The Exchange Variation, which is common at your level.|
cxd5|Take back with the c-pawn and keep a pawn in the centre.|
Bd3|White stops your bishop from reaching f5.|d3f5
Nc6|You develop and attack d4.|c6d4
c3|White protects it.|
Nf6|You develop again.|
Bf4|White develops.|
Bg4|Your bishop comes out here instead. If White blocks with a knight, you pin it.|g4d1`},
 {name:'White defends e4 with a knight', from:4, moves:`Nc3|White protects e4.|c3e4
dxe4|You take, because there is no better way to free your bishop.|
Nxe4|White takes back.|
Bf5|You develop and attack the knight.|f5e4
Ng3|The knight attacks your bishop.|g3f5
Bg6|You step back and keep the bishop.|
h4|White threatens to trap the bishop with h5.|h4h5
h6|This gives the bishop an escape square on h7.|g6h7
Nf3|White develops.|
Nd7|You stop the knight from jumping to e5.|d7e5`}]},

{id:'french', name:'French Defence', side:'b', level:'Next step', group:'Black against 1.e4',
 idea:'You let White take space and then attack the centre with ...c5. Your problem piece is the c8 bishop, which sits behind your own pawns.',
 main:`e4|White takes the centre.|
e6|You prepare ...d5.|e6d5
d4|White builds.|
d5|You challenge e4.|d5e4
e5|White gains space. The pawns are now locked.|
c5|Attack the pawn chain at its base. The base is d4, which holds up e5.|c5d4
c3|White supports d4.|c3d4
Nc6|You add a second attacker.|c6d4
Nf3|White adds a defender.|f3d4
Qb6|You add a third attacker and also look at b2.|b6d4 b6b2
Be2|White develops.|
cxd4|You trade to leave d4 as a fixed target.|
cxd4|White takes back.|
Nge7|The knight is heading for f5, where it attacks d4 again. It cannot use f6, because the e5 pawn covers that square.|e7f5 f5d4`,
 plan:['Pile up on d4 with the knights and the queen.','Look for ...f6 later to attack the front of the chain.','Find a job for the c8 bishop, often through d7.'],
 avoid:'Do not take on d4 without counting attackers and looking for a check. The second line shows a trap.',
 branches:[
 {name:'The trap on d4', from:10, moves:`Bd3|White develops the bishop and seems to leave d4 short of protection.|
cxd4|You trade first.|
cxd4|White takes back.|
Bd7|The correct move. If you grabbed d4 now, White would trade knights there and then check with Bb5, winning your queen.|d7b5`},
 {name:'White trades on d5', from:4, moves:`exd5|The Exchange Variation.|
exd5|Your problem bishop is suddenly free.|c8g4
Nf3|White develops.|
Nf6|So do you.|
Bd3|White develops.|
Bd6|You mirror it.|
O-O|White castles.|
O-O|You castle. The position is equal and symmetrical.|`}]},

{id:'sicilian', name:'Sicilian Defence', side:'b', level:'Know it', group:'Black against 1.e4',
 idea:'You fight for d4 with a side pawn, so the two sides get different positions. It is popular at all levels but needs more study, so know the shape before you rely on it.',
 main:`e4|White takes the centre.|
c5|You control d4 without copying White.|c5d4
Nf3|White prepares d4.|f3d4
d6|You cover e5 and open the c8 bishop.|d6e5
d4|White opens the centre.|
cxd4|You trade a side pawn for a centre pawn, which is a small long-term gain.|
Nxd4|White has faster development. You have the extra centre pawn and an open c-file.|
Nf6|You attack e4, which makes White block the c-pawn with a knight.|f6e4
Nc3|White protects e4.|c3e4
g6|This is the Dragon. The bishop is going to g7.|f8g7
Be2|White takes a quiet setup.|
Bg7|The bishop sits on the long diagonal. It becomes strong whenever your f6 knight moves away.|
O-O|White castles.|
O-O|You castle behind a strong bishop.|
Be3|White supports the d4 knight.|e3d4
Nc6|You develop and press on d4.|c6d4`,
 plan:['Use the half-open c-file with a rook on c8.','Keep the g7 bishop. It attacks and defends.','Look for the push ...d5 to free your game.'],
 avoid:'Do not trade the g7 bishop for a knight without a good reason. The squares around your king become weak.',
 branches:[{name:'White plays 2.c3', from:2, moves:`c3|White wants d4 with a pawn ready to take back.|c3d4
Nf6|You attack e4 while White cannot use c3 for a knight.|f6e4
e5|White pushes the pawn at your knight.|e5f6
Nd5|The knight is safe here, because no white knight can come to c3 to chase it.|
d4|White builds the centre.|
cxd4|You trade.|
Nf3|White develops before taking back.|
Nc6|You develop and attack the e5 pawn.|c6e5`}]},

{id:'qgd', name:'Answer 1.d4 with 1...d5', side:'b', level:'Start here', group:'Black against 1.d4 and others',
 idea:'One solid setup for all games that start with 1.d4: pawns on d5 and e6, knight on f6, bishop on e7, then castle and hit back with ...c5.',
 main:`d4|White takes the centre with the d-pawn.|
d5|You stop White from getting both d4 and e4.|d5e4
c4|The Queen's Gambit.|c4d5
e6|You support d5 with a pawn. You do not need the c4 pawn.|e6d5
Nc3|White adds pressure.|c3d5
Nf6|You add a defender.|f6d5
Nf3|White develops.|
Be7|You prepare to castle, and you avoid a pin from g5.|
Bf4|The bishop takes an active square.|
O-O|Your king is safe by move 5.|
e3|White opens the other bishop.|
c5|Now that you are castled, you hit the centre.|c5d4
dxc5|White takes.|
Bxc5|You take back with an active bishop. Later you can play ...Nc6 and ...a6.|`,
 plan:['Bring out the knight to c6 and the queen to e7 or a5.','Move a rook to d8 to face White\'s queen.','Solve the c8 bishop with ...b6 and ...Bb7, or with a later ...e5.'],
 avoid:'Do not take on c4 and then try to defend that pawn. The Queen\'s Gambit lesson shows how it goes wrong.',
 branches:[
 {name:'The Elephant Trap', from:6, moves:`Bg5|White pins your knight to the queen.|g5d8
Nbd7|You develop, and you set a trap.|
cxd5|White trades.|
exd5|You take back.|
Nxd5|White thinks that your f6 knight is pinned and that the pawn is free. This is the mistake.|
Nxd5|You move the pinned knight anyway and let White take the queen.|
Bxd8|White takes it.|
Bb4+|Check. The queen is White's only way to block.|b4e1
Qd2|Forced.|
Bxd2+|You win the queen back with check.|
Kxd2|White takes back.|
Kxd8|You take the bishop. Count the pieces: you are a knight ahead for one pawn.|`},
 {name:'Against the London System', from:2, moves:`Bf4|The London. The same setup works here.|
Nf6|You develop.|
e3|White supports d4.|
c5|You attack d4 early.|c5d4
c3|White supports it.|
Nc6|More pressure.|c6d4
Nd2|White develops.|
e6|You open the f8 bishop.|
Ngf3|White develops.|
Bd6|You offer to trade White's best bishop.|d6f4
Bg3|White keeps the tension.|
O-O|You are castled, and the position is about equal.|`}]},

{id:'kings-indian', name:'King\'s Indian Defence', side:'b', level:'Know it', group:'Black against 1.d4 and others',
 idea:'You let White build a large centre, castle quickly, then attack it with ...e5 and later ...f5. It gives you attacking chances but can feel cramped.',
 main:`d4|White takes the centre.|
Nf6|You stop e4 for now without fixing your pawns.|f6e4
c4|White takes more space.|
g6|You prepare to put the bishop on the long diagonal.|f8g7
Nc3|White prepares e4.|c3e4
Bg7|The bishop looks at the centre from a distance. It wakes up when the f6 knight moves.|
e4|White has a big centre. That is part of your plan.|
d6|You stop e5 and prepare your own ...e5.|d6e5
Nf3|White develops.|
O-O|You castle by move 5.|
Be2|White prepares to castle.|
e5|Your counterattack in the centre.|e5d4
O-O|White castles. Winning the e5 pawn does not work well for White, as the second line shows.|
Nc6|You add pressure on d4.|c6d4
d5|White closes the centre and attacks your knight.|d5c6
Ne7|The knight heads for the kingside, where you will attack.|e7g6`,
 plan:['Move the f6 knight away, then push ...f5.','Push your kingside pawns at the white king.','White will attack on the other side with c5, so do not waste time.'],
 avoid:'Do not sit still. If you never play ...e5 or ...c5, White\'s extra space will slowly squeeze you.',
 branches:[{name:'White grabs the e5 pawn', from:12, moves:`dxe5|White tries to win a pawn.|
dxe5|You take back.|
Qxd8|White trades queens to remove a defender.|
Rxd8|You take back with the rook.|
Nxe5|White takes the pawn, but your g7 bishop is behind that knight.|
Nxe4|The f6 knight jumps away and uncovers your bishop, so you win the pawn back.|g7e5
Nxe4|White takes the knight.|
Bxe5|You take the other knight. Material is level again.|`}]}
];

/* Positions. sol = your move, reply, your move ... each with a note. alt = other first moves that work equally well. */
const POSITIONS = [
{id:'mate-f7', group:'Attacking patterns', name:'Checkmate on f7', side:'w', pre:'e4 e5 Qh5 Nc6 Bc4 Nf6', ask:'Black attacked your queen but forgot a weakness. Finish the game.', hint:'Which black pawn is protected only by the king?',
 sol:`Qxf7#|The queen takes f7 and the bishop protects it, so the king cannot take back.`, learn:'A queen beside the king is only checkmate if another piece protects it.'},
{id:'back-rank', group:'Attacking patterns', name:'Back-rank mate', side:'w', fen:'6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1', ask:'The black king is trapped behind its own pawns. Use that.', hint:'Which row is empty of defenders?',
 sol:`Rd8#|The rook checks along the last row, and the pawns on f7, g7 and h7 block every escape.`, learn:'Give your own king an escape square with h3 or g3 before the rooks get active.'},
{id:'smothered', group:'Attacking patterns', name:'Smothered mate', side:'w', fen:'6rk/6pp/8/6N1/8/8/5PPP/6K1 w - - 0 1', ask:'The black king has no free squares at all. Find the check.', hint:'Only one piece can check over other pieces.',
 sol:`Nf7#|A knight check cannot be blocked, and Black's own rook and pawns take away every square.`, learn:'When a king is boxed in by its own pieces, look for a knight check.'},
{id:'fork', group:'Attacking patterns', name:'Knight fork', side:'w', fen:'r3kb1r/ppp2ppp/2n5/3N4/8/8/PPP2PPP/R3KB1R w KQkq - 0 1', ask:'Attack two things at once with one move.', hint:'Look for a knight check that also hits a rook.',
 sol:`Nxc7+|The knight checks the king and attacks the a8 rook. Black must answer the check, so you win the rook.`, learn:'A fork works best when one of the two targets is the king.', arrows:'c7e8 c7a8'},
{id:'pin', group:'Attacking patterns', name:'Pin the queen', side:'w', fen:'4k3/ppp2ppp/8/4q3/8/8/PPP2PPP/R4K2 w - - 0 1', ask:'The black queen and king stand on the same file. Punish it.', hint:'Put a protected piece on that file.',
 sol:`Re1|The queen cannot leave the file, because the king is behind it. Your king protects the rook, so you win the queen for a rook.`, learn:'Before you put your king and queen on one line, check whether a rook or bishop can reach it.', arrows:'e1e8'},
{id:'skewer', group:'Attacking patterns', name:'Skewer', side:'w', fen:'4q3/6pp/8/4k3/8/8/6PP/R5K1 w - - 0 1', ask:'The king stands in front of the queen this time. Win the queen.', hint:'Check the king along the file.',
 sol:`Re1+|The king has to step off the file.
Kd6|Black moves out of check.
Rxe8|And the queen behind it falls.`, learn:'A skewer is a pin turned around: the more valuable piece is in front and has to move.'},
{id:'discovery', group:'Attacking patterns', name:'Discovered attack', side:'w', pre:'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4 Nxd4 Nxd4 Qxd4', ask:'This comes from the French Defence. Black grabbed on d4. What did they miss?', hint:'Your own bishop blocks your queen. Move it with check.',
 sol:`Bb5+|The bishop checks, and your queen on d1 now attacks the queen on d4.
Bd7|Black blocks the check.
Bxd7+|Trade bishops first, again with check, so Black has no time to save the queen.
Kxd7|Black takes back.
Qxd4|Now you take the queen.`, learn:'When your own piece blocks an attack, moving it with check is often decisive.'},
{id:'fried-liver', group:'Attacking patterns', name:'Fried Liver sacrifice', side:'w', pre:'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5', ask:'Black has just taken on d5. Start the attack.', hint:'Which square have your knight and bishop both been watching?',
 sol:`Nxf7|You fork the queen and the rook, so Black must take.
Kxf7|The king comes out.
Qf3+|Check, and an attack on the d5 knight.
Ke6|Black protects it.
Nc3|You add another attacker to the pinned knight.`, learn:'Giving up a knight can be worth it when the enemy king ends up in the centre and your pieces join quickly.'},
{id:'legal', group:'Attacking patterns', name:'Legal\'s mate', side:'w', pre:'e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6', ask:'Your f3 knight looks pinned to the queen. Is it really?', hint:'Three small pieces can give checkmate if Black takes your queen.',
 sol:`Nxe5|You ignore the pin. If Black takes this knight, you take the g4 bishop and are a pawn ahead.
Bxd1|Black takes the queen.
Bxf7+|Check. The king has one square.
Ke7|Forced.
Nd5#|Two knights and a bishop cover every square.`, learn:'A pin to the queen is not absolute. If moving gives you something bigger, the piece may move.'},

{id:'plan-french', group:'Pawn structures and plans', name:'Attack the base of a chain', side:'b', pre:'e4 e6 d4 d5 e5', ask:'White has more space. Where do you strike?', hint:'A pawn chain is weakest at the back, where no pawn protects it.',
 sol:`c5|You attack d4, which holds up the e5 pawn.`, learn:'With locked pawns, attack the base of the chain. Here it is d4.', arrows:'c5d4 d4e5', plan:1},
{id:'plan-kid', group:'Pawn structures and plans', name:'Attack where your pawns point', side:'b', pre:'d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Nd3', ask:'The centre is closed. Your pawns on d6 and e5 point at the kingside. Start your attack.', hint:'Your knight has just moved off f6 to free a pawn.',
 sol:`f5|You attack e4 and open lines towards the white king.`, learn:'When the centre is closed, play on the side your pawn chain points to.', arrows:'f5e4', plan:1},
{id:'plan-london', group:'Pawn structures and plans', name:'Use an outpost', side:'w', pre:'d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6 Ngf3 Bd6 Bg3 O-O Bd3 b6', ask:'You are in the London System. Which piece wants a better square?', hint:'Your pawn on d4 supports a square in Black\'s half.',
 sol:`Ne5|The knight is supported by d4 and by the bishop on g3. It can later be backed up with f4.`, learn:'An outpost is a square your pawns support and enemy pawns cannot easily attack. Knights love them.', arrows:'d4e5 g3e5', plan:1},
{id:'plan-carlsbad', group:'Pawn structures and plans', name:'Two pawns against three', side:'w', fen:'r1bqrnk1/pp2bppp/2p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 w - - 0 11', ask:'You have two queenside pawns and Black has three. How do you create a weakness?', hint:'Push a pawn that your rook already supports.',
 sol:`b4|You plan b5 and a trade on c6. Black will be left with a weak pawn there.`, learn:'This is called a minority attack. You use fewer pawns to damage a bigger group.', arrows:'b4b5 b5c6', plan:1},
{id:'plan-caro', group:'Pawn structures and plans', name:'Free your position', side:'b', pre:'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 Nd7 O-O Ne7 c3', ask:'You are in the Caro-Kann and have less space. Which pawn move challenges White?', hint:'Look at d4 again. Your c-pawn is the tool.',
 sol:`c5|You attack d4 and give your pieces more room.`, learn:'When you have less space, look for one pawn move that attacks the enemy centre. That move is called a pawn break.', arrows:'c5d4', plan:1},

{id:'ladder', group:'Endgames', name:'Two-rook ladder', side:'w', fen:'6k1/1R6/R7/8/8/8/8/6K1 w - - 0 1', ask:'One rook already holds the seventh row. Finish the game.', hint:'The other rook takes the next row.',
 sol:`Ra8#|One rook covers row 7 and the other checks on row 8.`, learn:'Two rooks can push a king to the edge row by row, without help from your king.'},
{id:'queen-mate', group:'Endgames', name:'Queen mate without stalemate', side:'w', fen:'7k/4Q3/5K2/8/8/8/8/8 w - - 0 1', ask:'Give checkmate in one. Be careful, because one tempting move is a draw.', hint:'Put the queen next to the king, protected by your own king.',
 sol:`Qg7#|Your king protects the queen, so it cannot be taken.`, learn:'Moving the queen to f7 here would be stalemate: Black is not in check and has no legal move. Before each quiet queen move, check that the other king can still move.'},
{id:'square-rule', group:'Endgames', name:'The rule of the square', side:'w', fen:'8/8/5k2/1P6/8/8/8/K7 w - - 0 1', ask:'Can your pawn queen without help from the king?', hint:'Draw a square from the pawn to the last row. Is the black king inside it after your move?',
 sol:`b6|The black king is now outside the square b6, b8, d8, d6, so it arrives too late.
Ke7|It runs.
b7|The pawn stays ahead.
Kd7|One step short.
b8=Q|You have a new queen.`, learn:'If the defending king cannot step into the square on its move, the pawn wins the race.'},
{id:'opposition', group:'Endgames', name:'Step straight back', side:'b', fen:'8/4k3/4P3/3K4/8/8/8/8 b - - 0 1', ask:'You are a pawn down. Only one king move saves the draw.', hint:'You want to answer the white king by standing directly in front of it.',
 sol:`Ke8|Straight back. Now wherever White's king goes, you can face it.
Kd6|White comes forward.
Kd8|You stand directly opposite. This is called having the opposition.
e7+|White pushes.
Ke8|Now White must give up the pawn or play Ke6, which is stalemate.`, learn:'When defending against one pawn, go straight back, then face the enemy king.'},
{id:'philidor', group:'Endgames', name:'Hold a rook ending', side:'b', fen:'4k3/7R/8/3KP3/8/8/8/1r6 b - - 0 1', ask:'You are a pawn down in a rook ending. Set up the drawing wall.', hint:'Stop the white king from reaching its sixth row.',
 sol:`Rb6|Your rook guards the whole row, so the white king cannot advance. A few other rook moves also hold, but this is the easiest to remember.
e6|White pushes the pawn, which takes away the king's shelter.
Rb1|Now go far away, ready to check from behind.
Kd6|White threatens mate.
Rd1+|The king has nowhere to hide from the checks, so the game is a draw.`, learn:'This is the Philidor position. Keep your rook on that row until the pawn moves there, then give checks from behind.', plan:1},
{id:'lucena', group:'Endgames', name:'Win a rook ending', side:'w', fen:'1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1', ask:'Your king is stuck in front of its own pawn. Get it out safely.', hint:'Push the black king one more file away first.',
 sol:`Rd1+|You drive the king away.
Ke7|It has to step back.
Rd4|The clever move. The rook will shield your king from checks later. This is called building a bridge.
Ra1|Black waits.
Kc7|Your king comes out.
Rc1+|Black checks.
Kb6|You step towards the pawn.
Rb1+|Another check.
Kc6|You keep going.
Rc1+|Another check.
Kb5|You come down next to your rook.
Rb1+|The last check.
Rb4|The rook blocks the check, and the pawn will queen.`, learn:'This is the Lucena position. Reach it and play it carefully, and you win.', plan:1}
];
