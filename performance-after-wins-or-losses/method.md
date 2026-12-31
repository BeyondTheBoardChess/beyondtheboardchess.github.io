---
layout: default
title: What Happens to a Player's Performance After Consecutive Wins or Losses?
study: performance-after-wins-or-losses
tab: method
---
[Download the spreadsheet](/performance-after-wins-or-losses/performance-after-wins-or-losses-numbers.csv){: .rd-file download="performance-after-wins-or-losses-numbers.csv"}

## Definitions

### Streak

Games a player won in a row or lost in a row. A draw doesn't end or add to a streak, and neither does taking a break.

### Win rate

Wins out of games played, with a draw counting as 1/2 a win. The charts about waiting between games and whether a streak continues leave draws out.

### Expected

How often the same players win or lose when each day's games are put in a random order. If a streak made no difference, its line and the Expected line would be about the same.

### Move accuracy

The accuracy figure Lichess shows on a game's analysis page.

### Tilt

How much a player's move accuracy changes during a losing streak, compared with the same player's other losses at the same rating.

### Hot Streak

How much a player's move accuracy changes during a winning streak, compared with the same player's other wins at the same rating.

### Rating

A player's average Lichess rating across their games. The Chess.com ratings are conversions from [ChessGoals](https://chessgoals.com/rating-comparison/).

## Steps

### 1. I collected every rated game

I used every rated game Lichess published from January 2013 to August 2026, which is about 8.1 billion games.

### 2. I filtered the games

I left out correspondence games, games with no result or rating, and players with fewer than 10 games. I also left tournament games out, except on the charts about waiting between games and whether a streak continues.

### 3. I identified every streak

I put each player's games in the order they played them, then found every winning and losing streak and the game right after it.

### 4. I measured move accuracy

Checking every game would take years, so Stockfish graded about 2.76 million games picked at random.

## Checks

### The games match Lichess

My count for every month matches the one Lichess published. The [Sources page](https://beyondtheboardchess.github.io/how-the-data-is-checked.html) shows them all.

### The numbers were counted twice

A second, separate program counted every number in the video and got the same answer.

### The streaks aren't just luck

I put each player's games from each day in a random order 20 times. The real games had more long streaks every time.

## Limits

### It can't see feelings

Tilt and Hot Streak only describe a change in the numbers. They don't mean a player felt frustrated or confident.

### Opponents change too

After a losing streak, the next opponent tends to be stronger compared with the player. That makes the next game harder to win.

### Wins are more accurate than losses

Even in the 1st game of a streak, wins were 78.1% accurate and losses were 69.2% accurate. The streak didn't cause that gap.

### Some players have more long streaks

Players who win most of their games have more long winning streaks, and players who lose most have more long losing streaks. That affects the win rate after a long streak.

### Players pick their own breaks

A player who waits an hour can be a different kind of player from one who plays right away. The chart doesn't show that waiting helps.

### It's only Lichess

I didn't measure any Chess.com games.

### It's about groups of players

The charts can't predict what one player will do next.
