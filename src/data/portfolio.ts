export type ZoneId = 'hub' | 'projects' | 'about' | 'contact';

export type QualityTier = 'high' | 'balanced' | 'low';

export interface ProjectLink {
  label: string;
  url: string;
  kind: 'github' | 'demo' | 'video';
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  tagline: string;
  category: 'Robotics' | 'UAV / ROS' | 'Embedded' | 'Systems & ML' | 'Applied ML';
  isHero?: boolean;
  problem: string;
  role: string;
  stack: string[];
  results: string[];
  links: ProjectLink[];
  /** 3D position in the Mission Bay */
  position: [number, number, number];
  /** Camera position when focused on this station */
  cameraPos: [number, number, number];
  /** OrbitControls target when focused on this station */
  targetPos: [number, number, number];
}

export const PROFILE = {
  name: 'Rishabh Rana',
  handle: '@RishabhRana37',
  tagline: 'Robotics, Autonomous UAVs & Edge-AI Systems Engineer',
  subline: 'Building real-world autonomous hardware, ROS2 autonomy stacks, and applied ML.',
  bio: 'Computer Science & Robotics builder shipping end-to-end systems—from 6-wheel Mars rovers and ROS-powered UAVs with Team VimaanX to embedded PID hardware and disaster-intelligence ML platforms.',
  lookingFor: [
    'Robotics & Autonomy Engineering Internships',
    'Edge-AI / Embedded Systems Research (IIT & Industry Labs)',
    'Full-Stack + ML Systems Engineering Roles',
  ],
  roles: ['Autonomy & ROS2 Engineer', 'Embedded & Firmware Builder', 'Applied-ML Systems Dev'],
  skills: [
    { group: 'Robotics & Autonomy', items: ['ROS2', 'Nav2 / SLAM', 'MoveIt', 'Gazebo', 'PX4 / ArduPilot', 'Kinematics'] },
    { group: 'Edge AI & Vision', items: ['PyTorch', 'OpenCV', 'TensorRT / ONNX', 'YOLOv8', 'Sensor Fusion', 'Depth Stereo'] },
    { group: 'Embedded & Hardware', items: ['C / C++', 'ESP32 / STM32', 'PID Control', 'I2C / SPI / CAN', 'PCB Prototyping', 'LiDAR / IMU'] },
    { group: 'Systems & Web', items: ['TypeScript', 'React / Next.js', 'Python / FastAPI', 'Three.js / WebGL', 'Docker', 'Linux'] },
  ],
  links: {
    github: 'https://github.com/RishabhRana37',
    linkedin: 'https://www.linkedin.com/in/rishabh-rana-37',
    email: 'mailto:rishabh.rana@example.com',
    emailDisplay: 'rishabh.rana@example.com',
    resumeUrl: '/Rishabh_Rana_Resume.pdf',
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'urc-rover',
    code: 'STN-01 // HERO',
    title: 'URC 2027 Autonomous Rover',
    tagline: '6-wheel rocker-bogie Mars rover built for autonomous desert navigation with Team VimaanX.',
    category: 'Robotics',
    isHero: true,
    problem:
      'University Rover Challenge missions require navigating GPS-denied rocky terrain, detecting ArUco/visual markers, and operating a multi-DOF robotic arm reliably under dust and latency constraints.',
    role: 'Autonomy & Systems Lead — architected the ROS2 navigation stack, sensor fusion (stereo depth + IMU + GPS), and state-machine mission controller.',
    stack: ['ROS2', 'Nav2', 'Stereo Vision', 'Python / C++', 'CAN Bus', 'Jetson Orin'],
    results: [
      'Sub-meter autonomous waypoint accuracy across simulated Martian boulder fields',
      'Integrated 6-DOF manipulator kinematics with real-time telemetry HUD',
      '20 Hz onboard obstacle-avoidance pipeline running on edge GPU',
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/RishabhRana37', kind: 'github' },
      { label: 'System Architecture', url: 'https://github.com/RishabhRana37', kind: 'demo' },
    ],
    position: [0, 0, 0],
    cameraPos: [3.6, 2.1, 4.2],
    targetPos: [0, 0.75, 0],
  },
  {
    id: 'vimaanx-uav',
    code: 'STN-02 // UAV',
    title: 'VimaanX Autonomous UAV',
    tagline: 'ROS-driven quadcopter platform with onboard perception, offboard flight control, and mission telemetry.',
    category: 'UAV / ROS',
    problem:
      'Aerial scouting and payload delivery demand stable offboard trajectory tracking, GPS-assisted or optical-flow hover, and fail-safe ground-station links.',
    role: 'Flight Stack & Perception Developer — built the ROS companion-computer bridge to PX4, automated mission waypoints, and live video/telemetry downlinks.',
    stack: ['ROS2', 'PX4 / MAVROS', 'OpenCV', 'C++', 'Gazebo SITL', 'Jetson Nano'],
    results: [
      'Validated autonomous takeoff, grid-survey, and precision landing in SITL & field tests',
      '< 40 ms end-to-end MAVLink telemetry & command loop latency',
      'Modular payload bay supporting downward vision & LiDAR rangefinder',
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/RishabhRana37', kind: 'github' },
      { label: 'Flight Logs', url: 'https://github.com/RishabhRana37', kind: 'video' },
    ],
    position: [-5.2, 0, -2.4],
    cameraPos: [-2.6, 2.3, 0.8],
    targetPos: [-5.2, 1.35, -2.4],
  },
  {
    id: 'pid-line-follower',
    code: 'STN-03 // FIRMWARE',
    title: 'High-Speed PID Line Follower',
    tagline: 'Custom-tuned embedded robot executing tight-radius high-speed track navigation via closed-loop PID.',
    category: 'Embedded',
    problem:
      'Standard bang-bang line followers oscillate and overshoot sharp 90-degree turns or intersections at competition speeds.',
    role: 'Solo Hardware & Firmware Engineer — designed motor-driver wiring, calibrated the 8-channel IR array, and tuned the real-time PID control loop.',
    stack: ['C++', 'ESP32 / Arduino', 'PID Control', '8-Ch IR Array', 'PWM Motor Control'],
    results: [
      '1 kHz sensor-sampling & PID update loop with zero-overshoot cornering',
      'Dynamic speed profiling: full throttle on straights, damped braking into hairpins',
      'Custom hardware chassis with low center-of-gravity battery mounting',
    ],
    links: [
      { label: 'Firmware Repo', url: 'https://github.com/RishabhRana37', kind: 'github' },
    ],
    position: [5.2, 0, -2.2],
    cameraPos: [2.8, 1.9, 1.0],
    targetPos: [5.2, 0.5, -2.2],
  },
  {
    id: 'chakravyuh-sih',
    code: 'STN-04 // SIH',
    title: 'Chakravyuh — Cyclone Intelligence',
    tagline: 'Smart India Hackathon cyclone-tracking, trajectory forecasting, and emergency-response platform.',
    category: 'Systems & ML',
    problem:
      'Disaster-response teams lack unified real-time tools combining satellite cyclone track predictions with district-level impact & evacuation routing.',
    role: 'ML & Systems Architect — built the trajectory/intensity inference pipeline, geospatial risk API, and live command dashboard.',
    stack: ['Python', 'PyTorch', 'FastAPI', 'React', 'Geospatial GIS', 'WebSockets'],
    results: [
      'Real-time multi-parameter cyclone cone visualization & coastal risk scoring',
      'Automated alert dispatch pipeline for high-risk coastal sectors',
      'Built & pitched for Smart India Hackathon (SIH) under rapid-iteration constraints',
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/RishabhRana37', kind: 'github' },
      { label: 'Live Platform', url: 'https://github.com/RishabhRana37', kind: 'demo' },
    ],
    position: [-4.4, 0, 3.8],
    cameraPos: [-2.0, 2.0, 6.6],
    targetPos: [-4.4, 1.1, 3.8],
  },
  {
    id: 'applied-ml-suite',
    code: 'STN-05 // EDGE-ML',
    title: 'GoldenHour / CardioTwin / StormLens',
    tagline: 'Applied-ML hackathon builds spanning emergency triage, cardiac digital twins, and severe-weather vision.',
    category: 'Applied ML',
    problem:
      'High-stakes domains—trauma response (GoldenHour), cardiac monitoring (CardioTwin), and storm damage assessment (StormLens)—need fast, interpretable ML interfaces.',
    role: 'Full-Stack ML Developer — trained lightweight inference models and shipped responsive, real-time diagnostic web UIs under 24–36 hour hackathon clocks.',
    stack: ['TypeScript', 'React', 'PyTorch', 'ONNX / FastAPI', 'Computer Vision', 'Time-Series ML'],
    results: [
      '3 end-to-end applied-ML products shipped from raw dataset to interactive demo',
      'Sub-200 ms inference-to-UI feedback loop for live triage & telemetry streams',
      'Demonstrates rapid product execution across healthcare and climate-tech',
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/RishabhRana37', kind: 'github' },
      { label: 'Demos', url: 'https://github.com/RishabhRana37', kind: 'demo' },
    ],
    position: [4.4, 0, 3.8],
    cameraPos: [2.0, 2.0, 6.6],
    targetPos: [4.4, 1.1, 3.8],
  },
];

export const BAY_OVERVIEW_CAMERA = {
  position: [0, 5.4, 11.5] as [number, number, number],
  target: [0, 0.8, 0.4] as [number, number, number],
};

export const INTRO_START_CAMERA = {
  position: [1.4, 1.2, 2.1] as [number, number, number],
  target: [0, 0.85, 0] as [number, number, number],
};
