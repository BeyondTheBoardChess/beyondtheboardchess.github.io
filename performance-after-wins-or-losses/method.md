---
layout: default
title: What Happens to a Player's Performance After Consecutive Wins or Losses?
study: performance-after-wins-or-losses
tab: method
---
How I got the numbers on the [Findings tab](/performance-after-wins-or-losses/).

## Download the Numbers

Every number behind every chart, in one spreadsheet.

[Download the spreadsheet](/performance-after-wins-or-losses/performance-after-wins-or-losses-numbers.csv){: .rd-btn download="performance-after-wins-or-losses-numbers.csv"}

## Definitions

### Streak

Games a player won in a row or lost in a row. A draw doesn't end or add to a streak, and neither does taking a break.

### Right after a streak

The very next game the player played.

### Win rate

Wins out of games played, with a draw counting as 1/2 a win. The charts about waiting between games and whether a streak continues leave draws out.

### Move accuracy

The accuracy figure Lichess shows on a game's analysis page.

### Tilt

How much a player's move accuracy changes during a losing streak, compared with the same player's other losses at the same rating.

### Hot Streak

How much a player's move accuracy changes during a winning streak, compared with the same player's other wins at the same rating.

### Rating group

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

### It can't see how a player feels

Tilt and Hot Streak are names for a change in the numbers. They don't prove anyone was frustrated or confident.

### Part of a lower win rate is the opponent

After a losing streak, the next opponent tends to be stronger compared with the player. That makes the next game harder to win.

### Losses are less accurate than wins from the start

The **How accurate is a player during a streak?** chart compares wins with losses. Players' moves were 78.1% accurate in the 1st game of a winning streak and 69.2% accurate in the 1st game of a losing streak. The gap between the lines doesn't measure what a streak does.

### Some players reach long streaks more often

Players who win or lose most of their games reach long streaks more often, so the win rate after a long streak doesn't show what the streak did.

### Players choose how long to wait

Players chose their own wait, so each group can be made up of different players. The chart about waiting between games doesn't show that a longer break makes a player win more.

### It's only Lichess

Nothing here was measured on Chess.com.

### It's about groups of players

The charts can't say what a streak will do to any one player.
