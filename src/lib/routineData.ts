export type RoutineExercise = {
  name: string;
  sets: number | string;
  reps: string;
  wger_primary_muscle_id: number | null;
  wger_secondary_muscle_id: number | null;
  gif_url: string | null;
};

export type RoutineDay = {
  day: number;
  title: string;
  exercises: RoutineExercise[];
};

export const ROUTINE_DATA: RoutineDay[] = [
  {
    day: 1,
    title: "Push (Chest, Shoulders, Triceps)",
    exercises: [
      { name: "Incline Barbell Press", sets: 4, reps: "6–8", wger_primary_muscle_id: 4, wger_secondary_muscle_id: 2, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/BB_INC_PRESS.gif" },
      { name: "Flat Dumbbell Press", sets: 3, reps: "8–12", wger_primary_muscle_id: 4, wger_secondary_muscle_id: 5, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/DB_BP.gif" },
      { name: "Seated Dumbbell Shoulder Press", sets: 3, reps: "8–12", wger_primary_muscle_id: 2, wger_secondary_muscle_id: 5, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/SEAT_DB_SHD_PRESS.gif" },
      { name: "Cable Lateral Raises", sets: 4, reps: "12–15", wger_primary_muscle_id: 2, wger_secondary_muscle_id: null, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/OA_CABLE_LAT_RAISE.gif" },
      { name: "Pec Deck Fly", sets: 3, reps: "12–15", wger_primary_muscle_id: 4, wger_secondary_muscle_id: null, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/PEC_DECK_MC.gif" },
      { name: "Rope Tricep Pushdown", sets: 3, reps: "10–15", wger_primary_muscle_id: 5, wger_secondary_muscle_id: null, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/CABLE_PUSH_DOWN.gif" },
      { name: "Overhead Tricep Extension", sets: 3, reps: "10–15", wger_primary_muscle_id: 5, wger_secondary_muscle_id: null, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/CABLE_OHT_EXT.gif" }
    ]
  },
  {
    day: 2,
    title: "Pull (Back, Biceps)",
    exercises: [
      { name: "Pull-Ups or Lat Pulldown", sets: 4, reps: "8–12", wger_primary_muscle_id: 12, wger_secondary_muscle_id: 1, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/LAT_PULL_DOWN.gif" },
      { name: "Chest-Supported Row", sets: 4, reps: "8–12", wger_primary_muscle_id: 12, wger_secondary_muscle_id: 9, gif_url: "https://i.pinimg.com/originals/87/62/93/876293382695252ab4eca9a71d1c30bd.gif" },
      { name: "Single-Arm Cable Row", sets: 3, reps: "10–12", wger_primary_muscle_id: 12, wger_secondary_muscle_id: 1, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/OA_CABLE_SEATED_ROW.gif" },
      { name: "Straight-Arm Pulldown", sets: 3, reps: "12–15", wger_primary_muscle_id: 12, wger_secondary_muscle_id: null, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/CABLE_ARM_PULL_DOWN.gif" },
      { name: "Face Pulls", sets: 3, reps: "12–15", wger_primary_muscle_id: 2, wger_secondary_muscle_id: 9, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/FACE_PULL-1.gif" },
      { name: "EZ-Bar Curl", sets: 3, reps: "8–12", wger_primary_muscle_id: 1, wger_secondary_muscle_id: 13, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/EZB_CURL.gif" },
      { name: "Hammer Curl", sets: 3, reps: "10–12", wger_primary_muscle_id: 13, wger_secondary_muscle_id: 1, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/DB_HAM_CURL-1.gif" },
      { name: "Hanging Leg Raises", sets: 3, reps: "15", wger_primary_muscle_id: 6, wger_secondary_muscle_id: null, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/HANG_LEG_RAIGE-1.gif" }
    ]
  },
  {
    day: 3,
    title: "Legs",
    exercises: [
      { name: "Barbell Squat", sets: 4, reps: "6–8", wger_primary_muscle_id: 10, wger_secondary_muscle_id: 8, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/BB_BSQT.gif" },
      { name: "Romanian Deadlift", sets: 4, reps: "8–10", wger_primary_muscle_id: 11, wger_secondary_muscle_id: 8, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/RM_BB_DL.gif" },
      { name: "Leg Press", sets: 3, reps: "10–12", wger_primary_muscle_id: 10, wger_secondary_muscle_id: 8, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/LEG_PRESS-1.gif" },
      { name: "Walking Lunges", sets: 3, reps: "12 each leg", wger_primary_muscle_id: 10, wger_secondary_muscle_id: 8, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/DB_LUNGE-2.gif" },
      { name: "Leg Curl", sets: 3, reps: "12–15", wger_primary_muscle_id: 11, wger_secondary_muscle_id: null, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/LEG_CURL.gif" },
      { name: "Leg Extension", sets: 3, reps: "12–15", wger_primary_muscle_id: 10, wger_secondary_muscle_id: null, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/LGE_EXT-1.gif" },
      { name: "Standing Calf Raises", sets: 4, reps: "15–20", wger_primary_muscle_id: 7, wger_secondary_muscle_id: 15, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/STD_CALF_RAISE-1.gif" }
    ]
  },
  {
    day: 4,
    title: "Upper Body Focus",
    exercises: [
      { name: "Incline Dumbbell Press", sets: 4, reps: "8–12", wger_primary_muscle_id: 4, wger_secondary_muscle_id: 2, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/DB_INC_BP.gif" },
      { name: "Weighted Pull-Ups", sets: 4, reps: "6–10", wger_primary_muscle_id: 12, wger_secondary_muscle_id: 1, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/WEI_PULL_UP.gif" },
      { name: "Machine Chest Press", sets: 3, reps: "10–12", wger_primary_muscle_id: 4, wger_secondary_muscle_id: 5, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/CHEST_PRESS_MC.gif" },
      { name: "T-Bar Row", sets: 3, reps: "8–12", wger_primary_muscle_id: 12, wger_secondary_muscle_id: 9, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/T_BAR_ROW_MAC.gif" },
      { name: "Dumbbell Lateral Raises", sets: 4, reps: "15–20", wger_primary_muscle_id: 2, wger_secondary_muscle_id: null, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/DB_LAT_RAISE-1.gif" },
      { name: "Cable Curl", sets: 3, reps: "12–15", wger_primary_muscle_id: 1, wger_secondary_muscle_id: null, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/02/CABLE_CURL.gif" },
      { name: "Rope Pushdown", sets: 3, reps: "12–15", wger_primary_muscle_id: 5, wger_secondary_muscle_id: null, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/CABLE_PUSH_DOWN.gif" }
    ]
  },
  {
    day: 5,
    title: "Arms & Delts",
    exercises: [
      { name: "Seated Dumbbell Press", sets: 4, reps: "8–12", wger_primary_muscle_id: 2, wger_secondary_muscle_id: 5, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/SEAT_DB_SHD_PRESS.gif" },
      { name: "Cable Lateral Raise", sets: 4, reps: "15–20", wger_primary_muscle_id: 2, wger_secondary_muscle_id: null, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/CABLE_LAT_RAISE.gif" },
      { name: "Rear Delt Fly", sets: 4, reps: "15–20", wger_primary_muscle_id: 2, wger_secondary_muscle_id: 9, gif_url: "https://fitliferegime.com/wp-content/uploads/2023/06/Seated-Rear-Delt-Fly.gif" },
      { name: "EZ-Bar Curl", sets: 4, reps: "8–12", wger_primary_muscle_id: 1, wger_secondary_muscle_id: null, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/EZ_PREA_CURL.gif" },
      { name: "Incline Dumbbell Curl", sets: 3, reps: "10–12", wger_primary_muscle_id: 1, wger_secondary_muscle_id: null, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/INC_DB_CURL.gif" },
      { name: "Skull Crushers", sets: 4, reps: "8–12", wger_primary_muscle_id: 5, wger_secondary_muscle_id: null, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/SKULL_CRUSH.gif" },
      { name: "Rope Pushdowns", sets: 3, reps: "12–15", wger_primary_muscle_id: 5, wger_secondary_muscle_id: null, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/CABLE_PUSH_DOWN.gif" },
      { name: "Cable Crunches", sets: 4, reps: "15", wger_primary_muscle_id: 6, wger_secondary_muscle_id: null, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/CABLE_TWIST.gif" }
    ]
  },
  {
    day: 6,
    title: "Lower Body + Core",
    exercises: [
      { name: "Front Squat", sets: 4, reps: "6–8", wger_primary_muscle_id: 10, wger_secondary_muscle_id: 8, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/03/BB_FSQ-1.gif" },
      { name: "Romanian Deadlift", sets: 3, reps: "8–10", wger_primary_muscle_id: 11, wger_secondary_muscle_id: 8, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/DB_RM_DL.gif" },
      { name: "Bulgarian Split Squat", sets: 3, reps: "10 each leg", wger_primary_muscle_id: 10, wger_secondary_muscle_id: 8, gif_url: "https://burnfit.io/wp-content/uploads/DB_BULSPLIT_SQT.gif" },
      { name: "Leg Curl", sets: 3, reps: "12–15", wger_primary_muscle_id: 11, wger_secondary_muscle_id: null, gif_url: "https://burnfit.io/wp-content/uploads/LEG_CURL.gif" },
      { name: "Standing Calf Raises", sets: 4, reps: "15–20", wger_primary_muscle_id: 7, wger_secondary_muscle_id: 15, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/SEAT_CALF_RAISE.gif" },
      { name: "Plank", sets: 3, reps: "60 sec", wger_primary_muscle_id: 6, wger_secondary_muscle_id: null, gif_url: "https://burnfit.io/wp-content/uploads/PLANK-2.gif" },
      { name: "Hanging Knee Raise", sets: 3, reps: "15", wger_primary_muscle_id: 6, wger_secondary_muscle_id: null, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/01/HANG_KNEE_RAISE.gif" },
      { name: "Russian Twists", sets: 3, reps: "20", wger_primary_muscle_id: 6, wger_secondary_muscle_id: 14, gif_url: "https://burnfit.io/en/wp-content/uploads/sites/3/2026/02/RUS_TWIST.png" }
    ]
  },
  {
    day: 7,
    title: "Recovery",
    exercises: [
      { name: "30–45 min Brisk Walk", sets: 1, reps: "1", wger_primary_muscle_id: null, wger_secondary_muscle_id: null, gif_url: null },
      { name: "Light Stretching", sets: 1, reps: "1", wger_primary_muscle_id: null, wger_secondary_muscle_id: null, gif_url: null },
      { name: "Mobility Work", sets: 1, reps: "1", wger_primary_muscle_id: null, wger_secondary_muscle_id: null, gif_url: null },
      { name: "Foam Rolling", sets: 1, reps: "1", wger_primary_muscle_id: null, wger_secondary_muscle_id: null, gif_url: null }
    ]
  }
];
