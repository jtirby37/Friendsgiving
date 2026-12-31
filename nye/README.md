# Midnight Jeopardy 2026

## Play
Open `/Friendsgiving/nye/`. Use Host on a laptop, TV display on the shared screen, and Player on phones. The real game JSON is imported locally by the host; do not commit it to the public repository. Rehearsal mode uses dummy clues and a separate room and local save. On the TV, click Enable sound once to allow original synthesized sound effects and Final Jeopardy music. Fullscreen is optional.

## Host controls
Space opens/closes the buzzer; right arrow awards a correct response to the locked team; left arrow deducts points; Enter reveals an adjudicated clue and then returns to the board. Use the visible buttons on touch devices. Timer is optional and does not automatically deduct points. Wrong answers require a new buzzer attempt; already-tried teams are excluded. Trigger Happy counts accepted first buzzes, not every network request.

## Firebase
This edition reuses the original Firebase project and room structure. Existing compatible rules should support ordinary gameplay. To enforce the final-submission window at the database level, inspect your currently deployed Realtime Database rules, merge the `finalSubmissions/$teamId` write and validation conditions from `firebase-rules-example.json`, and publish in Firebase Console. Do not overwrite unrelated custom rules. The example is based on the repository's original documented rules, not a readback of your deployed rules. Test both a valid submission and a rejected late or duplicate submission. The TV public state deliberately contains only revealed answers.

## Rehearsal checklist
Open the rehearsal host, join from two phones, create two teams with different mascots, open the TV display, enable audio, start the introductions and Round 1. Test a regular clue with both phones, correct/wrong scoring, Undo, timer, a Daily Double, round transition, Final Jeopardy with two wagers and guesses, and awards. Refresh the host and one phone during a practice clue to check reconnection. Use a separate rehearsal room, then open the regular host for the real game.
