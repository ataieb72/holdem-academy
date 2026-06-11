import type { Lesson } from '../types/poker'

export const lessons: Lesson[] = [
  {
    id: 'intro',
    title: 'What is Texas Hold\'em?',
    summary: 'Learn the goal of the game, how a hand flows from deal to showdown, and the basic table setup.',
    duration: '5 min',
    sections: [
      {
        heading: 'The Goal',
        content:
          'Texas Hold\'em is a community-card poker game. Your objective is to win chips by either having the best five-card hand at showdown or convincing everyone else to fold. You build your hand from two private "hole" cards plus up to five shared community cards.',
      },
      {
        heading: 'Table Setup',
        content:
          'A typical table seats 2–10 players. One player is the dealer (marked by a button), with small blind and big blind posted to the left. The dealer button moves clockwise after every hand, so everyone pays blinds over time.',
        tip: 'In home games the button often rotates manually. Online, the software handles it automatically.',
      },
      {
        heading: 'A Hand at a Glance',
        content:
          '1) Blinds are posted. 2) Each player receives two hole cards. 3) Preflop betting round. 4) Three community cards (the flop). 5) Flop betting. 6) Fourth card (the turn). 7) Turn betting. 8) Fifth card (the river). 9) River betting. 10) Showdown if two or more players remain.',
      },
      {
        heading: 'Winning Without Showdown',
        content:
          'You do not need the best hand to win. If you bet or raise and all opponents fold, you take the pot immediately. This is why aggression and reading opponents matter as much as card strength.',
      },
    ],
  },
  {
    id: 'hand-rankings',
    title: 'Hand Rankings',
    summary: 'Memorize the hierarchy from Royal Flush down to High Card — the foundation of every decision.',
    duration: '8 min',
    sections: [
      {
        heading: 'Why Rankings Matter',
        content:
          'At showdown, hands are compared using a fixed ranking. The player with the highest-ranking five-card combination wins. If two players have the same category, kickers (remaining cards) break the tie.',
      },
      {
        heading: 'Using All Seven Cards',
        content:
          'You may use any combination of your two hole cards and the five community cards to make your best five-card hand. You can use both hole cards, one, or even none (playing the board).',
        tip: 'Visit the Hand Rankings page for visual examples of every category.',
      },
      {
        heading: 'Common Beginner Mistakes',
        content:
          'New players often overvalue one-pair hands on wet boards, miss flush draws on the board, or think a straight on the board belongs to them when it is shared by everyone. Always evaluate the best five cards available to you.',
      },
    ],
  },
  {
    id: 'betting-rounds',
    title: 'Betting Rounds & Actions',
    summary: 'Understand check, bet, call, raise, fold — and how betting works across preflop, flop, turn, and river.',
    duration: '7 min',
    sections: [
      {
        heading: 'The Four Streets',
        content:
          'Preflop: betting with only hole cards. Flop: three community cards dealt. Turn: fourth community card. River: fifth and final community card. Each street has its own betting round.',
      },
      {
        heading: 'Available Actions',
        content:
          'Check: pass action without betting (only if no bet faces you). Bet: put chips in first on a street. Call: match the current bet. Raise: increase the bet. Fold: surrender your hand and forfeit any chips already in the pot.',
      },
      {
        heading: 'Minimum Raises',
        content:
          'A raise must be at least the size of the previous raise (or the big blind preflop). In no-limit Hold\'em, you may bet any amount up to all your chips (going "all-in").',
        tip: 'Track pot size — it affects whether calling a bet is profitable.',
      },
      {
        heading: 'All-In & Side Pots',
        content:
          'When a player bets more than another can cover, the shorter stack is all-in. Main and side pots are created so all-in players can only win what they contributed. This is common in tournaments.',
      },
    ],
  },
  {
    id: 'positions',
    title: 'Position & Starting Hands',
    summary: 'Learn why acting last is powerful and which hands to play from early, middle, and late position.',
    duration: '10 min',
    sections: [
      {
        heading: 'What is Position?',
        content:
          'Position means where you sit relative to the dealer button. Players who act later see more information before deciding. Late position (button, cutoff) is the most profitable; early position (under the gun) is the toughest.',
      },
      {
        heading: 'Premium Hands',
        content:
          'Pairs of Aces, Kings, Queens, and Ace-King suited are strong from any position. Medium pairs (77–JJ) and suited connectors play better in late position where you can see flops cheaply or steal blinds.',
      },
      {
        heading: 'Tight vs Loose',
        content:
          'Beginners should play fewer hands ("tight") from early position and open up slightly in late position. Folding weak hands saves chips and avoids difficult postflop spots out of position.',
        tip: 'A simple rule: if you would fold to a raise from early position, do not open with that hand.',
      },
    ],
  },
  {
    id: 'reading-board',
    title: 'Reading the Board',
    summary: 'Spot straights, flushes, paired boards, and draw-heavy textures that change hand strength.',
    duration: '9 min',
    sections: [
      {
        heading: 'Board Texture',
        content:
          'A "dry" board like K♠ 7♦ 2♣ has few draws. A "wet" board like J♥ T♥ 9♣ has straight and flush possibilities. Wet boards favor the aggressor and punish one-pair hands.',
      },
      {
        heading: 'Paired Boards',
        content:
          'When the board pairs (e.g. flop K♠ K♦ 4♣), full houses and trips become possible. Your two-pair might now lose to trips or a better kicker on a full house.',
      },
      {
        heading: 'Draws',
        content:
          'Flush draw: four cards of one suit, needing one more. Open-ended straight draw: four consecutive cards (e.g. 9-T-J-Q needs K or 8). Gutshot: needs one specific rank in the middle.',
      },
      {
        heading: 'The Nuts',
        content:
          'The "nuts" is the best possible hand given the current board. On a board of A♠ K♠ Q♠ J♠ 2♦, the nut hand is a spade flush with T♠ in hand — or the royal if someone holds T♠.',
      },
    ],
  },
  {
    id: 'basic-strategy',
    title: 'Basic Strategy & Pot Odds',
    summary: 'Introduction to profitable calling, bet sizing, and simple pot-odds math for draw decisions.',
    duration: '12 min',
    sections: [
      {
        heading: 'Pot Odds',
        content:
          'Pot odds compare the pot size to the cost of a call. If the pot is $100 and you must call $20, you are getting 5:1. If your draw hits roughly 1 in 5 times (20%), calling is break-even before implied odds.',
      },
      {
        heading: 'Bet Sizing',
        content:
          'Value bets extract chips from worse hands. Bluff bets represent strong hands. Standard flop bets are often 33–75% of the pot. Larger bets charge draws more and build bigger pots with strong hands.',
      },
      {
        heading: 'When to Fold',
        content:
          'Folding is not failure — it is chip preservation. Fold when you are likely behind and the price to continue is too high. Chasing with dominated hands is the fastest way to lose stacks.',
        tip: 'Use the Practice page to test your decisions in realistic spots.',
      },
    ],
  },
]

export function getLesson(id: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.id === id)
}