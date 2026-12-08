import { BoardTile, CareerCard, DreamCard, PassengerId } from './types';

export const PASSENGER_INFO: Record<
  PassengerId,
  { name: string; subtitle: string; seatLabel: string }
> = {
  alphaPhi: {
    name: 'Alpha Phi Sisters',
    subtitle: 'Freshman Year Crew',
    seatLabel: 'Back Left',
  },
  beau: {
    name: 'Beau the Cat',
    subtitle: 'Sophomore Study Buddy',
    seatLabel: 'Front Passenger',
  },
  dad: {
    name: 'Dad',
    subtitle: 'Kenworth Carpool Buddy',
    seatLabel: 'Back Right',
  },
};

export const CAREER_CARDS: CareerCard[] = [
  {
    id: 'med-device-sales',
    title: 'Medical Device Sales Rep',
    isTargetGoal: true,
    salaryLabel: '$55k Base + High Commission',
    graduationBonus: 18000,
    schoolingNote: 'No extra schooling required — launch right after undergrad',
    immediateDelta: { fulfillment: 25 },
    description:
      'Combine your engineering-family problem solving, physiology fluency, and people skills in the operating room and clinic—with uncapped commission upside.',
  },
  {
    id: 'physical-therapist',
    title: 'Physical Therapist',
    isTargetGoal: false,
    salaryLabel: '$95k Salary',
    graduationBonus: 12000,
    schoolingNote: 'Requires 3 more years of grad school (-$40k student debt)',
    immediateDelta: { netWorth: -40000, resilience: 10 },
    description:
      'Rewarding hands-on patient rehabilitation, though three additional years of doctoral study add $40,000 in student debt before earning.',
  },
  {
    id: 'med-device-engineer',
    title: 'Medical Device Engineer',
    isTargetGoal: false,
    salaryLabel: '$90k Salary',
    graduationBonus: 12000,
    schoolingNote: 'Requires additional engineering schooling (-$30k student debt)',
    immediateDelta: { netWorth: -30000, resilience: 10 },
    description:
      'Deep R&D and hardware prototyping work, requiring extra graduate engineering coursework and $30,000 in student loans.',
  },
];

export const DREAM_CARDS: DreamCard[] = [
  {
    id: 'marathon',
    title: 'Run a Marathon',
    delta: { resilience: 20 },
    description:
      'Cross the 26.2-mile finish line at sunrise, proving your stamina and grit can carry you through anything.',
  },
  {
    id: 'real-estate',
    title: 'Invest in Real Estate',
    delta: { netWorth: 10000 },
    description:
      'Put your early farmland wisdom and Roth IRA discipline to work by acquiring your first income-producing property.',
  },
  {
    id: 'horse',
    title: 'Get a Horse',
    delta: { fulfillment: 25 },
    description:
      'Spend weekend mornings riding desert and foothill trails with your dream horse—pure joy outside of work.',
  },
  {
    id: 'german',
    title: 'Learn to Speak German',
    delta: { fulfillment: 15 },
    description:
      'Master conversational German for international travel and global med-tech conferences.',
  },
];

export const BOARD_TILES: BoardTile[] = [
  // ================= ZONE 1: SEATTLE, WA (Steps 1 - 6) =================
  {
    id: 't0',
    stepNumber: 1,
    zone: 'seattle',
    category: 'start',
    shortTitle: 'Seattle, WA',
    fullTitle: 'Start: Seattle, WA',
    subtitle: 'Pacific Northwest Roots',
    description:
      'Raised in a family of engineers under misty Seattle skies, you developed a sharp, problem-solving worldview and a love for building solutions.',
    x: 88,
    y: 98,
  },
  {
    id: 't1',
    stepNumber: 2,
    zone: 'seattle',
    category: 'action',
    shortTitle: 'Problem Solve',
    fullTitle: 'Action Card: Problem-Solving',
    subtitle: 'Seattle Rainy Weekend',
    description: 'Put your engineering-family upbringing to the test.',
    x: 258,
    y: 92,
    actionCard: {
      trait: 'Problem-Solving',
      prompt:
        'An atmospheric river floods the backyard cedar patio before your high school team dinner. How do you handle it?',
      choices: [
        {
          id: 'A',
          label: 'Sketch a French-drain diversion channel & rig PVC piping',
          outcomeText:
            'Your improvised drainage rig clears the patio in 30 minutes—true engineer DNA!',
          delta: { netWorth: 500, resilience: 10 },
        },
        {
          id: 'B',
          label: 'Pivot fast and host an indoor cozy potluck with teammates',
          outcomeText:
            'Everyone stays dry, laughs all night, and team chemistry soars.',
          delta: { fulfillment: 15 },
        },
      ],
    },
  },
  {
    id: 't2',
    stepNumber: 3,
    zone: 'seattle',
    category: 'strength',
    shortTitle: 'Team Leader',
    fullTitle: 'Personal Strength: Team Leader',
    subtitle: 'Court & Campus Spirit',
    description:
      'Rallied the group to win! Your energy keeps everyone locked in when the match is on the line.',
    x: 428,
    y: 100,
    delta: { fulfillment: 15 },
  },
  {
    id: 't3',
    stepNumber: 4,
    zone: 'seattle',
    category: 'weakness',
    shortTitle: 'Too Solo',
    fullTitle: 'Personal Weakness: Too Independent',
    subtitle: 'Learning Curve',
    description:
      'Struggled to ask for help when overwhelmed juggling senior coursework and captain duties.',
    x: 598,
    y: 92,
    delta: { resilience: -10 },
  },
  {
    id: 't4',
    stepNumber: 5,
    zone: 'seattle',
    category: 'stop',
    shortTitle: "HS Grad '23",
    fullTitle: 'Spring 2023: Graduated High School!',
    subtitle: 'Mandatory Milestone Stop',
    description:
      'Graduated High School as Volleyball Team Captain & Leadership Program Chair! Ready to trade Seattle rain for desert sun.',
    x: 768,
    y: 100,
    stopBehavior: 'hs-grad',
    delta: { resilience: 10, fulfillment: 10 },
  },
  {
    id: 't5',
    stepNumber: 6,
    zone: 'seattle',
    category: 'strength',
    shortTitle: 'Initiative',
    fullTitle: 'Personal Strength: Take Initiative',
    subtitle: 'Packing for Arizona',
    description:
      'Spotted an opportunity before anyone else and lined up summer work & campus prep early!',
    x: 938,
    y: 94,
    delta: { netWorth: 1000 },
    advanceSpaces: 1,
  },

  // ================= ZONE 2: TUCSON, AZ / UNIVERSITY OF ARIZONA =================
  {
    id: 't6',
    stepNumber: 7,
    zone: 'tucson',
    category: 'stop',
    shortTitle: 'Tucson UofA',
    fullTitle: 'Fall 2023: Moved to Tucson, AZ!',
    subtitle: 'Mandatory Milestone · University of Arizona',
    description:
      'Arrived under bright Sonoran skies and towering saguaros to attend the University of Arizona. Bear Down!',
    x: 1030,
    y: 226,
    stopBehavior: 'uofa-move',
    delta: { fulfillment: 10 },
  },
  {
    id: 't7',
    stepNumber: 8,
    zone: 'tucson',
    category: 'memory',
    shortTitle: 'Alpha Phi',
    fullTitle: 'Core Memory: Joined Alpha Phi',
    subtitle: 'Freshman Year · Passenger Unlocked',
    description:
      'Joined Alpha Phi Freshman year and met my best friends! Your sisterhood crew hops into the Mini Cooper.',
    x: 882,
    y: 238,
    delta: { fulfillment: 15 },
    unlocksPassenger: 'alphaPhi',
  },
  {
    id: 't8',
    stepNumber: 9,
    zone: 'tucson',
    category: 'action',
    shortTitle: 'Loyalty',
    fullTitle: 'Action Card: Loyalty',
    subtitle: 'Freshman Semester Dilemma',
    description: 'Showing up for the people who matter most.',
    x: 732,
    y: 230,
    actionCard: {
      trait: 'Loyalty',
      prompt:
        'Your Alpha Phi best friend gets stranded across Tucson with a flat tire right before your morning study review.',
      choices: [
        {
          id: 'A',
          label: 'Drive out immediately to rescue her and share your notes',
          outcomeText:
            'You turn a stressful morning into a core memory—she aces her quiz too!',
          delta: { fulfillment: 15, resilience: 5 },
        },
        {
          id: 'B',
          label: 'Send a rideshare and surprise her with iced coffee after class',
          outcomeText:
            'Thoughtful and steady—you make your review and still show up for her.',
          delta: { netWorth: -100, fulfillment: 10 },
        },
      ],
    },
  },
  {
    id: 't9',
    stepNumber: 10,
    zone: 'tucson',
    category: 'memory',
    shortTitle: 'Retake Class',
    fullTitle: 'Core Memory: Partied Too Hard Freshman Year',
    subtitle: 'Freshman Reality Check',
    description:
      'Had to retake classes after going a little too hard Freshman year—paid the tuition hit, locked in, and bounced back stronger.',
    x: 582,
    y: 238,
    delta: { netWorth: -500, resilience: 10 },
  },
  {
    id: 't10',
    stepNumber: 11,
    zone: 'tucson',
    category: 'memory',
    shortTitle: 'Beau the Cat',
    fullTitle: 'Core Memory: Adopted Beau the Cat!',
    subtitle: 'Sophomore Year · Passenger Unlocked',
    description:
      'Adopted Beau the cat Sophomore year! Purring co-pilot and the best study companion in Tucson.',
    x: 432,
    y: 230,
    delta: { fulfillment: 20 },
    unlocksPassenger: 'beau',
  },
  {
    id: 't11',
    stepNumber: 12,
    zone: 'tucson',
    category: 'memory',
    shortTitle: 'Mini Cooper!',
    fullTitle: 'Core Memory: Bought My First Car — A Mini Cooper!',
    subtitle: 'Sophomore Year Milestone',
    description:
      'Signed the keys for your very own Mini Cooper! Nimble, iconic, and ready for every desert road ahead.',
    x: 282,
    y: 238,
    delta: { netWorth: -2000, fulfillment: 15 },
    marksMiniCooperBought: true,
  },
  {
    id: 't12',
    stepNumber: 13,
    zone: 'tucson',
    category: 'weakness',
    shortTitle: 'Procrastinate',
    fullTitle: 'Personal Weakness: Procrastination Trap',
    subtitle: 'Late-Night Crunch',
    description:
      'Put off a major task until the last minute. Lose a turn catching up and regrouping!',
    x: 132,
    y: 230,
    delta: { resilience: -10 },
    loseTurn: true,
  },
  {
    id: 't13',
    stepNumber: 14,
    zone: 'tucson',
    category: 'memory',
    shortTitle: 'Farmland',
    fullTitle: 'Core Memory: Grandpa Passed Away — Farmland Inheritance',
    subtitle: 'Sophomore Year',
    description:
      'Grandpa passed away. Honoring his legacy, you inherited farmland and learned how to invest and steward it wisely.',
    x: 92,
    y: 356,
    delta: { resilience: 15, netWorth: 5000 },
  },
  {
    id: 't14',
    stepNumber: 15,
    zone: 'tucson',
    category: 'stop',
    shortTitle: 'Crossroads',
    fullTitle: 'Major Crossroads: Fork in the Road',
    subtitle: 'Mandatory Milestone · Choose Your Major',
    description:
      'Decide your U of A academic path: stay in Biomedical Engineering (extra school & stress) or switch to Physiology (direct-to-workforce path).',
    x: 240,
    y: 396,
    stopBehavior: 'major-crossroads',
  },

  // ---- FORK BRANCH A: PHYSIOLOGY (Steps 16-18, Upper Lane) ----
  {
    id: 't15a',
    stepNumber: 16,
    zone: 'tucson',
    branch: 'physiology',
    category: 'strength',
    shortTitle: 'Curiosity',
    fullTitle: 'Personal Strength: Curious Mindset',
    subtitle: 'Physiology Lab Discovery',
    description:
      'Asked the right questions in Physiology lab and connected human anatomy directly to real-world patient outcomes.',
    x: 395,
    y: 342,
    delta: { resilience: 10 },
  },
  {
    id: 't16a',
    stepNumber: 17,
    zone: 'tucson',
    branch: 'physiology',
    category: 'action',
    shortTitle: 'Empathy',
    fullTitle: 'Action Card: Empathy',
    subtitle: 'Tucson Clinic Volunteering',
    description: 'Connecting human science with real human care.',
    x: 545,
    y: 342,
    actionCard: {
      trait: 'Empathy',
      prompt:
        'A nervous patient at the campus health clinic looks overwhelmed by their recovery instructions.',
      choices: [
        {
          id: 'A',
          label: 'Sit beside them and translate the physiology warmly in plain terms',
          outcomeText:
            'Their shoulders drop with relief—your blend of science and empathy shines.',
          delta: { fulfillment: 15, resilience: 5 },
        },
        {
          id: 'B',
          label: 'Build a clean color-coded daily checklist for them to take home',
          outcomeText:
            'Organized care that gives them confidence all week long.',
          delta: { fulfillment: 10, resilience: 10 },
        },
      ],
    },
  },
  {
    id: 't17a',
    stepNumber: 18,
    zone: 'tucson',
    branch: 'physiology',
    category: 'strength',
    shortTitle: 'Organized',
    fullTitle: 'Personal Strength: Hyper-Organized',
    subtitle: 'Physiology Honors',
    description:
      'Planned ahead and crushed a major anatomy capstone deadline—leaving time to explore industry internships!',
    x: 695,
    y: 342,
    delta: { netWorth: 500, fulfillment: 10 },
  },

  // ---- FORK BRANCH B: BIOMEDICAL ENGINEERING (Steps 16-18, Lower Lane) ----
  {
    id: 't15b',
    stepNumber: 16,
    zone: 'tucson',
    branch: 'bme',
    category: 'weakness',
    shortTitle: 'Delegate',
    fullTitle: 'Personal Weakness: Struggle to Delegate',
    subtitle: 'Biomedical Engineering Crunch',
    description:
      'Tried to do the entire BME lab project alone—exhausting late nights drain your energy.',
    x: 395,
    y: 452,
    delta: { fulfillment: -15 },
  },
  {
    id: 't16b',
    stepNumber: 17,
    zone: 'tucson',
    branch: 'bme',
    category: 'action',
    shortTitle: 'Independence',
    fullTitle: 'Action Card: Independence',
    subtitle: 'Midnight Prototype Demo',
    description: 'Balancing self-reliance with knowing when to collaborate.',
    x: 545,
    y: 452,
    actionCard: {
      trait: 'Independence',
      prompt:
        'Your BME biomechanics sensor fails calibration at 11 PM before the morning demo. What do you do?',
      choices: [
        {
          id: 'A',
          label: 'Call your lab partner to split debugging and finish by 1 AM',
          outcomeText:
            'Trusting your team pays off—calibrated and well-rested for the demo!',
          delta: { resilience: 10, fulfillment: 10 },
        },
        {
          id: 'B',
          label: 'Pull a solo all-nighter re-soldering the board yourself',
          outcomeText:
            'It works at dawn, proving your grit, though the solo stress takes a toll.',
          delta: { resilience: 15, fulfillment: -10 },
        },
      ],
    },
  },
  {
    id: 't17b',
    stepNumber: 18,
    zone: 'tucson',
    branch: 'bme',
    category: 'strength',
    shortTitle: 'Curiosity',
    fullTitle: 'Personal Strength: Curious Mindset',
    subtitle: 'Faculty Design Review',
    description:
      'Asked the right technical questions during your BME design review and earned top marks for rigor.',
    x: 695,
    y: 452,
    delta: { resilience: 10 },
  },

  // ---- MERGE BACK TO MAIN PATH (Steps 19 - 29) ----
  {
    id: 't18',
    stepNumber: 19,
    zone: 'tucson',
    category: 'memory',
    shortTitle: 'Roth IRA',
    fullTitle: 'Core Memory: Opened a Roth IRA Early',
    subtitle: 'Junior Year Wealth Move',
    description:
      'Opened a Roth IRA early in Junior year—compounding your future financial freedom starting right now.',
    x: 855,
    y: 396,
    delta: { netWorth: 2500 },
  },
  {
    id: 't19',
    stepNumber: 20,
    zone: 'tucson',
    category: 'memory',
    shortTitle: 'Concussion',
    fullTitle: 'Core Memory: Concussion Recovery',
    subtitle: 'Junior Year (2nd Semester)',
    description:
      'Suffered a concussion that severely impacted schoolwork. Pushing through recovery demanded immense patience and resilience.',
    x: 1018,
    y: 452,
    delta: { fulfillment: -10, resilience: 25 },
  },
  {
    id: 't20',
    stepNumber: 21,
    zone: 'tucson',
    category: 'strength',
    shortTitle: 'Deep Empathy',
    fullTitle: 'Personal Strength: Deeply Empathetic',
    subtitle: 'Tucson Community',
    description:
      'Connected deeply with someone who needed support during a tough semester—turning hardship into compassion.',
    x: 965,
    y: 564,
    delta: { fulfillment: 15 },
  },
  {
    id: 't21',
    stepNumber: 22,
    zone: 'tucson',
    category: 'memory',
    shortTitle: 'Mom’s Fight',
    fullTitle: 'Core Memory: Supporting Mom Through Breast Cancer',
    subtitle: 'Junior Year · Family Strength',
    description:
      'Mom was diagnosed with breast cancer. You showed up fiercely for your family through every step of the fight—transforming your perspective forever.',
    x: 795,
    y: 556,
    delta: { resilience: 30, fulfillment: 15 },
  },
  {
    id: 't22',
    stepNumber: 23,
    zone: 'tucson',
    category: 'memory',
    shortTitle: 'Kenworth',
    fullTitle: 'Core Memory: Marketing Intern at Kenworth!',
    subtitle: 'Summer After Junior Year · Passenger Unlocked',
    description:
      'Landed a Marketing Internship at Kenworth! Carpooled with Dad every single day and grew closer than ever.',
    x: 625,
    y: 566,
    delta: { netWorth: 3000, fulfillment: 20 },
    unlocksPassenger: 'dad',
  },
  {
    id: 't23',
    stepNumber: 24,
    zone: 'tucson',
    category: 'action',
    shortTitle: 'Persuade',
    fullTitle: 'Action Card: Persuasiveness',
    subtitle: 'Kenworth Executive Presentation',
    description: 'Turning data and human storytelling into influence.',
    x: 455,
    y: 556,
    actionCard: {
      trait: 'Persuasiveness',
      prompt:
        'You are pitching a new customer marketing strategy at Kenworth to skeptical senior managers.',
      choices: [
        {
          id: 'A',
          label: 'Lead with a vivid customer story backed by crisp ROI metrics',
          outcomeText:
            'The room leans in—you realize persuasive storytelling + technical literacy is your superpower!',
          delta: { netWorth: 1000, fulfillment: 15 },
        },
        {
          id: 'B',
          label: 'Walk methodically through every engineering & fleet data table',
          outcomeText:
            'Solid analytical credibility earns respect from the technical directors.',
          delta: { netWorth: 500, resilience: 10 },
        },
      ],
    },
  },
  {
    id: 't24',
    stepNumber: 25,
    zone: 'tucson',
    category: 'weakness',
    shortTitle: 'Delegate',
    fullTitle: 'Personal Weakness: Struggle to Delegate',
    subtitle: 'Senior Capstone',
    description:
      'Tried to do the entire group project alone before reminding yourself that great leaders trust their team.',
    x: 285,
    y: 566,
    delta: { fulfillment: -15 },
  },
  {
    id: 't25',
    stepNumber: 26,
    zone: 'tucson',
    category: 'stop',
    shortTitle: 'Career Stop',
    fullTitle: 'Career Realization: Direct to Workforce!',
    subtitle: 'Mandatory Milestone · Draw a Career Card',
    description:
      'Realized I want to start working right after undergrad instead of pursuing grad school! Draw your Career Card from the deck.',
    x: 115,
    y: 560,
    stopBehavior: 'career-realization',
  },
  {
    id: 't26',
    stepNumber: 27,
    zone: 'horizon',
    category: 'strength',
    shortTitle: 'Organized',
    fullTitle: 'Personal Strength: Hyper-Organized',
    subtitle: 'Interview Season',
    description:
      'Planned ahead, researched hiring managers, and crushed every interview deadline!',
    x: 82,
    y: 722,
    delta: { netWorth: 500, fulfillment: 10 },
  },
  {
    id: 't27',
    stepNumber: 28,
    zone: 'horizon',
    category: 'action',
    shortTitle: 'Independence',
    fullTitle: 'Action Card: Independence',
    subtitle: 'Launching After College',
    description: 'Stepping confidently into adult independence.',
    x: 202,
    y: 730,
    actionCard: {
      trait: 'Independence',
      prompt:
        'You are signing your first post-grad apartment lease while gearing up for your career launch.',
      choices: [
        {
          id: 'A',
          label: 'Negotiate a 14-month lease & automate monthly Roth IRA transfers',
          outcomeText:
            'Smart negotiation saves money while keeping your wealth engine running.',
          delta: { netWorth: 1500, resilience: 10 },
        },
        {
          id: 'B',
          label: 'Choose a sunny spot near trails and friends to recharge after work',
          outcomeText:
            'Home feels like an oasis—perfect balance for high-energy workdays.',
          delta: { fulfillment: 15 },
        },
      ],
    },
  },
  {
    id: 't28',
    stepNumber: 29,
    zone: 'horizon',
    category: 'stop',
    shortTitle: "UofA Grad '27",
    fullTitle: 'Spring 2027: Graduating from the University of Arizona!',
    subtitle: 'Mandatory Milestone · Bear Down!',
    description:
      'Cap, gown, saguaro sunset, and your whole crew cheering! Collect your Commencement & Career Launch bonus as you enter the Future Horizon.',
    x: 322,
    y: 718,
    stopBehavior: 'uofa-grad',
    delta: { resilience: 15, fulfillment: 20 },
  },

  // ================= ZONE 3: FUTURE HORIZON (Steps 30 - 35) =================
  {
    id: 't29',
    stepNumber: 30,
    zone: 'horizon',
    category: 'dream',
    shortTitle: 'Dream I',
    fullTitle: 'Future Horizon: Collect a Dream Card!',
    subtitle: 'Life Desire Milestone',
    description:
      'Your hard work opens new doors. Pick a Dream Card to bring to life!',
    x: 442,
    y: 730,
  },
  {
    id: 't30',
    stepNumber: 31,
    zone: 'horizon',
    category: 'strength',
    shortTitle: 'Initiative',
    fullTitle: 'Personal Strength: Take Initiative',
    subtitle: 'Rising Star',
    description:
      'Spotted an opportunity before anyone else and claimed a thriving new territory!',
    x: 562,
    y: 718,
    delta: { netWorth: 1000 },
    advanceSpaces: 1,
  },
  {
    id: 't31',
    stepNumber: 32,
    zone: 'horizon',
    category: 'dream',
    shortTitle: 'Dream II',
    fullTitle: 'Future Horizon: Collect a Dream Card!',
    subtitle: 'Life Desire Milestone',
    description:
      'Another bold horizon goal is within reach—choose your next Dream!',
    x: 682,
    y: 730,
  },
  {
    id: 't32',
    stepNumber: 33,
    zone: 'horizon',
    category: 'memory',
    shortTitle: 'Compounding',
    fullTitle: 'Horizon Milestone: Farmland & Roth IRA Thrive',
    subtitle: 'Smart Early Decisions Pay Off',
    description:
      'The farmland Grandpa entrusted to you and the Roth IRA you opened Junior year compound alongside your career earnings.',
    x: 802,
    y: 718,
    delta: { netWorth: 4000, fulfillment: 10 },
  },
  {
    id: 't33',
    stepNumber: 34,
    zone: 'horizon',
    category: 'dream',
    shortTitle: 'Dream III',
    fullTitle: 'Future Horizon: Final Dream Stop!',
    subtitle: 'Life Desire Milestone',
    description:
      'Before crossing the finish line, lock in one more unforgettable dream!',
    x: 922,
    y: 728,
  },
  {
    id: 't34',
    stepNumber: 35,
    zone: 'horizon',
    category: 'finish',
    shortTitle: 'Finish Line!',
    fullTitle: 'Finish Line: Your Future Horizon!',
    subtitle: 'Journey Complete',
    description:
      'You steered the Mini Cooper from rainy Seattle through unforgettable years at the University of Arizona and into a bright, thriving Future Horizon!',
    x: 1038,
    y: 718,
  },
];

export const TILE_MAP: Record<string, BoardTile> = Object.fromEntries(
  BOARD_TILES.map((t) => [t.id, t])
);
