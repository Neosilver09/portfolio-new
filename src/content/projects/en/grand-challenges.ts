import type { Project } from "../../types";

/* grand-challenges, English. Legend of the `// src:` comments: see ../../en.ts. */
export const grandChallenges: Project = {
  slug: "grand-challenges",
  title: "ASDL Grand Challenges: deciding with late information, and navigating without GPS",
  subtitle:
    "Two research projects in teams of five at Georgia Tech: wildfire response and a GPS-free boat, both studied in simulation", // src: R-NV, R-TT
  kicker: "Team research · Georgia Tech ASDL",
  tagline:
    "Wildfire commanders decide where to send resources from a picture that is late and partial, and an autonomous boat has to keep working when GPS is gone. In simulation, our team tested whether drones watching a fire help the response, and I led the camera-based position estimate for the boat.", // src: R-NV, R-TT; EAB p.20, s.21, s.50
  size: "medium",
  steps: [
    "Drones watching the fire…",
    "Choosing where to send resources…",
    "11–26% less burned area (preliminary)",
  ], // src: EAB p.50 (computed from the chart)
  cover: { kind: "media", media: { id: "gc-waarden-1" } },
  cardMetrics: [
    {
      value: "11–26%", // src: EAB p.50 (chart read: 11.5%, 25.6%, 17.6%)
      label: "Less burned area with 6 drones than with 0, depending on response time (preliminary, one simulated fire)",
    },
    {
      value: "2,592", // src: R-NV, R-TT; EAB p.43-44 (162 × 16)
      label: "Simulation runs in the wildfire experiment",
    },
  ],
  meta: {
    role: "Wildfire: co-led the team, extended COLOSSUS with UAV observation, presented slides 39–57 to the ASDL External Advisory Board and explained the reasoning behind our engineering decisions. Navigation: led the ORB-SLAM module.", // src: R-NV, R-TT; EAB p.1, p.39-57; owner-3
    period: "2026", // src: R-TT
    team: "5 people per project. Advisors: Prof. Dimitri Mavris, Dr. Michael Balchanos", // src: R-TT
    stack: ["Python", "COLOSSUS", "ROS2", "Gazebo", "ORB-SLAM", "LiDAR and cameras"], // src: R-NV, R-TT
  },
  abstract:
    "Two problems that share one difficulty: acting well when an important piece of information is late, partial or missing. Wildfire commanders send limited resources while the fire keeps spreading, and our team of five asked in simulation whether drone observation helps. A boat has to find its position without GPS, and I led the camera-based part of that work.", // src: EAB p.20, s.21, s.22; R-NV, R-TT; owner-2
  summary: {
    problem:
      "Deciding where to send limited resources while the situation changes and the picture is late and partial, with wildfire as the application. And keeping a vehicle autonomous when GPS is jammed or absent.", // src: EAB p.20, s.21; owner-2
    built:
      "A wildfire simulation extended with drone observation and a resource-assignment logic under uncertainty, tested in a 2,592-run experiment, and a camera-based position estimate fused with LiDAR in a navigation stack for a boat.", // src: R-NV, R-TT; EAB p.43-44
    result:
      "In the wildfire simulation, six drones gave between about **11% and 26%** less burned area than none, depending on response time. These are preliminary results on one reference fire. The navigation work was validated in simulation only, with no accuracy figures.", // src: EAB p.41, s.49, s.50 (computed from the chart); R-NV, R-TT
    outlook:
      "The decision logic could serve other emergency response, and the GPS-free navigation could serve indoor robots or drones in jammed areas. Neither has been tested.", // src: brief (perspective)
  },
  keyMetrics: [
    {
      value: "2,592", // src: EAB p.43-44 (162 alternatives × 16 wind configurations)
      label: "Simulation runs in the wildfire experiment",
      source: "162 alternatives × 16 wind configurations", // src: EAB p.43-44
    },
    {
      value: "11–26%", // src: EAB p.50 (chart: 11.5%, 25.6%, 17.6%); AE-final s.5 (26%)
      label: "Less mean burned area with 6 drones than with 0, depending on response time",
      source: "Small, big and medium response time give about 11%, 18% and 26%. Preliminary, one reference fire", // src: EAB p.50, s.41, s.49
    },
    {
      value: "868.56 ha", // src: EAB p.41
      label: "Real fire reproduced in the simulation",
      source: "Perdiguera, Spain, July 2019", // src: EAB p.41
    },
  ],
  heroMedia: { id: "gc-waarden-1" },
  parts: [
    {
      title: "The problem",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "The first problem is the one wildfire commanders face: deciding where to send limited resources while the fire keeps changing. Satellites update slowly, aircraft see a narrow area in risky conditions, and ground units are slow and exposed, so commanders act on a picture that lags the fire. It is like sending ambulances after a flood from a map that shows where the water was an hour ago. The stakes are large, since the 2018 US wildfires caused an estimated $148.5 billion in damage, and tactics cannot be tested on real fires, so simulation is the practical way to compare them.", // src: EAB p.6, s.20, s.21, s.22
            "The second problem is a vehicle that must keep working when GPS is jammed, blocked or absent, for example a boat in contested waters. Estimating motion from wheel or inertial data alone drifts over time, so a second source is needed. Picture crossing a dark building with a flashlight: you count your steps and correct yourself when you recognize a landmark. A camera does the same for a vehicle.", // src: R-NV, R-TT (case); general reasoning
          ],
        },
      ],
    },
    {
      title: "The approach",
      blocks: [
        {
          type: "list",
          items: [
            "Wildfire: build a simulation in which drones can observe the fire, so we can measure what a better picture is worth against sending more assets.", // src: EAB p.22
            "We used COLOSSUS, an agent-based toolkit, as the best compromise between realism, agent flexibility, ease of implementation and dynamic simulation, with a fire model that spreads cell to cell under wind and terrain.", // src: EAB p.33, s.34, s.35
            "A full experiment crossing every team composition with varied wind, so that each factor's effect can be measured.", // src: EAB p.42-44
            "Navigation: estimate the boat's motion from camera images (visual odometry) and combine it with laser range data (LiDAR). The design intent is that each sensor covers the weakness of the other.", // src: R-TT; general reasoning (design intent)
          ],
        },
      ],
    },
    {
      title: "Who did what",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "Both projects were team projects of five people, with ASDL advisors. The experiment design and the results below belong to the whole team.", // src: R-NV, R-TT
          ],
        },
        {
          type: "list",
          items: [
            "Wildfire: I co-led the team, added drone observation to COLOSSUS, wrote the logic that assigns resources under uncertainty, and was one of the two presenters to ASDL's External Advisory Board.", // src: R-NV, R-TT
            "At the 34th review of the Board in May 2026, I presented slides 39 to 57 to senior industry leaders: the demonstration, the experiment design, the case study, the results and the future work. I also explained the reasoning behind the team's engineering decisions.", // src: EAB p.1, p.39-57; owner-3
            "Navigation: I led the ORB-SLAM module and integrated the LiDAR and camera perception and the sensor fusion.", // src: R-NV, R-TT
          ],
        },
      ],
    },
    {
      title: "What we built",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "For the wildfire, the sponsor SAAB asked us to build and simulate a framework for detecting fires and deploying firefighting assets. The reference case is the Perdiguera fire in Spain in July 2019 (three days, 868.56 hectares). The experiment crosses 2 observation tactics with 81 team configurations (3 sizes for each of 4 asset types: helicopters, amphibious aircraft, fire squads, bulldozers), giving 162 alternatives, each under 16 wind configurations (4 speeds × 4 directions): **162 × 16 = 2,592 runs**. Each run records burned area, cost, mission time and CO₂ emissions, and a dashboard ranks teams so a planner can weigh burned area against cost.", // src: EAB p.3, s.40-44, s.47, s.56
          ],
        },
        {
          type: "chart",
          id: "gc-doe",
          caption:
            "2 tactics × 81 team configurations × 16 wind configurations = 2,592 runs.", // src: EAB p.43-44
        },
        {
          type: "text",
          paragraphs: [
            "For navigation, the sponsor ONR asked for an autonomous boat that navigates without GPS. The stack runs on ROS2 and is tested in the Gazebo simulator. The ORB-SLAM module estimates the boat's motion from camera images, and LiDAR and camera perception and sensor fusion complete the state estimate that navigation uses.", // src: R-NV, R-TT
          ],
        },
        {
          type: "diagram",
          id: "gc-onr-pipeline",
          caption:
            "ORB-SLAM gives a state estimate from the camera, which feeds ROS2 navigation in Gazebo.",
        },
      ],
    },
    {
      title: "Testing it",
      blocks: [
        {
          type: "list",
          items: [
            "Drone observation **improves suppression overall**. Six drones gave a mean burned area between about 11% and 26% lower than none, depending on response time (about 11% for the small response time, 26% for the medium one and 18% for the big one). These are preliminary results on one reference fire. Operating cost also drops.", // src: EAB p.41, s.49, s.50, s.51; AE-final s.5 (26%)
            "The asset mix has a **strong effect on burned area**, so choosing it well reduces damage.", // src: EAB p.54
            "The two observation tactics gave similar burned area across wind direction, speed and fire size.", // src: EAB p.52
            "The best team is not always the right one, because it can cost too much.", // src: EAB p.56
            "Navigation: validated in Gazebo simulation and presented to the same advisory board. No source gives a drift or trajectory error, so I give no figure.", // src: R-NV, R-TT
          ],
        },
      ],
    },
    {
      title: "Where it stands",
      blocks: [
        {
          type: "scope",
          built: [
            "A wildfire simulation with drone observation and resource assignment under uncertainty.", // src: R-NV, R-TT
            "The 2,592-run experiment and a team-ranking dashboard.", // src: EAB p.43-44, s.56
            "A ROS2 navigation stack with an ORB-SLAM module, LiDAR and camera perception and sensor fusion.", // src: R-NV, R-TT
          ],
          shown: [
            "In simulation, six drones gave about 11% to 26% less burned area depending on response time, on one reference fire.", // src: EAB p.41, s.50
            "The asset mix strongly affects burned area.", // src: EAB p.54
            "Navigation works in the Gazebo simulator.", // src: R-NV, R-TT
          ],
          next: [
            "Battery limits for the drones, more tactics, night operations, other terrain, other assets and fires with several ignition points.", // src: EAB p.57
            "Tests on real fires or in the field.",
            "The AIAA SciTech paper on the wildfire work, in preparation.", // src: owner-3
            "Quantitative navigation results and tests outside simulation.", // src: R-NV, R-TT
          ],
        },
        {
          type: "list",
          items: [
            "The wildfire results were presented as preliminary, on one reference fire. Only two observation tactics were tested, with similar results, so which is best stays open.", // src: EAB p.41, s.49, s.52
                        "Some suppression agents stopped making progress for reasons we could not see in the code, which became my AE 8900 project.", // src: AE-final s.5, s.6
            "I am preparing an AIAA SciTech paper based on the wildfire work. It is in preparation and has not been published or accepted.", // src: owner-3
            "The navigation work was validated in simulation only.", // src: R-NV, R-TT
          ],
        },
        {
          type: "text",
          paragraphs: [
            "As perspectives, the decision logic could apply to other emergency response, such as floods, search and rescue or dispatch, and GPS-free navigation could serve indoor robots, drones in jammed areas or underwater vehicles. None of these has been tested.", // src: brief (perspective)
          ],
        },
      ],
    },
  ],
  gallery: [{ id: "gc-waarden-2" }, { id: "gc-waarden-3" }, { id: "gc-waarden-4" }],
  links: [],
  seo: {
    title: "ASDL Grand Challenges: wildfire response and navigation without GPS | Anishan Sebanathan",
    description:
      "Wildfire commanders decide with a late, partial picture: a 2,592-run simulation of drone observation. Plus a camera-based position estimate for a boat without GPS.", // src: R-NV, R-TT; EAB p.43-44
  },
};
