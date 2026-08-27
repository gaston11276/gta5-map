import type { Card } from '@/types/card';

/**
 * Rich card content, keyed by exact location / character / weapon-category name.
 * Auto-ported from the monolith's HTML-string CARDS and src/js/data/cards.js
 * (9 weapon-category cards) by scripts/ (see git history). Some character
 * sub-sections are flattened to prose; edit here to refine.
 */
export const CARDS: Record<string, Card> = {
  "The Paleto Score": [
    {
      "kind": "header",
      "tag": "Story Heist",
      "title": "The Paleto Score",
      "icon": "🏦",
      "subtitle": "A full military response for a small-town bank. The biggest score before the finale — and the messiest."
    },
    {
      "kind": "statGrid",
      "items": [
        {
          "label": "Max payout",
          "value": "$8.01M",
          "sub": "per protagonist"
        },
        {
          "label": "Wanted level",
          "value": "⭐⭐⭐⭐⭐",
          "sub": "Military deployed"
        },
        {
          "label": "Location",
          "value": "Paleto Bay",
          "sub": "Blaine County bank"
        }
      ]
    },
    {
      "kind": "crew",
      "members": [
        {
          "initials": "M",
          "name": "Michael De Santa",
          "role": "Planner & inside shooter",
          "badge": "Protagonist"
        },
        {
          "initials": "T",
          "name": "Trevor Philips",
          "role": "Heavy weapons, crowd control",
          "badge": "Protagonist"
        },
        {
          "initials": "F",
          "name": "Franklin Clinton",
          "role": "Driver & support shooter",
          "badge": "Protagonist"
        },
        {
          "initials": "CH",
          "name": "Chef",
          "role": "Trevor's meth cook, backup gun",
          "badge": "NPC crew"
        }
      ]
    },
    {
      "kind": "steps",
      "title": "Why it happened",
      "variant": "numbered",
      "steps": [
        "The FIB demanded Trevor fund their black ops. Agent Steve Haines threatened Trevor's freedom to force compliance.",
        "Michael needed a cash injection — legal fees, Madrazo debts, and crumbling family finances made a major score unavoidable.",
        "Paleto Bay's small police force gave them time — even though the response eventually became the entire US Army."
      ]
    },
    {
      "kind": "steps",
      "title": "Mission flow",
      "variant": "timeline",
      "steps": [
        "Enter the bank. Hold vault staff at gunpoint while the drill opens the door.",
        "Police → NOOSE → Merryweather → National Guard. All on the Pacific Highway escape.",
        "Run Army roadblocks south. The military hardware from the setup mission is essential here.",
        "Reach the railway tunnel, lose the wanted level. Lester takes his cut; the trio splits the rest."
      ]
    },
    {
      "kind": "statGrid",
      "items": [
        {
          "label": "Gross take",
          "value": "$8,016,020"
        },
        {
          "label": "Lester cut",
          "value": "−$100,000"
        },
        {
          "label": "Each nets",
          "value": "~$2.63M"
        }
      ]
    },
    {
      "kind": "prose",
      "callout": true,
      "text": "💡 Setup mission for the Union Depository. Also reveals to Trevor the full truth about the 2004 North Yankton betrayal."
    }
  ],
  "Prologue – Ludendorff": [
    {
      "kind": "header",
      "tag": "Story Prologue",
      "title": "Prologue – Ludendorff",
      "chapter": "Chapter 1",
      "icon": "❄️",
      "subtitle": "North Yankton, 2004. A snowbound bank robbery that goes wrong and sets the entire story in motion."
    },
    {
      "kind": "statGrid",
      "items": [
        {
          "label": "Year",
          "value": "2004",
          "sub": "9 years before main story"
        },
        {
          "label": "Wanted level",
          "value": "⭐⭐⭐",
          "sub": "Blizzard conditions"
        },
        {
          "label": "Location",
          "value": "Ludendorff",
          "sub": "North Yankton"
        }
      ]
    },
    {
      "kind": "crew",
      "members": [
        {
          "initials": "M",
          "name": "Michael Townley",
          "role": "The planner — cool-headed inside man",
          "badge": "Protagonist"
        },
        {
          "initials": "T",
          "name": "Trevor Philips",
          "role": "Volatile muscle — outside cover",
          "badge": "Protagonist"
        },
        {
          "initials": "B",
          "name": "Brad Snider",
          "role": "Third wheel — lookout and backup driver",
          "badge": "NPC crew"
        }
      ]
    },
    {
      "kind": "steps",
      "title": "What happened",
      "variant": "numbered",
      "steps": [
        "The trio robs a Ludendorff bank in a blizzard. The vault drill breaks — precious seconds are lost. Brad is shot during the escape.",
        "FIB Agent Dave Norton opens fire. Michael appears to be killed. Trevor escapes alone. In reality, Michael secretly made a deal with Norton — he would fake his death in exchange for witness protection.",
        "Brad was actually killed and buried in the Ludendorff cemetery under Michael's fake headstone. This lie drives the entire third act of the game when Trevor discovers the truth."
      ]
    },
    {
      "kind": "prose",
      "callout": true,
      "text": "💡 The Prologue is the only mission set outside San Andreas. North Yankton reappears in Bury the Hatchet — Trevor's return here is what cracks the deception wide open."
    }
  ],
  "Franklin and Lamar": [
    {
      "kind": "header",
      "tag": "Story",
      "title": "Franklin and Lamar",
      "chapter": "Chapter 2",
      "icon": "🚗",
      "subtitle": "The first Franklin mission. Two repo men, two convertibles, and a police chase through downtown Los Santos."
    },
    {
      "kind": "statGrid",
      "items": [
        {
          "label": "Reward",
          "value": "$250",
          "sub": "Simeon's fee"
        },
        {
          "label": "Wanted level",
          "value": "⭐⭐",
          "sub": "Escape on foot"
        },
        {
          "label": "Location",
          "value": "Rockford Hills",
          "sub": "Bertolt Beach House"
        }
      ]
    },
    {
      "kind": "crew",
      "members": [
        {
          "initials": "F",
          "name": "Franklin Clinton",
          "role": "Playable — delivers first repo car",
          "badge": "Protagonist"
        },
        {
          "initials": "L",
          "name": "Lamar Davis",
          "role": "Accompanies Franklin, drives second car",
          "badge": "NPC"
        },
        {
          "initials": "SY",
          "name": "Simeon Yetarian",
          "role": "Armenian car dealer — Franklin's boss",
          "badge": "Client"
        }
      ]
    },
    {
      "kind": "steps",
      "title": "Mission flow",
      "variant": "timeline",
      "steps": [
        "Michael De Santa directs Franklin and Lamar to the Bertolt Beach House, a chance encounter on the Vespucci promenade.",
        "Franklin takes one convertible; Lamar takes the other. Lamar leads Franklin on a winding race through the city — use Franklin's special ability to keep pace.",
        "They end up at the Union Depository car park. LSPD notices them. Split up and lose the heat before delivering to Premium Deluxe Motorsport.",
        "Deliver the car with minimal damage for the Gold Medal bonus. Michael's encounter seeds the Complications mission."
      ]
    },
    {
      "kind": "prose",
      "callout": true,
      "text": "💡 This is the game's driving tutorial. Franklin's Slow Motion Driving ability is introduced here — keep it charged by staying in the correct lane and avoiding collisions."
    }
  ],
  "Repossession": [
    {
      "kind": "header",
      "tag": "Story",
      "title": "Repossession",
      "chapter": "Chapter 3",
      "icon": "🏍",
      "subtitle": "Franklin and Lamar infiltrate Vagos turf in Vespucci Beach to repo a Bagger motorcycle — and start a firefight doing it."
    },
    {
      "kind": "statGrid",
      "items": [
        {
          "label": "Reward",
          "value": "$500",
          "sub": "Simeon's payment"
        },
        {
          "label": "Enemy gang",
          "value": "Los Santos Vagos",
          "sub": "First firefight"
        },
        {
          "label": "Location",
          "value": "Vespucci Beach",
          "sub": "Alley garages"
        }
      ]
    },
    {
      "kind": "steps",
      "title": "Mission flow",
      "variant": "timeline",
      "steps": [
        "Simeon names Franklin Employee of the Month, then sends him to Vespucci Beach to take back a Bagger from a client who stopped paying.",
        "Franklin and Lamar enter the alley garages. The first two are empty — the third is guarded by Vagos. Lamar shoots one and the whole crew opens up.",
        "After clearing the alley, the bike owner flees on the Bagger. Chase him, shoot him off the motorcycle, then ride to the Car Wash on Innocence Boulevard.",
        "Lamar decides to keep the bike — it's pointless to return it since the owner is now dead. Franklin berates Lamar. The repo is a wash, but both walk free."
      ]
    },
    {
      "kind": "prose",
      "callout": true,
      "text": "💡 This is GTA V's first proper shootout. Go to the rightmost garage to trigger the cutscene. Use the propane tank on the second floor to clear enemies quickly."
    }
  ],
  "Complications": [
    {
      "kind": "header",
      "tag": "Story",
      "title": "Complications",
      "chapter": "Chapter 4",
      "icon": "🏠",
      "subtitle": "Franklin breaks into Michael De Santa's mansion in Rockford Hills to repo his son's car — and accidentally meets his future partner in crime."
    },
    {
      "kind": "statGrid",
      "items": [
        {
          "label": "Reward",
          "value": "$500",
          "sub": "Simeon's fee"
        },
        {
          "label": "Wanted level",
          "value": "⭐⭐",
          "sub": "Brief pursuit"
        },
        {
          "label": "Location",
          "value": "Rockford Hills",
          "sub": "De Santa residence"
        }
      ]
    },
    {
      "kind": "crew",
      "members": [
        {
          "initials": "F",
          "name": "Franklin Clinton",
          "role": "Sent to repo Jimmy's car — sneaks through the garage",
          "badge": "Playable"
        },
        {
          "initials": "M",
          "name": "Michael De Santa",
          "role": "Wakes up mid-repo — holds Franklin at gunpoint",
          "badge": "First appearance"
        },
        {
          "initials": "SY",
          "name": "Simeon Yetarian",
          "role": "Ends up getting physically thrown out by Michael",
          "badge": "Antagonist"
        }
      ]
    },
    {
      "kind": "steps",
      "title": "Mission flow",
      "variant": "timeline",
      "steps": [
        "Franklin sneaks into the De Santa garage, using a door code Simeon provided. Jimmy's BeeJay XL is the target.",
        "Michael is passed out on the couch — but wakes when Franklin tries to move the car. He gets in and forces Franklin to drive to the dealership.",
        "At the dealership, Michael confronts Simeon over the predatory loan contract on Jimmy's car, then hurls Simeon through the plate-glass window.",
        "Franklin loses his job. Michael takes a liking to him and gives him his number — the partnership that drives the game is born."
      ]
    },
    {
      "kind": "prose",
      "callout": true,
      "text": "💡 This is the pivot mission — Franklin's repo career ends here and his criminal partnership with Michael begins. Simeon never appears again as an employer."
    }
  ],
  "Father/Son": [
    {
      "kind": "header",
      "tag": "Story",
      "title": "Father/Son",
      "chapter": "Chapter 6",
      "icon": "🛥",
      "subtitle": "Jimmy calls Michael for help — he's been left hanging off a moving yacht by drug dealers he tried to rob."
    },
    {
      "kind": "statGrid",
      "items": [
        {
          "label": "Reward",
          "value": "$0",
          "sub": "No financial reward"
        },
        {
          "label": "Wanted level",
          "value": "⭐",
          "sub": "Brief pursuit"
        },
        {
          "label": "Location",
          "value": "Del Perro",
          "sub": "Pacific Bluffs coast"
        }
      ]
    },
    {
      "kind": "steps",
      "title": "Mission flow",
      "variant": "timeline",
      "steps": [
        "Jimmy is hanging off the rear platform of a speeding yacht heading south along the Pacific coast. He calls Michael in a panic.",
        "As Michael you race down the coastal highway, switching to Franklin who drives underneath the yacht platform and catches Jimmy as he falls.",
        "Escape the yacht's guards. Deliver Jimmy safely to Michael's house.",
        "Jimmy slipped his father a sedative in his drink and tried to sell Michael's boat to buy drugs. The confrontation at home sets up Marriage Counseling."
      ]
    },
    {
      "kind": "prose",
      "callout": true,
      "text": "💡 You play as both Michael and Franklin in this mission — the first time the game switches protagonists mid-mission. Franklin's special ability is essential to catch Jimmy cleanly."
    }
  ],
  "Marriage Counseling": [
    {
      "kind": "header",
      "tag": "Story",
      "title": "Marriage Counseling",
      "chapter": "Chapter 7",
      "icon": "🏚",
      "subtitle": "Amanda's affair with her tennis coach triggers a chain reaction that accidentally destroys a cartel boss's home — and puts Michael $2.5M in debt."
    },
    {
      "kind": "statGrid",
      "items": [
        {
          "label": "Debt created",
          "value": "$2.5M",
          "sub": "Owed to Madrazo"
        },
        {
          "label": "Wanted level",
          "value": "⭐⭐",
          "sub": "Madrazo's men"
        },
        {
          "label": "Location",
          "value": "Rockford Hills",
          "sub": "Coach's house + highway"
        }
      ]
    },
    {
      "kind": "steps",
      "title": "The incident",
      "variant": "numbered",
      "steps": [
        "Michael catches Amanda sleeping with her tennis coach Kyle Chavis. Kyle escapes out the window in his underwear. Franklin — arriving at the house at that moment — helps Michael chase him.",
        "Kyle takes refuge in a hillside house. Michael attaches a truck winch to the stilts and has Franklin drive away — pulling the entire house off the cliff.",
        "The house belonged to Martin Madrazo, the cartel boss. His men pursue the duo. Michael and Franklin shoot their way home. Madrazo arrives in person, beats Michael with a baseball bat, and demands $2.5M in damages."
      ]
    },
    {
      "kind": "prose",
      "callout": true,
      "text": "💡 This debt is the direct reason Michael calls Lester and plans the Jewel Store Job. The debt to Madrazo is paid after the Paleto Score — and Madrazo later reappears to cause more trouble in Caida Libre."
    }
  ],
  "Daddy's Little Girl": [
    {
      "kind": "header",
      "tag": "Story",
      "title": "Daddy's Little Girl",
      "chapter": "Chapter 10",
      "icon": "🚤",
      "subtitle": "Michael tries to reconnect with Tracey by joining her on the water — only to find her partying on a yacht with strangers."
    },
    {
      "kind": "statGrid",
      "items": [
        {
          "label": "Reward",
          "value": "$0",
          "sub": "Story mission"
        },
        {
          "label": "Mechanic",
          "value": "Jet Ski Chase",
          "sub": "Water pursuit"
        },
        {
          "label": "Location",
          "value": "Del Perro Beach",
          "sub": "Pacific coast"
        }
      ]
    },
    {
      "kind": "steps",
      "title": "Mission flow",
      "variant": "timeline",
      "steps": [
        "Michael goes to Del Perro Beach hoping to spend quality time with Tracey. She's already gone — on a boat with older men partying offshore.",
        "Michael gives chase on a jet ski. Intercept Tracey's yacht before it reaches open water. Knock the men off without hurting Tracey.",
        "Tracey tells Michael to back off. The fractured family dynamic is firmly established — Michael's attempts to connect make things worse."
      ]
    },
    {
      "kind": "prose",
      "callout": true,
      "text": "💡 No combat required. Ride the jet ski to the yellow marker zone and the mission completes. The scene with Tracey directly motivates Michael's desperation that leads him to call Lester."
    }
  ],
  "Friend Request": [
    {
      "kind": "header",
      "tag": "Story",
      "title": "Friend Request",
      "chapter": "Chapter 11",
      "icon": "💻",
      "subtitle": "Lester tasks Michael with infiltrating LifeInvader HQ and planting a device on tech CEO Jay Norris's prototype phone."
    },
    {
      "kind": "statGrid",
      "items": [
        {
          "label": "Reward",
          "value": "$0",
          "sub": "Favour for Lester"
        },
        {
          "label": "Disguise",
          "value": "Tech Support",
          "sub": "IT contractor uniform"
        },
        {
          "label": "Location",
          "value": "Pillbox Hill",
          "sub": "LifeInvader HQ"
        }
      ]
    },
    {
      "kind": "crew",
      "members": [
        {
          "initials": "M",
          "name": "Michael De Santa",
          "role": "Goes undercover as an IT tech — plants the device",
          "badge": "Playable"
        },
        {
          "initials": "LC",
          "name": "Lester Crest",
          "role": "Orchestrates the plan — obsessed with disrupting LifeInvader",
          "badge": "Handler"
        },
        {
          "initials": "JN",
          "name": "Jay Norris",
          "role": "LifeInvader CEO — arrogant tech bro and the target",
          "badge": "Target"
        }
      ]
    },
    {
      "kind": "steps",
      "title": "Mission flow",
      "variant": "timeline",
      "steps": [
        "Michael buys an IT tech outfit and infiltrates LifeInvader HQ. Navigate the open-plan office and speak to a developer about fixing a computer — gives you cover to reach the prototype lab.",
        "Plant the explosive device on Jay Norris's prototype phone inside the lab. Exit the building calmly before triggering suspicion.",
        "Watch the LifeInvader product launch on TV. When Jay holds up the phone on screen, call the number — the device detonates live in front of millions of viewers."
      ]
    },
    {
      "kind": "prose",
      "callout": true,
      "text": "💡 LifeInvader stock ($LFI) tanks after Norris's death. Buy it cheap immediately after this mission — it recovers over time for a significant profit."
    }
  ],
  "Casing the Jewel Store": [
    {
      "kind": "header",
      "tag": "Heist Setup",
      "title": "Casing the Jewel Store",
      "chapter": "Chapter 12",
      "icon": "💎",
      "subtitle": "Michael and Lester case Vangelico Fine Jewelry in Pillbox Hill. The escape route, approach, and crew requirements are determined here."
    },
    {
      "kind": "statGrid",
      "items": [
        {
          "label": "Target take",
          "value": "~$4.9M",
          "sub": "Smart approach"
        },
        {
          "label": "Approaches",
          "value": "2 Options",
          "sub": "Smart or Loud"
        },
        {
          "label": "Location",
          "value": "Pillbox Hill",
          "sub": "Vangelico Fine Jewelry"
        }
      ]
    },
    {
      "kind": "prose",
      "title": "Reconnaissance objectives",
      "text": "📷 — Photograph the vents — Gas dispersal points for the Smart approach — 🔒 — Check the security guard positions — Guards and response times affect the Loud approach — 🚶 — Scope the exit route — Storm drains vs street route — the planning board choice"
    },
    {
      "kind": "prose",
      "title": "Approach comparison",
      "text": "Smart (Bugstars) — Gas the store via the vents — customers and staff unconscious. Lower wanted level, higher take. Requires a gunman and a hacker. — Loud (Carbine Rifles) — Walk in with guns. Immediate 3-star wanted level. Faster but messier — lower potential payout."
    },
    {
      "kind": "prose",
      "callout": true,
      "text": "💡 Smart approach with Karim Denz (cheap driver) and Rickie Lukens (cheap hacker) yields the highest net payout per protagonist. Packie McReary is the best mid-tier gunman if unlocked."
    }
  ],
  "The Jewel Store Job": [
    {
      "kind": "header",
      "tag": "Story Heist",
      "title": "The Jewel Store Job",
      "chapter": "Chapter 13",
      "icon": "💍",
      "subtitle": "The first proper heist. Rob Vangelico Fine Jewelry to pay off Michael's Madrazo debt — 60 seconds on the floor, then a city-wide escape."
    },
    {
      "kind": "statGrid",
      "items": [
        {
          "label": "Max payout",
          "value": "$4.96M",
          "sub": "Smart approach, optimal crew"
        },
        {
          "label": "Wanted level",
          "value": "⭐⭐⭐",
          "sub": "Helicopter pursuit"
        },
        {
          "label": "Location",
          "value": "Pillbox Hill",
          "sub": "Vangelico Fine Jewelry"
        }
      ]
    },
    {
      "kind": "crew",
      "members": [
        {
          "initials": "M",
          "name": "Michael De Santa",
          "role": "Planner — controls the floor",
          "badge": "Protagonist"
        },
        {
          "initials": "F",
          "name": "Franklin Clinton",
          "role": "Getaway driver — storm drain escape",
          "badge": "Protagonist"
        },
        {
          "initials": "LC",
          "name": "Lester Crest",
          "role": "Logistics and timing — clears the wanted level",
          "badge": "Handler"
        }
      ]
    },
    {
      "kind": "statGrid",
      "items": [
        {
          "label": "Gross take",
          "value": "$4,946,153"
        },
        {
          "label": "Lester's cut",
          "value": "−5%"
        },
        {
          "label": "M & F each net",
          "value": "~$1.2M"
        }
      ]
    },
    {
      "kind": "prose",
      "callout": true,
      "text": "💡 Use Karim Denz as driver and Rickie Lukens as hacker (unlocked via Friend Request replay) for maximum take. Packie McReary as gunman gives a Gold Medal bonus if rescued from the random event."
    }
  ],
  "Michael De Santa": [
    {
      "kind": "header",
      "tag": "Main Protagonist",
      "title": "Michael De Santa",
      "chapter": "Playable · Story",
      "portraitKey": "Michael De Santa",
      "subtitle": "Retired bank robber turned film producer. The architect of every heist. Can't escape who he is."
    },
    {
      "kind": "prose",
      "text": "Born Michael Townley · Age 45 · Rockford Hills, LS"
    },
    {
      "kind": "statGrid",
      "items": [
        {
          "label": "Net worth",
          "value": "$800M+",
          "sub": "All LS properties"
        },
        {
          "label": "Special",
          "value": "Bullet Time",
          "sub": "Slow-mo aiming"
        },
        {
          "label": "Top stat",
          "value": "Shooting",
          "sub": "Highest base"
        },
        {
          "label": "Voiced by",
          "value": "Ned Luke",
          "sub": "Also mocap"
        }
      ]
    },
    {
      "kind": "prose",
      "title": "Background",
      "text": "Michael Townley grew up in a Midwest trailer park with an abusive alcoholic father who eventually abandoned him. He turned to crime in his teens, becoming one of the most skilled bank robbers in North America alongside Trevor Philips and Brad Snider. After a botched 2004 Ludendorff heist he secretly cut a deal with FIB agent Dave Norton — fake his death, enter witness protection, leave Trevor behind, and let Brad be buried under his name. — Reborn as Michael De Santa he retired to a $3.1M Rockford Hills mansion — therapy twice a week, an unfaithful wife, a deadbeat son, a fame-hungry daughter, and nothing to show for the violence except a swimming pool he never uses. When Franklin Clinton breaks in to repo Jimmy's car, everything unravels again."
    },
    {
      "kind": "prose",
      "title": "Properties owned",
      "text": "🏠 — De Santa Residence — Rockford Hills — Primary safehouse. Pool, tennis court, cinema room. Provided via FIB witness protection. — Story — 🎬 — Richards Majestic Productions — Backlot City — Solomon Richards' film studio. Michael becomes producer post-story. — $150K/wk — 🏢 — Maze Bank Tower — Pillbox Hill — Tallest building in Los Santos. Purchased for $75,000,000. — $264K/wk — ✈️ — LSIA Hangar — Los Santos Airport — Aircraft storage. Purchased for $1,378,600. — $211K/wk — 🌿 — Smoke on the Water — Great Ocean Highway — Medical marijuana dispensary. Purchased for $204,000. — $9.3K/wk — 🏇 — Vinewood Racetrack — Vinewood — Horse racing facility. Purchased for $150,000. — $6.9K/wk — 🎭 — Ten Cent Theater — Pillbox Hill — Cinema. Purchased for $20,000,000. — $264K/wk — 🌊 — Sonar Collections Dock — Paleto Cove — Purchased for $250,000. Unlocks submarine + 30 nuclear waste missions. — $23K/wk — 🔧 — Los Santos Customs — La Mesa — Auto shop. Purchased for $349,000. All mods at this location are free. — Free mods — 🐔 — Hen House — Route 68, Blaine County — Rural business. Purchased for $80,000. — $1.6K/wk — 🚕 — Downtown Cab Co. — Downtown LS — Taxi company. Purchased for $200,000. — $2K/wk — 🎞 — Tivoli Cinema — Morningwood — Art house cinema. Purchased for $30,000,000. — $142K/wk — Total weekly income — ~$1,084,000 / week"
    },
    {
      "kind": "crew",
      "members": [
        {
          "initials": "T",
          "name": "Trevor Philips",
          "role": "Former partner. The 2004 betrayal drives the third act. Volatile but unbreakable bond.",
          "badge": "Complicated"
        },
        {
          "initials": "F",
          "name": "Franklin Clinton",
          "role": "Protégé. Michael sees his younger self and takes him under his wing.",
          "badge": "Mentor"
        },
        {
          "initials": "LC",
          "name": "Lester Crest",
          "role": "Old associate. Plans every heist. Michael's line to the criminal underworld.",
          "badge": "Associate"
        },
        {
          "initials": "DN",
          "name": "Dave Norton (FIB)",
          "role": "Shot Michael at Ludendorff and built his career on the lie. Mutual blackmail.",
          "badge": "Handler"
        }
      ]
    },
    {
      "kind": "prose",
      "title": "Story arc",
      "text": "2004 — Ludendorff. — The robbery goes wrong. Michael fakes his death, betrays Trevor, and enters FIB witness protection. Brad is killed and buried under Michael's name. — 2013 — Back in the game. — Franklin's repo visit leads to Marriage Counseling, a $2.5M debt to Madrazo, and the Jewel Store Job. Trevor surfaces from Sandy Shores after seeing Michael on the news. — Institutional corruption. — The FIB and IAA pull the trio deeper. Steve Haines uses them as off-book assets. Michael's deal with Norton is exposed. His family leaves. — Ending C (canon). — Michael reconciles with his family, eliminates all antagonists alongside Trevor and Franklin, and retires as a film producer at Richards Majestic — legitimately wealthy for the first time."
    },
    {
      "kind": "keyValue",
      "title": "Base stats",
      "rows": [
        {
          "k": "Shooting",
          "v": "80"
        },
        {
          "k": "Stealth",
          "v": "60"
        },
        {
          "k": "Strength",
          "v": "60"
        },
        {
          "k": "Driving",
          "v": "53"
        },
        {
          "k": "Flying",
          "v": "54"
        },
        {
          "k": "Lung cap.",
          "v": "30"
        }
      ]
    },
    {
      "kind": "prose",
      "title": "Key missions",
      "text": "Friend Request — The Jewel Store Job — The Merryweather Heist — The Paleto Score — Monkey Business — The Bureau Raid — Bury the Hatchet — The Big Score — Meltdown — Reuniting the Family — Epsilon Program (10-chain)"
    }
  ],
  "Franklin Clinton": [
    {
      "kind": "header",
      "tag": "Main Protagonist",
      "title": "Franklin Clinton",
      "chapter": "Playable · Story",
      "portraitKey": "Franklin Clinton",
      "subtitle": "South LS repo man who outgrew his neighbourhood. The youngest, hungriest, and most focused of the three."
    },
    {
      "kind": "prose",
      "text": "Age 25 · Strawberry, South LS → Vinewood Hills"
    },
    {
      "kind": "statGrid",
      "items": [
        {
          "label": "Net worth",
          "value": "$800M+",
          "sub": "All LS properties"
        },
        {
          "label": "Special",
          "value": "Driving Focus",
          "sub": "Slow-mo driving"
        },
        {
          "label": "Top stat",
          "value": "Driving",
          "sub": "Highest base"
        },
        {
          "label": "Voiced by",
          "value": "Shawn Fonteno",
          "sub": "Also mocap"
        }
      ]
    },
    {
      "kind": "prose",
      "title": "Background",
      "text": "Franklin Clinton grew up in the Strawberry/Davis area of South LS, raised by his aunt Denise after his mother died from a drug overdose. He ran with the Chamberlain Gangster Families but always stood apart — too smart, too disciplined, too ambitious for the corner. His best friend Lamar kept pulling him back toward petty gang politics while Franklin quietly looked for a way out. — Working as a repo man for Simeon Yetarian's shady dealership, Franklin's chance encounter with Michael De Santa while repossessing his son Jimmy's car sets everything in motion. Michael sees raw talent and takes him under his wing — giving Franklin access to a world of high-stakes crime far beyond anything Strawberry could offer."
    },
    {
      "kind": "prose",
      "title": "Properties owned",
      "text": "🏠 — Aunt Denise's House — Forum Drive, Strawberry — Starting safehouse. Franklin leaves after Complications. Returns occasionally. — Story — 🏡 — Vinewood Hills Mansion — 3671 Whispymound Drive — Unlocked after Marriage Counseling. Stunning modernist hillside home. Primary safehouse from mid-story. — Story unlock — 🏢 — Maze Bank Arena — La Mesa — Purchased for $67,000. Hosts sporting events. Generates $4,000/week. — $4K/wk — 🔫 — Smoke on the Water — Great Ocean Highway — Medical marijuana dispensary. Purchased for $204,000. — $9.3K/wk — 🎯 — Los Santos Customs — LSIA — Auto shop. Purchased for $349,000. Free mods at this location. — Free mods — 🏇 — Vinewood Racetrack — Vinewood — Horse racing facility. Purchased for $150,000. — $6.9K/wk — 🌊 — Sonar Collections Dock — Paleto Cove — Purchased for $250,000. Submarine access + nuclear waste missions. — $23K/wk — 🚕 — Downtown Cab Co. — Downtown LS — Taxi company. Purchased for $200,000. — $2K/wk — 🐔 — Hen House — Route 68, Blaine County — Rural business. Purchased for $80,000. — $1.6K/wk — Total weekly income — ~$46,800 / week"
    },
    {
      "kind": "crew",
      "members": [
        {
          "initials": "M",
          "name": "Michael De Santa",
          "role": "Mentor and business partner. Michael opens doors Franklin could never have reached alone.",
          "badge": "Mentor"
        },
        {
          "initials": "T",
          "name": "Trevor Philips",
          "role": "Uneasy alliance. Trevor respects Franklin's skills but their worldviews barely overlap.",
          "badge": "Ally"
        },
        {
          "initials": "L",
          "name": "Lamar Davis",
          "role": "Best friend since childhood. Lamar's recklessness puts Franklin in danger repeatedly.",
          "badge": "Best friend"
        },
        {
          "initials": "LC",
          "name": "Lester Crest",
          "role": "Provides the assassination contracts. Franklin's most profitable solo contact.",
          "badge": "Handler"
        },
        {
          "initials": "S",
          "name": "Stretch",
          "role": "Former associate turned Ballas. Actively tries to get Franklin and Lamar killed.",
          "badge": "Enemy"
        }
      ]
    },
    {
      "kind": "prose",
      "title": "Story arc",
      "text": "South LS. — Franklin repos cars for Simeon, runs with Lamar, and watches his friends go nowhere. He wants out but has no road. — The door opens. — Repossessing Jimmy's car leads to Michael. The Jewel Store Job is Franklin's first real taste of professional crime — and he's exceptional at it. — Lamar Down. — Stretch sets Lamar up for the Ballas. Franklin, Michael and Trevor ride to the sawmill to bring him home — the moment the three protagonists truly operate as a unit. — Ending C (canon). — Franklin refuses to kill either Michael or Trevor. Instead the trio eliminates all antagonists. Franklin emerges wealthy, respected, and free of South LS for good."
    },
    {
      "kind": "keyValue",
      "title": "Base stats",
      "rows": [
        {
          "k": "Driving",
          "v": "80"
        },
        {
          "k": "Shooting",
          "v": "60"
        },
        {
          "k": "Stealth",
          "v": "60"
        },
        {
          "k": "Strength",
          "v": "60"
        },
        {
          "k": "Flying",
          "v": "54"
        },
        {
          "k": "Lung cap.",
          "v": "30"
        }
      ]
    },
    {
      "kind": "prose",
      "title": "Key missions",
      "text": "Franklin and Lamar — Repossession — Complications — Chop — Hood Safari — Lamar Down — Pack Man — The Big Score — The Assassinations (5) — Ending C"
    }
  ],
  "Trevor Philips": [
    {
      "kind": "header",
      "tag": "Main Protagonist",
      "title": "Trevor Philips",
      "chapter": "Playable · Story",
      "portraitKey": "Trevor Philips",
      "subtitle": "Meth manufacturer, arms dealer, and former military pilot. The purest expression of GTA's id. Terrifying and oddly principled."
    },
    {
      "kind": "prose",
      "text": "Age 40 · Sandy Shores, Blaine County · Canadian-born"
    },
    {
      "kind": "statGrid",
      "items": [
        {
          "label": "Net worth",
          "value": "$800M+",
          "sub": "All LS properties"
        },
        {
          "label": "Special",
          "value": "Rampage",
          "sub": "Damage resist + rage"
        },
        {
          "label": "Top stat",
          "value": "Strength",
          "sub": "Highest base"
        },
        {
          "label": "Voiced by",
          "value": "Steven Ogg",
          "sub": "Also mocap"
        }
      ]
    },
    {
      "kind": "prose",
      "title": "Background",
      "text": "Trevor Philips was born in Canada near the US border. Abandoned by his father as a child, physically abused by his mother, he drifted through a series of institutions before washing out of the military after failing a psychological evaluation — despite being an exceptionally gifted pilot. He met Michael Townley through armed robbery in their twenties and the two became the most dangerous bank robbery crew in the region. — After Michael's faked death in 2004, Trevor believed his best friend and partner was buried in Ludendorff. He retreated to Sandy Shores, Blaine County, where he built a meth and arms empire from a trailer. He is the only person who ever genuinely cared about Michael — which makes the eventual betrayal revelation the most devastating moment in the story."
    },
    {
      "kind": "prose",
      "title": "Properties owned",
      "text": "🏚 — Trevor's Trailer — Sandy Shores — Primary safehouse and base of operations throughout Blaine County missions. — Story — 💊 — Trevor Philips Enterprises — Sandy Shores Airfield — Meth operation. Becomes operational after Mr. Philips. Core of Trevor's Blaine County empire. — Story unlock — 🔫 — McKenzie Airfield — Grapeseed — Purchased for $150,000. Activates arms-dealing missions across Blaine County. — $5K/wk — 💃 — Vanilla Unicorn Strip Club — Strawberry — Taken over during story. Generates $5,000 every 24 hours. — $5K/day — 🌿 — Smoke on the Water — Great Ocean Highway — Medical marijuana dispensary. Purchased for $204,000. — $9.3K/wk — 🚕 — Downtown Cab Co. — Downtown LS — Taxi company. Purchased for $200,000. — $2K/wk — 🐔 — Hen House — Route 68, Blaine County — Rural business. Purchased for $80,000. — $1.6K/wk — 🌊 — Sonar Collections Dock — Paleto Cove — Purchased for $250,000. Submarine access + nuclear waste missions. — $23K/wk — 🏎 — Los Santos Customs — La Mesa — Auto shop. Purchased for $349,000. Free mods at this location. — Free mods — Total weekly income — ~$80,900 / week"
    },
    {
      "kind": "crew",
      "members": [
        {
          "initials": "M",
          "name": "Michael De Santa",
          "role": "Best friend and greatest betrayer. Trevor's entire arc is the grief and rage of someone lied to by the one person he trusted.",
          "badge": "Betrayed by"
        },
        {
          "initials": "F",
          "name": "Franklin Clinton",
          "role": "Earned respect. Trevor recognises Franklin's talent and treats him as an equal — which for Trevor is rare.",
          "badge": "Ally"
        },
        {
          "initials": "R",
          "name": "Ron Jakowski",
          "role": "Loyal, terrified lieutenant. Manages Sandy Shores operations when Trevor is away.",
          "badge": "Right hand"
        },
        {
          "initials": "W",
          "name": "Wade Hebert",
          "role": "Dim but devoted. Trevor uses Wade for reconnaissance and muscle. Wade worships him.",
          "badge": "Muscle"
        },
        {
          "initials": "P",
          "name": "Patricia Madrazo",
          "role": "Trevor kidnaps her but develops a genuine, non-romantic attachment. The most human Trevor gets.",
          "badge": "Unlikely bond"
        }
      ]
    },
    {
      "kind": "prose",
      "title": "Story arc",
      "text": "Sandy Shores empire. — Trevor kills Johnny Klebitz, destroys the Lost MC chapter, and wipes out the O'Neil Brothers. He builds the most violent drug and arms operation in Blaine County from scratch. — Reunion. — Tracking a news report about the Vangelico robbery, Trevor realises Michael is alive. He drives to Los Santos — furious, grief-stricken, and unstoppable. — The betrayal surfaces. — Trevor discovers Brad's grave in North Yankton. Michael and the FIB had set them both up in 2004. The revelation breaks whatever restraint Trevor had left. — Ending C (canon). — Trevor agrees to work with Michael one final time. After eliminating all antagonists he goes back to Blaine County — still volatile, still free, and richer than anyone in Sandy Shores will ever know."
    },
    {
      "kind": "keyValue",
      "title": "Base stats",
      "rows": [
        {
          "k": "Strength",
          "v": "80"
        },
        {
          "k": "Shooting",
          "v": "60"
        },
        {
          "k": "Flying",
          "v": "100"
        },
        {
          "k": "Driving",
          "v": "60"
        },
        {
          "k": "Stealth",
          "v": "60"
        },
        {
          "k": "Lung cap.",
          "v": "60"
        }
      ]
    },
    {
      "kind": "prose",
      "title": "Key missions",
      "text": "Mr. Philips — Nervous Ron — Crystal Maze — Hood Safari — By the Book — Minor Turbulence — The Paleto Score — Hang Ten — Lamar Down — Ending C"
    }
  ],
  "Pistol": [
    {
      "kind": "header",
      "tag": "Weapons / Pistols",
      "title": "Pistols",
      "subtitle": "Sidearms and handguns. Reliable, concealable, and always available as a last resort.",
      "icon": "🔫"
    },
    {
      "kind": "imageGrid",
      "title": "All Pistols in GTA V",
      "images": [
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_PISTOL.png",
          "caption": "Pistol"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_PISTOL_MK2.png",
          "caption": "Pistol Mk II"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_COMBATPISTOL.png",
          "caption": "Combat Pistol"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_APPISTOL.png",
          "caption": "AP Pistol"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_PISTOL50.png",
          "caption": "Pistol .50"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_SNSPISTOL.png",
          "caption": "SNS Pistol"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_SNSPISTOL_MK2.png",
          "caption": "SNS Pistol Mk II"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_HEAVYPISTOL.png",
          "caption": "Heavy Pistol"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_VINTAGEPISTOL.png",
          "caption": "Vintage Pistol"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_FLAREGUN.png",
          "caption": "Flare Gun"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_MARKSMANPISTOL.png",
          "caption": "Marksman Pistol"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_REVOLVER.png",
          "caption": "Heavy Revolver"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_REVOLVER_MK2.png",
          "caption": "Heavy Revolver Mk II"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_DOUBLEACTION.png",
          "caption": "Double-Action Revolver"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_NAVYREVOLVER.png",
          "caption": "Navy Revolver"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_CERAMICPISTOL.png",
          "caption": "Ceramic Pistol"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_GADGETPISTOL.png",
          "caption": "Perico Pistol"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_RAYPISTOL.png",
          "caption": "Up-n-Atomizer"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_PISTOLXM3.png",
          "caption": "WM 29 Pistol"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_STUNGUN.png",
          "caption": "Stun Gun"
        }
      ]
    }
  ],
  "SMG": [
    {
      "kind": "header",
      "tag": "Weapons / SMGs",
      "title": "Sub-Machine Guns",
      "subtitle": "Fast-firing compact automatics — essential for drive-bys and close-quarters combat.",
      "icon": "🔫"
    },
    {
      "kind": "imageGrid",
      "images": [
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_MICROSMG.png",
          "caption": "Micro SMG"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_SMG.png",
          "caption": "SMG"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_SMG_MK2.png",
          "caption": "SMG Mk II"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_ASSAULTSMG.png",
          "caption": "Assault SMG"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_COMBATPDW.png",
          "caption": "Combat PDW"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_MACHINEPISTOL.png",
          "caption": "Machine Pistol"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_MINISMG.png",
          "caption": "Mini SMG"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_TECPISTOL.png",
          "caption": "Tactical SMG"
        }
      ]
    }
  ],
  "Shotgun": [
    {
      "kind": "header",
      "tag": "Weapons / Shotguns",
      "title": "Shotguns",
      "subtitle": "Devastating at close range. Wide spread, high damage — the crowd-control specialists.",
      "icon": "🔫"
    },
    {
      "kind": "imageGrid",
      "images": [
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_PUMPSHOTGUN.png",
          "caption": "Pump Shotgun"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_PUMPSHOTGUN_MK2.png",
          "caption": "Pump Shotgun Mk II"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_SAWNOFFSHOTGUN.png",
          "caption": "Sawed-Off Shotgun"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_ASSAULTSHOTGUN.png",
          "caption": "Assault Shotgun"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_BULLPUPSHOTGUN.png",
          "caption": "Bullpup Shotgun"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_AUTOSHOTGUN.png",
          "caption": "Sweeper Shotgun"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_HEAVYSHOTGUN.png",
          "caption": "Heavy Shotgun"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_DBSHOTGUN.png",
          "caption": "Double Barrel Shotgun"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_COMBATSHOTGUN.png",
          "caption": "Combat Shotgun"
        }
      ]
    }
  ],
  "Assault Rifle": [
    {
      "kind": "header",
      "tag": "Weapons / Assault Rifles",
      "title": "Assault Rifles",
      "subtitle": "Fully-automatic primary weapons. High capacity, long range, and the backbone of any loadout.",
      "icon": "🔫"
    },
    {
      "kind": "imageGrid",
      "images": [
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_ASSAULTRIFLE.png",
          "caption": "Assault Rifle"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_ASSAULTRIFLE_MK2.png",
          "caption": "Assault Rifle Mk II"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_CARBINERIFLE.png",
          "caption": "Carbine Rifle"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_CARBINERIFLE_MK2.png",
          "caption": "Carbine Rifle Mk II"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_ADVANCEDRIFLE.png",
          "caption": "Advanced Rifle"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_SPECIALCARBINE.png",
          "caption": "Special Carbine"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_SPECIALCARBINE_MK2.png",
          "caption": "Special Carbine Mk II"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_BULLPUPRIFLE.png",
          "caption": "Bullpup Rifle"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_BULLPUPRIFLE_MK2.png",
          "caption": "Bullpup Rifle Mk II"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_COMPACTRIFLE.png",
          "caption": "Compact Rifle"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_MILITARYRIFLE.png",
          "caption": "Military Rifle"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_HEAVYRIFLE.png",
          "caption": "Heavy Rifle"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_TACTICALRIFLE.png",
          "caption": "Service Carbine"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_BATTLERIFLE.png",
          "caption": "Battle Rifle"
        }
      ]
    }
  ],
  "LMG": [
    {
      "kind": "header",
      "tag": "Weapons / LMGs",
      "title": "Machine Guns & LMGs",
      "subtitle": "Suppressive fire and massive ammo capacity. When you need to keep heads down.",
      "icon": "🔫"
    },
    {
      "kind": "imageGrid",
      "images": [
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_MG.png",
          "caption": "MG"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_COMBATMG.png",
          "caption": "Combat MG"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_COMBATMG_MK2.png",
          "caption": "Combat MG Mk II"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_GUSENBERG.png",
          "caption": "Gusenberg Sweeper"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_MINIGUN.png",
          "caption": "Minigun"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_RAYMINIGUN.png",
          "caption": "Widowmaker"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_RAYCARBINE.png",
          "caption": "Unholy Hellbringer"
        }
      ]
    }
  ],
  "Sniper Rifle": [
    {
      "kind": "header",
      "tag": "Weapons / Sniper Rifles",
      "title": "Sniper Rifles",
      "subtitle": "One shot, one kill. Long-range precision weapons for taking out targets from a safe distance.",
      "icon": "🔫"
    },
    {
      "kind": "imageGrid",
      "images": [
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_SNIPERRIFLE.png",
          "caption": "Sniper Rifle"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_HEAVYSNIPER.png",
          "caption": "Heavy Sniper"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_HEAVYSNIPER_MK2.png",
          "caption": "Heavy Sniper Mk II"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_MARKSMANRIFLE.png",
          "caption": "Marksman Rifle"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_MARKSMANRIFLE_MK2.png",
          "caption": "Marksman Rifle Mk II"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_PRECISIONRIFLE.png",
          "caption": "Precision Rifle"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_MUSKET.png",
          "caption": "Musket"
        }
      ]
    }
  ],
  "Heavy Weapon": [
    {
      "kind": "header",
      "tag": "Weapons / Heavy",
      "title": "Heavy Weapons & Launchers",
      "subtitle": "Explosives and launchers. For when you need to destroy vehicles, helicopters, or entire city blocks.",
      "icon": "🔫"
    },
    {
      "kind": "imageGrid",
      "images": [
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_RPG.png",
          "caption": "RPG"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_GRENADELAUNCHER.png",
          "caption": "Grenade Launcher"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_COMPACTLAUNCHER.png",
          "caption": "Compact GL"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_HOMINGLAUNCHER.png",
          "caption": "Homing Launcher"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_FIREWORK.png",
          "caption": "Firework Launcher"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_RAILGUN.png",
          "caption": "Railgun"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_RAILGUNXM3.png",
          "caption": "Railgun XM3"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_GRENADELAUNCHER_SMOKE.png",
          "caption": "Tear Gas Launcher"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_EMPLAUNCHER.png",
          "caption": "EMP Launcher"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_SNOWLAUNCHER.png",
          "caption": "Snowball Launcher"
        }
      ]
    }
  ],
  "Thrown": [
    {
      "kind": "header",
      "tag": "Weapons / Thrown",
      "title": "Thrown Weapons",
      "subtitle": "Grenades, molotovs and more. Area-denial and crowd control tools.",
      "icon": "🔫"
    },
    {
      "kind": "imageGrid",
      "images": [
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_GRENADE.png",
          "caption": "Grenade"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_STICKYBOMB.png",
          "caption": "Sticky Bomb"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_PROXMINE.png",
          "caption": "Proximity Mine"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_BZGAS.png",
          "caption": "BZ Gas"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_SMOKEGRENADE.png",
          "caption": "Tear Gas"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_MOLOTOV.png",
          "caption": "Molotov"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_PIPEBOMB.png",
          "caption": "Pipe Bomb"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_FLARE.png",
          "caption": "Flare"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_SNOWBALL.png",
          "caption": "Snowball"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_ACIDPACKAGE.png",
          "caption": "Acid Package"
        }
      ]
    }
  ],
  "Melee": [
    {
      "kind": "header",
      "tag": "Weapons / Melee",
      "title": "Melee Weapons",
      "subtitle": "Up close and personal. Blades, blunt weapons and everything in between.",
      "icon": "🔫"
    },
    {
      "kind": "imageGrid",
      "images": [
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_KNIFE.png",
          "caption": "Knife"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_SWITCHBLADE.png",
          "caption": "Switchblade"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_DAGGER.png",
          "caption": "Dagger"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_MACHETE.png",
          "caption": "Machete"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_HATCHET.png",
          "caption": "Hatchet"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_BATTLEAXE.png",
          "caption": "Battle Axe"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_STONE_HATCHET.png",
          "caption": "Stone Hatchet"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_BAT.png",
          "caption": "Baseball Bat"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_GOLFCLUB.png",
          "caption": "Golf Club"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_CROWBAR.png",
          "caption": "Crowbar"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_HAMMER.png",
          "caption": "Hammer"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_NIGHTSTICK.png",
          "caption": "Nightstick"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_WRENCH.png",
          "caption": "Pipe Wrench"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_POOLCUE.png",
          "caption": "Pool Cue"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_FLASHLIGHT.png",
          "caption": "Flashlight"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_BOTTLE.png",
          "caption": "Bottle"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_KNUCKLE.png",
          "caption": "Knuckle Duster"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_CANDYCANE.png",
          "caption": "Candy Cane"
        },
        {
          "src": "https://docs.fivem.net/weapons/WEAPON_STUNROD.png",
          "caption": "The Shocker"
        }
      ]
    }
  ],
};
