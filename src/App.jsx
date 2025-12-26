import { useState } from 'react'

// Training Program Data
const trainingProgram = {
  athlete: {
    name: "Darmin Reddy",
    age: 25,
    level: "Intermediate",
    goal: "Half Marathon (21.1km)",
    gym: "Virgin Active Umhlanga"
  },
  phases: [
    {
      id: 1,
      name: "Foundation",
      subtitle: "Building the Base",
      duration: "Weeks 1-4",
      focus: "Aerobic base, running form, strength foundation, swim technique",
      color: "from-emerald-500 to-teal-600",
      weeks: [
        {
          weekNum: 1,
          theme: "Introduction & Assessment",
          days: [
            {
              day: "Monday",
              type: "Run + Strength",
              duration: "75 min",
              icon: "🏃‍♂️",
              workout: {
                name: "Easy Run + Full Body Foundation",
                sections: [
                  {
                    name: "Warm-Up",
                    duration: "10 min",
                    exercises: [
                      { name: "Treadmill Walk", sets: 1, reps: "5 min", tempo: "5.0-5.5 km/h", video: "https://www.youtube.com/watch?v=QqNa8zVNKoE", notes: "Gradually increase pace" },
                      { name: "Leg Swings (Front/Back)", sets: 2, reps: "10 each leg", video: "https://www.youtube.com/watch?v=korxBhGzzJE", notes: "Hold rail for balance" },
                      { name: "Leg Swings (Lateral)", sets: 2, reps: "10 each leg", video: "https://www.youtube.com/watch?v=qQx1LzXfKbs", notes: "Keep core engaged" },
                      { name: "Hip Circles", sets: 2, reps: "10 each direction", video: "https://www.youtube.com/watch?v=wm-Eq5sPT5A", notes: "Large, controlled circles" }
                    ]
                  },
                  {
                    name: "Running",
                    duration: "25 min",
                    exercises: [
                      { name: "Easy Run (Zone 2)", sets: 1, reps: "25 min", tempo: "Conversational pace", video: "https://www.youtube.com/watch?v=brFHyOtTwH4", notes: "Heart rate 120-140 BPM. You should be able to hold a conversation. Focus on cadence: aim for 170-180 steps per minute." }
                    ]
                  },
                  {
                    name: "Strength - Lower Body",
                    duration: "30 min",
                    exercises: [
                      { name: "Technogym Leg Press", sets: 3, reps: "12", tempo: "3-0-1-0", video: "https://www.youtube.com/watch?v=IZxyjW7MPJQ", notes: "Feet shoulder-width, press through heels. Don't lock knees at top." },
                      { name: "Technogym Leg Curl", sets: 3, reps: "12", tempo: "2-0-2-0", video: "https://www.youtube.com/watch?v=1Tq3QdYUuHs", notes: "Control the negative, squeeze hamstrings at peak contraction." },
                      { name: "Technogym Leg Extension", sets: 3, reps: "12", tempo: "2-0-2-0", video: "https://www.youtube.com/watch?v=YyvSfVjQeL0", notes: "Pause at top, lower with control." },
                      { name: "Goblet Squat", sets: 3, reps: "10", tempo: "3-1-1-0", video: "https://www.youtube.com/watch?v=MeIiIdhvXT4", notes: "Dumbbell at chest, elbows inside knees at bottom." },
                      { name: "Standing Calf Raise", sets: 3, reps: "15", tempo: "2-1-2-0", video: "https://www.youtube.com/watch?v=gwLzBJYoWlI", notes: "Full range of motion, pause at top." }
                    ]
                  },
                  {
                    name: "Cool Down",
                    duration: "10 min",
                    exercises: [
                      { name: "Static Hip Flexor Stretch", sets: 2, reps: "30 sec each", video: "https://www.youtube.com/watch?v=YQmpO9VT2X4", notes: "Knee on floor, squeeze glute on back leg" },
                      { name: "Static Hamstring Stretch", sets: 2, reps: "30 sec each", video: "https://www.youtube.com/watch?v=FDwpEdxZ4H4", notes: "Seated or standing, reach toward toes" },
                      { name: "Foam Roll Quads", sets: 1, reps: "60 sec", video: "https://www.youtube.com/watch?v=Z3B8Bk2CfJs", notes: "Slow passes, pause on tender spots" }
                    ]
                  }
                ]
              }
            },
            {
              day: "Tuesday",
              type: "Swim",
              duration: "45 min",
              icon: "🏊‍♂️",
              workout: {
                name: "Technique & Endurance Swim",
                sections: [
                  {
                    name: "Warm-Up",
                    duration: "10 min",
                    exercises: [
                      { name: "Easy Freestyle", sets: 1, reps: "200m", video: "https://www.youtube.com/watch?v=s0L7QB1FnY8", notes: "Focus on long, smooth strokes. Breathe every 3 strokes." },
                      { name: "Kick with Board", sets: 1, reps: "100m", video: "https://www.youtube.com/watch?v=OVDKsKT5kYQ", notes: "Flutter kick from hips, not knees. Toes pointed." }
                    ]
                  },
                  {
                    name: "Technique Drills",
                    duration: "15 min",
                    exercises: [
                      { name: "Catch-Up Drill", sets: 4, reps: "50m", video: "https://www.youtube.com/watch?v=PKzBp8kpxTs", notes: "One arm stays extended until other hand 'catches up'. Builds timing." },
                      { name: "Fingertip Drag", sets: 4, reps: "50m", video: "https://www.youtube.com/watch?v=ybPIrN2Yz3U", notes: "Drag fingertips along water surface during recovery. High elbow." },
                      { name: "Side Kick Drill", sets: 4, reps: "25m each side", video: "https://www.youtube.com/watch?v=nRsLOPTg4QY", notes: "Body on side, bottom arm extended, top arm at hip. Improves rotation." }
                    ]
                  },
                  {
                    name: "Main Set",
                    duration: "15 min",
                    exercises: [
                      { name: "Freestyle Intervals", sets: 6, reps: "100m", tempo: "Moderate pace, 20 sec rest", video: "https://www.youtube.com/watch?v=T76xXcVpQRE", notes: "Consistent pace across all intervals. Focus on stroke count consistency." }
                    ]
                  },
                  {
                    name: "Cool Down",
                    duration: "5 min",
                    exercises: [
                      { name: "Easy Backstroke", sets: 1, reps: "100m", video: "https://www.youtube.com/watch?v=XhnhQRR77aw", notes: "Relaxed strokes, focus on breathing" },
                      { name: "Easy Freestyle", sets: 1, reps: "100m", notes: "Very easy pace, let heart rate drop" }
                    ]
                  }
                ]
              }
            },
            {
              day: "Wednesday",
              type: "Strength + Core",
              duration: "60 min",
              icon: "💪",
              workout: {
                name: "Upper Body & Core Stability",
                sections: [
                  {
                    name: "Warm-Up",
                    duration: "8 min",
                    exercises: [
                      { name: "Rowing Machine", sets: 1, reps: "5 min", tempo: "Easy pace 18-22 SPM", video: "https://www.youtube.com/watch?v=zQ82RYIFLN8", notes: "Focus on leg drive, then lean back, then arms pull" },
                      { name: "Arm Circles", sets: 2, reps: "15 each direction", video: "https://www.youtube.com/watch?v=Aivj0WdjXt8", notes: "Start small, progressively larger" },
                      { name: "Band Pull-Aparts", sets: 2, reps: "15", video: "https://www.youtube.com/watch?v=JObYtU7Y7ag", notes: "Squeeze shoulder blades together" }
                    ]
                  },
                  {
                    name: "Strength - Upper Body",
                    duration: "30 min",
                    exercises: [
                      { name: "Technogym Chest Press", sets: 3, reps: "12", tempo: "3-0-1-0", video: "https://www.youtube.com/watch?v=xUm0BiZCWlQ", notes: "Control descent, press through chest not shoulders. Don't lock elbows." },
                      { name: "Technogym Lat Pulldown", sets: 3, reps: "12", tempo: "3-0-1-0", video: "https://www.youtube.com/watch?v=CAwf7n6Luuc", notes: "Pull to upper chest, squeeze lats at bottom. No momentum." },
                      { name: "Technogym Seated Row", sets: 3, reps: "12", tempo: "2-1-2-0", video: "https://www.youtube.com/watch?v=GZbfZ033f74", notes: "Lead with elbows, squeeze shoulder blades together." },
                      { name: "Technogym Shoulder Press", sets: 3, reps: "10", tempo: "2-0-2-0", video: "https://www.youtube.com/watch?v=qEwKCR5JCog", notes: "Core tight, press straight up. Don't arch lower back." },
                      { name: "Face Pulls (Cable)", sets: 3, reps: "15", video: "https://www.youtube.com/watch?v=rep-qVOkqgk", notes: "Pull to face level, external rotate at end. Crucial for shoulder health." }
                    ]
                  },
                  {
                    name: "Core Circuit",
                    duration: "15 min",
                    exercises: [
                      { name: "Dead Bug", sets: 3, reps: "10 each side", video: "https://www.youtube.com/watch?v=I5xbsA71v1A", notes: "Lower back pressed into floor throughout. Slow and controlled." },
                      { name: "Bird Dog", sets: 3, reps: "10 each side", video: "https://www.youtube.com/watch?v=wiFNA3sqjCA", notes: "Extend opposite arm/leg, keep hips level. 2-sec hold at extension." },
                      { name: "Plank", sets: 3, reps: "30-45 sec", video: "https://www.youtube.com/watch?v=ASdvN_XEl_c", notes: "Straight line from head to heels. Squeeze glutes, brace core." },
                      { name: "Side Plank", sets: 2, reps: "30 sec each side", video: "https://www.youtube.com/watch?v=K2VljzCC16g", notes: "Stack hips, straight line. Don't let hips sag." }
                    ]
                  },
                  {
                    name: "Cool Down",
                    duration: "7 min",
                    exercises: [
                      { name: "Child's Pose", sets: 1, reps: "60 sec", video: "https://www.youtube.com/watch?v=2MJGg-dUKh0", notes: "Relax into stretch, breathe deeply" },
                      { name: "Thread the Needle", sets: 2, reps: "30 sec each side", video: "https://www.youtube.com/watch?v=HqFKlXcprfc", notes: "Great for thoracic spine mobility" },
                      { name: "Cat-Cow", sets: 1, reps: "10 cycles", video: "https://www.youtube.com/watch?v=kqnua4rHVVA", notes: "Flow with breath, mobilize entire spine" }
                    ]
                  }
                ]
              }
            },
            {
              day: "Thursday",
              type: "Run (Intervals)",
              duration: "50 min",
              icon: "⚡",
              workout: {
                name: "Tempo Intervals",
                sections: [
                  {
                    name: "Warm-Up",
                    duration: "12 min",
                    exercises: [
                      { name: "Easy Jog", sets: 1, reps: "8 min", video: "https://www.youtube.com/watch?v=brFHyOtTwH4", notes: "Very easy pace, gradually warming up" },
                      { name: "Dynamic Lunges", sets: 2, reps: "8 each leg", video: "https://www.youtube.com/watch?v=L8fvypPrzzs", notes: "Walking lunges with torso twist toward front leg" },
                      { name: "A-Skips", sets: 2, reps: "20m", video: "https://www.youtube.com/watch?v=2Cb1M-XA9xk", notes: "High knee drive, quick ground contact" },
                      { name: "Butt Kicks", sets: 2, reps: "20m", video: "https://www.youtube.com/watch?v=Pxuh_rW2wz4", notes: "Heel to glute, quick turnover" }
                    ]
                  },
                  {
                    name: "Main Set",
                    duration: "28 min",
                    exercises: [
                      { name: "Tempo Run Intervals", sets: 4, reps: "5 min @ tempo pace", tempo: "2 min easy jog recovery", video: "https://www.youtube.com/watch?v=1L2qR2g-xgg", notes: "Tempo pace = 'comfortably hard' (RPE 7/10). You can speak in short phrases but not sentences. This builds lactate threshold." }
                    ]
                  },
                  {
                    name: "Cool Down",
                    duration: "10 min",
                    exercises: [
                      { name: "Easy Jog/Walk", sets: 1, reps: "5 min", notes: "Gradually decrease pace" },
                      { name: "Standing Quad Stretch", sets: 2, reps: "30 sec each", video: "https://www.youtube.com/watch?v=SKG2I-g_TgY", notes: "Hold wall for balance" },
                      { name: "Calf Stretch (Wall)", sets: 2, reps: "30 sec each", video: "https://www.youtube.com/watch?v=bPH9zB2mJmY", notes: "Straight back leg for gastrocnemius" }
                    ]
                  }
                ]
              }
            },
            {
              day: "Friday",
              type: "Active Recovery",
              duration: "40 min",
              icon: "🧘",
              workout: {
                name: "Recovery & Mobility",
                sections: [
                  {
                    name: "Low-Intensity Cardio",
                    duration: "20 min",
                    exercises: [
                      { name: "Pool Walking/Light Swim", sets: 1, reps: "15 min", video: "https://www.youtube.com/watch?v=4sU-x9q3NLk", notes: "Very easy effort. Water provides natural resistance and recovery benefits." },
                      { name: "Sauna Session", sets: 1, reps: "10-15 min", notes: "Hydrate well before and after. Temperature typically 80-90°C. Great for recovery and cardiovascular adaptation." }
                    ]
                  },
                  {
                    name: "Mobility Work",
                    duration: "20 min",
                    exercises: [
                      { name: "90/90 Hip Stretch", sets: 2, reps: "60 sec each side", video: "https://www.youtube.com/watch?v=8p6FtlqpAYg", notes: "Both legs at 90 degrees, sit tall" },
                      { name: "World's Greatest Stretch", sets: 2, reps: "5 each side", video: "https://www.youtube.com/watch?v=IFpz0EFAoOc", notes: "Lunge + elbow to instep + rotation. Full body mobilizer." },
                      { name: "Pigeon Pose", sets: 2, reps: "60 sec each side", video: "https://www.youtube.com/watch?v=_bMLRvYrTbA", notes: "Deep hip flexor and glute stretch" },
                      { name: "Thoracic Spine Rotation", sets: 2, reps: "10 each side", video: "https://www.youtube.com/watch?v=VAE-cAR7aas", notes: "Open up upper back, crucial for running posture" },
                      { name: "Foam Roll IT Band", sets: 1, reps: "60 sec each side", video: "https://www.youtube.com/watch?v=D8CxPDnWXtY", notes: "Slow passes from hip to knee. Common tight spot for runners." }
                    ]
                  }
                ]
              }
            },
            {
              day: "Saturday",
              type: "Long Run",
              duration: "60 min",
              icon: "🏃‍♂️",
              workout: {
                name: "Long Slow Distance (LSD)",
                sections: [
                  {
                    name: "Warm-Up",
                    duration: "5 min",
                    exercises: [
                      { name: "Walk + Light Jog", sets: 1, reps: "5 min", notes: "Let body naturally warm up at start of run" }
                    ]
                  },
                  {
                    name: "Main Run",
                    duration: "50 min",
                    exercises: [
                      { name: "Easy Long Run", sets: 1, reps: "50 min (approx 8-9km)", tempo: "Zone 2 (conversational)", video: "https://www.youtube.com/watch?v=9L2b2khySLE", notes: "This is your most important run of the week. Stay EASY - you should be able to hold a full conversation. Build aerobic base. Don't worry about pace, focus on time on feet. If outdoors, choose flat to rolling terrain." }
                    ]
                  },
                  {
                    name: "Cool Down",
                    duration: "5 min",
                    exercises: [
                      { name: "Walk", sets: 1, reps: "3 min", notes: "Let heart rate gradually drop" },
                      { name: "Basic Stretches", sets: 1, reps: "2 min", notes: "Light stretching of quads, hamstrings, calves" }
                    ]
                  }
                ]
              }
            },
            {
              day: "Sunday",
              type: "Rest",
              duration: "Full Rest",
              icon: "😴",
              workout: {
                name: "Complete Rest Day",
                sections: [
                  {
                    name: "Recovery Activities",
                    duration: "Optional",
                    exercises: [
                      { name: "Sleep", sets: 1, reps: "8+ hours", notes: "Prioritize quality sleep. This is when adaptation happens." },
                      { name: "Hydration", sets: 1, reps: "3+ liters", notes: "Water and electrolytes. Prepare body for next week." },
                      { name: "Light Walking (Optional)", sets: 1, reps: "20-30 min", notes: "Only if you feel like it. Keep it very easy." },
                      { name: "Steam Room (Optional)", sets: 1, reps: "10-15 min", notes: "If visiting gym for relaxation. Great for muscle recovery." }
                    ]
                  }
                ]
              }
            }
          ]
        },
        {
          weekNum: 2,
          theme: "Building Consistency",
          days: [
            {
              day: "Monday",
              type: "Run + Strength",
              duration: "80 min",
              icon: "🏃‍♂️",
              workout: {
                name: "Easy Run + Lower Body Progressive",
                sections: [
                  {
                    name: "Warm-Up",
                    duration: "10 min",
                    exercises: [
                      { name: "Treadmill Walk", sets: 1, reps: "5 min", tempo: "5.5 km/h", notes: "Wake up the legs" },
                      { name: "Leg Swings (Front/Back)", sets: 2, reps: "12 each leg", video: "https://www.youtube.com/watch?v=korxBhGzzJE", notes: "Increasing range from last week" },
                      { name: "Hip Circles", sets: 2, reps: "12 each direction", notes: "Full range of motion" },
                      { name: "Glute Bridges", sets: 2, reps: "10", video: "https://www.youtube.com/watch?v=8bbE64NuDTU", notes: "Activate glutes before running" }
                    ]
                  },
                  {
                    name: "Running",
                    duration: "28 min",
                    exercises: [
                      { name: "Easy Run (Zone 2)", sets: 1, reps: "28 min", tempo: "Conversational pace", notes: "3 min longer than Week 1. Still easy! Focus on relaxed shoulders and efficient stride." }
                    ]
                  },
                  {
                    name: "Strength - Lower Body",
                    duration: "32 min",
                    exercises: [
                      { name: "Technogym Leg Press", sets: 4, reps: "10", tempo: "3-0-1-0", video: "https://www.youtube.com/watch?v=IZxyjW7MPJQ", notes: "Add 5-10% weight from Week 1" },
                      { name: "Technogym Leg Curl", sets: 3, reps: "12", tempo: "2-0-2-0", notes: "Same weight, focus on form" },
                      { name: "Technogym Leg Extension", sets: 3, reps: "12", tempo: "2-0-2-0", notes: "Control through full range" },
                      { name: "Bulgarian Split Squat", sets: 3, reps: "8 each leg", tempo: "3-0-1-0", video: "https://www.youtube.com/watch?v=2C-uNgKwPLE", notes: "Back foot on bench, front foot forward. Key for single-leg strength!" },
                      { name: "Standing Calf Raise", sets: 3, reps: "18", tempo: "2-1-2-0", notes: "More reps than Week 1" }
                    ]
                  },
                  {
                    name: "Cool Down",
                    duration: "10 min",
                    exercises: [
                      { name: "Hip Flexor Stretch", sets: 2, reps: "45 sec each", notes: "Deeper stretch" },
                      { name: "Hamstring Stretch", sets: 2, reps: "45 sec each", notes: "PNF technique: contract-relax" },
                      { name: "Foam Roll Glutes + Quads", sets: 1, reps: "90 sec total", notes: "Focus on tight areas" }
                    ]
                  }
                ]
              }
            },
            {
              day: "Tuesday",
              type: "Swim",
              duration: "50 min",
              icon: "🏊‍♂️",
              workout: {
                name: "Endurance Swim Build",
                sections: [
                  {
                    name: "Warm-Up",
                    duration: "10 min",
                    exercises: [
                      { name: "Easy Freestyle", sets: 1, reps: "250m", notes: "Relaxed, focusing on breathing rhythm" },
                      { name: "Kick with Board", sets: 1, reps: "150m", notes: "Steady kick, building from last week" }
                    ]
                  },
                  {
                    name: "Technique Drills",
                    duration: "10 min",
                    exercises: [
                      { name: "Fist Drill", sets: 4, reps: "50m", video: "https://www.youtube.com/watch?v=S9k2u-XJuY0", notes: "Swim with closed fists. Teaches you to use forearm for propulsion." },
                      { name: "Catch-Up Drill", sets: 4, reps: "50m", notes: "Review from last week, perfect timing" }
                    ]
                  },
                  {
                    name: "Main Set",
                    duration: "20 min",
                    exercises: [
                      { name: "Pyramid Set", sets: 1, reps: "100-200-300-200-100m", tempo: "20 sec rest between each", notes: "Build up speed on shorter distances, maintain on longer. Total: 900m" }
                    ]
                  },
                  {
                    name: "Cool Down",
                    duration: "10 min",
                    exercises: [
                      { name: "Easy Mixed Strokes", sets: 1, reps: "200m", notes: "Alternate freestyle and backstroke every 50m" }
                    ]
                  }
                ]
              }
            },
            {
              day: "Wednesday",
              type: "Strength + Core",
              duration: "65 min",
              icon: "💪",
              workout: {
                name: "Upper Body Power & Core",
                sections: [
                  {
                    name: "Warm-Up",
                    duration: "10 min",
                    exercises: [
                      { name: "Rowing Machine", sets: 1, reps: "6 min", tempo: "20-24 SPM", notes: "Slightly faster than last week" },
                      { name: "Arm Circles + Shoulder Rolls", sets: 2, reps: "15 each", notes: "Full range" },
                      { name: "Push-Up Position Shoulder Taps", sets: 2, reps: "10 each side", video: "https://www.youtube.com/watch?v=wcEhPZOHQLQ", notes: "Core stability warmup" }
                    ]
                  },
                  {
                    name: "Strength - Upper Body",
                    duration: "32 min",
                    exercises: [
                      { name: "Technogym Chest Press", sets: 4, reps: "10", tempo: "3-0-1-0", notes: "Add 5% weight from Week 1" },
                      { name: "Technogym Lat Pulldown", sets: 4, reps: "10", tempo: "3-0-1-0", notes: "Focus on full stretch at top" },
                      { name: "Technogym Seated Row", sets: 3, reps: "12", tempo: "2-1-2-0", notes: "Slight weight increase" },
                      { name: "Dumbbell Shoulder Press", sets: 3, reps: "10", tempo: "2-0-2-0", video: "https://www.youtube.com/watch?v=qEwKCR5JCog", notes: "Seated for stability" },
                      { name: "Face Pulls", sets: 3, reps: "15", notes: "Essential for shoulder health" },
                      { name: "Tricep Pushdown", sets: 3, reps: "12", video: "https://www.youtube.com/watch?v=2-LAMcpzODU", notes: "Rope attachment, squeeze at bottom" }
                    ]
                  },
                  {
                    name: "Core Circuit",
                    duration: "15 min",
                    exercises: [
                      { name: "Dead Bug", sets: 3, reps: "12 each side", notes: "Slower than last week" },
                      { name: "Pallof Press", sets: 3, reps: "10 each side", video: "https://www.youtube.com/watch?v=AH_QZLm_0-s", notes: "Cable machine. Anti-rotation strength - critical for running!" },
                      { name: "Plank", sets: 3, reps: "45-60 sec", notes: "Progress from last week" },
                      { name: "Copenhagen Plank", sets: 2, reps: "20 sec each side", video: "https://www.youtube.com/watch?v=dAsgw-RBs9w", notes: "Adductor strength. Use bench for support." }
                    ]
                  },
                  {
                    name: "Cool Down",
                    duration: "8 min",
                    exercises: [
                      { name: "Child's Pose", sets: 1, reps: "45 sec", notes: "Breathe deeply" },
                      { name: "Thread the Needle", sets: 2, reps: "45 sec each", notes: "Thoracic mobility" },
                      { name: "Chest Doorway Stretch", sets: 2, reps: "30 sec each arm", video: "https://www.youtube.com/watch?v=30Zcb0Wmvqo", notes: "Opens up pecs after pressing" }
                    ]
                  }
                ]
              }
            },
            {
              day: "Thursday",
              type: "Run (Intervals)",
              duration: "55 min",
              icon: "⚡",
              workout: {
                name: "Fartlek Run",
                sections: [
                  {
                    name: "Warm-Up",
                    duration: "12 min",
                    exercises: [
                      { name: "Easy Jog", sets: 1, reps: "8 min", notes: "Gradually increase effort" },
                      { name: "High Knees", sets: 2, reps: "30 sec", video: "https://www.youtube.com/watch?v=D0FZqwLPXkE", notes: "Quick, light feet" },
                      { name: "A-Skips", sets: 2, reps: "20m", notes: "Activate hip flexors" },
                      { name: "Strides", sets: 3, reps: "60m", notes: "Build to 80% speed, then coast" }
                    ]
                  },
                  {
                    name: "Main Set - Fartlek",
                    duration: "30 min",
                    exercises: [
                      { name: "Fartlek Run", sets: 1, reps: "30 min total", video: "https://www.youtube.com/watch?v=y4qIqKPrMJc", notes: "Fartlek = 'speed play'. Alternate between easy pace and moderate-hard efforts based on how you feel. Example: 3 min easy, 1 min hard, 2 min easy, 2 min moderate, etc. No structure needed - play with pace!" }
                    ]
                  },
                  {
                    name: "Cool Down",
                    duration: "13 min",
                    exercises: [
                      { name: "Easy Jog/Walk", sets: 1, reps: "8 min", notes: "Let heart rate settle" },
                      { name: "Standing Stretches", sets: 1, reps: "5 min", notes: "Quads, hamstrings, calves, hip flexors" }
                    ]
                  }
                ]
              }
            },
            {
              day: "Friday",
              type: "Active Recovery",
              duration: "45 min",
              icon: "🧘",
              workout: {
                name: "Aqua Recovery & Flexibility",
                sections: [
                  {
                    name: "Pool Recovery",
                    duration: "25 min",
                    exercises: [
                      { name: "Aqua Jogging", sets: 1, reps: "10 min", video: "https://www.youtube.com/watch?v=UgVpGaLN3WU", notes: "Deep water with flotation belt or shallow water. Zero impact cardio - excellent for runners!" },
                      { name: "Pool Walking (Forward/Backward)", sets: 1, reps: "5 min each direction", notes: "Chest-deep water, exaggerated steps" },
                      { name: "Gentle Swim", sets: 1, reps: "5 min", notes: "Easy backstroke or breaststroke" }
                    ]
                  },
                  {
                    name: "Flexibility & Relaxation",
                    duration: "20 min",
                    exercises: [
                      { name: "Steam Room", sets: 1, reps: "10 min", notes: "Great for opening airways and relaxing muscles" },
                      { name: "Full Body Stretch Routine", sets: 1, reps: "10 min", notes: "Focus on any tight areas from the week" }
                    ]
                  }
                ]
              }
            },
            {
              day: "Saturday",
              type: "Long Run",
              duration: "70 min",
              icon: "🏃‍♂️",
              workout: {
                name: "Long Slow Distance",
                sections: [
                  {
                    name: "Warm-Up",
                    duration: "5 min",
                    exercises: [
                      { name: "Walk + Easy Jog", sets: 1, reps: "5 min", notes: "Let body find its rhythm" }
                    ]
                  },
                  {
                    name: "Main Run",
                    duration: "60 min",
                    exercises: [
                      { name: "Easy Long Run", sets: 1, reps: "60 min (approx 10-11km)", tempo: "Zone 2", notes: "10 min progression from last week. The key to half marathon success is building aerobic endurance. Stay patient with the pace. Consider running outdoors on trails or roads for mental variety." }
                    ]
                  },
                  {
                    name: "Cool Down",
                    duration: "5 min",
                    exercises: [
                      { name: "Walk", sets: 1, reps: "3 min", notes: "Active recovery" },
                      { name: "Stretching", sets: 1, reps: "2 min", notes: "Focus on tight spots" }
                    ]
                  }
                ]
              }
            },
            {
              day: "Sunday",
              type: "Rest",
              duration: "Full Rest",
              icon: "😴",
              workout: {
                name: "Complete Rest Day",
                sections: [
                  {
                    name: "Recovery Focus",
                    duration: "All Day",
                    exercises: [
                      { name: "Sleep", sets: 1, reps: "8+ hours", notes: "Adaptation happens during rest" },
                      { name: "Nutrition", sets: 1, reps: "All day", notes: "Focus on protein (1.6-2.0g/kg body weight) and carbohydrates for recovery" },
                      { name: "Hydration", sets: 1, reps: "3+ liters", notes: "Prepare for next week" },
                      { name: "Light Walk (Optional)", sets: 1, reps: "20-30 min", notes: "Only if feeling restless" }
                    ]
                  }
                ]
              }
            }
          ]
        }
      ]
    },
    {
      id: 2,
      name: "Build",
      subtitle: "Increasing Volume",
      duration: "Weeks 5-8",
      focus: "Progressive overload, longer runs, speed development, swim endurance",
      color: "from-blue-500 to-indigo-600",
      weeks: []
    },
    {
      id: 3,
      name: "Peak",
      subtitle: "Race Preparation",
      duration: "Weeks 9-12",
      focus: "Race-pace work, tapering, mental preparation, recovery optimization",
      color: "from-virgin-red to-orange-500",
      weeks: []
    }
  ]
}

// Icons
const Icons = {
  Play: () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M8 5v14l11-7z" />
    </svg>
  ),
  Check: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  ),
  ChevronDown: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  ),
  ChevronUp: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
    </svg>
  ),
  Calendar: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  Clock: () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Info: () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Target: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  )
}

// Exercise Card Component
function ExerciseCard({ exercise, index }) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <div 
      className="glass-card rounded-xl p-4 hover:border-virgin-red/30 transition-all duration-300 animate-fade-in"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-virgin-red font-semibold text-sm">
              {exercise.sets && `${exercise.sets} × `}{exercise.reps}
            </span>
            <h4 className="font-semibold text-white">{exercise.name}</h4>
          </div>
          {exercise.tempo && (
            <div className="flex items-center gap-2 text-xs text-silver-300 mb-2">
              <Icons.Clock />
              <span>Tempo: {exercise.tempo}</span>
            </div>
          )}
          {isExpanded && exercise.notes && (
            <p className="text-sm text-silver-300 mt-3 p-3 bg-carbon-800 rounded-lg border-l-2 border-virgin-red animate-fade-in">
              {exercise.notes}
            </p>
          )}
        </div>
        <div className="flex items-center gap-2 ml-4">
          {exercise.video && (
            <a 
              href={exercise.video} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center w-10 h-10 rounded-full bg-virgin-red hover:bg-virgin-dark transition-colors"
              title="Watch Video Demo"
            >
              <Icons.Play />
            </a>
          )}
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-carbon-600 hover:bg-carbon-700 transition-colors"
            title={isExpanded ? "Hide Notes" : "Show Notes"}
          >
            {isExpanded ? <Icons.ChevronUp /> : <Icons.ChevronDown />}
          </button>
        </div>
      </div>
    </div>
  )
}

// Workout Section Component
function WorkoutSection({ section, sectionIndex }) {
  const [isOpen, setIsOpen] = useState(sectionIndex === 0)

  return (
    <div className="mb-4 animate-fade-in" style={{ animationDelay: `${sectionIndex * 0.1}s` }}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 glass-card rounded-xl hover:border-virgin-red/30 transition-all duration-300"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-virgin-red to-virgin-dark flex items-center justify-center">
            <span className="text-white font-bold">{sectionIndex + 1}</span>
          </div>
          <div className="text-left">
            <h3 className="font-semibold text-white text-lg">{section.name}</h3>
            <span className="text-sm text-silver-300">{section.duration}</span>
          </div>
        </div>
        <div className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          <Icons.ChevronDown />
        </div>
      </button>
      {isOpen && (
        <div className="mt-3 space-y-3 pl-4 border-l-2 border-virgin-red/30 ml-6">
          {section.exercises.map((exercise, idx) => (
            <ExerciseCard key={idx} exercise={exercise} index={idx} />
          ))}
        </div>
      )}
    </div>
  )
}

// Day Card Component
function DayCard({ dayData, isSelected, onClick }) {
  const typeColors = {
    'Run + Strength': 'from-emerald-500 to-teal-600',
    'Swim': 'from-blue-500 to-cyan-500',
    'Strength + Core': 'from-purple-500 to-pink-500',
    'Run (Intervals)': 'from-orange-500 to-red-500',
    'Active Recovery': 'from-green-400 to-emerald-500',
    'Long Run': 'from-virgin-red to-orange-500',
    'Rest': 'from-gray-600 to-gray-700'
  }

  return (
    <button
      onClick={onClick}
      className={`relative p-4 rounded-2xl transition-all duration-300 transform hover:scale-105 ${
        isSelected 
          ? 'bg-gradient-to-br ' + (typeColors[dayData.type] || 'from-virgin-red to-virgin-dark') + ' shadow-lg shadow-virgin-red/20' 
          : 'glass-card hover:border-virgin-red/30'
      }`}
    >
      <div className="text-center">
        <div className="text-3xl mb-2">{dayData.icon}</div>
        <div className={`text-xs uppercase tracking-wider mb-1 ${isSelected ? 'text-white/80' : 'text-silver-300'}`}>
          {dayData.day}
        </div>
        <div className={`text-sm font-semibold ${isSelected ? 'text-white' : 'text-white'}`}>
          {dayData.type.split(' ')[0]}
        </div>
        <div className={`text-xs mt-1 ${isSelected ? 'text-white/70' : 'text-silver-300'}`}>
          {dayData.duration}
        </div>
      </div>
      {isSelected && (
        <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-white rounded-full animate-pulse-slow" />
      )}
    </button>
  )
}

// Phase Card Component
function PhaseCard({ phase, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`p-6 rounded-2xl transition-all duration-300 transform hover:scale-102 text-left ${
        isActive 
          ? `bg-gradient-to-br ${phase.color} shadow-lg` 
          : 'glass-card hover:border-virgin-red/30'
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <span className={`text-xs uppercase tracking-wider ${isActive ? 'text-white/80' : 'text-silver-300'}`}>
          {phase.duration}
        </span>
        {isActive && <Icons.Target />}
      </div>
      <h3 className={`font-display text-2xl mb-1 ${isActive ? 'text-white' : 'text-white'}`}>
        {phase.name}
      </h3>
      <p className={`text-sm ${isActive ? 'text-white/80' : 'text-silver-300'}`}>
        {phase.subtitle}
      </p>
    </button>
  )
}

// Week Selector Component
function WeekSelector({ weeks, activeWeek, setActiveWeek }) {
  return (
    <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
      {weeks.map((week, idx) => (
        <button
          key={week.weekNum}
          onClick={() => setActiveWeek(idx)}
          className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
            idx === activeWeek
              ? 'bg-virgin-red text-white'
              : 'glass-card text-silver-300 hover:text-white hover:border-virgin-red/30'
          }`}
        >
          Week {week.weekNum}
        </button>
      ))}
    </div>
  )
}

// Main App Component
function App() {
  const [activePhase, setActivePhase] = useState(0)
  const [activeWeek, setActiveWeek] = useState(0)
  const [activeDay, setActiveDay] = useState(0)
  const [completedWorkouts, setCompletedWorkouts] = useState({})

  const currentPhase = trainingProgram.phases[activePhase]
  const currentWeek = currentPhase.weeks[activeWeek]
  const currentDay = currentWeek?.days[activeDay]

  const toggleWorkoutComplete = (dayKey) => {
    setCompletedWorkouts(prev => ({
      ...prev,
      [dayKey]: !prev[dayKey]
    }))
  }

  const dayKey = `${activePhase}-${activeWeek}-${activeDay}`
  const isCompleted = completedWorkouts[dayKey]

  return (
    <div className="min-h-screen bg-carbon-900">
      {/* Hero Header */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-virgin-red/20 via-carbon-900 to-carbon-900 gradient-animate" />
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23E31837' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
        
        <div className="relative max-w-7xl mx-auto px-6 py-12">
          <div className="animate-fade-in">
            <div className="flex items-center gap-2 text-virgin-red mb-4">
              <span className="text-sm uppercase tracking-widest">Half Marathon Training</span>
              <span className="w-12 h-[2px] bg-virgin-red" />
            </div>
            <h1 className="font-display text-6xl md:text-7xl text-white mb-4 tracking-wide">
              {trainingProgram.athlete.name}
            </h1>
            <div className="flex flex-wrap gap-4 text-silver-300">
              <span className="flex items-center gap-2 glass-card px-4 py-2 rounded-full text-sm">
                <Icons.Target />
                {trainingProgram.athlete.goal}
              </span>
              <span className="flex items-center gap-2 glass-card px-4 py-2 rounded-full text-sm">
                <Icons.Calendar />
                {trainingProgram.athlete.level}
              </span>
              <span className="flex items-center gap-2 glass-card px-4 py-2 rounded-full text-sm">
                📍 {trainingProgram.athlete.gym}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Phase Navigation */}
      <section className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {trainingProgram.phases.map((phase, idx) => (
            <PhaseCard 
              key={phase.id}
              phase={phase}
              isActive={idx === activePhase}
              onClick={() => {
                setActivePhase(idx)
                setActiveWeek(0)
                setActiveDay(0)
              }}
            />
          ))}
        </div>
      </section>

      {/* Phase Info Banner */}
      <section className="max-w-7xl mx-auto px-6 pb-6">
        <div className="glass-card rounded-2xl p-6 border-l-4 border-virgin-red">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-virgin-red/20 flex items-center justify-center flex-shrink-0">
              <Icons.Info />
            </div>
            <div>
              <h3 className="font-semibold text-white mb-1">Phase Focus: {currentPhase.name}</h3>
              <p className="text-silver-300 text-sm">{currentPhase.focus}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Week Selector */}
      {currentPhase.weeks.length > 1 && (
        <section className="max-w-7xl mx-auto px-6 pb-4">
          <WeekSelector 
            weeks={currentPhase.weeks} 
            activeWeek={activeWeek} 
            setActiveWeek={(idx) => {
              setActiveWeek(idx)
              setActiveDay(0)
            }} 
          />
        </section>
      )}

      {/* Weekly Day Selection */}
      {currentWeek && (
        <section className="max-w-7xl mx-auto px-6 pb-8">
          <div className="flex items-center gap-3 mb-6">
            <h2 className="font-display text-2xl text-white">Week {currentWeek.weekNum}</h2>
            <span className="text-silver-300">—</span>
            <span className="text-silver-300">{currentWeek.theme}</span>
          </div>
          <div className="grid grid-cols-7 gap-3">
            {currentWeek.days.map((day, idx) => (
              <DayCard
                key={day.day}
                dayData={day}
                isSelected={idx === activeDay}
                onClick={() => setActiveDay(idx)}
              />
            ))}
          </div>
        </section>
      )}

      {/* Workout Detail */}
      {currentDay && (
        <section className="max-w-7xl mx-auto px-6 pb-12">
          <div className="glass-card rounded-3xl p-8">
            {/* Workout Header */}
            <div className="flex flex-col md:flex-row items-start justify-between gap-4 mb-8">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-4xl">{currentDay.icon}</span>
                  <div>
                    <h2 className="font-display text-3xl text-white">
                      {currentDay.workout.name}
                    </h2>
                    <div className="flex items-center gap-4 text-silver-300 mt-1">
                      <span className="flex items-center gap-1">
                        <Icons.Clock />
                        {currentDay.duration}
                      </span>
                      <span className="text-virgin-red">
                        {currentDay.type}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <button
                onClick={() => toggleWorkoutComplete(dayKey)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  isCompleted 
                    ? 'bg-emerald-500 text-white' 
                    : 'bg-carbon-700 text-silver-300 hover:bg-virgin-red hover:text-white'
                }`}
              >
                {isCompleted ? <Icons.Check /> : null}
                {isCompleted ? 'Completed!' : 'Mark Complete'}
              </button>
            </div>

            {/* Workout Sections */}
            <div className="space-y-4">
              {currentDay.workout.sections.map((section, idx) => (
                <WorkoutSection key={idx} section={section} sectionIndex={idx} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Coming Soon Phases */}
      {!currentWeek && (
        <section className="max-w-7xl mx-auto px-6 pb-12">
          <div className="glass-card rounded-3xl p-12 text-center">
            <div className="text-6xl mb-6">🚧</div>
            <h2 className="font-display text-3xl text-white mb-4">
              {currentPhase.name} Phase Coming Soon
            </h2>
            <p className="text-silver-300 max-w-md mx-auto">
              Complete the Foundation phase first. This phase will unlock as you progress through your training journey.
            </p>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-carbon-700 mt-12">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-virgin-red flex items-center justify-center">
                <span className="text-white font-bold text-sm">VA</span>
              </div>
              <div>
                <p className="text-white font-semibold">Virgin Active Umhlanga</p>
                <p className="text-silver-300 text-sm">Gateway Shopping Centre</p>
              </div>
            </div>
            <div className="text-center md:text-right text-silver-300 text-sm">
              <p>Prepared for Darmin Reddy</p>
              <p className="text-xs mt-1">12-Week Half Marathon Program</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
