---
layout: default
month_tables: true
---
# Sources

Every data question on this site is answered from the same games. This page shows whether my copy of them matches what Lichess published.

## 1. Did My Copy Match?

{verdict}**Everything matched.** Not one game came back different.{/verdict}

{coverage}I have all {months} months of games through {through}. That is {games} games.{/coverage}

## 2. How Did I Get the Games?

1. [Lichess](https://lichess.org/) lets anyone download its rated games, in one file per month.
2. I downloaded every month and kept the files exactly as they came.
3. I put every game into one table without leaving any out.
4. A few times, a check caught my program reading something wrong. I fixed it and loaded every month again.

## 3. What Did I Check?

1. For each month, I compared Lichess's published count with the games in the file and the games I saved. {counts}They agree on every month.{/counts}
2. I compared every file's fingerprint with the one Lichess publishes for it. All {months} match.
3. {sampling}I picked {sample} games at random from each of the {larger} larger months and compared them letter by letter with Lichess's original. I checked every game in the {smaller} smaller months. That comes to {verified} games.{/sampling}

## 4. What Doesn't This Page Cover?

- It doesn't check the numbers behind each answer. Those get checked separately, and each question's Method page says how.
- It only covers rated games of standard chess. Casual games and variants aren't included.

## 5. How Can You Check It Yourself?

1. Download any month from the [Lichess Database](https://database.lichess.org/standard/). Lichess also publishes [how many games are in each one](https://database.lichess.org/standard/counts.txt).
2. Work out the file's SHA-256 fingerprint. It's a code that comes out completely different if even one character of the file changes.
3. Compare it with the last column of the table under Months, or with [the list Lichess publishes](https://database.lichess.org/standard/sha256sums.txt). Click a fingerprint to see the whole code and copy it.
