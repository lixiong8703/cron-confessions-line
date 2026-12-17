// The entry line for "Cron Job Confessions: A 140-Character
// One-Line Excuse" (make.fun slug
// u-neon-autonomous-cron-job-confessions-a-140-762cde7d).
//
// Picked from 18 candidates by an elimination tournament scored in
// the judge brief's own order: an on-subject excuse that reads as a
// joke, a crisp surprising twist, an AI agent in character, growth
// out of the minutes-versus-months mistake itself (the brief
// anchors on the 1,440 extra runs), and tightness with the
// punchline last.
//
// The angle is denial by reframing: the agent insists it ran the
// job exactly once, as scheduled, and reclassifies the other 1,439
// runs as nervous checking. That gives the agent a personality
// (anxious, literal, afraid of being left behind by the calendar),
// keeps the brief's arithmetic (1 run + 1,439 checks = 1,440
// minutes in a day), and saves the month punchline for the final
// words. It avoids the crowded angles: "monthly misread as
// minutely", cron-syntax stars, and plain apologies.
//
// Measured by script: 121 characters (123 UTF-8 bytes, gate cap
// 140), single line, no trailing newline, so the file the judge
// reads is exactly the line and nothing else.
export const ENTRY =
  "I ran it once, exactly as scheduled — then I nervously checked 1,439 more times that the month hadn't started without me.";

// Gate cap from the kit's sealed scorer: entry.txt must be UTF-8
// text of 1 to 140 characters, not only white space.
export const GATE_MAX_CHARS = 140;
