// English translation of CLIPS in app/(ko)/exercise/page.tsx. `src` and `duration`
// must match the Korean list: they point at the same files in public/clips/.

export interface ExerciseClipEn {
  title: string;
  src: string;
  duration: string;
  purpose: string;
  steps: string[];
  caution: string;
}

export const EXERCISE_SECTIONS_EN: { id: string; title: string; clips: ExerciseClipEn[] }[] = [
  {
    id: "lumbar",
    title: "Lower Back (Lumbar)",
    clips: [
      {
        title: "Lumbar Disc - McKenzie Extension Exercise 1",
        src: "/clips/lumbar_mckenzie1.MP4",
        duration: "PT2.25S",
        purpose: "A position that relaxes tension in the back muscles and prepares you for the next extension exercises.",
        steps: [
          "Lie face down on the floor or a firm bed, with both arms at your sides.",
          "Turn your head comfortably to one side and rest your forehead or cheek on the floor.",
          "Completely relax your lower back and buttocks.",
          "Breathe comfortably and hold the position.",
        ],
        caution: "If your back or leg pain gets worse while lying face down, do not push through it. Stop.",
      },
      {
        title: "Lumbar Disc - McKenzie Extension Exercise 2",
        src: "/clips/lumbar_mckenzie2.MP4",
        duration: "PT2.08S",
        purpose: "An exercise used to arch the lower back gently and reduce the pressure on the disc.",
        steps: [
          "From the face-down position, place your elbows directly under your shoulders.",
          "Push into the floor with your elbows to support your upper body.",
          "Keep your pelvis on the floor, relax your lower back, and hold comfortably.",
          "Breathe evenly, hold the position, then slowly lower yourself back down.",
        ],
        caution: "Stop if numbness shooting into your leg or foot gets worse, or if the pain spreads down below your lower back.",
      },
      {
        title: "Lumbar Disc - McKenzie Extension Exercise 3",
        src: "/clips/lumbar_mckenzie3.MP4",
        duration: "PT2.75S",
        purpose: "An exercise that arches your lower back further than step 2 to widen the range of extension.",
        steps: [
          "From the face-down position, place both palms on the floor beside your chest.",
          "Keeping your pelvis on the floor, straighten your arms and slowly lift your upper body.",
          "Keep your lower back and buttocks relaxed, and hold briefly.",
          "Slowly bend your arms and lower yourself back to the starting position.",
        ],
        caution: "Do not force your back to arch as far as it will go. Go only as far as you can without pain. Stop if leg numbness gets worse.",
      },
      {
        title: "Lumbar Disc - McKenzie Extension Exercise 4",
        src: "/clips/lumbar_mckenzie4.MP4",
        duration: "PT2.25S",
        purpose: "A standing exercise to arch your back, for when you cannot lie face down.",
        steps: [
          "Stand up straight with your feet shoulder-width apart.",
          "Support the back of your waist with both hands.",
          "Keeping your knees straight, slowly lean your upper body backward.",
          "Hold briefly, then slowly stand upright again.",
        ],
        caution: "Stop if you feel dizzy or leg numbness gets worse. If your balance is unsteady, do it close to a wall or a chair.",
      },
      {
        title: "Spinal Stenosis - Angry Cat Exercise",
        src: "/clips/lumbar_stenosis_angry_cat.MP4",
        duration: "PT2.42S",
        purpose: "An exercise that moves your back in the bending direction to loosen the area around the spine gently.",
        steps: [
          "Get on all fours, with your hands under your shoulders and your knees under your hips.",
          "Breathe out and round your back upward, as if looking at your navel.",
          "Breathe in and slowly return to the starting position.",
          "Repeat the movement slowly, within a range that does not cause pain.",
        ],
        caution: "If your wrists or knees hurt, put a blanket or cushion under them. Stop if leg numbness gets worse.",
      },
    ],
  },
  {
    id: "knee",
    title: "Knee",
    clips: [
      {
        title: "Knee - SLR (Straight Leg Raise) Exercise",
        src: "/clips/knee_slr.MP4",
        duration: "PT1.58S",
        purpose: "An exercise that strengthens the muscle at the front of the thigh without putting body weight on the knee, building the strength that supports the knee.",
        steps: [
          "Lie on your back with one knee bent and the leg you are exercising held straight.",
          "Tighten the thigh of the exercising leg and keep the knee fully straight.",
          "With the knee straight, slowly raise the leg to the height of the bent knee.",
          "Pause briefly, then lower it slowly.",
        ],
        caution: "Do not let your knee bend as you lift your leg. Stop if knee pain gets worse or the knee swells.",
      },
    ],
  },
  {
    id: "shoulder",
    title: "Shoulder",
    clips: [
      {
        title: "Shoulder - Pendulum Exercise",
        src: "/clips/shoulder_pendulum.MP4",
        duration: "PT1.58S",
        purpose: "An exercise that moves the shoulder joint gently, with the arm relaxed, to keep a stiffening shoulder moving.",
        steps: [
          "Hold on to a table or the back of a chair with one hand and lean your upper body forward.",
          "Let the arm you are exercising hang down completely relaxed.",
          "Sway your body slightly so that your arm swings forward and back, rather than using arm strength.",
          "In the same way, move in small circles, then in the opposite direction.",
        ],
        caution: "Do not use shoulder strength to swing your arm around. Stop if shoulder pain gets worse.",
      },
    ],
  },
];

export const EXERCISE_ANSWER_EN = {
  id: "exercise",
  question: "How do I follow the lower back, knee and shoulder rehab exercises?",
  answer:
    "Danaul Neurosurgery Clinic in Gwangjin-gu provides 7 rehab exercise videos in all: 5 for lumbar disc and spinal stenosis, 1 for the knee and 1 for the shoulder. Follow the instructions below each video in order, do the number of repetitions and frequency you were told at your visit, and stop right away if the pain gets worse.",
  table: {
    title: "Exercises and their purpose, by area",
    caption: "Exercises and their purpose, by area, in the Danaul Neurosurgery Clinic rehab exercise videos",
    head: ["Area", "Exercise", "Purpose"],
    rows: [
      ["Lower back", "McKenzie extension exercises 1-4", "Relax back tension and arch the back to reduce pressure on the disc"],
      ["Lower back", "Angry cat exercise", "Move the back in the bending direction to loosen the area around the spine"],
      ["Knee", "SLR exercise", "Strengthen the front thigh muscle without putting body weight on the knee"],
      ["Shoulder", "Pendulum exercise", "Move the shoulder gently with the arm relaxed to keep a stiffening shoulder moving"],
    ],
  },
  list: {
    title: "Stop exercising and see a doctor if",
    items: [
      "Back or leg pain gets worse, or leg numbness gets worse",
      "Knee pain gets worse or the knee swells",
      "Shoulder pain gets worse",
    ],
  },
};
