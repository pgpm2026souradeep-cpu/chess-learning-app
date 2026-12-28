/* Chess course from 600 up. Written for this app; quiz positions marked by no source are composed for the lesson, the others come from the Lichess puzzle database (CC0). Built from chess-trainer-build/course-src. */
const COURSE = [
 {
  "id": "c-safety",
  "unit": "Tactics",
  "name": "Is anything loose?",
  "goal": "Spot pieces that can be taken for free, both yours and theirs.",
  "steps": [
   {
    "title": "Loose pieces",
    "text": "A piece is loose when nothing protects it. If it is also attacked, it can simply be taken. Here Black has brought out a bishop but forgotten the e5 pawn. No black piece protects it.",
    "fen": "rnbqk1nr/pppp1ppp/8/2b1p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
    "arrows": "f3e5",
    "line": "Nxe5|A free pawn. Black has nothing that can take back.|"
   },
   {
    "title": "What did their last move do?",
    "text": "Before you think about your own plan, look at the move just played. White has put a knight on g5. Together with the c4 bishop it now attacks f7. Watch what happens if Black does not notice.",
    "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 5 4",
    "arrows": "g5f7 c4f7",
    "flip": 1,
    "line": "h6|Black attacks the knight, but misses the threat.|h6g5\nNxf7|The knight takes f7 and attacks the queen and the rook at once.|f7d8 f7h8"
   },
   {
    "title": "What did your move leave behind?",
    "text": "Every move also gives something up. The black knight on c6 protects the e5 pawn. If it leaves, the pawn is loose.",
    "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/3P1N2/PPP2PPP/RNBQKB1R b KQkq - 0 3",
    "arrows": "c6e5",
    "flip": 1,
    "line": "Nd4|The knight looks active here, but it has stopped protecting e5.|\nNxe5|White takes a free pawn.|"
   },
   {
    "title": "The safety check",
    "text": "Ask three questions on every turn. One: what does their last move attack? Two: is my chosen move safe on its new square? Three: what have I stopped protecting? In this position White wants to castle. Nothing is attacked, nothing is left behind, so it is fine.",
    "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
    "line": "O-O|A safe and useful move.|"
   }
  ],
  "remember": [
   "Loose means that nothing protects it.",
   "Look at what their last move attacks before you plan your own.",
   "Ask what your move stops protecting."
  ],
  "quiz": [
   {
    "type": "move",
    "fen": "rn2kbnr/ppp1pppp/8/3q1b2/8/2N5/PPPP1PPP/R1BQKBNR w KQkq - 2 4",
    "ask": "Black has just moved the bishop to f5. What did they miss?",
    "hint": "What does your c3 knight attack?",
    "sol": "Nxd5|You take the queen for nothing. Black had to move it."
   },
   {
    "type": "choice",
    "ask": "Black has just pushed a pawn to h6. What is the threat?",
    "fen": "rnbqkb1r/ppp2pp1/4pn1p/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR w KQkq - 0 5",
    "options": [
     "Taking your bishop on g5",
     "Checkmate",
     "Castling",
     "There is no threat"
    ],
    "answer": 0,
    "why": "The h6 pawn attacks the g5 bishop. A bishop is worth about three pawns, so you should move it or trade it."
   },
   {
    "type": "square",
    "fen": "3r2k1/pp3ppp/2n5/8/6b1/8/PP3PPP/2R1R1K1 w - - 0 1",
    "ask": "Leave out the pawns and the king. Which black piece is loose?",
    "squares": [
     "g4"
    ],
    "why": "The c6 knight protects the rook on d8, and the b7 pawn protects the knight. Nothing protects the bishop on g4."
   },
   {
    "type": "choice",
    "ask": "Black attacks your bishop with a pawn. Which of these moves loses the bishop?",
    "fen": "r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4",
    "options": [
     "Nc3",
     "Ba4",
     "Bxc6"
    ],
    "answer": 0,
    "why": "Nc3 is a normal developing move, but it ignores the threat, and Black plays axb5. Stepping back to a4 and trading on c6 are both fine."
   }
  ]
 },
 {
  "id": "c-count",
  "unit": "Tactics",
  "name": "Counting attackers and defenders",
  "goal": "Work out who wins a fight over one square before you start it.",
  "steps": [
   {
    "title": "Count both sides",
    "text": "Look at the d5 pawn. White attacks it twice, with the knight and the bishop. Black protects it once, with the knight. More attackers than defenders usually means that you can win it.",
    "fen": "6k1/pp3ppp/5n2/3p4/8/2N2B2/PP3PPP/6K1 w - - 0 1",
    "arrows": "c3d5 f3d5",
    "line": "Nxd5|First capture.|\nNxd5|Black takes back.|\nBxd5|Second capture. You gave a knight and took a knight and a pawn.|"
   },
   {
    "title": "Enough defenders",
    "text": "Now Black also has a pawn on e6, so d5 has two defenders against two attackers. That is enough. See what happens if White takes anyway.",
    "fen": "6k1/pp3ppp/4pn2/3p4/8/2N2B2/PP3PPP/6K1 w - - 0 1",
    "arrows": "e6d5 f6d5",
    "line": "Nxd5|White takes a pawn worth 1.|\nexd5|Black takes a knight worth 3 with a pawn.|\nBxd5|White takes another pawn.|\nNxd5|Black takes the bishop. White gave up 6 points for 2.|"
   },
   {
    "title": "Start with the cheapest piece",
    "text": "Numbers are not everything. The value of each piece matters too. The black knight on d5 is protected by the e6 pawn and the rook. If you take with the rook you lose a rook for a knight. If you take with the pawn you win a knight for a pawn.",
    "fen": "3r2k1/pp3ppp/4p3/3n4/4P3/5N2/PP3PPP/3R2K1 w - - 0 1",
    "arrows": "e4d5",
    "line": "exd5|Always look at the pawn capture first.|\nexd5|Black gets a pawn back. You have won a knight for a pawn.|"
   }
  ],
  "remember": [
   "To win something that is protected, you usually need more attackers than there are defenders.",
   "Take with the cheapest piece first.",
   "Usual values: pawn 1, knight 3, bishop 3, rook 5, queen 9."
  ],
  "quiz": [
   {
    "type": "choice",
    "ask": "White attacks the e5 knight twice and Black protects it twice. What happens if White takes on e5 and, after Black takes back, takes again with the rook?",
    "fen": "r5k1/ppp2ppp/2np4/4n3/8/5N2/PPP2PPP/4R1K1 w - - 0 1",
    "options": [
     "White wins a knight",
     "It is an even trade",
     "White loses a rook for a knight or a pawn"
    ],
    "answer": 2,
    "why": "The first capture is a fair trade of knights. The second is a mistake, because a second defender takes the rook."
   },
   {
    "type": "square",
    "fen": "6k1/1p3ppp/p1p5/4p3/8/8/PP3PPP/2R1R1K1 w - - 0 1",
    "ask": "Which black pawn can White take for free right now?",
    "squares": [
     "e5"
    ],
    "why": "The rook on e1 attacks e5 and nothing protects it. The c6 pawn is attacked too, but the b7 pawn guards it."
   },
   {
    "type": "choice",
    "ask": "You take a bishop and a pawn, and lose a rook. Using the usual values, how did you do?",
    "options": [
     "You gained one point",
     "You lost about one point",
     "It is exactly even"
    ],
    "answer": 1,
    "why": "A bishop and a pawn are 3 + 1 = 4. A rook is 5. The values are a guide and not a law, but this is normally a small loss."
   },
   {
    "type": "move",
    "fen": "3r2k1/5ppp/p3p3/1p1n4/2P5/5N2/PP3PPP/3R2K1 w - - 0 1",
    "ask": "The d5 knight has two defenders. How do you win material anyway?",
    "hint": "Use the cheapest attacker.",
    "sol": "cxd5|You take a knight with a pawn. Black can take back, but only gets the pawn.",
    "wrong": {
     "Rxd5": "Black takes back, and you have given a rook for a knight."
    }
   }
  ]
 },
 {
  "id": "c-forcing",
  "unit": "Tactics",
  "name": "Checks, captures, threats",
  "goal": "Look at the most forcing moves first, in a fixed order.",
  "steps": [
   {
    "title": "Checks come first",
    "text": "A forcing move leaves the other side few replies, so it is easier to calculate. Checks are the most forcing. White has several checks here. The best is the knight check: the e7 bishop would like to take the knight, but it is stuck in front of its king.",
    "fen": "r1q1k2r/1b2bp1p/pp3n2/1N2Q3/3p4/3P3P/PPP2PP1/R3KB1R w KQkq - 1 16",
    "line": "Nd6+|The bishop on e7 cannot move, because your queen would then attack the king.\nKf8|The king steps away.\nNxc8|You win the queen. The check gave Black no time to save it.",
    "arrows": "b5d6"
   },
   {
    "title": "Captures come second",
    "text": "Look at every capture, even the ones that seem silly. Giving a queen for a pawn looks absurd, until you see the next move.",
    "fen": "3r2rk/pp2qppp/8/3pP1R1/7Q/2PP4/P1PK3P/6R1 w - - 0 27",
    "line": "Qxh7+|A capture and a check.\nKxh7|Black has only this move.\nRh5#|The rook checks along the open file. The other rook now covers g6, and Black’s own pieces block the rest."
   },
   {
    "title": "Threats come third",
    "text": "A threat is a move that would win something next turn. Here the rook joins the queen, and now Qxg7 would be checkmate. Black has to react.",
    "fen": "1r3rk1/p4pp1/q3p2p/3pP2P/P1p3Q1/1P2R3/2P3P1/R6K w - - 0 23",
    "line": "Rg3|Queen and rook now both aim at g7.\ng5|Black blocks the line with a pawn.\nhxg6|You take the pawn as it passes. This special capture is called en passant. The king is open and the attack goes on.",
    "arrows": "g3g7"
   }
  ],
  "remember": [
   "Search in this order: checks, captures, threats.",
   "Look at every check, even one that seems to lose a piece.",
   "Do the same search for your opponent before you move."
  ],
  "quiz": [
   {
    "type": "choice",
    "ask": "How many different checks can White give in this position?",
    "fen": "6k1/5ppp/8/3N4/8/8/1Q3PPP/6K1 w - - 0 1",
    "options": [
     "One",
     "Two",
     "Three",
     "Four"
    ],
    "answer": 3,
    "why": "Qb8, Qxg7, Ne7 and Nf6 are all checks. Some are bad moves, but you only know that after you have looked at them."
   },
   {
    "type": "move",
    "fen": "r5k1/pRp3p1/5q1p/8/5Q2/6P1/P4P1P/7K b - - 0 29",
    "ask": "You are Black, and the two queens face each other. Find a check that wins something.",
    "hint": "Which check also looks at b7?",
    "sol": "Qc6+|The queen checks along the long diagonal and attacks the rook on b7.\nf3|White blocks.\nQxb7|You take the rook."
   },
   {
    "type": "move",
    "fen": "2k4r/pp3p2/2pppQ2/8/2P5/3PPbP1/PP3P2/R4KRr b - - 0 28",
    "ask": "You are Black. White has just taken your queen. Look at your checks before you worry about it.",
    "hint": "Your rook on h1 can capture with check.",
    "sol": "Rxg1+|You remove the rook that guards the king.\nKxg1|The king takes back.\nRh1#|The second rook arrives. The bishop on f3 protects it and covers g2."
   },
   {
    "type": "move",
    "fen": "3k2r1/p1p2pr1/1p1pp3/2P2p1p/8/2P2P2/PP3R1P/6QK b - - 0 27",
    "ask": "You are Black. White’s queen has just taken yours on g1. You have one capture that ends the game.",
    "hint": "Look down the g-file.",
    "sol": "Rxg1#|The rooks work together on the g-file, so the king cannot take back."
   }
  ]
 },
 {
  "id": "c-mates",
  "unit": "Tactics",
  "name": "Four mating pictures",
  "goal": "Recognise common checkmates so that you see them without calculating.",
  "steps": [
   {
    "title": "Queen and helper",
    "text": "The queen lands next to the king and another piece protects her. Here the knight on g5 is the helper. The f8 rook blocks its own king.",
    "fen": "5rk1/5ppp/8/6N1/8/7Q/5PPP/6K1 w - - 0 1",
    "arrows": "h3h7 g5h7",
    "line": "Qxh7#|The king cannot take, because the knight protects the queen.|"
   },
   {
    "title": "Queen and bishop in one line",
    "text": "Two pieces lined up on the same diagonal are called a battery. White’s bishop on c2 looks at h7. If the queen steps in front of it, both aim at h7, and the bishop protects her when she lands there.",
    "fen": "5rk1/5ppp/8/8/8/2Q5/2B2PPP/6K1 w - - 0 1",
    "arrows": "c2h7",
    "line": "Qd3|The queen steps in front of the bishop and threatens mate on h7.|d3h7\nRe8|Black gives the king a way out, but misses the size of the threat.|\nQxh7+|Check, and the king has to run.|\nKf8|The f8 square is now free, so it is not mate. This is why the f8 rook matters.|"
   },
   {
    "title": "Rook and knight in the corner",
    "text": "The knight protects the rook and also covers the square next to the king. This picture is known as the Arabian mate.",
    "fen": "7k/1R6/5N2/8/8/8/6PP/6K1 w - - 0 1",
    "arrows": "b7h7 f6h7 f6g8",
    "line": "Rh7#|The knight guards h7 and g8.|"
   },
   {
    "title": "Boxed in by its own rooks",
    "text": "The black rooks stand on both sides of the king and block it. The queen covers the three squares in front.",
    "fen": "3rkr2/8/1Q6/8/8/8/5PPP/6K1 w - - 0 1",
    "arrows": "e6d7 e6e7 e6f7",
    "line": "Qe6#|No piece can block or take, and every square in front is covered.|"
   }
  ],
  "remember": [
   "For mate you must cover the king’s square and every escape square.",
   "A queen next to the king needs a protector.",
   "Their own pieces often block the way out."
  ],
  "quiz": [
   {
    "type": "move",
    "fen": "4r1rk/1p5p/p5q1/2p1PR2/2Pp3Q/3P1R2/PP4PP/6K1 b - - 0 28",
    "ask": "You are Black. Finish the game.",
    "hint": "Your queen and g8 rook share a file.",
    "sol": "Qxg2#|The rook behind protects the queen, so the king cannot take."
   },
   {
    "type": "choice",
    "ask": "White plays Qxh7+. Is it checkmate?",
    "fen": "r5k1/5ppp/8/8/8/3B4/2Q2PPP/6K1 w - - 0 1",
    "arrows": "c2h7",
    "options": [
     "Yes",
     "No, the king goes to f8",
     "No, the king takes the queen"
    ],
    "answer": 1,
    "why": "The bishop protects the queen, so she cannot be taken. But f8 is empty, so the king walks out. With a black rook on f8 it would be mate."
   },
   {
    "type": "move",
    "fen": "8/8/6pp/2r4k/7P/6PK/8/8 w - - 0 40",
    "ask": "Black has just taken your rook. Do not worry about it.",
    "hint": "Even a pawn can give mate.",
    "sol": "g4#|The pawn checks, and your king and other pawn cover the escape squares."
   },
   {
    "type": "move",
    "fen": "7k/8/5N2/p7/8/8/6PP/3R2K1 w - - 0 1",
    "ask": "Reach the rook and knight picture in two moves.",
    "hint": "The rook needs the seventh row first.",
    "sol": "Rd7|The rook gets ready to go to h7. The black king cannot move at all.\na4|Black’s only legal move is with the pawn.\nRh7#|The knight protects the rook and covers g8. Without that black pawn, your first move would have been stalemate, which is a draw."
   }
  ]
 },
 {
  "id": "c-back-rank",
  "unit": "Tactics",
  "name": "The back rank, attack and defence",
  "goal": "Use a trapped king on its first row, and stop it happening to you.",
  "steps": [
   {
    "title": "When a defender is not enough",
    "text": "The back rank is the row where the king starts. Black’s rook guards d8, so one rook alone cannot give mate. But White has two attackers on the d-file.",
    "fen": "r5k1/5ppp/8/8/8/8/3Q1PPP/3R2K1 w - - 0 1",
    "arrows": "d2d8 d1d8",
    "line": "Qd8+|You give up the queen to pull the rook over.|\nRxd8|Forced.|\nRxd8#|The second attacker finishes. Count attackers and defenders on the mating square.|"
   },
   {
    "title": "It can happen to you",
    "text": "White’s rook wants to attack the b-file pawns or reach the seventh row. But White’s own king has no escape square.",
    "fen": "3r2k1/1p3ppp/8/8/8/8/5PPP/1R4K1 w - - 0 1",
    "line": "Rxb7|A free pawn, or so it seems.|\nRd1#|The rook that guarded the first row has left it.|"
   },
   {
    "title": "Make a small window",
    "text": "One quiet pawn move solves the problem for the rest of the game. Players call this square luft, the German word for air.",
    "fen": "3r2k1/1p3ppp/8/8/8/8/5PPP/1R4K1 w - - 0 1",
    "arrows": "g1h2",
    "line": "h3|Now the king can go to h2, and the b7 pawn really is attacked.|b1b7"
   }
  ],
  "remember": [
   "Before a rook leaves your first row, ask who guards it.",
   "Make a window with h3 or g3 when you have a quiet moment.",
   "Count attackers and defenders on the mating square."
  ],
  "quiz": [
   {
    "type": "move",
    "fen": "K7/P4r2/1k6/8/2R3p1/8/7P/8 b - - 12 59",
    "ask": "You are Black. The white king is in the corner behind its own pawn.",
    "hint": "Give the check on the last row.",
    "sol": "Rf8+|Check along the last row.\nRc8|White can only block.\nRxc8#|You take the blocker, and it is mate."
   },
   {
    "type": "move",
    "fen": "r1b2rk1/pp4pp/1n6/3N4/3Pp3/4P3/PPQN3q/R2K1R2 w - - 0 18",
    "ask": "Black’s king has few squares. Find mate in two.",
    "hint": "Start with a knight check.",
    "sol": "Ne7+|The knight checks and drives the king into the corner.\nKh8|The only move. Black’s queen is too far away to help.\nRxf8#|The rook takes on f8, and there is nothing left to take back."
   },
   {
    "type": "choice",
    "ask": "White to move. Which move is safest?",
    "fen": "3r2k1/1p3ppp/8/8/8/8/5PPP/1R4K1 w - - 0 1",
    "options": [
     "h3",
     "Rxb7",
     "Rb6"
    ],
    "answer": 0,
    "why": "Both rook moves leave the first row, and Black answers Rd1 checkmate. After h3 the king has h2."
   },
   {
    "type": "move",
    "fen": "2r3k1/5ppp/8/8/8/8/2Q2PPP/2R3K1 w - - 0 1",
    "ask": "Black’s rook on c8 is protected by nothing. Finish the game.",
    "hint": "The rook on c8 is both the target and the only guard.",
    "sol": "Qxc8#|The queen takes the only guard, and the king has no window."
   }
  ]
 },
 {
  "id": "c-forks",
  "unit": "Tactics",
  "name": "Forks with every piece",
  "goal": "Attack two things with one move, and know what makes it work.",
  "steps": [
   {
    "title": "Knight forks",
    "text": "A fork attacks two targets at once, and only one can be saved. Knights are the best at it because their attack cannot be blocked and nothing except a knight attacks back the same way.",
    "fen": "r3k3/ppp2ppp/8/3N4/8/8/PPP2PPP/4K3 w - - 0 1",
    "arrows": "c7e8 c7a8",
    "line": "Nxc7+|Check to the king, and an attack on the rook.|c7e8 c7a8\nKd7|The king must move.|\nNxa8|You win the rook.|"
   },
   {
    "title": "Pawn forks",
    "text": "A pawn is the cheapest piece, so almost anything it attacks has to run. Two pieces with one empty square between them on the same row can be forked by a pawn.",
    "fen": "6k1/5ppp/8/2n1n3/8/8/3P1PPP/6K1 w - - 0 1",
    "arrows": "d4c5 d4e5",
    "line": "d4|Both knights are attacked and only one can move.|d4c5 d4e5\nNe4|One runs.|\ndxe5|You take the other.|"
   },
   {
    "title": "Queen forks",
    "text": "The queen sees in eight directions, so she is good at finding loose pieces. Black’s queen gives a check that also looks at the unprotected rook on f5.",
    "fen": "7k/5p1p/p4p2/3NbR2/2P5/4Q2P/q5P1/7K b - - 0 44",
    "line": "Qb1+|Check along the first row. The queen also looks up the diagonal at f5.\nQg1|White has to deal with the check.\nQxf5|The rook was loose, so it falls.",
    "flip": 1
   },
   {
    "title": "A fork that fails",
    "text": "Always check that the forking piece is safe. This knight can jump to c7 with check, but the queen on d8 simply takes it.",
    "fen": "r2qk3/ppp2ppp/8/3N4/8/8/PPP2PPP/3RK3 w - - 0 1",
    "arrows": "d8c7",
    "line": "Nxc7+|It attacks the king and the rook.|\nQxc7|But c7 was protected.|"
   }
  ],
  "remember": [
   "The best target is the king, because check must be answered.",
   "Loose pieces are the usual second target.",
   "Check that the forking square is safe."
  ],
  "quiz": [
   {
    "type": "square",
    "fen": "2q3k1/5ppp/8/3N4/8/8/5PPP/6K1 w - - 0 1",
    "ask": "Which square lets the knight attack the king and the queen together?",
    "squares": [
     "e7"
    ],
    "why": "From e7 the knight attacks both g8 and c8. It is check, so Black has no time to move the queen."
   },
   {
    "type": "move",
    "fen": "8/8/p7/3k3p/RP2p1p1/4PnP1/4NPK1/3r4 w - - 1 46",
    "ask": "White to move. The rook on d1 is far away from its king.",
    "hint": "A knight check on the king that also sees d1.",
    "sol": "Nc3+|The knight checks and attacks the rook on d1.\nKc4|The king moves.\nNxd1|You take the rook."
   },
   {
    "type": "move",
    "fen": "8/5B1p/1p1r4/2p5/p1P2KP1/1k3P1P/8/R7 b - - 0 57",
    "ask": "You are Black. Your king and rook can work together.",
    "hint": "Which check also attacks the bishop on f7?",
    "sol": "Rf6+|The rook checks and looks up the file at f7.\nKe5|The king attacks the rook, but it is your move.\nRxf7|You take the loose bishop."
   },
   {
    "type": "move",
    "fen": "2b1r3/pk4pp/1p2p3/4RN1r/8/1P6/P7/1KR5 w - - 1 37",
    "ask": "White to move. Your f5 knight stands between your rook and the black rook on h5. Use that.",
    "hint": "Move the knight with check.",
    "sol": "Nd6+|The knight checks and opens the row for your rook.\nKb8|The king moves.\nRxh5|Now you take the rook."
   },
   {
    "type": "move",
    "fen": "8/2nk3p/2pn4/2Qb4/P4P2/6K1/3R1PPP/8 b - - 0 37",
    "ask": "You are Black, and White’s queen is active. Punish it.",
    "hint": "One knight can check and attack the queen.",
    "sol": "Ne4+|The knight checks and attacks the queen on c5.\nKf3|The king moves.\nNxc5+|You win the queen. The d5 bishop gives check at the same time."
   }
  ]
 },
 {
  "id": "c-pins",
  "unit": "Tactics",
  "name": "Pins and how to use them",
  "goal": "Freeze a piece, then attack it again.",
  "steps": [
   {
    "title": "Two kinds of pin",
    "text": "A pinned piece stands in front of something more valuable. If the king is behind it, the piece is not allowed to leave the line. If a queen is behind it, moving is legal but costs the queen. Here the b5 bishop pins the knight to the king.",
    "fen": "4k3/ppp2ppp/2n5/1B6/3P4/8/PPP2PPP/6K1 w - - 0 1",
    "arrows": "b5e8"
   },
   {
    "title": "Attack it again",
    "text": "A pinned piece cannot run, so attack it with something cheap. A pawn is perfect.",
    "fen": "4k3/ppp2ppp/2n5/1B6/3P4/8/PPP2PPP/6K1 w - - 0 1",
    "arrows": "d5c6",
    "line": "d5|The knight is attacked by a pawn and cannot move.|d5c6\nKe7|The king steps out of the pin, but it is your turn.|\ndxc6|You win a knight for nothing.|"
   },
   {
    "title": "A pinned piece does not protect",
    "text": "The g6 pawn looks safe because f7 protects it. But your c4 bishop pins the f7 pawn to the king, so that protection is an illusion.",
    "fen": "5rk1/5p2/6p1/8/2B5/6Q1/5PPP/6K1 w - - 0 1",
    "arrows": "c4g8 g3g6",
    "line": "Qxg6+|The f7 pawn may not take, because its king would be in check from the bishop.|\nKh8|The king moves, and you go on with the attack.|"
   },
   {
    "title": "Getting out of a pin",
    "text": "You can chase the pinning piece with a pawn, put a cheaper piece in between, or move the valuable piece out of the line. Here White uses a pawn.",
    "fen": "rn1qkbnr/ppp2ppp/3p4/4p3/2B1P1b1/5N2/PPPP1PPP/RNBQK2R w KQkq - 2 4",
    "arrows": "g4d1",
    "line": "h3|You ask the bishop to decide.|h3g4\nBxf3|Black trades.|\nQxf3|You take back with the queen, and she already looks at f7.|f3f7"
   }
  ],
  "remember": [
   "A piece pinned to the king may not leave the line.",
   "Attack a pinned piece again, with a pawn if you can.",
   "Do not count a pinned piece as a defender."
  ],
  "quiz": [
   {
    "type": "move",
    "fen": "8/p7/1p1p2kp/1B3r2/3P1P2/2P3KP/1P3P2/8 w - - 1 35",
    "ask": "White to move. Your bishop is attacked by the rook. Turn that around.",
    "hint": "Put the bishop where the rook stands between it and the king.",
    "sol": "Bd3|The rook is pinned to the king on g6.\nKf6|Black tries to protect it.\nBxf5|You take the rook with a bishop."
   },
   {
    "type": "move",
    "fen": "8/8/1R6/3P2pp/3n3k/5P1n/7K/8 w - - 1 48",
    "ask": "White to move. The black knight and king stand on one row.",
    "hint": "Which rook move pins the knight?",
    "sol": "Rb4|The knight on d4 cannot leave the row, because the king is behind it.\ng4|Black makes room, but it is too late.\nRxd4|You take the knight."
   },
   {
    "type": "choice",
    "ask": "White’s knight on f3 is pinned to the queen. Is White allowed to move it?",
    "fen": "rn1qkbnr/ppp2ppp/3p4/4p3/2B1P1b1/5N2/PPPP1PPP/RNBQK2R w KQkq - 2 4",
    "arrows": "g4d1",
    "options": [
     "Yes, it is legal, but the queen can be taken",
     "No, it is against the rules"
    ],
    "answer": 0,
    "why": "Only a pin to the king makes a move illegal. A pin to the queen is a warning: move the knight only if you get enough for the queen."
   },
   {
    "type": "move",
    "fen": "8/6nk/7p/6p1/8/PQ1K3P/rp3PP1/8 b - - 1 44",
    "ask": "You are Black. The white king and queen share a row, and your b-pawn is one step from promotion.",
    "hint": "Take on a3 and look at what the queen stops guarding.",
    "sol": "Rxa3|The queen is pinned to her king, so she must take or be taken.\nQxa3|She takes your rook, but leaves the b-file.\nb1=Q+|The pawn becomes a queen, with check."
   }
  ]
 },
 {
  "id": "c-skewers",
  "unit": "Tactics",
  "name": "Skewers",
  "goal": "Attack a valuable piece and win what hides behind it.",
  "steps": [
   {
    "title": "A pin turned around",
    "text": "In a skewer the more valuable piece stands in front. It has to move, and the piece behind it falls. Bishops, rooks and queens can all do it.",
    "fen": "6q1/8/8/3k4/8/8/7K/3B4 w - - 0 1",
    "arrows": "b3g8",
    "line": "Bb3+|The king is in front and the queen is behind it on the same diagonal.|b3g8\nKe5|The king must leave.|\nBxg8|You take the queen.|"
   },
   {
    "title": "A trick every rook ending needs",
    "text": "White’s pawn is one step from promotion, but the rook on a8 stands in its way. If the rook moves, Black takes the pawn. White moves it anyway.",
    "fen": "R7/P4k2/8/8/8/8/r7/6K1 w - - 0 1",
    "arrows": "a7a8",
    "line": "Rh8|This threatens to make a queen on a8.|a7a8\nRxa7|Otherwise White makes a new queen.|\nRh7+|Now the king and the rook stand on the same row.|h7a7\nKg6|The king moves.|\nRxa7|You win the rook.|"
   },
   {
    "title": "Keep off the same line",
    "text": "You avoid skewers the same way as pins. Before you put your king and queen, or king and rook, on one open line, look for an enemy piece that can reach it. Here the white king and rook stand on the first row, and Black’s queen can get there.",
    "fen": "6k1/5ppp/8/3q4/8/8/P4P1P/R4K2 b - - 0 1",
    "arrows": "h1a1",
    "flip": 1,
    "line": "Qh1+|Check along the first row.|h1a1\nKe2|The king steps off.|\nQxa1|And the rook is gone.|"
   }
  ],
  "remember": [
   "In a skewer the bigger piece is in front.",
   "Look for the king and another piece on one open line.",
   "Do not leave your own king and a loose piece on one line."
  ],
  "quiz": [
   {
    "type": "move",
    "fen": "1q2k3/8/pp3Q2/2p5/P4P2/6KP/3r4/8 w - - 5 45",
    "ask": "White to move. Win the queen.",
    "hint": "Check on the last row.",
    "sol": "Qh8+|King and queen stand on the last row.\nKd7|The king moves.\nQxb8|The queen falls."
   },
   {
    "type": "move",
    "fen": "3k2r1/1R6/p1p5/P2p4/3P4/2r3BP/6PK/8 w - - 0 41",
    "ask": "White to move. The black king and rook are on one row.",
    "hint": "Reach that row with check.",
    "sol": "Rb8+|The rook checks along the last row.\nKe7|The king leaves the row.\nRxg8|You take the rook on g8."
   },
   {
    "type": "move",
    "fen": "8/8/P6p/7r/1k6/8/R7/4K3 b - - 3 51",
    "ask": "You are Black. The white a-pawn wants to promote, and a rook supports it. Win that rook.",
    "hint": "You need two checks. The first brings the king to a worse square.",
    "sol": "Rh1+|The first check.\nKf2|The king steps up to the second row.\nRh2+|Now king and rook stand on the same row.\nKf3|The king moves.\nRxa2|You take the rook that protected the pawn."
   },
   {
    "type": "move",
    "fen": "8/p1R3p1/4rk1p/3Q1p2/P2Pp2q/4P3/3K1P2/8 w - - 0 43",
    "ask": "White to move. Black’s queen has just taken on h4.",
    "hint": "Find the check that has the queen on the far side of the king.",
    "sol": "Qd8+|The queen on h4 is behind the king on this diagonal.\nKg6|The king moves away.\nQxh4|You take the queen for free."
   }
  ]
 },
 {
  "id": "c-discovered",
  "unit": "Tactics",
  "name": "Discovered attacks and double check",
  "goal": "Move one piece to open the line of another.",
  "steps": [
   {
    "title": "Two attacks in one move",
    "text": "A discovered attack happens when one piece moves and uncovers a line for the piece behind it. The moving piece can make a threat of its own. Here the knight stands between White’s rook and the black queen.",
    "fen": "4q1k1/5ppp/8/8/4N3/8/5PPP/4R1K1 w - - 0 1",
    "arrows": "e1e8",
    "line": "Nf6+|The knight checks, and the rook now attacks the queen.|e1e8 f6g8\ngxf6|Black takes the knight.|\nRxe8+|You take the queen.|"
   },
   {
    "title": "Discovered check",
    "text": "If the uncovered line hits the king, the moving piece can go almost anywhere. Here the bishop moves and the rook on a8 gives the check. So the bishop can pick a target in peace.",
    "fen": "1R1B2k1/5p2/p7/P2pn2p/5PbP/r4BK1/8/8 w - - 0 35",
    "line": "Be7+|The rook gives check, and the bishop attacks the rook on a3.\nKh7|The king steps out.\nBxa3|You take the rook.",
    "arrows": "a8g8"
   },
   {
    "title": "Double check",
    "text": "Sometimes both pieces give check. You cannot block two lines or take two pieces, so the king must move. That makes double check very strong.",
    "fen": "5k2/1b1qn2p/pp1p2p1/2pPn3/2P2N2/1PNB4/P5PP/5RK1 w - - 0 23",
    "line": "Ne6+|The knight checks, and it also uncovers the rook on the f-file. That is two checks at once.\nKg8|The king has to move.\nRf8#|The knight protects the rook, so it is mate.",
    "arrows": "f1f8 e6f8"
   }
  ],
  "remember": [
   "Look for your own piece standing between your rook, bishop or queen and a target.",
   "The piece that moves should make the bigger threat.",
   "In a double check only a king move is legal."
  ],
  "quiz": [
   {
    "type": "move",
    "fen": "2r5/p1B2pp1/2R4p/3n4/1k6/6P1/PP2PPKP/3r4 w - - 0 25",
    "ask": "White to move. Black has just taken a knight. Your bishop blocks your own rook.",
    "hint": "Move the bishop with check.",
    "sol": "Bd6+|The bishop checks, and your rook now attacks c8.\nKb5|The king moves.\nRxc8|You take the loose rook."
   },
   {
    "type": "move",
    "fen": "5rk1/pq2pp1p/6p1/3Nb3/8/5Q2/PP4PP/3R3K w - - 4 25",
    "ask": "White to move. Black offers a queen trade on the long diagonal.",
    "hint": "Your knight stands between the queens.",
    "sol": "Nf6+|The knight checks and uncovers your queen.\nexf6|Black takes the knight.\nQxb7|You take the queen."
   },
   {
    "type": "move",
    "fen": "r4rk1/1Qp2pp1/p6p/8/8/1B1P4/1qP2PPP/R5K1 w - - 0 24",
    "ask": "White to move. The queens look at each other down the b-file, with your bishop between them.",
    "hint": "Move the bishop with check.",
    "sol": "Bxf7+|A check that also takes a pawn.\nRxf7|Black takes the bishop.\nQxb2|You take the queen."
   },
   {
    "type": "choice",
    "ask": "You are in double check. Which of these can work?",
    "options": [
     "Block one of the lines",
     "Take one of the checking pieces with your queen",
     "Move the king"
    ],
    "answer": 2,
    "why": "Blocking or taking stops only one of the two checks. The king must move. It may take a checking piece itself, if that square is safe."
   }
  ]
 },
 {
  "id": "c-guard",
  "unit": "Tactics",
  "name": "Remove the guard",
  "goal": "Win a protected piece by dealing with its protector first.",
  "steps": [
   {
    "title": "Take the guard",
    "text": "Black would like to take the bishop on e3, but the queen on d3 protects it. So Black trades queens first.",
    "fen": "r5k1/p1pq2pp/1pn2p2/2p2P2/2P1r3/3QB2P/P1P4K/R4RN1 b - - 1 24",
    "line": "Qxd3|Black takes the guard.\ncxd3|White takes back with a pawn.\nRxe3|Now nothing protects the bishop.",
    "flip": 1,
    "arrows": "d3e3"
   },
   {
    "title": "Chase the guard",
    "text": "You do not always need to take it. The e5 bishop is protected only by the c6 knight. Attack the knight with a pawn and it has to choose.",
    "fen": "6k1/pp3ppp/2n5/4b3/1P6/8/P4PPP/4R1K1 w - - 0 1",
    "arrows": "c6e5 e1e5",
    "line": "b5|The pawn attacks the guard.|b5c6\nNa5|The knight runs, but no square lets it keep protecting e5.|\nRxe5|You take the bishop.|"
   },
   {
    "title": "Ask what each piece is doing",
    "text": "When a target is protected, find the protector and ask three things. Can I take it? Can I chase it? Can I pin it? Here the knight on f6 is the only guard of h7.",
    "fen": "r4rk1/pppb1ppp/5n2/3q4/8/3B2B1/PPP1QPPP/R4RK1 w - - 0 1",
    "arrows": "f6h7 d3h7"
   }
  ],
  "remember": [
   "Find the protector before you give up on a target.",
   "Take it, chase it or pin it.",
   "Check your own guards in the same way."
  ],
  "quiz": [
   {
    "type": "square",
    "fen": "6k1/pp3ppp/2n5/4b3/1P6/8/P4PPP/4R1K1 w - - 0 1",
    "ask": "Which black piece protects the bishop on e5?",
    "squares": [
     "c6"
    ],
    "why": "The knight on c6 is the only protector, so it is the piece to attack."
   },
   {
    "type": "move",
    "fen": "3r2k1/5pbp/p1rp2p1/2n5/1P2qP2/4B2P/P1Q3P1/2RR2K1 w - - 0 25",
    "ask": "White to move. The c6 rook has a protector problem.",
    "hint": "Trade first, and see where the c5 knight ends up.",
    "sol": "Qxe4|You take the queen.\nNxe4|The knight takes back, and leaves the c-file.\nRxc6|Your rook now takes the rook on c6."
   },
   {
    "type": "move",
    "fen": "8/2pq1rpk/1b1p2np/p2P3b/1p1BPp2/1P1Q1N1P/P1R2PP1/2R4K b - - 1 26",
    "ask": "You are Black. The bishop on d4 has a knight as its guard.",
    "hint": "Take the guard.",
    "sol": "Bxf3|You take the knight on f3.\nQxf3|White takes back with the queen.\nBxd4|The knight is gone and the queen has left d3, so nothing protects d4."
   },
   {
    "type": "move",
    "fen": "1k5r/8/1qn5/4pQ1p/pb1r1p2/7P/P4PPB/R1R3K1 w - - 0 30",
    "ask": "White to move. The e5 pawn is protected by the c6 knight. Remove the guard.",
    "hint": "It costs a rook for a knight, but look at what follows.",
    "sol": "Rxc6|You take the guard.\nQxc6|Black takes back.\nQxe5+|Now the pawn falls with check, and the queen also looks at h8.\nQd6|Black blocks.\nQxh8+|You take the rook, again with check."
   }
  ]
 },
 {
  "id": "c-decoy",
  "unit": "Tactics",
  "name": "Pull a piece out of place",
  "goal": "Force a piece away from its job, or onto a bad square.",
  "steps": [
   {
    "title": "One piece, two jobs",
    "text": "The black rook on a8 protects the a7 bishop. It also guards the back rank. It cannot do both. A piece with too many jobs is called overloaded.",
    "fen": "r5k1/b4ppp/8/8/8/8/R4PPP/3R2K1 w - - 0 1",
    "arrows": "a8a7 a8d8",
    "line": "Rxa7|You take the bishop. If Black takes back, the last row is empty.|\nRxa7|Black falls for it.|\nRd8#|Mate on the back rank.|"
   },
   {
    "title": "Pull the guard away",
    "text": "This idea is called deflection. White’s rook stops the d-pawn from promoting. Black gives a rook to move it.",
    "fen": "4B3/6k1/8/3p4/6p1/3R2K1/P2pr2P/8 b - - 3 42",
    "line": "Re3+|Black offers the rook with check.\nRxe3|White takes, but the d-file is open now.\nd1=Q|The pawn becomes a queen.",
    "flip": 1,
    "arrows": "d3d2"
   },
   {
    "title": "Pull the king in",
    "text": "This idea is called attraction or a decoy. The king is dragged to a square where the next check is mate.",
    "fen": "7r/8/2p1p1k1/2b2p2/4R3/5RPP/P3QP1K/q7 b - - 0 42",
    "line": "Rxh3+|Black gives a rook for a pawn.\nKxh3|The king takes.\nQh1#|The queen gives mate from the corner. The f5 pawn covers g4.",
    "flip": 1
   }
  ],
  "remember": [
   "Ask what job each defender has, and whether it has two.",
   "A sacrifice is worth checking when it forces the reply.",
   "Calculate the position after the forced reply before you give anything away."
  ],
  "quiz": [
   {
    "type": "move",
    "fen": "6Q1/5r1q/1p5k/p1p3Rn/P2p3P/8/1P2P3/K7 w - - 12 47",
    "ask": "White to move. Your queen is attacked. Look at your checks.",
    "hint": "Pull the king to h5.",
    "sol": "Rxh5+|You give the rook for the knight.\nKxh5|The king has to take.\nQg5#|The queen gives mate."
   },
   {
    "type": "move",
    "fen": "8/pp6/6p1/3pnkN1/7r/8/PP3PP1/4R1K1 w - - 0 31",
    "ask": "White to move. A capture sets up a knight fork.",
    "hint": "After which capture do the king and h4 rook share a knight’s range?",
    "sol": "Rxe5+|You give up a rook for a knight.\nKxe5|The king takes, and lands on the wrong square.\nNf3+|The knight checks the king and attacks the rook.\nKf6|The king moves.\nNxh4|You take the rook. In total you win a knight."
   },
   {
    "type": "move",
    "fen": "1R6/1Pr2ppk/7p/8/4r3/7P/1P3PPK/8 w - - 0 43",
    "ask": "White to move. Your pawn wants b8, but your own rook stands there.",
    "hint": "Leave with check.",
    "sol": "Rh8+|The rook clears the square with check.\nKxh8|Black takes the rook.\nb8=Q+|The pawn becomes a queen, with check.\nKh7|The king steps out.\nQxc7|You take the rook as well."
   },
   {
    "type": "choice",
    "ask": "A black rook guards the back rank and also protects a knight. What do we call it?",
    "options": [
     "Pinned",
     "Overloaded",
     "Trapped"
    ],
    "answer": 1,
    "why": "It has two jobs. If you attack or take one thing, the other job is left undone."
   }
  ]
 },
 {
  "id": "c-trapped",
  "unit": "Tactics",
  "name": "Trapped pieces",
  "goal": "Win a piece that has no safe square, and avoid losing yours.",
  "steps": [
   {
    "title": "The greedy bishop",
    "text": "White’s bishop has taken the a7 pawn. One pawn move closes the door behind it.",
    "fen": "2k1r3/Bpp2ppp/8/8/8/7P/PPP2PP1/3R2K1 b - - 0 1",
    "flip": 1,
    "line": "b6|The bishop cannot get out, and the c7 pawn protects b6.|c7b6\na4|White tries to open a way with the a-pawn.|\nKb7|The king comes to collect it.|b7a7"
   },
   {
    "title": "Even a queen can be trapped",
    "text": "The black queen took a pawn on a2 while her army was at home. Now the white rooks close in.",
    "fen": "r4rk1/3n1ppp/3p1n2/p7/3NP3/3PPP2/q1PQ3P/1R3RK1 w - - 0 17",
    "line": "Ra1|The rook attacks the queen. She has very few squares.\nQb2|She tries another square.\nRfb1|The second rook attacks her there. Every exit is covered.\nQxb1+|Black gets a rook for the queen.\nRxb1|You take back, and you are well ahead.",
    "arrows": "b1a1"
   },
   {
    "title": "Look for the way out first",
    "text": "Before you take a pawn deep in enemy ground, find the square you will leave by. Here is another queen that did not. Look at her squares: the knight on b3 is protected by the queen on g3, and the b2 pawn is protected by the rook on e2. One rook move ends the hunt.",
    "fen": "r2r1nk1/5ppp/p2p1b2/1p2p3/4P1B1/1N4Q1/qP2RPPP/3R2K1 w - - 0 21",
    "arrows": "a2b2 a2b3"
   }
  ],
  "remember": [
   "A piece is trapped when all its squares are covered.",
   "Count the exits before you take a far-away pawn.",
   "Pieces on the edge are the easiest to trap."
  ],
  "quiz": [
   {
    "type": "move",
    "fen": "8/4N3/p1P1b3/4p1k1/5p2/P4P2/5KP1/8 b - - 0 53",
    "ask": "You are Black. White’s knight is short of squares.",
    "hint": "Your king can take part.",
    "sol": "Kf6|The king attacks the knight and covers its exits.\nNg6|White gives the knight up for a pawn.\nKxg6|You take it."
   },
   {
    "type": "move",
    "fen": "r2r1nk1/5ppp/p2p1b2/1p2p3/4P1B1/1N4Q1/qP2RPPP/3R2K1 w - - 0 21",
    "ask": "White to move. The black queen has gone too far.",
    "hint": "Attack her with a rook that is protected.",
    "sol": "Ra1|The knight on b3 protects the rook, and the queen has no safe square.\nQxa1+|Black takes what it can get.\nNxa1|You take back. A queen for a rook."
   },
   {
    "type": "move",
    "fen": "2kr3r/ppp3p1/2nb3p/4pp2/3PR3/2P3Bq/PP3P1P/RN1Q2K1 w - f6 0 16",
    "ask": "White to move. Can the queen on h3 get away?",
    "hint": "The g3 bishop covers more than it seems.",
    "sol": "Rh4|The rook attacks the queen, and the bishop protects it.\nQxh4|She has nowhere to go.\nBxh4|You take back."
   },
   {
    "type": "move",
    "fen": "r1bqkbnr/5ppp/p2p4/1pp5/4P3/1B2Q3/PPP2PPP/RNB1K2R b KQkq - 1 9",
    "ask": "You are Black. White’s bishop on b3 has little room.",
    "hint": "Which pawn closes the box?",
    "sol": "c4|The bishop on b3 has no safe square. This old trap is called the Noah’s Ark trap."
   }
  ]
 },
 {
  "id": "c-mate-two",
  "unit": "Tactics",
  "name": "Mate in two",
  "goal": "Calculate a short forced mate, one step at a time.",
  "steps": [
   {
    "title": "Check, then ask where the king can go",
    "text": "The first question is always the same: after this check, which squares are left? If there is only one, you already know the next position.",
    "fen": "6k1/R5P1/5K2/8/1p6/8/6r1/8 w - - 0 57",
    "line": "Ra8+|Check. The g7 pawn and your king cover the squares around it.\nKh7|The only square.\nRh8#|The g7 pawn protects the rook on h8."
   },
   {
    "title": "Open the door",
    "text": "If the king hides behind a pawn, remove the pawn. White gives a rook to open the h-file for the other rook.",
    "fen": "6rk/4b1rp/ppq1pQ2/3p4/3P1P2/2P3P1/PB4K1/4R2R w - - 11 33",
    "line": "Rxh7+|The rook takes the last guard.\nKxh7|Black has to take.\nRh1#|The second rook gives mate. The queen covers the rest."
   },
   {
    "title": "The quiet first move",
    "text": "Not every mate starts with a check. Here a rook check lets the king out. A king move leaves Black only one legal reply.",
    "fen": "7k/8/5K2/8/8/8/8/R7 w - - 0 1",
    "line": "Kf7|You cover g8 and g7. Black must go to h7.|f7g8 f7g7\nKh7|The only move.|\nRh1#|Mate on the edge.|"
   }
  ],
  "remember": [
   "After each check, list the squares that are left.",
   "Look for moves that leave only one reply.",
   "If no check works, take away the last escape square instead."
  ],
  "quiz": [
   {
    "type": "move",
    "fen": "4rR2/6P1/2b1pK1k/8/5P2/8/p7/8 w - - 0 59",
    "ask": "White to move. Mate in two.",
    "hint": "Use the rook to open the way for the pawn.",
    "sol": "Rh8+|The rook checks.\nRxh8|Black has to take.\ngxh8=Q#|The pawn takes, becomes a queen and gives mate."
   },
   {
    "type": "move",
    "fen": "3Q4/8/2p1r2r/1pk5/8/P6p/1PPK4/8 w - - 4 58",
    "ask": "White to move. Mate in two.",
    "hint": "A pawn check first.",
    "sol": "b4+|The pawn drives the king forward.\nKc4|The only square.\nQd3#|The queen arrives. Your king and pawns cover the rest."
   },
   {
    "type": "move",
    "fen": "8/3q4/Q7/KPk5/8/8/8/8 b - - 2 60",
    "ask": "You are Black. Mate in two.",
    "hint": "Which queen check forces the king to the fourth row?",
    "sol": "Qd2+|Check.\nKa4|The king has one square.\nQa2#|The queen gives mate with help from your king."
   },
   {
    "type": "move",
    "fen": "8/6R1/4Nk2/3K3p/rp2P2r/8/8/8 w - - 4 47",
    "ask": "White to move. Mate in two.",
    "hint": "Start with the pawn.",
    "sol": "e5+|The pawn checks and takes away squares.\nKf5|The king has one square.\nRg5#|The rook gives mate."
   }
  ]
 },
 {
  "id": "c-in-between",
  "unit": "Tactics",
  "name": "The in-between move",
  "goal": "Before you take back, look for something stronger.",
  "steps": [
   {
    "title": "You do not have to take back at once",
    "text": "Black has just taken on e4, and most players would take back without thinking. First look for a check.",
    "fen": "6k1/1b3pp1/7p/1q6/4nQ2/2B3PP/6BK/8 w - - 0 41",
    "line": "Qb8+|A check comes before anything else.\nKh7|The king moves.\nBxe4+|Now you take, and it is check again. The queen on b8 is safe, and Black has no time to hit back."
   },
   {
    "title": "Black does it too",
    "text": "White has just taken on c4. Black could take back at once. But there is a free check first.",
    "fen": "2k5/2p4p/p3b1r1/8/2R5/P4p2/4NPPP/R5K1 b - - 0 27",
    "line": "Rxg2+|A pawn, with check.\nKh1|The king steps away.\nBxc4|Now Black takes the rook. The extra pawn was a gift.",
    "flip": 1
   },
   {
    "title": "It can ruin your calculation",
    "text": "When you plan a trade, do not assume that they will take back. Stop after your capture and ask what checks and bigger captures they have. In this position both sides can take a queen, so the order matters.",
    "fen": "3r2k1/5ppp/8/3q4/8/8/3Q1PPP/3R2K1 w - - 0 1",
    "arrows": "d2d5 d5d2",
    "line": "Qxd5|You take first.|\nRxd5|Black takes back.|\nRxd5|And you take a rook for free. Count who runs out first.|"
   }
  ],
  "remember": [
   "Before you take back, look for a check.",
   "Before you start a trade, ask what they can do instead of taking back.",
   "The German word zwischenzug means in-between move."
  ],
  "quiz": [
   {
    "type": "move",
    "fen": "2rq1rk1/p5pp/3pb3/8/2N1QP2/1P5P/P3B1P1/b4RK1 w - - 0 23",
    "ask": "White to move. Black has just taken your rook on a1. Is taking back best?",
    "hint": "You have a capture with check.",
    "sol": "Qxe6+|First you win a bishop with check.\nKh8|The king moves.\nRxa1|Now you take back on a1."
   },
   {
    "type": "move",
    "fen": "5r2/1pp1k1p1/p2p4/3q4/3nP3/3P2p1/PPP3P1/R2K1Q2 w - - 0 25",
    "ask": "White to move. Your queen is attacked by the f8 rook, and Black’s queen on d5 can be taken. In what order?",
    "hint": "One capture is check.",
    "sol": "Qxf8+|Take with check first.\nKxf8|The king takes back.\nexd5|Now the pawn takes the queen on d5."
   },
   {
    "type": "move",
    "fen": "2kr4/pp1r4/2p1p2p/4B3/P4nP1/1K5P/8/2RR4 w - - 0 24",
    "ask": "White to move. Black has just taken a pawn on f4 with the knight. Your bishop can take back. Is there something first?",
    "hint": "Look at the d-file.",
    "sol": "Rxd7|You trade rooks first.\nKxd7|Black takes back.\nBxf4|Now you take the knight. If you had taken it first, Black could have used the d-file."
   },
   {
    "type": "choice",
    "ask": "Your opponent takes your knight. What should you look at first?",
    "options": [
     "Your checks and bigger captures, then taking back",
     "Taking back straight away",
     "Moving your king"
    ],
    "answer": 0,
    "why": "Taking back is often right. But a check or a bigger capture first can win extra material, and it only takes a moment to look."
   }
  ]
 },
 {
  "id": "c-defend",
  "unit": "Tactics",
  "name": "Meeting a threat",
  "goal": "See what they want and pick the best way to stop it.",
  "steps": [
   {
    "title": "What if I did nothing?",
    "text": "To find a threat, imagine that you skip your turn. What would they play? Here White would play Qxf7 checkmate. Black needs an answer, and a pawn move gains time.",
    "fen": "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3",
    "flip": 1,
    "arrows": "h5f7 c4f7",
    "line": "g6|The pawn blocks the queen and attacks her.|g6h5\nQf3|She threatens the same mate again.|f3f7\nNf6|The knight blocks the line and develops. Black is fine, and White’s queen has wasted time.|"
   },
   {
    "title": "Five ways to answer",
    "text": "You can move the attacked piece, protect it, block the line, take the attacker, or make a bigger threat of your own. Look at all five. Taking the attacker is often the best if it is possible. Here the g5 bishop attacks the knight, which is pinned to the queen.",
    "fen": "rnbqkb1r/ppp2ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq - 3 4",
    "flip": 1,
    "arrows": "g5d8",
    "line": "Be7|Black blocks the line. The knight is no longer pinned.|"
   },
   {
    "title": "Pick the answer that also helps you",
    "text": "A defence that develops a piece or gains time is better than one that only defends. White’s e4 pawn is attacked by the knight here. Compare the ways to protect it.",
    "fen": "rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
    "arrows": "f6e4",
    "line": "Nc3|You protect the pawn and bring out a piece in the same move.|c3e4"
   }
  ],
  "remember": [
   "Ask what they would play if you skipped your turn.",
   "Move, protect, block, take, or make a bigger threat.",
   "Prefer a defence that also improves your position."
  ],
  "quiz": [
   {
    "type": "choice",
    "ask": "White’s queen and bishop are lined up against h7. Black to move. Which move stops the mate?",
    "fen": "5rk1/pp2qppp/8/8/8/3Q4/PPB2PPP/3R2K1 b - - 0 1",
    "arrows": "d3h7",
    "options": [
     "h6",
     "a6",
     "g6"
    ],
    "answer": 2,
    "why": "After g6 the pawn blocks the line. The move h6 does not help, because the queen can still land on h7 with the bishop behind her."
   },
   {
    "type": "move",
    "fen": "8/5bpk/5p1p/2R5/8/3Q1P2/p4KPP/1r6 b - - 2 40",
    "ask": "You are Black and in check. Pick the right answer, because your a-pawn wants to promote.",
    "hint": "Block with a piece that is protected.",
    "sol": "Bg6|The bishop blocks, and the king is safe.\nQa6|White tries to stop the pawn.\na1=Q|It becomes a queen anyway."
   },
   {
    "type": "move",
    "fen": "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3",
    "ask": "You are Black. White threatens mate on f7. Find a good defence.",
    "hint": "Protect f7 with a piece, or block the queen with a pawn.",
    "sol": "g6|You block and attack the queen at the same time.",
    "accept": {
     "Nh6": "The knight protects f7. Watch out for the c1 bishop, which can take it later.",
     "Qe7": "The queen protects f7. This is solid too.",
     "Qf6": "The queen protects f7. This also works."
    },
    "wrong": {
     "Nf6": "You attack the queen, but Qxf7 is mate."
    }
   },
   {
    "type": "choice",
    "ask": "Your knight is attacked by a pawn. Which defence usually does not help?",
    "options": [
     "Moving the knight",
     "Protecting the knight",
     "Taking the pawn"
    ],
    "answer": 1,
    "why": "If a pawn takes your knight and you take back, you lose 3 points for 1. Protection only helps when the attacker is worth as much as the piece it attacks."
   }
  ]
 },
 {
  "id": "c-calculate",
  "unit": "Tactics",
  "name": "How to calculate",
  "goal": "Look three moves ahead in a tidy way.",
  "steps": [
   {
    "title": "Pick candidates",
    "text": "Do not try to see everything. Find two or three moves worth checking, usually forcing ones. Players call these candidate moves. Then follow each one as far as the forced replies go.",
    "fen": "r5k1/5ppp/8/8/8/8/3Q1PPP/3R2K1 w - - 0 1",
    "arrows": "d2d8 d2d7 d2a2"
   },
   {
    "title": "I go, they go, I go",
    "text": "Say the line to yourself. For their reply, choose the move that is best for them and not the one you hope for. Stop when there are no more checks or captures, then count.",
    "fen": "8/p2k1pr1/1p1qp3/8/7Q/2PB1b2/P1P3P1/3R2K1 w - - 0 32",
    "line": "Bb5+|A check that uncovers the rook on d1. It now attacks the queen on d6.\nKc7|The king moves.\nRxd6|You take the queen.\nRxg2+|Black takes a pawn with check. You must include moves like this one.\nKf1|You step away. The line is quiet now, so count: you are far ahead."
   },
   {
    "title": "Forced lines can be long",
    "text": "When every move is a check, you can see quite far, because there is so little choice. Follow the white king here.",
    "fen": "R3Q3/6pk/5p1p/4p3/6P1/7K/2P2q1P/8 b - - 4 53",
    "line": "Qf3+|Check.\nKh4|The only sensible square.\ng5+|Another check.\nKh5|The king is pushed further.\nQh3#|And mate.",
    "flip": 1
   }
  ],
  "remember": [
   "Choose two or three candidate moves.",
   "Give them the best reply, not the one you want.",
   "Stop at a quiet position and count the pieces."
  ],
  "quiz": [
   {
    "type": "move",
    "fen": "1r5k/2Q3p1/4p1P1/1r5p/7q/1R6/2P5/1K4R1 w - - 0 35",
    "ask": "White to move. See the whole line before you play the first move.",
    "hint": "Everything happens on the b8 square.",
    "sol": "Qxb8+|You take the rook with check.\nRxb8|Black takes the queen.\nRxb8+|Your rook takes with check.\nQd8|The queen blocks.\nRxd8#|And mate. You gave a queen, and every reply was forced."
   },
   {
    "type": "move",
    "fen": "8/r5k1/8/3Q2p1/2pP4/Pp6/1P3r2/KR6 b - - 0 52",
    "ask": "You are Black, and your queen has gone. Find a forced mate.",
    "hint": "Open the a-file and the second row together.",
    "sol": "Rxa3+|A rook sacrifice with check.\nbxa3|White takes.\nRa2#|The other rook gives mate. The b3 pawn guards it."
   },
   {
    "type": "move",
    "fen": "8/kp6/p4Q2/2p5/2n1P3/1q5P/1B6/1KR5 b - - 4 39",
    "ask": "You are Black. White has just blocked with the bishop on b2. Mate in three.",
    "hint": "Start with the knight.",
    "sol": "Nd2+|The knight checks.\nKa1|The king goes to the corner.\nQa4+|The queen checks from the side.\nBa3|White blocks.\nQxa3#|The queen takes and it is mate."
   },
   {
    "type": "choice",
    "ask": "You are checking a line and reach a position where you can still take a queen on the next move. Should you stop there and count?",
    "options": [
     "Yes",
     "No, go on until the captures are finished"
    ],
    "answer": 1,
    "why": "If you stop in the middle of a trade, your count is wrong. Go on until there are no more checks or important captures."
   }
  ]
 },
 {
  "id": "c-assess",
  "unit": "Middlegame",
  "name": "Who is better, and why?",
  "goal": "Read a position with three simple questions.",
  "steps": [
   {
    "title": "The middlegame",
    "text": "The middlegame begins when most pieces are out and the kings are safe. There is no list of moves to remember any more, so you need a way to choose. It starts with judging the position.",
    "fen": "r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - - 2 7"
   },
   {
    "title": "First: count the pieces",
    "text": "Add up the points for both sides. If someone is a piece ahead, that usually matters more than everything else. Here White has a rook and Black has a knight, and the rest is level. White is about two points ahead.",
    "fen": "6k1/pp3ppp/2n5/8/8/8/PP3PPP/3R2K1 w - - 0 1"
   },
   {
    "title": "Second: look at the kings",
    "text": "Which king has pawns in front of it and pieces near it? Black’s king here is stuck in the middle, on an open file, while White has castled. White is better, even though the pieces are equal.",
    "fen": "r2qkb1r/ppp2ppp/2n2n2/3p1b2/3P4/2N2N2/PPP1BPPP/R1BQR1K1 w kq - 0 1",
    "arrows": "e1e8",
    "line": "Ba6+|The bishop steps aside, and the rook on e1 gives check.|e1e8 a6b7\nBe7|Black has to deal with the check.|\nBxb7|The bishop collects a pawn and attacks the rook in the corner.|b7a8"
   },
   {
    "title": "Third: compare the pieces",
    "text": "Which pieces have good squares, and which ones only watch? White’s knight on e5 and rook on the open file work hard. Black’s bishop on b7 stares at its own pawn. White can even take on c6, because the rook on c1 supports the knight.",
    "fen": "3r1rk1/pb3ppp/1pp1p3/4N3/3P4/4P3/PP3PPP/2RR2K1 w - - 0 1",
    "arrows": "b7c6 e5c6"
   }
  ],
  "remember": [
   "Count the pieces first.",
   "Then compare the kings.",
   "Then ask which side has the more active pieces."
  ],
  "quiz": [
   {
    "type": "choice",
    "ask": "Count the points. Who is ahead?",
    "fen": "6k1/ppp2ppp/3b4/8/8/8/PP3PPP/3R2K1 w - - 0 1",
    "options": [
     "White, by about one point",
     "Black, by about one point",
     "Nobody"
    ],
    "answer": 0,
    "why": "White has a rook (5) and Black has a bishop and a pawn more (3 + 1 = 4). The rest is the same."
   },
   {
    "type": "square",
    "fen": "3r1rk1/pb3ppp/1pp1p3/4N3/3P4/4P3/PP3PPP/2RR2K1 w - - 0 1",
    "ask": "Which black piece is the least active?",
    "squares": [
     "b7"
    ],
    "why": "The bishop on b7 is blocked by its own pawn on c6 and has almost nothing to do."
   },
   {
    "type": "move",
    "fen": "r2qkb1r/ppp2ppp/2n2n2/3p1b2/3P4/2N2N2/PPP1BPPP/R1BQR1K1 w kq - 0 1",
    "ask": "The black king is still in the middle and your rook is on the open file. Use it.",
    "hint": "Move the piece that stands between the rook and the king. Where can it attack something too?",
    "sol": "Ba6+|The rook gives check, and the bishop attacks b7 at the same time.",
    "wrong": {
     "Bb5+": "This is also a check from the rook, but the bishop attacks nothing loose from here. There is an even better square."
    }
   },
   {
    "type": "choice",
    "ask": "Both sides have the same pieces. Your king is castled, theirs is in the centre with open lines. What should you usually do?",
    "options": [
     "Trade queens quickly",
     "Move your own king to the centre",
     "Open lines and attack while the king is exposed"
    ],
    "answer": 2,
    "why": "An advantage in king safety is often temporary. The other side needs only a move or two to castle, so act while it lasts."
   }
  ]
 },
 {
  "id": "c-worst",
  "unit": "Middlegame",
  "name": "Improve your worst piece",
  "goal": "Find a useful move when nothing is happening.",
  "steps": [
   {
    "title": "What to do when there is nothing to do",
    "text": "You have looked at checks, captures and threats, and there are none. Then ask which of your pieces does the least, and give it a better job.",
    "fen": "r4rk1/1pp2ppp/p1np1n2/4p3/4P3/2PP1N1P/PP3PP1/RN1R2K1 w - - 0 1",
    "arrows": "b1d2"
   },
   {
    "title": "Take the road, not the jump",
    "text": "A good square may be two or three moves away. In this kind of Italian position White’s knight on b1 has no good square nearby. Its best home is g3 or f5, so it walks there.",
    "fen": "r1bq1rk1/bpp2pp1/p1np1n1p/4p3/4P3/1BPP1N1P/PP3PP1/RNBQR1K1 w - - 0 10",
    "line": "Nbd2|First stop.|d2f1 f1g3\nRe8|Black makes a useful move too.|\nNf1|The rook has already left f1, so the square is free.|f1g3\nBe6|Black develops the last piece.|\nNg3|The knight has arrived. It looks at f5, close to Black’s king.|g3f5"
   },
   {
    "title": "Rooks and bishops need open roads",
    "text": "A rook behind its own pawn does little. A bishop behind its own pawns does little. Before moving the piece itself, check whether a pawn move would open its line.",
    "fen": "r2q1rk1/pp1bbppp/2n1pn2/3p4/3P4/2PBPN2/PP1N1PPP/R1BQ1RK1 w - - 0 1",
    "arrows": "e3e4 c1h6",
    "line": "e4|The bishop on c1 can see again, and the centre opens for White’s pieces.|c1h6"
   }
  ],
  "remember": [
   "No forcing move? Improve your worst piece.",
   "Plan a route to a good square, even if it takes three moves.",
   "Sometimes the right way to free a piece is a pawn move."
  ],
  "quiz": [
   {
    "type": "square",
    "fen": "r2q1rk1/pp1bbppp/2n1pn2/3p4/3P4/2PBPN2/PP1N1PPP/R1BQ1RK1 w - - 0 1",
    "ask": "Which white minor piece (a knight or a bishop) is doing the least?",
    "squares": [
     "c1"
    ],
    "why": "The c1 bishop is shut in by the knight on d2 and the pawn on e3."
   },
   {
    "type": "choice",
    "ask": "White’s knight on d2 wants to reach f5. Which route works?",
    "fen": "r1bqr1k1/bpp2pp1/p1np1n1p/4p3/4P3/1BPP1N1P/PP1N1PP1/R1BQR1K1 w - - 2 11",
    "options": [
     "d2, e4, f5",
     "d2, f1, g3, f5",
     "d2, f3, f5"
    ],
    "answer": 1,
    "why": "Knights move in an L shape. From g3 a knight can jump to f5. From e4 or f3 it cannot."
   },
   {
    "type": "choice",
    "ask": "It is your move, all your pieces are safe and there is nothing to attack. What is the best habit?",
    "options": [
     "Find your least useful piece and improve it",
     "Give a check, just to do something",
     "Push a pawn in front of your king"
    ],
    "answer": 0,
    "why": "A check that leads nowhere can help the other side, and pawns cannot move back. Improving a piece almost never hurts."
   }
  ]
 },
 {
  "id": "c-rooks",
  "unit": "Middlegame",
  "name": "Open files and the seventh row",
  "goal": "Give your rooks something to do.",
  "steps": [
   {
    "title": "Open and half-open files",
    "text": "A file with no pawns on it is open. A file with only an enemy pawn is half-open. Rooks belong there, because nothing of yours is in their way. Here the c-file is open and nobody owns it yet.",
    "fen": "3r1rk1/pp3ppp/4pn2/8/8/4PN2/PP3PPP/R4RK1 w - - 0 1",
    "arrows": "a1c1",
    "line": "Rac1|You take the only open file.|c1c8"
   },
   {
    "title": "Double up",
    "text": "Two rooks on one file support each other. If one is taken, the other takes back and keeps the file.",
    "fen": "r3r1k1/pp3pp1/4pn1p/8/8/4PN1P/PP3PP1/2R2RK1 w - - 0 1",
    "arrows": "c1c2 f1c1",
    "line": "Rc2|You step up to make room behind.|\nRad8|Black takes the other open file.|\nRfc1|Now both rooks look down the c-file.|c1c8"
   },
   {
    "title": "The seventh row",
    "text": "A rook on your seventh row attacks the pawns that have not moved, and keeps the king on its last row. Many games are won this way.",
    "fen": "r5k1/pp3ppp/4p3/8/8/4P3/PP3PPP/2R3K1 w - - 0 1",
    "arrows": "c1c7",
    "line": "Rc7|The rook attacks b7 and holds the king back.|c7b7 c7f7\nb5|Black saves the b-pawn.|\nRb7|The rook attacks it again from behind.|b7b5"
   }
  ],
  "remember": [
   "Put rooks on files without your own pawns.",
   "Two rooks on one file are stronger than one on each.",
   "A rook on the seventh row attacks pawns and traps the king."
  ],
  "quiz": [
   {
    "type": "square",
    "fen": "2r2rk1/1p3ppp/p3pn2/8/8/1P2PN2/P4PPP/R4RK1 w - - 0 1",
    "ask": "The c-file is taken by Black. Which square would put a white rook on the other open file at once? Tap one.",
    "squares": [
     "d1"
    ],
    "why": "The d-file has no pawns either. A rook on d1 takes it."
   },
   {
    "type": "choice",
    "ask": "What is a half-open file?",
    "options": [
     "A file with no pawns",
     "A file with two of your pawns",
     "A file with an enemy pawn but none of yours"
    ],
    "answer": 2,
    "why": "Your rook can attack the enemy pawn along that file, and your own pawns are not in the way."
   },
   {
    "type": "move",
    "fen": "6k1/pp3ppp/4p3/8/8/4P1P1/PP3P1P/3R2K1 w - - 0 1",
    "ask": "Black has only pawns and no guard on the last row. What is strongest?",
    "hint": "Look at the last row before the seventh.",
    "sol": "Rd8#|The pawns in front of the king block it. Always check the last row first."
   },
   {
    "type": "square",
    "fen": "r5k1/pp3ppp/8/8/8/8/PP3PPP/3R1K2 w - - 0 1",
    "ask": "White wants the rook on its seventh row, attacking b7 from the side. Tap the square it should go to.",
    "squares": [
     "d7"
    ],
    "why": "From d7 the rook attacks b7. It also keeps the black king on its last row."
   }
  ]
 },
 {
  "id": "c-outposts",
  "unit": "Middlegame",
  "name": "Strong squares for knights",
  "goal": "Find a square where a knight cannot be chased away.",
  "steps": [
   {
    "title": "What an outpost is",
    "text": "An outpost is a square in or near enemy ground that no enemy pawn can attack any more. If one of your pawns supports it, even better. Here Black has no c-pawn, and the e-pawn has already gone past, so no black pawn can attack d5.",
    "fen": "r4rk1/pp2bppp/3p4/4p3/4P3/2N5/PPP2PPP/3R1RK1 w - - 0 1",
    "arrows": "c3d5 e4d5",
    "line": "Nd5|The knight attacks the bishop and looks at c7. No black pawn can ever chase it.|d5c7 d5e7"
   },
   {
    "title": "Make the square first",
    "text": "Sometimes an enemy piece guards the square. Trade it off, and the square is yours. Here Black’s f6 knight guards d5. White’s bishop can take it.",
    "fen": "r2q1rk1/pp2bppp/3p1n2/4p1B1/4P3/2N5/PPP1QPPP/R4RK1 w - - 0 1",
    "arrows": "g5f6 c3d5",
    "line": "Bxf6|You trade the guard of d5.|\nBxf6|Black takes back.|\nNd5|The knight settles in. Black’s bishop can never attack d5, because it lives on the dark squares.|"
   },
   {
    "title": "Pawn moves leave holes",
    "text": "Every pawn move gives up control of two squares for good. When you push a pawn, look at the squares next to its old place. Those are the squares an enemy knight will want. Black’s pawns have gone to d6 and e5, so nothing but pieces can guard d5.",
    "fen": "r2q1rk1/pp2bppp/3p1n2/4p1B1/4P3/2N5/PPP1QPPP/R4RK1 w - - 0 1",
    "arrows": "c3d5"
   }
  ],
  "remember": [
   "An outpost is a square that enemy pawns cannot attack.",
   "Trade off the piece that guards it.",
   "Before you push a pawn, look at the squares it stops guarding."
  ],
  "quiz": [
   {
    "type": "square",
    "fen": "r4rk1/1p2bppp/3p4/2p1p3/2P1P3/2N5/PP3PPP/3R1RK1 w - - 0 1",
    "ask": "Which square is the best outpost for White’s knight?",
    "squares": [
     "d5"
    ],
    "why": "No black pawn can attack d5, because the c- and e-pawns have already passed it. White’s c4 and e4 pawns support it."
   },
   {
    "type": "choice",
    "ask": "Why are outposts more important for knights than for rooks?",
    "options": [
     "Rooks are not allowed on them",
     "Knights only see nearby squares, so they need to stand close to the action",
     "Knights are worth more"
    ],
    "answer": 1,
    "why": "A rook works from far away. A knight has to be close to its targets, and an outpost lets it stay there."
   },
   {
    "type": "move",
    "fen": "r2q1rk1/pp2bppp/3p1n2/4p1B1/4P3/2N5/PPP1QPPP/R4RK1 w - - 0 1",
    "ask": "You want your knight on d5 for good. How do you start?",
    "hint": "Which black piece guards d5?",
    "sol": "Bxf6|You remove the guard.\nBxf6|Black takes back.\nNd5|The knight has a home. Its rival, the bishop, can only see dark squares.",
    "plan": 1
   }
  ]
 },
 {
  "id": "c-bishops",
  "unit": "Middlegame",
  "name": "Good and bad bishops",
  "goal": "See why the colour of your pawns matters.",
  "steps": [
   {
    "title": "A bishop only sees one colour",
    "text": "Each bishop stays on its own colour for the whole game. If your pawns stand on that colour, they block it. That is called a bad bishop. Black’s bishop here is on light squares, and so are the black pawns.",
    "fen": "6k1/pp1b1pp1/2p1p2p/3p4/3P4/2PBP3/PP3PPP/6K1 w - - 0 1",
    "arrows": "d7e6 d7c6"
   },
   {
    "title": "A closed French shape",
    "text": "In the French Defence, Black’s bishop on c8 often has this problem from the start. The pawns on d5 and e6 stand in front of it.",
    "fen": "rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3",
    "arrows": "c8e6",
    "flip": 1
   },
   {
    "title": "What to do with a bad bishop",
    "text": "You can trade it, move it outside your pawns before you close them in, or change the pawns. In the Caro-Kann Black brings the bishop out first and only then plays e6.",
    "fen": "rnbqkbnr/pp2pppp/2p5/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3",
    "flip": 1,
    "line": "Bf5|The bishop goes outside.|\nNf3|White develops.|\ne6|Now the pawns can close behind it.|"
   },
   {
    "title": "Two bishops together",
    "text": "One bishop covers light squares and the other covers dark squares, so a pair of bishops covers both. In open positions, with few pawns in the centre, many players value the pair a little higher than bishop and knight.",
    "fen": "6k1/pp3ppp/2n2n2/8/8/3BB3/PP3PPP/6K1 w - - 0 1",
    "arrows": "d3h7 e3a7"
   }
  ],
  "remember": [
   "Put your pawns on the opposite colour from your remaining bishop.",
   "Bring the bishop out before you close the door.",
   "Bishops like open positions, knights like closed ones."
  ],
  "quiz": [
   {
    "type": "choice",
    "ask": "Black’s last minor piece is a light-squared bishop. On which colour should most of Black’s pawns stand?",
    "options": [
     "Dark squares",
     "Light squares",
     "It makes no difference"
    ],
    "answer": 0,
    "why": "Pawns on dark squares leave the light squares free for the bishop. The pawns and the bishop then cover both colours."
   },
   {
    "type": "square",
    "fen": "6k1/pp1b1pp1/2p1p2p/3p4/3P1N2/2P1P3/PP3PPP/6K1 w - - 0 1",
    "ask": "Tap Black’s bad piece.",
    "squares": [
     "d7"
    ],
    "why": "The bishop is on a light square, and the pawns on b7, c6, d5, e6 and f7 stand on light squares too."
   },
   {
    "type": "choice",
    "ask": "The centre is locked with pawns and nothing can open it soon. Which piece is usually happier?",
    "options": [
     "The knight",
     "The bishop"
    ],
    "answer": 0,
    "why": "A knight can jump over the locked pawns. A bishop runs into them."
   },
   {
    "type": "choice",
    "ask": "You are in the Caro-Kann. What do you usually want to do before playing e6?",
    "fen": "rnbqkbnr/pp2pppp/2p5/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3",
    "options": [
     "Castle",
     "Trade queens",
     "Bring the c8 bishop out"
    ],
    "answer": 2,
    "why": "After e6 the bishop would be shut in. This is one of the main ideas of the opening."
   }
  ]
 },
 {
  "id": "c-weak-pawns",
  "unit": "Middlegame",
  "name": "Weak pawns",
  "goal": "Recognise weak pawns, then attack them or avoid them.",
  "steps": [
   {
    "title": "Isolated",
    "text": "An isolated pawn has no friendly pawn on the files next to it. No pawn can ever protect it, so pieces must do the job. The black pawn on d5 is isolated.",
    "fen": "3r2k1/pp3ppp/5n2/3p4/8/2N1P3/PP3PPP/3R2K1 w - - 0 1",
    "arrows": "c3d5 d1d5"
   },
   {
    "title": "Block it, then attack it",
    "text": "First stop the pawn, so that it cannot run or be traded. The square in front of an isolated pawn is ideal for a knight, because no pawn can chase it away. Then bring more attackers.",
    "fen": "3r2k1/pp3ppp/2n1bn2/3p4/8/2N1PN2/PP2BPPP/3R2K1 w - - 0 1",
    "arrows": "f3d4",
    "line": "Nd4|The knight blocks the pawn and cannot be chased by pawns.|d4d5"
   },
   {
    "title": "Doubled",
    "text": "Two pawns of one colour on the same file are doubled. They cannot protect each other. They are not always bad, because they can open a file for a rook. But the front one is often a target.",
    "fen": "r4rk1/ppp2ppp/2p2n2/8/4P3/2N5/PPP2PPP/3R1RK1 w - - 0 1",
    "arrows": "c7c6"
   },
   {
    "title": "Backward",
    "text": "A backward pawn is behind its neighbours and cannot safely step forward. The square in front of it belongs to the other side. Black’s d6 pawn is backward here.",
    "fen": "3r2k1/pp2bppp/3p4/2p1p3/2P1P3/2N5/PP3PPP/3R2K1 w - - 0 1",
    "arrows": "d1d6 c3d5"
   }
  ],
  "remember": [
   "A pawn is weak when no other pawn can protect it.",
   "Block a weak pawn first, then attack it.",
   "Weak pawns matter more as pieces are traded."
  ],
  "quiz": [
   {
    "type": "square",
    "fen": "3r2k1/pp3ppp/5n2/3p4/8/2N1P3/PP3PPP/3R2K1 w - - 0 1",
    "ask": "Which black pawn is isolated?",
    "squares": [
     "d5"
    ],
    "why": "Black has no pawn on the c-file or the e-file, so no pawn can protect d5."
   },
   {
    "type": "choice",
    "ask": "You play against an isolated pawn. What should you usually do with the pieces?",
    "options": [
     "Trade some of them",
     "Keep every piece and attack the king"
    ],
    "answer": 0,
    "why": "With fewer pieces, it is harder to protect the weak pawn and harder for the other side to attack. This is a general guide, not a rule for every position."
   },
   {
    "type": "choice",
    "ask": "Count the attackers and defenders of the d5 pawn.",
    "fen": "3r2k1/pp2bppp/5n2/3p4/8/1BN1P3/PP3PPP/3R2K1 w - - 0 1",
    "options": [
     "Two attackers, two defenders",
     "Three attackers, two defenders",
     "Three attackers, three defenders"
    ],
    "answer": 1,
    "why": "White attacks with the knight, the bishop and the rook. Black defends with the knight and the rook. White can win the pawn, and Bxd5 is the cleanest way."
   },
   {
    "type": "square",
    "fen": "3r2k1/pp2bppp/3p4/2p1p3/2P1P3/2N5/PP3PPP/3R2K1 w - - 0 1",
    "ask": "Which black pawn is backward?",
    "squares": [
     "d6"
    ],
    "why": "Its neighbours on c5 and e5 have already gone past it, and White controls d5."
   }
  ]
 },
 {
  "id": "c-breaks",
  "unit": "Middlegame",
  "name": "Pawn breaks",
  "goal": "Use a pawn to open the position where you are stronger.",
  "steps": [
   {
    "title": "What a break is",
    "text": "A pawn break is a pawn move that attacks an enemy pawn and offers a trade. It opens files and diagonals. Without one, a closed position stays closed. In the French, Black breaks with c5.",
    "fen": "rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3",
    "flip": 1,
    "arrows": "c5d4",
    "line": "c5|Black attacks the pawn that supports e5.|c5d4\nc3|White supports the chain.|c3d4\nNc6|Black adds pressure on d4.|c6d4"
   },
   {
    "title": "Prepare it",
    "text": "Count before you push. The break square should have enough support, and your pieces should be ready to use the open lines. In the Italian, White plays c3 first and only then d4.",
    "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
    "arrows": "c3d4",
    "line": "c3|The pawn supports d4.|c3d4\nNf6|Black attacks e4.|f6e4\nd4|The break. It attacks e5 and the bishop.|d4e5 d4c5\nexd4|Black takes.|\ncxd4|White has two pawns in the centre.|"
   },
   {
    "title": "Break where you are stronger",
    "text": "Open lines help the side with more active pieces nearby. If your king is less safe or your pieces are asleep, keep things closed until you are ready. Here White is castled and developed, and Black’s king is still in the centre.",
    "fen": "r1bqk2r/ppp2ppp/2np1n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQR1K1 w kq - 0 1",
    "arrows": "d4e5",
    "line": "d4|White opens the centre while the black king is still there.|d4e5"
   }
  ],
  "remember": [
   "A break attacks a pawn with a pawn.",
   "Prepare it so that you can take back with the right piece.",
   "Open the position when your pieces are better placed and your king is safer."
  ],
  "quiz": [
   {
    "type": "move",
    "fen": "r1bq1rk1/pppnbppp/4pn2/8/2BP1B2/2N1PN2/PP3PPP/R2QK2R b KQ - 0 8",
    "ask": "You are Black in a Queen’s Gambit. Which break attacks White’s centre?",
    "hint": "Which of your pawns can attack d4?",
    "sol": "c5|You attack d4 and give your pieces room.",
    "plan": 1
   },
   {
    "type": "choice",
    "ask": "Your king is still in the centre and theirs is castled. Should you open the centre now?",
    "options": [
     "Usually yes",
     "Usually no, castle first"
    ],
    "answer": 1,
    "why": "Open lines in the centre lead straight to your own king. Get it safe before you open things."
   },
   {
    "type": "square",
    "fen": "rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3",
    "ask": "You are Black. Tap the square where your c-pawn should go to attack the base of White’s chain.",
    "squares": [
     "c5"
    ],
    "why": "From c5 the pawn attacks d4, which holds up e5."
   },
   {
    "type": "choice",
    "ask": "What does a pawn break do?",
    "options": [
     "Moves a pawn past an enemy pawn to close the position",
     "Attacks an enemy pawn with a pawn, to open lines",
     "Gives up a pawn for nothing"
    ],
    "answer": 1,
    "why": "It offers a pawn trade. After the trade, a file or a diagonal opens."
   }
  ]
 },
 {
  "id": "c-trades",
  "unit": "Middlegame",
  "name": "When to trade pieces",
  "goal": "Decide whether a trade helps you before you make it.",
  "steps": [
   {
    "title": "Ahead? Trade pieces",
    "text": "If you are a piece ahead, every fair trade makes your advantage bigger in comparison. The other side also has fewer pieces left to make trouble with. White is a knight ahead here and trades queens.",
    "fen": "3q1rk1/pp3ppp/8/8/8/5N2/PP3PPP/3Q1RK1 w - - 0 1",
    "arrows": "d1d8",
    "line": "Qxd8|White trades the strongest pieces.|\nRxd8|Black takes back. White’s extra knight now counts for more, and Black has no queen to attack with.|"
   },
   {
    "title": "Ahead? Keep pawns",
    "text": "You usually need a pawn to make a queen. So when you are ahead, trade pieces and keep pawns. When you are behind, do the opposite: trade pawns and keep pieces. In this position White is a bishop ahead, but with no pawn left the game is a draw.",
    "fen": "8/5k2/8/8/8/3BK3/8/8 w - - 0 1"
   },
   {
    "title": "Compare what is left",
    "text": "Do not look only at the pieces that go. Look at the ones that stay. Trading your active knight for their sleeping bishop is a bad deal, even though both are worth 3.",
    "fen": "r2r2k1/pp1b1pp1/2p1p2p/3pN3/3P4/2P1P3/PP3PPP/2R2RK1 w - - 0 1",
    "arrows": "e5d7"
   },
   {
    "title": "Trades around your king",
    "text": "If they are attacking your king, trade the attackers. If you are attacking, avoid trades that take away your attackers, above all the queens. White’s pieces look at the kingside here, so a queen trade would help Black more.",
    "fen": "r1bq1rk1/ppp2ppp/2nb4/3p4/3P4/2PB1N2/PP3PPP/R1BQR1K1 w - - 0 1",
    "arrows": "d3h7 f3g5"
   }
  ],
  "remember": [
   "Ahead: trade pieces, keep pawns.",
   "Behind: trade pawns, keep pieces.",
   "Compare the pieces that stay on the board, not only those that leave."
  ],
  "quiz": [
   {
    "type": "choice",
    "ask": "You are a rook ahead. Your opponent offers a queen trade. What should you usually do?",
    "options": [
     "Accept",
     "Avoid it, because queens are for attacking"
    ],
    "answer": 0,
    "why": "With queens gone, the other side has little left to threaten you with, and your extra rook decides."
   },
   {
    "type": "choice",
    "ask": "White has a bishop and Black has nothing but the king. Can White force a win?",
    "fen": "8/5k2/8/8/8/3BK3/8/8 w - - 0 1",
    "options": [
     "Yes",
     "No, it is a draw"
    ],
    "answer": 1,
    "why": "A king and one bishop cannot give checkmate. One extra pawn would change everything, so keep your pawns when you are ahead."
   },
   {
    "type": "choice",
    "ask": "White can take the d7 bishop with the knight. Is it a good trade for White?",
    "fen": "r2r2k1/pp1b1pp1/2p1p2p/3pN3/3P4/2P1P3/PP3PPP/2R2RK1 w - - 0 1",
    "arrows": "e5d7",
    "options": [
     "Yes, a knight for a bishop is always good",
     "No, White gives a strong knight for a bad bishop"
    ],
    "answer": 1,
    "why": "Black’s bishop is blocked by its own pawns. The knight on e5 is White’s best piece. Keep it."
   },
   {
    "type": "move",
    "fen": "3r2k1/5ppp/p7/1p6/8/1P2B3/P4PPP/3R2K1 w - - 0 1",
    "ask": "You are a bishop ahead. Simplify.",
    "hint": "Trade rooks.",
    "sol": "Rxd8#|Trading into the last row is mate here, because the rook on d8 was the only guard and nothing takes back."
   }
  ]
 },
 {
  "id": "c-king-shield",
  "unit": "Middlegame",
  "name": "Keep your king safe",
  "goal": "Look after the pawns in front of your king.",
  "steps": [
   {
    "title": "The pawn shield",
    "text": "After castling, the three pawns in front of the king are its shield. They are strongest when they have not moved, or when only one has moved one step.",
    "fen": "r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w kq - 0 6"
   },
   {
    "title": "What a pawn push costs",
    "text": "Pushing the g-pawn makes holes on f3 and h3 that no pawn can guard. If your light-squared bishop is gone as well, an enemy queen on h3 becomes a real danger.",
    "fen": "r4rk1/pppq1ppp/8/8/6b1/5NP1/PPP2P1P/R2Q1RK1 b - - 0 1",
    "flip": 1,
    "arrows": "g4f3 g4h3"
   },
   {
    "title": "A mate every player should know",
    "text": "Black’s queen comes to h3 next to a bishop on f3, and White cannot stop mate on g2. White’s weak light squares are the reason.",
    "fen": "r4rk1/ppp2ppp/7q/8/8/5bP1/PPPQ1P1P/R4RK1 b - - 0 1",
    "flip": 1,
    "arrows": "h6h3 f3g2",
    "line": "Qh3|Mate on g2 is coming. A queen trade was possible instead, but this wins outright.|h3g2"
   },
   {
    "title": "When to push",
    "text": "A move like h3 can be right. It stops a pin and gives the king a window. Ask what it is for. If the answer is only that you had nothing better to do, improve a piece instead.",
    "fen": "r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w kq - 0 6",
    "arrows": "h3g4",
    "line": "h3|It keeps the bishop out of g4.|h3g4"
   }
  ],
  "remember": [
   "Castle early in most games.",
   "Do not push the pawns in front of your king without a reason.",
   "A missing bishop makes the squares of its colour weak."
  ],
  "quiz": [
   {
    "type": "choice",
    "ask": "White has played g3. Which two squares can no longer be guarded by a pawn?",
    "fen": "r4rk1/pppq1ppp/8/8/6b1/5NP1/PPP2P1P/R2Q1RK1 w - - 0 1",
    "options": [
     "f3 and h3",
     "f4 and h4",
     "e3 and g2"
    ],
    "answer": 0,
    "why": "The g2 pawn guarded f3 and h3. From g3 it guards f4 and h4 instead."
   },
   {
    "type": "move",
    "fen": "r5k1/ppp2ppp/3q4/8/8/5bP1/PPP1QP1P/R4RK1 b - - 0 1",
    "ask": "You are Black. White’s queen is attacked by your bishop, but there may be something else to notice. What do you play?",
    "hint": "Simple is best.",
    "sol": "Bxe2|You take the queen. Looking for mate is good, but free queens come first."
   },
   {
    "type": "move",
    "fen": "r4rk1/pppq1ppp/8/8/8/5bP1/PPP2P1P/RN2QRK1 b - - 0 1",
    "ask": "You are Black. Bring the queen to the weak squares.",
    "hint": "Which square is next to both g2 and h2?",
    "sol": "Qh3|Mate on g2 comes next, and White has no good way to stop it."
   },
   {
    "type": "choice",
    "ask": "You have castled and nothing is attacked. Which reason for playing h3 is a good one?",
    "options": [
     "It is a free move and cannot hurt",
     "It starts an attack in every position",
     "It stops a bishop from pinning your knight"
    ],
    "answer": 2,
    "why": "Pawn moves in front of the king should have a clear purpose, because you cannot take them back."
   }
  ]
 },
 {
  "id": "c-attack",
  "unit": "Middlegame",
  "name": "Attack a castled king",
  "goal": "Know when an attack will work, and how to start it.",
  "steps": [
   {
    "title": "Count attackers and defenders again",
    "text": "An attack usually needs more pieces near the king than the defender has there. Two pieces are rarely enough, three or more often are. Here the d3 bishop already looks at h7, and the knight and the other bishop can come to g5. The queen can follow.",
    "fen": "r1bq1rk1/ppp2ppp/2nb4/3p4/3P4/2PB1N2/PP3PPP/R1BQR1K1 w - - 0 1",
    "arrows": "d3h7 f3g5 c1g5"
   },
   {
    "title": "Break the shield",
    "text": "When enough pieces are close, a sacrifice can open the king’s cover. Here the knight gives itself to open the h-file.",
    "fen": "r1b2r1k/1p1pNBbp/p5p1/8/5P2/1Q6/Pq4PP/R6K w - - 0 19",
    "line": "Nxg6+|The knight takes a pawn with check.\nhxg6|Black takes back, and the h-file is open.\nQh3+|The queen uses the open file.\nBh6|Black blocks.\nQxh6#|The queen takes, and it is mate."
   },
   {
    "title": "Pieces work in a team",
    "text": "One piece opens, one supports, one finishes. Watch how the bishop, knight and queen share the work.",
    "fen": "6k1/1p1nbp2/p2p1n1Q/3Pp1N1/1P6/q6P/5PP1/1BrR2K1 w - - 3 26",
    "line": "Bh7+|The bishop drives out the defender.\nNxh7|The knight takes the bishop, and has left f6.\nQxh7+|The queen takes with check.\nKf8|The king runs.\nQxf7#|The knight on g5 protects the queen on f7.",
    "arrows": "g5f7 g5h7"
   }
  ],
  "remember": [
   "Bring at least three pieces before you sacrifice.",
   "Open a line towards the king.",
   "If the attack runs dry, stop and improve your pieces."
  ],
  "quiz": [
   {
    "type": "move",
    "fen": "5rk1/5p1p/1pb1nBpQ/4P3/6P1/5PR1/rq1p3P/5R1K w - - 0 29",
    "ask": "White to move. Queen, rook and bishop are near the king. Finish it.",
    "hint": "Open the h-file with a big sacrifice.",
    "sol": "Qxh7+|The queen takes a pawn with check.\nKxh7|The king has to take.\nRh3+|The rook checks on the open file.\nKg8|The king steps back.\nRh8#|The rook gives mate. The bishop on f6 protects it."
   },
   {
    "type": "move",
    "fen": "r1b3k1/2q1bR1n/p3n1B1/1p1pP3/6N1/P6P/1P4P1/R5K1 w - - 0 39",
    "ask": "White to move. Your rook is on the seventh row and two pieces are close.",
    "hint": "The knight checks first.",
    "sol": "Nh6+|The knight takes away squares with check.\nKh8|The king goes to the corner.\nRxh7#|The rook takes and gives mate."
   },
   {
    "type": "choice",
    "ask": "You have a queen and one bishop near the enemy king, which has three pieces defending it. What now?",
    "options": [
     "Sacrifice the bishop and hope",
     "Bring another piece first"
    ],
    "answer": 1,
    "why": "With so few attackers the defence normally holds. Add a rook or a knight before you give anything up."
   },
   {
    "type": "move",
    "fen": "4r1k1/pp4pp/4p1PP/3pNq2/3n4/P5R1/1P3PK1/1Q6 w - - 3 33",
    "ask": "White to move. Your g- and h-pawns are part of the attack. Open the king up.",
    "hint": "Start with a pawn capture.",
    "sol": "gxh7+|The pawn takes with check.\nQxh7|The queen takes it.\nRxg7+|The rook breaks in on g7 with check.\nQxg7+|The queen has to give herself up.\nhxg7|You have won the queen, and your pawn stands next to the king."
   }
  ]
 },
 {
  "id": "c-opposite",
  "unit": "Middlegame",
  "name": "Kings on opposite sides",
  "goal": "Win the race when the kings castle on different sides.",
  "steps": [
   {
    "title": "A different kind of game",
    "text": "If you castle on one side and they castle on the other, you can push the pawns on their side without opening your own king. The pawns open lines for the rooks. Speed matters more than a pawn or two.",
    "fen": "2kr1b1r/ppp2ppp/2n1bn2/8/8/2N1BN2/PPP1BPPP/R4RK1 w - - 0 1",
    "arrows": "b2b4 a2a4 g7g5 h7h5"
   },
   {
    "title": "A hook makes it faster",
    "text": "If they have pushed a pawn in front of their king, your pawn can hit it and open a file at once. Such a pawn is called a hook. Black’s pawn on h6 is one.",
    "fen": "r2q1rk1/ppp2pp1/2np1n1p/4p3/4P3/2NP1N2/PPPQ1PPP/2KR3R w - - 0 1",
    "arrows": "g5h6",
    "line": "g4|The pawn starts to run. If the knight takes it, the g-file opens for White’s rooks.|g4g5\na6|Black is slow.|\ng5|The pawn hits the hook, and a file will open.|g5h6 g5f6"
   },
   {
    "title": "Do not forget your own king",
    "text": "In a race, every move counts. Before each push, ask whether your attack or theirs lands first. One quiet defensive move, such as stepping to b1 after castling long, can be worth it.",
    "fen": "r2q1rk1/ppp1bppp/2np1n2/8/4P3/2N1BN2/PPPQ1PPP/2KR3R w - - 0 1",
    "arrows": "c1b1",
    "line": "Kb1|The king leaves the c1 to h6 diagonal and protects a2.|b1a2"
   }
  ],
  "remember": [
   "Attack on the side where their king lives.",
   "Pushed pawns near their king are hooks for your pawns.",
   "Before each push, compare the two attacks."
  ],
  "quiz": [
   {
    "type": "square",
    "fen": "r2q1rk1/ppp2pp1/2np1n1p/4p3/4P3/2NP1N2/PPPQ1PPP/2KR3R w - - 0 1",
    "ask": "Which black pawn is the hook?",
    "squares": [
     "h6"
    ],
    "why": "A white pawn that reaches g5 can attack it and open a file towards the king."
   },
   {
    "type": "choice",
    "ask": "You castled short and they castled long. Which of your pawns usually lead the attack?",
    "options": [
     "The pawns in front of your own king",
     "The a-, b- and c-pawns"
    ],
    "answer": 1,
    "why": "Their king is on the queenside. Those pawns can go forward without opening your own king."
   },
   {
    "type": "choice",
    "ask": "Both sides are attacking and you can win a side pawn far from the kings. What should you think first?",
    "options": [
     "A pawn is a pawn, take it",
     "Does taking it cost me a move that I need in the race?"
    ],
    "answer": 1,
    "why": "In these positions time is often worth more than a pawn. Check the race first."
   },
   {
    "type": "choice",
    "ask": "Both kings are castled on the same side, short. Is it usually wise to throw your g- and h-pawns forward?",
    "options": [
     "Yes, always",
     "Usually no, because your own king opens up"
    ],
    "answer": 1,
    "why": "Those are the pawns that protect you. It can work when the centre is closed, but it carries more danger."
   }
  ]
 },
 {
  "id": "c-plan",
  "unit": "Middlegame",
  "name": "Make a simple plan",
  "goal": "Put the unit together and find a plan in any position.",
  "steps": [
   {
    "title": "Three steps to a plan",
    "text": "One: who is better, and why? Two: what are the weak points, such as pawns, squares or the king? Three: which piece or pawn move goes towards them? A plan can be small. Two or three moves are enough.",
    "fen": "r4rk1/pp3ppp/2n2n2/3p4/8/2N1PN2/PP3PPP/2R2RK1 w - - 0 1",
    "arrows": "c3d5"
   },
   {
    "title": "Apply it",
    "text": "Black’s d5 pawn is isolated. So the plan is clear: block it, attack it, and trade some pieces.",
    "fen": "r4rk1/pp3ppp/2n2n2/3p4/8/2N1PN2/PP3PPP/2R2RK1 w - - 0 1",
    "arrows": "f1d1 d1d5",
    "line": "Rfd1|The rook looks at the target.|d1d5\nRad8|Black protects it.|d8d5\nKf1|A useful step towards the centre, and away from the back rank.|\nh6|Black makes a window.|\nNd4|The knight blocks the pawn.|d4d5"
   },
   {
    "title": "Ask about their plan too",
    "text": "Before you carry on, look at the board from the other side. What would you like to do if you had their pieces? If that is dangerous, stop it first. This one habit saves many games.",
    "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 5 4",
    "flip": 1,
    "arrows": "g5f7 c4f7"
   }
  ],
  "remember": [
   "Judge the position, find a weak point, move towards it.",
   "A plan of two or three moves is enough.",
   "Always ask what they want to do."
  ],
  "quiz": [
   {
    "type": "square",
    "fen": "r4rk1/pp3ppp/2n2n2/3p4/8/2N1PN2/PP3PPP/2R2RK1 w - - 0 1",
    "ask": "White wants a target. Which black pawn is the weakest?",
    "squares": [
     "d5"
    ],
    "why": "It is isolated, so only pieces can protect it."
   },
   {
    "type": "choice",
    "ask": "You own the only open file, and Black’s pawns on b7 and f7 have not moved. Which plan fits?",
    "fen": "r5k1/pp3ppp/4p3/8/8/4P3/PP3PPP/2R3K1 w - - 0 1",
    "options": [
     "Bring a rook to the seventh row",
     "Push the pawns in front of your king"
    ],
    "answer": 0,
    "why": "An open file is a road. The seventh row is where it usually leads."
   },
   {
    "type": "choice",
    "ask": "Your last knight can reach an outpost, and Black’s last bishop is blocked by its own pawns. Which plan fits?",
    "options": [
     "Trade the knight for the bishop",
     "Put the knight on the outpost and avoid that trade"
    ],
    "answer": 1,
    "why": "You have the better piece. Keep it, and give it the best square."
   },
   {
    "type": "choice",
    "ask": "You cannot find a weak point anywhere. What is a sensible plan?",
    "options": [
     "Improve your worst piece and wait for a chance",
     "Sacrifice something to make the game exciting"
    ],
    "answer": 0,
    "why": "Small improvements add up, and nothing goes wrong while you make them."
   }
  ]
 },
 {
  "id": "c-queen-mate",
  "unit": "Endgames",
  "name": "Checkmate with king and queen",
  "goal": "Win every time with a queen, without stalemate.",
  "steps": [
   {
    "title": "Make a box",
    "text": "The queen alone cannot give mate, but she can lock the king into a small area. Put her a knight’s move away from the king. When it moves, follow it with the same shape.",
    "fen": "8/8/3k4/8/8/8/1Q6/1K6 w - - 0 1",
    "line": "Qb5|A knight’s move from the king. It cannot go below row 6.|\nKe6|It steps aside.|\nQc5|Copy its step.|\nKf6|Again.|\nQd5|Copy.|\nKg6|Again.|\nQe5|Copy.|\nKh6|The king has reached the edge.|\nQg3|Stop copying now. The king is locked on the h-file.|g3g8"
   },
   {
    "title": "Bring your king",
    "text": "When their king is on the edge, leave the queen where she is and walk your king towards it. Their king can only move up and down the edge.",
    "fen": "8/8/7k/8/8/6Q1/8/1K6 w - - 0 1",
    "arrows": "b1f6"
   },
   {
    "title": "Finish",
    "text": "With your king close by, put the queen right next to their king, protected by yours.",
    "fen": "8/7k/5K2/8/8/6Q1/8/8 w - - 0 1",
    "line": "Qg7#|Your king protects the queen, and every square is covered.|"
   },
   {
    "title": "The stalemate trap",
    "text": "Black to move here has no legal move, but the king is not in check. That is stalemate, and the game is a draw. Before each quiet queen move, check that the king still has a square.",
    "fen": "7k/8/6Q1/8/8/8/8/1K6 b - - 0 1"
   }
  ],
  "remember": [
   "Queen a knight’s move away, and copy the king’s steps.",
   "King on the edge? Stop, and bring your own king.",
   "Before a quiet move, check that they can still move."
  ],
  "quiz": [
   {
    "type": "move",
    "fen": "8/7k/5K2/8/8/6Q1/8/8 w - - 0 1",
    "ask": "Give checkmate in one.",
    "hint": "Next to the king, and protected.",
    "sol": "Qg7#|The king on f6 protects the queen."
   },
   {
    "type": "choice",
    "ask": "Which of these moves is stalemate?",
    "fen": "7k/8/5K2/8/8/8/6Q1/8 w - - 0 1",
    "options": [
     "Qg7",
     "Qg6",
     "Qh2"
    ],
    "answer": 1,
    "why": "After Qg6 the king on h8 is not in check, but g8, g7 and h7 are all covered. Qg7 is checkmate, and Qh2 is a normal check."
   },
   {
    "type": "choice",
    "ask": "The enemy king has just reached the edge, and your queen keeps it there. Your own king is far away. What now?",
    "options": [
     "Walk your king over",
     "Give as many checks as possible",
     "Move the queen next to their king"
    ],
    "answer": 0,
    "why": "The queen needs help to give mate. Checks only let their king escape from the edge."
   },
   {
    "type": "square",
    "fen": "8/8/4k3/8/8/8/1K6/2Q5 w - - 0 1",
    "ask": "Tap one square on the fifth row, a knight’s move from the black king, where the queen would start the box.",
    "squares": [
     "g5",
     "c5"
    ],
    "why": "From c5 or g5 the queen covers the whole fifth row and stands a knight’s move from e6."
   }
  ]
 },
 {
  "id": "c-rook-mate",
  "unit": "Endgames",
  "name": "Checkmate with king and rook",
  "goal": "Push the king to the edge with a simple pattern.",
  "steps": [
   {
    "title": "The final picture",
    "text": "The kings face each other with one row between them, and the rook checks from the side. Your king covers the three squares in front.",
    "fen": "3k4/8/3K4/8/8/8/8/R7 w - - 0 1",
    "arrows": "a1a8",
    "line": "Ra8#|The rook covers the last row, and your king covers c7, d7 and e7.|"
   },
   {
    "title": "The pattern",
    "text": "Your rook builds a wall. When the kings face each other, a check pushes their king back one row. When they do not face each other, make a waiting move with the rook or step with your king.",
    "fen": "8/3k4/8/3K4/7R/8/8/8 w - - 0 1",
    "line": "Rh7+|The kings face each other, so check. The king has to go back.|\nKe8|It reaches the last row.|\nKe6|Your king faces it again.|\nKd8|It steps aside.|\nRg7|A waiting move that keeps the wall on row 7.|\nKc8|It has to keep moving.|\nKd6|You follow, one step behind.|\nKb8|It runs on.|\nKc6|You follow.|\nKa8|The corner.|\nKb6|You follow.|\nKb8|It has to come back and face you.|\nRg8#|Mate.|"
   },
   {
    "title": "If the king attacks your rook",
    "text": "Just slide the rook to the far side of the same row. The wall stays, and the king needs many moves to come after it again.",
    "fen": "8/6R1/5k2/8/3K4/8/8/8 w - - 0 1",
    "arrows": "g7a7",
    "line": "Ra7|Same row, far away.|"
   }
  ],
  "remember": [
   "The rook is the wall, and your king does the pushing.",
   "Kings facing each other, your move: give check.",
   "Rook attacked? Slide it far away along the same row."
  ],
  "quiz": [
   {
    "type": "move",
    "fen": "6k1/8/6K1/8/8/8/8/3R4 w - - 0 1",
    "ask": "Give checkmate.",
    "hint": "The kings already face each other.",
    "sol": "Rd8#|Your king covers the row in front, and the rook covers the last row."
   },
   {
    "type": "choice",
    "ask": "The kings face each other with one row between them and it is your move. What do you do?",
    "fen": "8/3k4/8/3K4/7R/8/8/8 w - - 0 1",
    "options": [
     "Move your king away",
     "Trade the rook",
     "Give check with the rook from the side"
    ],
    "answer": 2,
    "why": "The king has to go back one row, because your king covers all the squares in front."
   },
   {
    "type": "choice",
    "ask": "White to move. Which move leads to mate next turn, whatever Black does?",
    "fen": "2k5/8/1K6/8/8/8/8/3R4 w - - 0 1",
    "options": [
     "Rd8+",
     "Rd2",
     "Kc6"
    ],
    "answer": 1,
    "why": "Rd2 is a waiting move. The black king can only go to b8, and then Rd8 is mate. Rd8 at once just loses the rook."
   },
   {
    "type": "choice",
    "ask": "You have a king and a rook against a king. How many moves do you have before a player can claim a draw, if no piece is taken and no pawn moves?",
    "options": [
     "20",
     "50",
     "100"
    ],
    "answer": 1,
    "why": "This is the fifty-move rule. With the wall pattern you need far fewer."
   }
  ]
 },
 {
  "id": "c-king-active",
  "unit": "Endgames",
  "name": "Use your king",
  "goal": "Turn the king into a fighting piece once the queens are gone.",
  "steps": [
   {
    "title": "The king comes out",
    "text": "In the middlegame the king hides. In the endgame there are few pieces left to give mate, so it should walk to the centre. The side whose king arrives first is often better.",
    "fen": "6k1/pp3ppp/8/8/8/8/PP3PPP/6K1 w - - 0 1",
    "line": "Kf1|Off to the centre.|\nKf8|Black does the same.|\nKe2|One step closer.|\nKe7|Black follows.|\nKd3|The fourth row is near.|\nKd6|Black holds the middle too.|\nKd4|White’s king stands well. It is ready to go to either side.|d4e5 d4c5"
   },
   {
    "title": "King first, pawns second",
    "text": "A king in front of its pawns can win space and enemy pawns. A king behind them can only watch. So move the king up before you push.",
    "fen": "8/8/4k3/8/4K3/8/4P3/8 w - - 0 1",
    "arrows": "e4d5 e4f5",
    "line": "e3|The king is already in front, so a spare pawn move makes Black give way.|\nKd6|Black’s king must step aside.|\nKf5|Your king moves forward.|"
   },
   {
    "title": "Is it safe?",
    "text": "Before you bring the king out, look at what is left. With queens on the board, or two rooks each, the centre can still be dangerous. With one minor piece or one rook each, it is usually fine.",
    "fen": "2q2rk1/5ppp/8/8/8/8/5PPP/1Q3RK1 w - - 0 1"
   }
  ],
  "remember": [
   "When the queens leave, think about your king.",
   "King first, then pawns.",
   "With queens still on, keep the king covered."
  ],
  "quiz": [
   {
    "type": "move",
    "fen": "8/6p1/p1p3kp/P7/2PP4/7P/6P1/6K1 b - - 2 40",
    "ask": "You are Black in a pawn ending. What is your most useful move?",
    "hint": "Your king.",
    "sol": "Kf5|The king comes to the centre before White’s does.\nd5|White pushes.\ncxd5|Black trades pawns.\ncxd5|White takes back.\nKe5|Now the king is in the middle, next to a target."
   },
   {
    "type": "move",
    "fen": "8/8/8/2K5/8/p2k4/P7/8 b - - 4 62",
    "ask": "You are Black. The white a-pawn is the target.",
    "hint": "Which way should the king go so that White cannot get there first?",
    "sol": "Kc3|The king keeps the other king out.\nKb5|White tries to come closer.\nKb2|You are next to the pawn.\nKb4|White is one move late.\nKxa2|The pawn falls, and your own pawn can run."
   },
   {
    "type": "choice",
    "ask": "Which ending is the most dangerous one to walk your king into the centre?",
    "options": [
     "Queens and pawns",
     "Kings and pawns only",
     "One bishop each"
    ],
    "answer": 0,
    "why": "A queen can give many checks and even mate. With only pawns there is nothing to fear."
   },
   {
    "type": "move",
    "fen": "8/8/5p2/7k/4P2p/5P1K/8/8 w - - 2 58",
    "ask": "White to move. Win the h4 pawn.",
    "hint": "Keep the black king away from it first.",
    "sol": "f4|The pawn takes g5 away from the black king.\nKg6|The king moves.\nKxh4|You take the pawn."
   }
  ]
 },
 {
  "id": "c-race",
  "unit": "Endgames",
  "name": "Pawn races",
  "goal": "Count who queens first, without moving any pieces.",
  "steps": [
   {
    "title": "Draw the square",
    "text": "Imagine a square from the pawn to the last row. If their king can step into it, it catches the pawn. Here the square is b4, b8, f8, f4. The king on f4 is inside.",
    "fen": "8/8/8/8/1P3k2/8/8/7K w - - 0 1",
    "arrows": "b4f8 b4f4",
    "line": "b5|The square gets smaller with each push.|\nKe5|The king steps into the new square.|\nb6|Push.|\nKd6|Still inside.|\nb7|Push.|\nKc7|The pawn is caught.|"
   },
   {
    "title": "Pawns on the starting square",
    "text": "A pawn that has not moved can go two squares at once. So count its square as if it already stood one row further.",
    "fen": "8/8/8/6k1/8/8/P7/7K w - - 0 1",
    "arrows": "a2a4",
    "line": "a4|Two squares at once.|\nKf5|The king runs, but it is outside the square.|\na5|It stays ahead.|"
   },
   {
    "title": "Both sides have a pawn",
    "text": "Count the moves each pawn needs, then see whose turn it is. Also look at the end: a new queen may cover the other pawn’s last square.",
    "fen": "8/8/8/P7/7p/8/1k6/3K4 w - - 0 1",
    "line": "a6|White needs three moves. Black also needs three, but White starts.|\nh3|Black runs.|\na7|One more.|\nh2|One more.|\na8=Q|The queen lands on the long diagonal and covers h1. Black’s pawn is stopped.|a8h1"
   }
  ],
  "remember": [
   "Draw a square from the pawn to the last row.",
   "A pawn on its first square counts as one row further.",
   "In a race, check what the new queen covers."
  ],
  "quiz": [
   {
    "type": "choice",
    "ask": "It is Black’s move. Can the king catch the pawn?",
    "fen": "8/8/8/5k2/P7/8/8/7K b - - 0 1",
    "options": [
     "Yes",
     "No"
    ],
    "answer": 0,
    "why": "The square is a4, a8, e8, e4. The king on f5 can step onto the e-file, inside the square."
   },
   {
    "type": "choice",
    "ask": "Now it is White’s move in the same position. Can the king catch the pawn?",
    "fen": "8/8/8/5k2/P7/8/8/7K w - - 0 1",
    "options": [
     "Yes",
     "No"
    ],
    "answer": 1,
    "why": "After a5 the square is a5, a8, d8, d5. From f5 the king reaches only the e-file, so it is one step late."
   },
   {
    "type": "move",
    "fen": "8/8/8/6k1/8/8/P7/7K w - - 0 1",
    "ask": "Does the pawn win the race? Play the right first move.",
    "hint": "Use its special first move.",
    "sol": "a4|Two squares at once, and the king is outside the square. With a3 it would be caught.",
    "wrong": {
     "a3": "That is too slow. The king steps into the square."
    }
   },
   {
    "type": "choice",
    "ask": "Your pawn needs four moves to become a queen and theirs needs four. It is your move. Who queens first?",
    "options": [
     "You do",
     "They do"
    ],
    "answer": 0,
    "why": "You start, so you finish first. They queen right after, unless your new queen gives check or covers the square."
   }
  ]
 },
 {
  "id": "c-opposition",
  "unit": "Endgames",
  "name": "The opposition",
  "goal": "Win the fight between the two kings.",
  "steps": [
   {
    "title": "Face to face",
    "text": "When the kings stand opposite each other with one square between them, the side that does not have to move has the opposition. The other king must step aside. Here Black is to move, so White has it.",
    "fen": "8/8/4k3/8/4K3/4P3/8/8 b - - 0 1",
    "line": "Kd6|Black has to give way.|\nKf5|White’s king goes forward on the other side.|\nKe7|Black comes back.|\nKe5|Face to face again, and Black has to move again.|"
   },
   {
    "title": "Same position, other side to move",
    "text": "Now White is to move, so Black has the opposition. White cannot make progress, and the game is a draw with good play.",
    "fen": "8/8/4k3/8/4K3/4P3/8/8 w - - 0 1",
    "line": "Kd4|White steps aside.|\nKd6|Black faces the king at once. That is how the weaker side holds.|"
   },
   {
    "title": "Why it wins",
    "text": "If your king reaches the sixth row in front of your pawn, you win no matter who moves. Only a pawn on the a- or h-file is an exception.",
    "fen": "4k3/8/4K3/4P3/8/8/8/8 w - - 0 1",
    "line": "Kd6|Step aside to make room for the pawn.|\nKd8|Black faces you.|\ne6|Push now.|\nKe8|Black goes in front.|\ne7|The pawn takes d8 and f8 away.|\nKf7|The only move.|\nKd7|You control e8, and the pawn becomes a queen.|"
   }
  ],
  "remember": [
   "Kings facing each other: whoever must move is worse off.",
   "The attacker’s king belongs in front of the pawn.",
   "The defender faces the king to hold it back."
  ],
  "quiz": [
   {
    "type": "move",
    "fen": "8/8/3k4/8/8/3PK3/8/8 w - - 0 1",
    "ask": "White to move. Take the opposition.",
    "hint": "Go straight in front of the other king.",
    "sol": "Kd4|Now Black has to step aside, and your king goes forward. Any other move lets Black hold the draw."
   },
   {
    "type": "move",
    "fen": "8/3k4/8/8/3K4/3P4/8/8 b - - 0 1",
    "ask": "You are Black. Only one move holds the draw.",
    "hint": "Face the other king.",
    "sol": "Kd6|You take the opposition, so White’s king has to step aside."
   },
   {
    "type": "choice",
    "ask": "White’s king is on e6 in front of its pawn on e5, and Black’s king is on e8. Who is to move for White to win?",
    "fen": "4k3/8/4K3/4P3/8/8/8/8 b - - 0 1",
    "options": [
     "White",
     "Black",
     "It does not matter"
    ],
    "answer": 2,
    "why": "With the king on the sixth row in front of the pawn, White wins either way."
   },
   {
    "type": "move",
    "fen": "8/4k3/8/3KP3/8/8/8/8 b - - 0 1",
    "ask": "You are Black. Only one move holds the draw.",
    "hint": "Do not let White’s king reach the sixth row in front of the pawn.",
    "sol": "Kd7|You face the king and keep it off d6. If White pushes the pawn with check, step back in front of it."
   }
  ]
 },
 {
  "id": "c-key-squares",
  "unit": "Endgames",
  "name": "Key squares",
  "goal": "Know which squares your king needs in order to win with one pawn.",
  "steps": [
   {
    "title": "Three squares to aim for",
    "text": "For a pawn that has not crossed the middle, the key squares are two rows in front of it: one straight ahead and one on each side. If your king reaches one of them, the pawn will queen. For a pawn on d4 they are c6, d6 and e6.",
    "fen": "8/3k4/8/8/3P4/3K4/8/8 w - - 0 1",
    "arrows": "d4c6 d4d6 d4e6"
   },
   {
    "title": "The king leads",
    "text": "The king goes for the key squares and the pawn stays back. A pawn that stays back also keeps a spare move for later.",
    "fen": "8/8/4k3/8/8/3K4/3P4/8 w - - 0 1",
    "arrows": "d2c4 d2d4 d2e4",
    "line": "Ke4|For the pawn on d2 the key squares are c4, d4 and e4. The king is on one of them.|\nKd6|Black tries to stop the next step.|\nKd4|You face the king.|\nKe6|It gives way.|\nKc5|You go forward on the other side.|"
   },
   {
    "title": "The exception",
    "text": "A pawn on the edge is different. If the defending king reaches the corner, or the squares next to it, the game is a draw. The attacker runs into stalemate.",
    "fen": "k7/8/K7/P7/8/8/8/8 w - - 0 1",
    "line": "Kb6|White tries to get closer.|\nKb8|Black steps between a8 and b8.|\na6|Push.|\nKa8|Back to the corner.|\na7|Now Black has no move and is not in check. That is stalemate.|"
   }
  ],
  "remember": [
   "Before the middle: key squares are two rows ahead of the pawn.",
   "King first, pawn later.",
   "Edge pawns are drawn if the defender reaches the corner."
  ],
  "quiz": [
   {
    "type": "square",
    "fen": "8/8/4k3/8/8/8/2P5/2K5 w - - 0 1",
    "ask": "Tap one of the key squares for the pawn on c2.",
    "squares": [
     "b4",
     "c4",
     "d4"
    ],
    "why": "Two rows ahead of c2 is row 4, so the key squares are b4, c4 and d4."
   },
   {
    "type": "choice",
    "ask": "White has a king and an h-pawn. Black’s king sits on h8. What is the normal result?",
    "fen": "7k/8/6K1/7P/8/8/8/8 w - - 0 1",
    "options": [
     "White wins",
     "Draw"
    ],
    "answer": 1,
    "why": "The corner king cannot be pushed out, and trying leads to stalemate."
   },
   {
    "type": "choice",
    "ask": "Your king is behind your pawn and theirs is in front of it. What is usually best?",
    "options": [
     "Push the pawn as fast as you can",
     "Bring your king in front of the pawn first"
    ],
    "answer": 1,
    "why": "The king must fight for the key squares. A pawn pushed too early usually ends in a draw."
   },
   {
    "type": "move",
    "fen": "8/6p1/2P1pk1p/2r2p2/1K5P/8/8/8 w - - 0 46",
    "ask": "White to move. Black’s rook on c5 is next to your king, and you have a pawn on c6.",
    "hint": "Take, and then look at your key squares.",
    "sol": "Kxc5|You take the rook.\nKe7|Black’s king hurries to the pawn.\nKb6|Your king protects the way for the c-pawn."
   }
  ]
 },
 {
  "id": "c-passed",
  "unit": "Endgames",
  "name": "Passed pawns",
  "goal": "Make a passed pawn, and use it even if it never queens.",
  "steps": [
   {
    "title": "What it is",
    "text": "A passed pawn has no enemy pawn in front of it on its own file or on the files next to it. Only pieces can stop it, so it keeps them busy. White’s a-pawn is passed.",
    "fen": "8/6pp/3k4/P7/3K4/8/6PP/8 w - - 0 1",
    "arrows": "a5a8"
   },
   {
    "title": "The outside passed pawn",
    "text": "A passed pawn far from the other pawns works as bait. Black’s king has to catch it, and your king eats the pawns on the other side.",
    "fen": "8/6pp/3k4/P7/3K4/8/6PP/8 w - - 0 1",
    "line": "a6|The pawn runs.|\nKc6|Black has to follow it.|\nKe5|Your king goes the other way.|\nKb6|Closer to the pawn.|\nKe6|Closer to the kingside.|\nKxa6|The bait is taken.|\nKf7|And Black’s last pawns fall.|f7g7"
   },
   {
    "title": "How to make one",
    "text": "Where you have more pawns than they do, you can make a passed pawn. Push first the pawn that has no enemy pawn in front of it. Here you would bring the king up first, and then start with the g-pawn.",
    "fen": "6k1/5p2/8/8/8/8/5PP1/6K1 w - - 0 1",
    "arrows": "g2g4 f2f4"
   }
  ],
  "remember": [
   "A passed pawn must be stopped by pieces.",
   "Use a far-away passed pawn as bait.",
   "With an extra pawn on one side, push the one without an opponent first."
  ],
  "quiz": [
   {
    "type": "square",
    "fen": "8/1p3kpp/8/3P4/8/6K1/6PP/8 w - - 0 1",
    "ask": "Which white pawn is passed?",
    "squares": [
     "d5"
    ],
    "why": "There is no black pawn on the c-, d- or e-file ahead of it."
   },
   {
    "type": "move",
    "fen": "8/8/N1Pk4/6pp/4B2r/2K2p2/8/8 w - - 0 57",
    "ask": "White to move. The bishop is attacked, but you have a passed pawn.",
    "hint": "Which matters more?",
    "sol": "c7|The pawn goes on, and the knight on a6 protects it.\nRxe4|Black takes the bishop.\nc8=Q|You have a new queen."
   },
   {
    "type": "move",
    "fen": "3r4/2r3k1/8/7p/1P5R/P2NR1PP/2p3K1/8 b - - 5 48",
    "ask": "You are Black. Your c-pawn is one step from promotion.",
    "hint": "Remove the piece that covers c1.",
    "sol": "Rxd3|You take the knight that guards c1.\nRxd3|White takes back.\nc1=Q|The pawn becomes a queen."
   },
   {
    "type": "choice",
    "ask": "You have an extra passed pawn far away on the a-file. Black’s king goes over to stop it. What does your king do?",
    "options": [
     "Rush to help the a-pawn",
     "Go to the other side and take pawns"
    ],
    "answer": 1,
    "why": "The passed pawn has done its job by pulling the king away."
   }
  ]
 },
 {
  "id": "c-breakthrough",
  "unit": "Endgames",
  "name": "Pawn breakthroughs",
  "goal": "Give up a pawn or two to let another one through.",
  "steps": [
   {
    "title": "Three against three",
    "text": "This looks equal, and the kings are far away. But White’s pawns are further forward. One sacrifice breaks the wall.",
    "fen": "6k1/ppp5/8/PPP5/8/8/8/6K1 w - - 0 1",
    "line": "b6|The middle pawn goes first.|b6a7 b6c7\ncxb6|If Black takes the other way, White pushes the c-pawn in the same style.|\na6|A second offer.|a6b7\nbxa6|Black takes.|\nc6|The c-file is clear, and the pawn cannot be caught.|c6c8"
   },
   {
    "title": "When to look for it",
    "text": "You need three things. Your pawns are far advanced. Their king is too far away to help. And there is no enemy pawn that can win a race on another part of the board.",
    "fen": "6k1/ppp5/8/PPP5/8/8/8/6K1 w - - 0 1",
    "arrows": "g8c8"
   },
   {
    "title": "Stop it in time",
    "text": "If you are the defender, do not wait. Bring your king near before the pawns are ready. With Black to move here, one king step is enough.",
    "fen": "6k1/ppp5/8/PPP5/8/8/8/6K1 b - - 0 1",
    "flip": 1,
    "line": "Kf7|The king is close enough now to catch a pawn that breaks through.|f7c8"
   }
  ],
  "remember": [
   "Three against three: the middle pawn goes first.",
   "Check that their king is too far away.",
   "As defender, act before the pawns get close."
  ],
  "quiz": [
   {
    "type": "move",
    "fen": "6k1/ppp5/8/PPP5/8/8/8/6K1 w - - 0 1",
    "ask": "White to move and win.",
    "hint": "The middle pawn.",
    "sol": "b6|Black must take one way or the other.\naxb6|This time Black takes with the a-pawn.\nc6|Now offer the c-pawn.\nbxc6|Black takes.\na6|The a-file is clear, and the pawn will queen."
   },
   {
    "type": "move",
    "fen": "8/4k3/4P3/1p3Kp1/2p5/2P5/6PP/8 b - - 2 41",
    "ask": "You are Black. White’s king is close to your e-file, but far from c1. Break through.",
    "hint": "Your b-pawn opens the way for the c-pawn.",
    "sol": "b4|You offer the b-pawn.\ncxb4|White takes.\nc3|The c-pawn has passed, and the king is too far away."
   },
   {
    "type": "move",
    "fen": "8/5pp1/8/1p1pP1P1/2k2P1K/8/8/8 w - - 0 54",
    "ask": "White to move. Your f- and g-pawns face two black pawns, and you also have an e-pawn.",
    "hint": "Pull the f-pawn away.",
    "sol": "g6|You offer a pawn.\nfxg6|Black takes.\ne6|The e-pawn is free.\nd4|Black runs too.\ne7|You are ahead in the race."
   },
   {
    "type": "choice",
    "ask": "You see a breakthrough, but their king stands right next to the pawns. What is likely?",
    "options": [
     "It works anyway",
     "The king stops the last pawn, and you have lost two pawns for nothing"
    ],
    "answer": 1,
    "why": "Count the king’s steps before you give anything up."
   }
  ]
 },
 {
  "id": "c-draws",
  "unit": "Endgames",
  "name": "Saving a lost game",
  "goal": "Know the draws that rescue you, and avoid giving them away.",
  "steps": [
   {
    "title": "Stalemate as a rescue",
    "text": "If you are losing and your king has no legal move, look for a way to give away your last piece. Black is a pawn down here. The black king has no legal move, so only the queen can move. She gives herself up.",
    "fen": "7k/8/6K1/8/1P6/8/Q7/4q3 b - - 0 1",
    "flip": 1,
    "line": "Qe6+|A check that White cannot ignore. If the king steps away, Black takes the queen on a2.|e6g6 e6a2\nQxe6|White takes, and Black has no legal move. It is stalemate, and a draw.|"
   },
   {
    "title": "Too few pieces to mate",
    "text": "A lone bishop or a lone knight cannot give mate. So if you are behind, trade off the pawns, even if you have to give your last piece for the last pawn. Black’s knight cannot win this position, even if it takes the e4 pawn.",
    "fen": "8/8/4k3/4n3/4P3/4K3/8/8 b - - 0 1"
   },
   {
    "title": "The wrong bishop",
    "text": "A bishop and an edge pawn do not win if the bishop cannot cover the corner where the pawn promotes, and the enemy king gets there. Here the corner h8 is dark and the bishop moves on light squares.",
    "fen": "7k/8/6KP/8/8/3B4/8/8 w - - 0 1",
    "arrows": "h6h8"
   },
   {
    "title": "Repeating the position",
    "text": "If the same position comes up three times with the same side to move, a player can claim a draw. Endless checks lead to it. This is called perpetual check, and queens are very good at it.",
    "fen": "6k1/6p1/8/7Q/8/8/rq6/6K1 w - - 0 1",
    "line": "Qe8+|White is a rook down and about to be mated, so only checks help.|\nKh7|The only move.|\nQh5+|Check again.|\nKg8|The only move.|\nQe8+|And so on. Black cannot escape, so the game is a draw.|"
   }
  ],
  "remember": [
   "Behind? Trade pawns, and look for stalemate or endless checks.",
   "Ahead? Leave the enemy king a legal move.",
   "Edge pawn and bishop: check the colour of the corner."
  ],
  "quiz": [
   {
    "type": "choice",
    "ask": "White has a light-squared bishop and an h-pawn. Black’s king is on h8. What is the result with good play?",
    "fen": "7k/8/6KP/8/8/3B4/8/8 w - - 0 1",
    "options": [
     "White wins",
     "Draw"
    ],
    "answer": 1,
    "why": "The h8 corner is dark. The bishop can never push the king out, and trying ends in stalemate."
   },
   {
    "type": "choice",
    "ask": "You have a king and a knight. Black has a king and one last pawn, which is about to become a queen. You can take the pawn, but your knight will be lost for it. Should you?",
    "options": [
     "Yes, the game is then a draw",
     "No, keep the knight"
    ],
    "answer": 0,
    "why": "Only the two kings are left, so nobody can win. A new queen would beat your knight."
   },
   {
    "type": "move",
    "fen": "k7/8/1K6/8/8/8/8/2Q5 w - - 0 1",
    "ask": "Win at once, and do not fall for stalemate.",
    "hint": "Go to the last row, or next to the king.",
    "sol": "Qc8#|Check along the last row, with a7 and b7 covered by your king."
   },
   {
    "type": "choice",
    "ask": "You are completely winning and your opponent has only a king. What should you check before every move?",
    "options": [
     "Whether my move leaves the king at least one legal move, unless it is check",
     "Whether I can get another queen"
    ],
    "answer": 0,
    "why": "Most thrown-away wins at this stage are stalemates. More queens make it more likely, not less."
   }
  ]
 },
 {
  "id": "c-rook-activity",
  "unit": "Endgames",
  "name": "Rook endings: stay active",
  "goal": "Place rooks behind passed pawns and keep them busy.",
  "steps": [
   {
    "title": "Behind the pawn",
    "text": "A rook belongs behind a passed pawn, yours or theirs. Behind your own pawn, it gains space with each push. In front of it, it runs out of room.",
    "fen": "6k1/5ppp/8/P7/8/8/5PPP/R5K1 w - - 0 1",
    "arrows": "a1a8",
    "line": "a6|The rook’s road gets longer with every step.|a1a8"
   },
   {
    "title": "Behind theirs",
    "text": "The same is true against their pawn. Black’s pawns move down the board, so behind the a4 pawn means above it, on a5 to a8. From there your rook attacks the pawn all the way down and stays free to give checks.",
    "fen": "8/3R1pkp/6p1/8/p7/8/5PPP/6K1 w - - 0 1",
    "arrows": "d7a7 a7a4",
    "line": "Ra7|The rook goes behind the pawn and attacks it.|a7a4"
   },
   {
    "title": "Active beats safe",
    "text": "A rook that only guards a pawn is a prisoner. It is often better to give up the pawn and attack something yourself, or to reach the seventh row. Compare the two rooks here: White’s attacks, Black’s only protects.",
    "fen": "8/pR3pk1/6p1/8/8/6P1/5PK1/r7 w - - 0 1",
    "arrows": "b7a7 b7f7"
   }
  ],
  "remember": [
   "Rooks belong behind passed pawns.",
   "An active rook is often worth a pawn.",
   "Bring the king too."
  ],
  "quiz": [
   {
    "type": "square",
    "fen": "8/3R1pkp/6p1/8/p7/8/5PPP/6K1 w - - 0 1",
    "ask": "White’s rook can get behind the a-pawn in one move. Tap the square.",
    "squares": [
     "a7"
    ],
    "why": "Black’s pawn moves down the board, so a7 is behind it. From there the rook attacks it all the way."
   },
   {
    "type": "move",
    "fen": "8/5pp1/1R3r1p/Pp6/4k3/7P/6PK/8 w - - 0 43",
    "ask": "White to move. You have an a-pawn far from the black king. Simplify.",
    "hint": "Trade the rooks.",
    "sol": "Rxf6|You trade the last rooks.\ngxf6|Black takes back.\na6|Now nothing can stop the pawn except the king.\nKd5|It is too far away.\na7|One more step, and it becomes a queen."
   },
   {
    "type": "move",
    "fen": "8/1p2R3/p5pk/P6p/1P2P2K/6PP/8/8 b - - 0 51",
    "ask": "You are Black. White has just taken your rook. Look at the white king.",
    "hint": "A pawn move.",
    "sol": "g5#|The king is on the edge and boxed in by its own pawns. A pawn gives mate."
   },
   {
    "type": "choice",
    "ask": "You are a pawn down in a rook ending. Which rook is likely to save you?",
    "options": [
     "One that sits still and protects a pawn",
     "One that attacks pawns and gives checks"
    ],
    "answer": 1,
    "why": "Rook endings reward activity. Many are drawn even a pawn down if the rook is busy."
   }
  ]
 },
 {
  "id": "c-rook-two",
  "unit": "Endgames",
  "name": "Two rook endings to know by heart",
  "goal": "Tell the winning set-up from the drawing one, on both sides of the board.",
  "steps": [
   {
    "title": "Which one is it?",
    "text": "Ask one question: can the attacking king get in front of the pawn? If it already stands on the promotion square and the pawn is on the seventh row, you have the Lucena position, and it wins. If the defending king stands in front of the pawn, the defender has good chances with the Philidor set-up.",
    "fen": "6K1/4k1P1/8/8/8/8/7r/5R2 w - - 0 1"
   },
   {
    "title": "The bridge, on the other side",
    "text": "You may have seen this with a b-pawn in the lessons. With a g-pawn it is the mirror image. Push the king one file away, put the rook on the fourth row, and walk out.",
    "fen": "6K1/4k1P1/8/8/8/8/7r/5R2 w - - 0 1",
    "line": "Re1+|Push the king away.|\nKd7|It steps back.|\nRe4|The bridge.|e4g4\nRh1|Black waits.|\nKf7|The king comes out.|\nRf1+|Check.|\nKg6|Step towards your rook’s row.|\nRg1+|Check.|\nKf6|Next to the pawn.|\nRf1+|Check.|\nKg5|One row above your rook.|\nRg1+|Check.|\nRg4|The bridge is finished. The rook blocks, and the pawn queens.|"
   },
   {
    "title": "The wall, with White defending",
    "text": "This time White is a pawn down. The defending rook waits on the third row from its own side, so the black king cannot come closer. When the pawn steps onto that row, the rook runs to the far end and checks from behind.",
    "fen": "8/8/8/8/3pk3/R7/7r/3K4 b - - 0 1",
    "arrows": "a3h3",
    "line": "d3|The pawn steps onto the third row. Now the black king has no shelter there.|\nRa8|The rook goes far away.|a8e8\nKe3|Black threatens mate.|\nRe8+|Checks from behind.|e8e3\nKf3|The king has to leave the pawn.|\nRf8+|The checks go on, and the game is a draw.|"
   }
  ],
  "remember": [
   "Attacker’s king in front of the pawn: build the bridge.",
   "Defender’s king in front of the pawn: build the wall.",
   "The defending rook checks from far away."
  ],
  "quiz": [
   {
    "type": "move",
    "fen": "8/3k2P1/8/6K1/4R3/8/8/6r1 w - - 0 1",
    "ask": "Black has just given check from g1. Finish the bridge.",
    "hint": "Block with the rook.",
    "sol": "Rg4|The rook blocks the check, and the pawn will become a queen.",
    "accept": {
     "Kf6": "This still wins, but the checks go on. Blocking with Rg4 ends them at once."
    }
   },
   {
    "type": "choice",
    "ask": "In the wall defence, when does the defending rook leave its row?",
    "options": [
     "As soon as possible",
     "When the pawn steps onto that row",
     "Never"
    ],
    "answer": 1,
    "why": "Once the pawn has moved up, the attacking king has nowhere to hide from checks behind it."
   },
   {
    "type": "choice",
    "ask": "Why does the defender’s rook go far away before it checks?",
    "options": [
     "So that the king cannot attack it while escaping the checks",
     "Because rooks move faster from there"
    ],
    "answer": 0,
    "why": "A close rook gets attacked by the king, and then the checks stop."
   },
   {
    "type": "choice",
    "ask": "White’s king is on g8, the pawn on g7, and Black’s king is cut off. Which position is this?",
    "fen": "6K1/4k1P1/8/8/8/8/7r/5R2 w - - 0 1",
    "options": [
     "Philidor",
     "Lucena"
    ],
    "answer": 1,
    "why": "The king is in front of its own pawn, one step from winning. Build the bridge."
   }
  ]
 },
 {
  "id": "c-queen-pawn",
  "unit": "Endgames",
  "name": "Queen against a pawn",
  "goal": "Stop a pawn that is one step from promotion.",
  "steps": [
   {
    "title": "Make the king block its own pawn",
    "text": "The pawn is about to queen. Use checks to force the king onto the square in front of it. Then you have a free move to bring your own king.",
    "fen": "7K/8/8/8/8/8/3pk3/7Q w - - 0 1",
    "line": "Qe4+|Come closer with check.|\nKf1|The king stays near.|\nQd3+|Attack the pawn too.|d3d2\nKe1|It protects the pawn.|\nQe3+|Now it has to go in front, or lose the pawn.|\nKd1|The pawn is blocked.|\nKg7|Your free move. The king comes one step closer. Repeat until it arrives.|"
   },
   {
    "title": "The edge pawn exception",
    "text": "With an a- or h-pawn the king hides in the corner, and that is stalemate if you give it no move. If your king is far away, it is a draw.",
    "fen": "8/6K1/8/8/1Q6/8/p1k5/8 w - - 0 1",
    "line": "Qa3|White stops the pawn.|\nKb1|The king comes back.|\nQb3+|Check.|\nKa1|Into the corner. If White now moves the king closer, Black has no legal move, and it is stalemate.|"
   },
   {
    "title": "The bishop’s pawn exception",
    "text": "A c- or f-pawn has its own trick. The king goes to the corner and lets you take the pawn, because that would be stalemate.",
    "fen": "7K/8/8/8/8/1Q6/2p5/k7 w - - 0 1",
    "arrows": "b3c2"
   }
  ],
  "remember": [
   "Force the king in front of its pawn, then move your own king.",
   "Middle and knight’s pawns usually lose to a queen.",
   "Edge and bishop’s pawns usually draw if your king is far away."
  ],
  "quiz": [
   {
    "type": "choice",
    "ask": "Black has a pawn on d2 and the king next to it. You have a queen, and your king is far away. Can you usually win?",
    "fen": "7K/8/8/8/8/8/3pk3/7Q w - - 0 1",
    "options": [
     "Yes",
     "No"
    ],
    "answer": 0,
    "why": "Against a centre pawn you can force the king in front of it again and again, and bring your king each time."
   },
   {
    "type": "choice",
    "ask": "What happens if White takes the c2 pawn here?",
    "fen": "7K/8/8/8/8/1Q6/2p5/k7 w - - 0 1",
    "arrows": "b3c2",
    "options": [
     "White wins",
     "It is stalemate"
    ],
    "answer": 1,
    "why": "After Qxc2 the king on a1 has no move and is not in check. This is why the bishop’s pawn often draws."
   },
   {
    "type": "choice",
    "ask": "Black’s king stands in front of its own pawn. What should White do now?",
    "fen": "7K/8/8/8/8/4Q3/3p4/3k4 w - - 0 1",
    "options": [
     "Bring the white king one step closer",
     "Take the pawn with the queen",
     "Give another check at once"
    ],
    "answer": 0,
    "why": "The pawn is blocked for a moment, so White has a free move for the king. Taking on d2 just loses the queen, because the black king takes back."
   }
  ]
 },
 {
  "id": "c-minor",
  "unit": "Endgames",
  "name": "Bishop and knight endings",
  "goal": "Know which minor piece you want and when it is a draw.",
  "steps": [
   {
    "title": "Bishops of opposite colours",
    "text": "If each side has one bishop and they move on different colours, they can never meet. The defender blocks on a colour that the attacker cannot touch. Many of these endings are drawn, even a pawn or two down.",
    "fen": "8/4k3/4P3/b3K3/2B5/8/8/8 w - - 0 1",
    "arrows": "c4e6"
   },
   {
    "title": "Bishop or knight?",
    "text": "With pawns on both sides of the board, a bishop is often better, because it covers both wings at once. With all the pawns on one side, or a blocked position, a knight can be better.",
    "fen": "8/pp3kpp/4b3/8/8/4N3/PP3KPP/8 w - - 0 1",
    "arrows": "e6a2 e6h3"
   },
   {
    "title": "Count before the last trade",
    "text": "Before you trade the last pieces, picture the pawn ending. It is the easiest kind of ending to judge, because there are only kings and pawns left. If you win it, trade. If you are not sure, keep the piece.",
    "fen": "8/1p3kpp/2b5/P7/4B3/4K3/6PP/8 w - - 0 1",
    "arrows": "e4c6",
    "line": "Bxc6|White trades the last pieces.|\nbxc6|Black takes back.|\na6|Now only kings and pawns are left, and the black king is outside the square.|a6a8"
   }
  ],
  "remember": [
   "Opposite-coloured bishops help the defender.",
   "Bishops like pawns on both sides, knights like one side.",
   "Judge the pawn ending before you trade the last piece."
  ],
  "quiz": [
   {
    "type": "choice",
    "ask": "You are a pawn down. Which trade gives you the best chance of a draw?",
    "options": [
     "Into an ending with bishops of opposite colours",
     "Into an ending with only pawns"
    ],
    "answer": 0,
    "why": "Opposite bishops make it easy to block. In a pure pawn ending an extra pawn often wins."
   },
   {
    "type": "move",
    "fen": "8/8/1pk2p1p/p2n1P2/1P1KN2P/P7/8/8 w - - 0 45",
    "ask": "White to move. The kings face each other across a knight. Win it.",
    "hint": "Pull the king away from the knight.",
    "sol": "b5+|The pawn checks and forces the king to choose.\nKxb5|The king takes.\nKxd5|You take the knight."
   },
   {
    "type": "choice",
    "ask": "All the pawns are on one side of the board. Which piece often feels at home?",
    "options": [
     "The knight",
     "The bishop"
    ],
    "answer": 0,
    "why": "Its short reach does not matter there, and it can attack squares of both colours."
   },
   {
    "type": "move",
    "fen": "7k/7p/4RP2/4p3/4n3/5KP1/Nr5P/8 b - - 4 36",
    "ask": "You are Black. Your knight can end the game quickly.",
    "hint": "A check that also hits the rook.",
    "sol": "Ng5+|The knight checks and attacks the rook on e6.\nKg4|The king attacks the knight, but it is too late.\nNxe6|You take the rook."
   }
  ]
 },
 {
  "id": "c-convert",
  "unit": "Endgames",
  "name": "Winning a won game",
  "goal": "Turn an extra piece into a point, calmly.",
  "steps": [
   {
    "title": "Safety first",
    "text": "When you are ahead, the other side has only one hope: tricks. Before each move, look for their checks and threats. Give up a pawn if it ends the danger.",
    "fen": "3r2k1/5ppp/8/8/8/2N5/PP3PPP/2R3K1 w - - 0 1",
    "arrows": "d8d1",
    "line": "h3|Even a knight ahead, White first makes a window for the king. Now no back-rank trick works.|"
   },
   {
    "title": "Then trade pieces",
    "text": "Offer fair trades. Each one brings you closer to an ending that you know how to win.",
    "fen": "3r2k1/5ppp/8/8/8/2N4P/PP3PP1/2R3K1 w - - 0 1",
    "arrows": "c1d1",
    "line": "Rd1|White offers rooks.|d1d8\nRxd1+|Black accepts.|\nNxd1|A knight ahead, with no rooks left. The queenside pawns can run.|"
   },
   {
    "title": "Then make a queen",
    "text": "Use the extra piece to help a passed pawn. When you have a new queen, slow down and use the mating patterns you know.",
    "fen": "6k1/5ppp/8/8/8/7P/PP3PP1/3N2K1 w - - 0 1",
    "arrows": "a2a8 b2b8"
   }
  ],
  "remember": [
   "First stop their tricks.",
   "Trade pieces, keep pawns.",
   "Make a queen, then give mate without hurry."
  ],
  "quiz": [
   {
    "type": "choice",
    "ask": "You are a rook ahead and your opponent threatens a back-rank mate. What comes first?",
    "options": [
     "Attack their queen",
     "Win another pawn",
     "Stop the mate"
    ],
    "answer": 2,
    "why": "Extra material is worth nothing if you are mated. Deal with threats first."
   },
   {
    "type": "move",
    "fen": "6k1/5ppp/8/8/8/2N3P1/PPr2P1P/4R1K1 w - - 0 1",
    "ask": "You are a knight ahead, and Black’s rook has gone to c2. What is the clean finish?",
    "hint": "Look at the last row, or trade.",
    "sol": "Re8#|Black’s rook has left the last row, and the king has no window."
   },
   {
    "type": "choice",
    "ask": "You have a queen against a lone king. What is the greatest danger?",
    "options": [
     "Losing on points",
     "Stalemate",
     "Their king attacking yours"
    ],
    "answer": 1,
    "why": "Leave the king a legal move until you can give check or mate."
   },
   {
    "type": "choice",
    "ask": "What is the best order when you are a piece ahead?",
    "options": [
     "Make a queen, trade pieces, look for their tricks",
     "Look for their tricks, trade pieces, make a queen"
    ],
    "answer": 1,
    "why": "Safety, then simplicity, then the new queen."
   }
  ]
 }
];
