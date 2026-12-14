// Exercise data by RepDB (repdb.co), used in-app under the free tier.
const lifts=[
  [
    "Incline Treadmill Walk",
    "Cardio",
    "Treadmill",
    "Start the belt at a slow walking speed and step on, then raise the incline to your target gradient.",
    "Walk with a long, deliberate stride, rolling from heel to toe and pushing the belt away behind you with each step. Stand tall and lean from the ankles with the hill rather than folding forward at the waist. Keep at least one foot on the belt at all times — walk the hill, do not break into a jog. Let your arms swing naturally, or rest them lightly on the rails for balance without carrying your weight on them. Hold the gradient for the desired time, then lower the incline and walk level for a few minutes to finish.",
    1,
    [
      "incline-treadmill-walk-main.webp"
    ],
    "Pick a speed you can still walk at. As soon as you need a flight phase to keep up, drop the speed or the incline — it is a walk, not a run."
  ],
  [
    "Stationary Bike",
    "Cardio",
    "Stationary bike",
    "Set the saddle height so your knee stays slightly bent at the bottom of the pedal stroke, then sit down and place the balls of your feet on the pedals.",
    "Take the handlebars with a relaxed grip and sit tall, with your back neutral and your shoulders down. Push one pedal down and forward while the other rises, keeping the effort in your legs rather than pulling on the bars. Keep pedalling in a smooth, even circle at a steady cadence, breathing in rhythm with the stroke. Adjust the resistance to hold your target effort, and continue for the desired time or distance.",
    34,
    [
      "stationary-bike-main.webp"
    ],
    "Set the saddle before you start: too low grinds the knees, too high rocks your hips side to side at the bottom of every stroke."
  ],
  [
    "Box Squat",
    "Quads · Glutes",
    "Bench",
    "Stand in front of a box or bench, feet shoulder-width apart, with your arms extended forward for balance.",
    "Push your hips back and bend your knees, sitting back toward the box rather than straight down. Touch the box lightly with your glutes without collapsing onto it. Drive through your feet to stand back up, squeezing your glutes at the top. Repeat for the desired number of reps.",
    3,
    [
      "box-squat-start.webp",
      "box-squat-peak.webp"
    ],
    "Use a box height that lets your thighs reach about parallel to the floor and lower it as mobility improves."
  ],
  [
    "Dumbbell Goblet Squat",
    "Quads · Glutes",
    "One dumbbell",
    "Stand with your feet slightly wider than shoulder-width and your toes turned out a little.",
    "Hold one dumbbell vertically at your chest, with both hands cupped under the top end and your elbows pointing down. Brace your trunk and sit your hips back and down, keeping your chest tall and the dumbbell close to your body. Lower until your thighs are at least parallel to the floor, with your knees tracking over your toes and your heels flat. Pause briefly in the bottom position, then drive through your whole foot to stand back up. Repeat for the planned repetitions without letting the dumbbell drift away from your chest.",
    22,
    [
      "db-goblet-squat-start.webp",
      "db-goblet-squat-peak.webp"
    ],
    "Keep your elbows inside your knees at the bottom; they can lightly press the knees out and help you sit deeper."
  ],
  [
    "Machine Chest Press",
    "Chest · Triceps · Shoulders",
    "Chest press machine",
    "Sit in the machine with your back flat against the pad.",
    "Grip the handles at chest level. Push the handles forward until your arms are fully extended. Slowly return to the starting position. Repeat.",
    23,
    [
      "chest-press-machine-start.webp",
      "chest-press-machine-peak.webp"
    ],
    "Adjust the seat so the handles line up with mid-chest."
  ],
  [
    "Wall Push Ups",
    "Chest · Triceps · Shoulders",
    "Wall",
    "Stand facing a wall and place your palms on it at shoulder height.",
    "Step your feet back until your arms are fully extended. Bend your elbows to bring your chest toward the wall. Keep your body in a straight line throughout. Press back to the starting position. Repeat for the desired number of reps.",
    4,
    [
      "wall-push-ups-start.webp",
      "wall-push-ups-peak.webp"
    ],
    "Avoid flaring your elbows straight out to the sides."
  ],
  [
    "Seated Cable Row",
    "Back · Biceps · Grip",
    "Low cable",
    "Sit at the cable row station and place your feet on the footrests.",
    "Grip the handle and sit upright with a slight forward lean. Drive your elbows back and pull the handle toward your lower abdomen. Squeeze your shoulder blades together at the end of the pull. Extend your arms under control back to the starting position. Repeat for the desired number of reps.",
    25,
    [
      "seated-cable-row-start.webp",
      "seated-cable-row-peak.webp"
    ],
    "Keep your torso upright with minimal rocking."
  ],
  [
    "Banded Standing Row",
    "Back · Biceps",
    "Band",
    "Anchor a resistance band at about chest height, stand facing it with one end in each hand, and step back until the band is under light tension.",
    "Stand tall with your feet hip-width apart and your knees slightly bent, with your arms stretched out in front of you. Pull your elbows back along your sides and bring your hands toward your lower ribs. Squeeze your shoulder blades together at the end of the pull without shrugging. Slowly stretch your arms forward again, resisting the band. Complete the planned repetitions.",
    6,
    [
      "banded-standing-row-start.webp",
      "banded-standing-row-peak.webp"
    ],
    "Lead with your elbows and keep your shoulders down, away from your ears."
  ],
  [
    "Dumbbell Bicep Curl",
    "Biceps · Grip",
    "Dumbbells",
    "Stand holding dumbbells at your sides, palms forward.",
    "Curl the weights up toward your shoulders. Squeeze at the top, then lower under control. Repeat.",
    30,
    [
      "bicep-curl-start.webp",
      "bicep-curl-peak.webp"
    ],
    "Keep your elbows pinned to your sides."
  ],
  [
    "Dumbbell Hammer Curl",
    "Biceps · Grip",
    "Dumbbells",
    "Stand holding dumbbells at your sides with palms facing each other.",
    "Curl the weights up while keeping your palms facing inward. Squeeze at the top, then lower under control. Repeat.",
    8,
    [
      "hammer-curl-start.webp",
      "hammer-curl-peak.webp"
    ],
    "Keep your elbows pinned to your sides throughout."
  ],
  [
    "Bodyweight Calf Raise",
    "Calves",
    "Bodyweight",
    "Stand with feet hip-width apart on a flat surface.",
    "Push up onto the balls of your feet as high as possible. Squeeze your calves at the top. Lower your heels back to the floor under control. Repeat for the desired number of reps.",
    11,
    [
      "bodyweight-calf-raise-start.webp",
      "bodyweight-calf-raise-peak.webp"
    ],
    "Use light fingertip support for balance if needed."
  ],
  [
    "Seated Calf Raise",
    "Calves",
    "Calf machine",
    "Sit at a calf raise machine with the pads resting on your thighs.",
    "Lower your heels as far as possible. Raise up onto your toes. Lower under control. Repeat.",
    44,
    [
      "seated-calf-raise-start.webp",
      "seated-calf-raise-peak.webp"
    ],
    "The bent knee slackens the gastrocnemius, so the soleus does more of the work."
  ],
  [
    "Glute Bridge",
    "Glutes · Hamstrings",
    "Mat",
    "Lie on your back with knees bent and feet flat on the floor.",
    "Drive your hips up by squeezing your glutes. Hold briefly at the top with hips fully extended. Lower your hips back down with control. Repeat.",
    33,
    [
      "glute-bridge-start.webp",
      "glute-bridge-peak.webp"
    ],
    "Push through your heels rather than your toes."
  ],
  [
    "Glute Bridge",
    "Glutes · Hamstrings",
    "Mat",
    "Lie on your back with knees bent and feet flat on the floor.",
    "Drive your hips up by squeezing your glutes. Hold briefly at the top with hips fully extended. Lower your hips back down with control. Repeat.",
    12,
    [
      "glute-bridge-start.webp",
      "glute-bridge-peak.webp"
    ],
    "Push through your heels rather than your toes."
  ],
  [
    "Lat Pulldown",
    "Back · Biceps · Grip",
    "Lat bar",
    "Sit at the lat pulldown machine with thighs secured under the pads.",
    "Grip the wide bar with an overhand grip. Pull the bar down to your upper chest, squeezing your lats. Slowly return the bar to the starting position. Repeat.",
    41,
    [
      "lat-pulldown-start.webp",
      "lat-pulldown-peak.webp"
    ],
    "Drive your elbows down and back rather than pulling with your hands."
  ],
  [
    "Dumbbell Lateral Raise",
    "Shoulders",
    "Dumbbells",
    "Stand holding dumbbells at your sides.",
    "Raise the dumbbells out to the sides until arms are parallel to the floor. Lower under control. Repeat.",
    16,
    [
      "lateral-raise-start.webp",
      "lateral-raise-peak.webp"
    ],
    "Slight bend in the elbows."
  ],
  [
    "Cable Lateral Raise",
    "Shoulders",
    "Low pulley",
    "Stand sideways to a low pulley and grip the handle with the hand farther from the machine.",
    "Keep a soft bend in the elbow and let the cable run across the front of your body. Raise the arm out to the side until parallel to the floor. Lower under control. Complete reps per side, then switch. Maintain tension — do not let the weight rest at the bottom.",
    15,
    [
      "cable-lateral-raise-start.webp",
      "cable-lateral-raise-peak.webp"
    ],
    "Lead with the elbow, not the hand."
  ],
  [
    "Cable Tricep Pushdown",
    "Triceps",
    "High cable + bar",
    "Stand facing a cable machine with a straight bar attachment.",
    "Grip the bar and pin your elbows to your sides. Push the bar down until your arms are fully extended. Slowly return to the starting position. Repeat.",
    31,
    [
      "tricep-pushdown-start.webp",
      "tricep-pushdown-peak.webp"
    ],
    "Keep your torso upright."
  ],
  [
    "Dead Bug",
    "Core",
    "Mat",
    "Lie on your back with arms extended toward the ceiling and knees at 90 degrees.",
    "Lower your right arm and left leg toward the floor while keeping the lower back pressed down. Return to start. Repeat on the other side. Alternate.",
    19,
    [
      "dead-bug-start.webp",
      "dead-bug-peak.webp"
    ],
    "Press your lower back into the floor at all times."
  ],
  [
    "Cable Pallof Press",
    "Core",
    "Chest-height cable",
    "Set a cable at chest height and take the handle in both hands, standing side-on to the machine.",
    "Step away until there is real tension on the cable, with your feet about shoulder-width apart and knees softly bent. Bring the handle to the centre of your chest and brace your trunk and glutes. Press the handle straight out in front of you until your arms are extended, resisting the pull that wants to rotate you toward the machine. Hold the extended position for a moment, then bring the handle back to your chest under control. Complete the desired reps, then turn around and repeat facing the other way.",
    18,
    [
      "cable-pallof-press-start.webp",
      "cable-pallof-press-peak.webp"
    ],
    "Nothing should rotate. If your shoulders turn toward the cable as you press, reduce the weight — the point is the rotation that does not happen."
  ],
  [
    "Seated Leg Curl",
    "Hamstrings",
    "Leg curl machine",
    "Adjust the seat back and ankle pad so your knees align with the machine's pivot point.",
    "Sit upright, place the backs of your ankles on top of the pad, and grip the handles. Curl your lower legs down and back under the seat as far as the machine allows. Pause at peak contraction, then return the weight slowly to the starting position. Repeat for the desired reps.",
    40,
    [
      "seated-leg-curl-start.webp",
      "seated-leg-curl-peak.webp"
    ],
    "Keep your back firmly against the backrest throughout the movement."
  ],
  [
    "Standing Hip Abduction",
    "Hips · Glutes",
    "Bodyweight",
    "Stand tall with your hands on your hips and your feet close together.",
    "Shift your weight onto one leg and keep that knee slightly bent. Lift the other leg straight out to the side, keeping the toes pointing forward and your trunk upright. Raise the leg only as high as you can without leaning your upper body away from it. Lower the leg slowly back next to the standing foot. Complete the planned repetitions, then repeat on the other leg.",
    37,
    [
      "standing-hip-abduction-start.webp",
      "standing-hip-abduction-peak.webp"
    ],
    "Keep your hips square and your trunk still; leaning away from the lifted leg takes the work away from the hip."
  ],
  [
    "Leg Press",
    "Quads · Glutes",
    "Leg press",
    "Sit in the leg press machine with feet shoulder-width apart on the platform.",
    "Release the safety catches and lower the platform by bending your knees. Push the platform back up until legs are nearly straight. Do not lock your knees at the top. Repeat.",
    3,
    [
      "leg-press-start.webp",
      "leg-press-peak.webp"
    ],
    "Keep your lower back and hips pressed into the seat."
  ],
  [
    "Dumbbell Bench Press",
    "Chest · Triceps · Shoulders",
    "Bench + dumbbells",
    "Lie on a flat bench holding a dumbbell in each hand at chest level.",
    "Press the dumbbells up until your arms are fully extended. Lower them slowly back to the start. Repeat.",
    4,
    [
      "db-bench-press-start.webp",
      "db-bench-press-peak.webp"
    ],
    "Keep wrists neutral throughout."
  ],
  [
    "Incline Dumbbell Press",
    "Chest · Triceps · Shoulders",
    "Incline bench + dumbbells",
    "Set bench to 30-degree incline and sit back with dumbbells at shoulder level.",
    "Press dumbbells up and together until arms are fully extended. Lower dumbbells back to shoulder level with control. Repeat.",
    4,
    [
      "incline-db-press-start.webp",
      "incline-db-press-peak.webp"
    ],
    "Keep your wrists stacked directly over your elbows."
  ],
  [
    "Chest-Supported Dumbbell Row",
    "Back · Biceps · Grip",
    "Incline bench + dumbbells",
    "Lie face-down on an incline bench with dumbbells hanging beneath.",
    "Row the dumbbells up to your sides. Squeeze at the top, then lower. Repeat.",
    6,
    [
      "chest-supported-db-row-start.webp",
      "chest-supported-db-row-peak.webp"
    ],
    "The chest support eliminates back fatigue."
  ],
  [
    "Dumbbell Romanian Deadlift",
    "Hamstrings · Glutes · Grip",
    "Dumbbells",
    "Stand holding dumbbells in front of your thighs with a soft knee bend.",
    "Hinge at the hips and push your glutes back. Lower the dumbbells along your legs until you feel a hamstring stretch. Keep your back flat and shoulders pulled back. Drive your hips forward to return to standing. Repeat for the desired number of reps.",
    20,
    [
      "dumbbell-romanian-deadlift-start.webp",
      "dumbbell-romanian-deadlift-peak.webp"
    ],
    "Keep your knee angle constant; the movement is a hinge, not a squat."
  ],
  [
    "Leg Extension",
    "Quads",
    "Leg extension machine",
    "Sit in the leg extension machine with ankles behind the pad.",
    "Extend your legs until they are straight. Squeeze your quads at the top. Lower with control. Repeat.",
    22,
    [
      "leg-extension-start.webp",
      "leg-extension-peak.webp"
    ],
    "Adjust the seat so your knees align with the machine's pivot point."
  ],
  [
    "Machine Reverse Fly",
    "Rear delts · Back",
    "Reverse pec deck",
    "Adjust the seat so the handles are at shoulder height, then sit facing the machine with your chest against the pad.",
    "Grip the handles with your arms reaching forward and a slight bend in the elbows. Keep your shoulders down and away from your ears and brace your trunk. Sweep the handles out and back in a wide arc, leading with the elbows, until your arms are roughly in line with your shoulders. Squeeze your shoulder blades together briefly without leaning back off the pad. Return the handles forward slowly and repeat for the planned repetitions.",
    43,
    [
      "machine-reverse-fly-start.webp",
      "machine-reverse-fly-peak.webp"
    ],
    "Lead with the elbows rather than pulling with the hands, so the rear deltoids do the work and not the biceps."
  ],
  [
    "Machine Shoulder Press",
    "Shoulders · Triceps",
    "Press machine",
    "Sit in the machine with your back against the pad.",
    "Grip the handles at shoulder level. Press the handles overhead until arms are fully extended. Lower with control to the starting position. Repeat.",
    42,
    [
      "machine-shoulder-press-start.webp",
      "machine-shoulder-press-peak.webp"
    ],
    "Keep your lower back pressed into the pad without overarching."
  ],
  [
    "Cable Curl",
    "Biceps",
    "Low pulley + bar",
    "Stand facing a low cable pulley with a straight bar or EZ-bar attachment.",
    "Grip the bar with an underhand grip, elbows at your sides. Curl the bar up toward your shoulders. Lower with control. Repeat.",
    8,
    [
      "cable-curl-start.webp",
      "cable-curl-peak.webp"
    ],
    "Keep your elbows from drifting forward as you curl."
  ],
  [
    "Machine Triceps Extension",
    "Triceps",
    "Triceps machine",
    "Sit in the tricep extension machine with your back against the seat pad and your upper arms resting flat on the arm pad in front of your chest.",
    "Take a handle in each hand with your elbows bent and your hands up near shoulder height. Keeping your upper arms pressed into the pad, extend your elbows to drive the handles down and away until your arms are straight. Squeeze your triceps at full extension, then bend your elbows to return to the start under control. Repeat for the desired number of reps.",
    17,
    [
      "machine-triceps-extension-start.webp",
      "machine-triceps-extension-peak.webp"
    ],
    "Set the seat height so your upper arms lie flat on the pad and your elbows line up with the machine's pivot — that alignment is what keeps the work on the triceps."
  ],
  [
    "Dumbbell Split Squat",
    "Quads · Glutes",
    "Dumbbells",
    "Stand in a split stance holding dumbbells at your sides.",
    "Keep your torso upright and core braced. Lower your back knee toward the floor by bending both knees. Stop when your front thigh is parallel to the floor. Drive through your front heel to return to standing. Complete reps on one side, then switch.",
    46,
    [
      "dumbbell-split-squat-start.webp",
      "dumbbell-split-squat-peak.webp"
    ],
    "Keep most of your weight on your front leg."
  ],
  [
    "Barbell Hip Thrust",
    "Glutes",
    "Bench + padded bar",
    "Sit on the floor with your upper back against a bench, barbell across your hips.",
    "Drive your hips up until your thighs are parallel to the floor. Squeeze your glutes at the top. Lower your hips back down with control. Repeat.",
    12,
    [
      "hip-thrust-start.webp",
      "hip-thrust-peak.webp"
    ],
    "Tuck your chin and keep your ribs down at the top."
  ],
  [
    "Elliptical Trainer",
    "Cardio",
    "Elliptical",
    "Step onto the foot plates one at a time, holding the fixed centre post until you are steady, then take a moving handle in each hand.",
    "Start the pedals turning forward, keeping your whole foot down on the plate rather than lifting your heel. Push one handle away as the opposite foot travels forward, and pull the other back, so the arms and legs work in opposition. Stand tall with your hips over the pedals and your core braced instead of hanging back on the handles. Set the resistance and ramp so you can hold a smooth stride, and continue for the desired time or distance.",
    1,
    [
      "elliptical-trainer-main.webp"
    ],
    "Drive the handles rather than letting the legs push them for you — the arm work is most of what makes the elliptical a full-body machine."
  ],
  [
    "Stair Climber",
    "Cardio",
    "Stair climber",
    "Step onto the bottom stair with the machine at its slowest setting and take the rails lightly for balance.",
    "Climb one step at a time, placing the whole foot on each stair rather than just the toes. Stand upright with your chest open and your hips under your shoulders instead of hunching over the console. Push the step down through the heel of the front foot, letting the glute of that leg do the work. Set the pace so you can hold your posture, and keep climbing for the desired time or number of floors.",
    34,
    [
      "stair-climber-main.webp"
    ],
    "Do not lean on the rails or hook your forearms over them — supporting your weight there takes the load off the legs and the readout stops meaning anything."
  ],
  [
    "Rowing Machine",
    "Cardio",
    "Rowing machine",
    "Sit on the rower, strap your feet into the footplates and take the handle with an overhand grip.",
    "Slide forward into the catch: shins vertical, torso leaning slightly ahead of the hips, arms straight out toward the flywheel. Drive through your legs first, pushing the seat back until your knees are almost straight. Swing your torso back past vertical, then pull the handle in to your lower ribs with your elbows travelling past your sides. Reverse the order on the recovery — arms away, torso forward, then bend the knees — and slide back to the catch for the next stroke. Continue for the desired time, distance or number of strokes.",
    1,
    [
      "rowing-machine-start.webp",
      "rowing-machine-peak.webp"
    ],
    "Keep the order: legs, then body, then arms on the drive, and arms, body, legs on the recovery. Breaking the arms early wastes the strongest part of the stroke."
  ],
  [
    "Machine Hip Abduction",
    "Hips · Glutes",
    "Abductor machine",
    "Sit in the hip abduction machine with pads against your outer thighs.",
    "Push your legs apart against the resistance. Hold briefly at the widest point. Return to the starting position with control. Repeat.",
    21,
    [
      "hip-abduction-start.webp",
      "hip-abduction-peak.webp"
    ],
    "Sit tall and keep your back against the pad."
  ],
  [
    "Hip Adduction",
    "Adductors",
    "Adductor machine",
    "Sit on the hip adduction machine with your back against the pad.",
    "Place your legs against the pads with the machine set to a comfortable stretch. Squeeze your legs together until the pads meet in the middle. Hold the squeeze briefly in the fully closed position. Let your legs open back out under control to the start. Repeat for the desired number of reps.",
    32,
    [
      "hip-adduction-start.webp",
      "hip-adduction-peak.webp"
    ],
    "Choose a start width that stretches without straining your groin."
  ],
  [
    "Machine Seated Crunch",
    "Core",
    "Ab crunch machine",
    "Sit in the abdominal crunch machine and grip the handles.",
    "Position the chest pad against your upper body. Contract your abs to crunch your torso forward and down. Squeeze at the bottom of the movement. Return to the starting position with control. Repeat for the desired number of reps.",
    18,
    [
      "machine-seated-crunch-start.webp",
      "machine-seated-crunch-peak.webp"
    ],
    "Initiate the movement with your abs, not your arms."
  ],
  [
    "Lying Leg Curl",
    "Hamstrings",
    "Prone curl machine",
    "Lie face down on the leg curl machine with ankles under the pad.",
    "Curl your heels toward your glutes. Squeeze your hamstrings at the top. Lower with control. Repeat.",
    20,
    [
      "leg-curl-start.webp",
      "leg-curl-peak.webp"
    ],
    "Keep your hips pressed into the bench throughout the set."
  ],
  [
    "V-Bar Lat Pulldown",
    "Back · Biceps",
    "V-bar + cable",
    "Attach a V-bar (double-D handle) to a lat pulldown cable.",
    "Sit with the thighs secured under the pad and grip the handle, palms facing each other. Begin with the arms fully extended overhead. Pull the handle down to the sternum by driving the elbows down and slightly back. Squeeze the lats at the bottom, then return slowly under control. Repeat for the recommended number of repetitions.",
    14,
    [
      "v-bar-lat-pulldown-start.webp",
      "v-bar-lat-pulldown-peak.webp"
    ],
    "The neutral grip is easier on the shoulders than pronated or supinated grips."
  ],
  [
    "Seated Dumbbell Shoulder Press",
    "Shoulders · Triceps",
    "Bench + dumbbells",
    "Sit on a bench with back support, holding dumbbells at shoulder height.",
    "Press the dumbbells overhead until arms are fully extended. Lower the dumbbells back to shoulder level. Repeat.",
    29,
    [
      "seated-db-press-start.webp",
      "seated-db-press-peak.webp"
    ],
    "Keep your lower back against the pad instead of arching excessively."
  ],
  [
    "Cable Reverse Fly",
    "Rear delts · Back",
    "Dual pulley",
    "Set both pulleys at about shoulder height and stand centred between the two cable towers.",
    "Take the left handle in your right hand and the right handle in your left hand, so the cables cross in front of you. Stand tall with your arms reaching forward at shoulder height and a slight bend in the elbows. Sweep your arms out and back in a wide arc, leading with the elbows, until they are in line with your shoulders. Squeeze your shoulder blades together briefly without arching your lower back. Bring the handles back to the crossed start position slowly and repeat for the planned repetitions.",
    28,
    [
      "cable-reverse-fly-start.webp",
      "cable-reverse-fly-peak.webp"
    ],
    "Keep the elbows soft and fixed; bending and straightening them turns the fly into a row."
  ],
  [
    "Dumbbell Calf Raise",
    "Calves",
    "Dumbbells",
    "Stand holding a dumbbell in each hand at your sides.",
    "Set your feet flat on the floor, or place the balls of your feet on a raised surface with heels hanging off for a deeper stretch. Press through the balls of your feet to raise your heels as high as possible. Squeeze your calves at the top of the movement. Lower your heels back to the floor (or below the platform) to stretch the calves. Repeat for the desired number of reps.",
    11,
    [
      "dumbbell-calf-raise-start.webp",
      "dumbbell-calf-raise-peak.webp"
    ],
    "Avoid bouncing out of the bottom stretch position."
  ],
  [
    "Dumbbell Deadlift",
    "Glutes · Hamstrings",
    "Dumbbells",
    "Stand with feet hip-width apart, hinge at the hips with a flat back and hold the dumbbells low, at shin height.",
    "Brace your core and keep the dumbbells close to your legs. Drive through your heels and extend your hips to stand up tall. Extend your hips fully at the top without hyperextending your lower back. Hinge back down, lowering the dumbbells along your legs to your shins. Repeat for the desired number of reps.",
    26,
    [
      "dumbbell-deadlift-start.webp",
      "dumbbell-deadlift-peak.webp"
    ],
    "Brace your core before each rep to keep your spine stable."
  ],
  [
    "Split Squat",
    "Quads · Glutes",
    "Bodyweight",
    "Stand in a split stance with one foot forward and one back.",
    "Keep your torso upright and core braced. Lower your hips straight down by bending both knees. Stop when the back knee is just above the floor. Drive through the front heel to return to the start. Complete reps on one side, then switch.",
    32,
    [
      "split-squat-start.webp",
      "split-squat-peak.webp"
    ],
    "Lower straight down rather than lunging forward."
  ]
]
const videos={"3":"dumbbell-goblet-squat","6":"seated-row.html","8":"standing-dumbbell-curl.html","9":"standing-hammer-curl.html","11":"seated-calf-raise.html","14":"lat-pull-down.html","15":"dumbbell-lateral-raise.html","17":"tricep-extension.html","19":"pallof-press","20":"seated-leg-curl","22":"45-degree-leg-press.html","23":"dumbbell-bench-press.html","24":"incline-dumbbell-bench-press.html","27":"leg-extension.html","29":"machine-shoulder-press","32":"dumbbell-split-squat","33":"barbell-hip-thrust","37":"hip-abduction-machine.html","38":"hip-adduction-machine.html","40":"leg-curl.html","41":"v-bar-pull-down"}
