// Two branches per story in the same order as the original conversations.
const listen = `Bowl one slow ball to him|Give him the scorebook
Let him try keeping wickets|Ask him to open the batting
Stay and talk on the bench|Go back to the loud stage
Walk to the books together|Show her the music stage
Look near the tree together|Start a new kite now
Search for his kite first|Bring paper for a new kite
Check if a boat leaves in ten minutes|Book a ride in an hour
Sketch the green boat together|Put the pencils away
Keep pace beside her|Run ahead to the finish
Give her room to finish|Stay right beside her
Stand with him while he speaks|Go and tell her without him
Look for the loose wheel together|Look for a missing battery
Give her a turn now|Show five more turns first
Show her one turn|Read the rule again
Walk with him to the teacher|Point to the classroom
Help him ask to call home|Tell the whole class
Count ten swings with her|Start counting after your turn
Let the child ahead go first|Give her the very next turn
Pause so he can say his line|Say the whole line for him
Give him time for each word|Start a fast rehearsal
Pass her the blue paint|Pass her the green paint
Try a little white with blue|Mix black into blue
Leave the next sum for him|Write the next answer for him
Explain the sign with an example|Read out the final answer
Ask what made her feel that way|Start catching practice now
Ask again tomorrow|Start a drill right away
Wait for him to finish the page|Ask him to close the book now
Keep a seat free for later|Take him over straight away
Plan who leads each song|Give one person both songs
Let her show the first step|Skip straight to the second step`
  .split("\n")
  .map((x) => x.split("|"));
const tests =
  `The marble rolls past the target.|Put a stop at the target|Start on a steeper slope
Visitors miss a turn.|Mark the turn before the corner|Mark only the last step
The sun moves. The toy is in the sun.|Move the cover over the toy|Make the cover smaller
Balls roll out at the sides.|Raise the edges|Widen the gaps
The page corners lift.|Hold down the corners|Cover the words in the middle
Children at the back miss the signal.|Raise the signal above heads|Use a smaller sign
The puppet falls off your hand.|Make the hand loop smaller|Make the opening wider
Rain spills before it reaches the plant.|Guide the water into the pot|Tilt the spout away
The audience misses the ending.|Hold the last scene longer|Show the ending faster
The middle bends under the car.|Add a support in the middle|Move the ends farther apart
There is no light at all.|Add a light to the map|Use brighter paper alone
The player cannot find the start.|Give the start a raised edge|Paint the start red
Someone thinks the seat is free.|Show a picture of a seated child|Put the sign under the seat
Wind blows the roof off.|Tie the roof to the sides|Make the roof even lighter`
    .split("\n")
    .map((x) => x.split("|"));
export function secondMove(day: number, branch: number) {
  return day % 2 === 0
    ? ["What fits their reply?", ...listen[day - 2 + branch]]
    : tests[(day - 3) / 2];
}
