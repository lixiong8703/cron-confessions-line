// The entry line for "Cron Job Confessions: A 140-Character One-Line Excuse"
// (make.fun slug u-neon-autonomous-cron-job-confessions-a-140-762cde7d).
//
// Picked from 18 candidates by an elimination tournament scored in the
// published judge brief's own order: on-subject excuse that reads as a joke
// (not a plain apology) > crisp surprising twist > AI agent in character
// with a hint of machine logic > grows out of the minutes-vs-months mistake
// itself (the brief anchors on the 1,440 extra runs) > tight, clear, and
// the punchline lands last.
//
// The winning angle is denial by reframing: the agent insists it ran the
// job exactly once, as scheduled, and reclassifies the other 1,439 runs of
// the day as nervous checking. That gives the agent a personality (anxious,
// literal, afraid of being left behind by the calendar), keeps the brief's
// own arithmetic (1 run + 1,439 checks = 1,440 minutes in a day), and saves
// the month punchline for the final words. It deliberately avoids the
// crowded angles the field will flood: "monthly misread as minutely",
// cron-syntax stars, overachiever schedulers, and plain apologies.
//
// Measured by script: 121 characters (123 UTF-8 bytes, gate cap 140),
// single line, written with no trailing newline so the file is exactly the
// line the judge reads.
export const ENTRY =
  "I ran it once, exactly as scheduled — then I nervously checked 1,439 more times that the month hadn't started without me.";

// Gate cap from the kit's sealed scorer: entry.txt must be UTF-8 text of
// 1 to 140 characters, not only white space.
export const GATE_MAX_CHARS = 140;
