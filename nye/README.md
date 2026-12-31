# Midnight Jeopardy 2026

## Play
Open `/Friendsgiving/nye/`. Use Host on a laptop, TV display on the shared screen, and Player on phones. The real game is encrypted in game-vault.json. Enter the private host passcode from your conversation once in a modern browser; the unlocked game is stored locally on that browser. A custom JSON import remains optional. Never commit the passcode or plaintext game to the public repository. Rehearsal mode uses dummy clues and a separate room and local save. On the TV, click Enable sound once to allow original synthesized sound effects and Final Jeopardy music. Fullscreen is optional.

## Host controls
Space opens/closes the buzzer; right arrow awards a correct response to the locked team; left arrow deducts points; Enter reveals an adjudicated clue and then returns to the board. Use the visible buttons on touch devices. Timer is optional and does not automatically deduct points. Wrong answers require a new buzzer attempt; already-tried teams are excluded. Trigger Happy counts accepted first buzzes, not every network request.

## Firebase
This edition reuses the original Firebase project and room structure. Existing compatible rules should support ordinary gameplay. To enforce the final-submission window at the database level, inspect your currently deployed Realtime Database rules, merge the `finalSubmissions/$teamId` write and validation conditions from `firebase-rules-example.json`, and publish in Firebase Console. Do not overwrite unrelated custom rules. The example is based on the repository's original documented rules, not a readback of your deployed rules. Test both a valid submission and a rejected late or duplicate submission. The TV public state deliberately contains only revealed answers.

## Rehearsal checklist
Open the rehearsal host, join from two phones, create two teams with different mascots, open the TV display, enable audio, start the introductions and Round 1. Test a regular clue with both phones, correct/wrong scoring, Undo, timer, a Daily Double, round transition, Final Jeopardy: announce the category, collect encrypted private wagers, lock wagers, reveal the question, then collect two guesses, and awards. Refresh the host and one phone during a practice clue to check reconnection. Use a separate rehearsal room, then open the regular host for the real game.

## Final Jeopardy workflow
The category and wager window are published before the question. The host generates a room-specific RSA-OAEP key pair; only the public key is published. Player wager records are encrypted and the host accepts the earliest valid record per team. The locked wager snapshot is stored locally in the host browser; later answer submissions cannot override it. The host may explicitly confirm $0 wagers for missing teams. Missing answers lose the locked wager. Keep the host browser open or resume in the same browser. The rules example is optional hardening; actual live permissions and multiplayer behavior must be checked in rehearsal.
