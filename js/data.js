/* =========================================================
   Lorena Kim · Portfolio content
   Edit this file to change texts, projects, experience and awards.
   Constellation names (c / cn): chick, girl, utp, shield, coin, medal, code, sat,
   heart, robot, mount, trophy, cap, rocket, wave, sun, inf, belt
   ========================================================= */

const stack=[["JavaScript","javascript-plain"],["TypeScript","typescript-plain"],["Java","java-plain"],["Python","python-plain"],["C++","cplusplus-plain"],["SQL","postgresql-plain"],["Pandas","pandas-plain"],["NumPy","numpy-plain"],["scikit-learn","scikitlearn-plain"],["Jupyter","jupyter-plain"]];
const stack2=[["React","react-original"],["Next.js","nextjs-plain"],["Node.js","nodejs-plain"],["FastAPI","fastapi-plain"],["Tailwind CSS","tailwindcss-original"],["Docker","docker-plain"],["Git","git-plain"],["Arduino","arduino-plain"],["Whisper",""],["Ollama",""]];

/* Projects. To add photos: put the images in assets/img/projects/ and list them in "photos",
   e.g. photos:[["assets/img/projects/fleet-1.jpg","Pitching in Cusco"]] */
const P=[
{id:"fleet-optima",photos:[["assets/img/story/perumec-team.jpg","The Fleet Optima team at PERUMEC"],["assets/img/story/perumec-awards.jpg","Award ceremony in Cusco"]],y:"2026",name:"Fleet Optima",cn:"mount",ev:"MEC-Hackathon · PERUMEC 2026, Cusco",role:"Team lead · developer and business analyst",res:"1st place among about 30 teams",tags:["Next.js","React","Python","Random Forest Regressor"],
 sum:"Smart, real-time reassignment of mining fleets: when a shovel breaks down, Fleet Optima redirects the trucks to avoid idle time and bottlenecks.",
 what:["Equipment failures on haul routes are one of the biggest operating costs in a mine. Studies report 39 hours lost to mechanical failures on a single excavator (CAT 374FL, Cajamarca 2021) and rental costs of $41–46 per hour (Huamachuco mine, 2022). At that rate, about 468 idle hours a year add up to roughly $19,168 in losses.",
  "Fleet Optima tackles this by reassigning trucks in real time whenever a shovel fails. Instead of simply sending each truck to the nearest shovel, it finds the moment when each truck should arrive, so the whole fleet keeps flowing."],
 why:"Our team decided to build this solution after evaluating the current state of mining in Peru and identifying a real problem: equipment failures that leave trucks idle and cost operations thousands of dollars every year.",whyFinal:true,
 how:["A Random Forest Regressor trained on 1,800 simulated haul trips: 1,440 for training and 360 for validation","Trucks are scheduled to arrive at the most convenient moment, not just at the nearest shovel","Web dashboard built with Next.js and React for dispatchers and control centers","Designed for fleet dispatchers, operations supervisors, mine planning engineers, operations managers and control centers"],
 benefits:["Shorter haul cycle times and fewer idle hours","Less queuing and congestion at the shovels","Fast, traceable and controlled dispatch decisions","Lower operating costs, more continuity and higher fleet productivity"],
 figs:[["1st","place among about 30 teams"],["$19,168","estimated yearly loss from idle hours"],["468 h","of downtime a year"],["1,800","simulated trips to train the model"]],
 quote:"We don't aim to move more trucks; we aim to move them better: at the right time and to the right place.",
 teamName:"Poshitos",team:[["Lorena Kim","Developer and business analyst"],["Diego Napa","AI engineer"],["Andrés Pineda","Developer"],["Ángeles Herrera","Data analyst and speaker"],["Sharmit Gutierrez","Mining operations supervisor"]],
 links:[["View the pitch deck","https://canva.link/p6it2ccpz7srs8k"]]},
{id:"qhapaq-nan",y:"2026",name:"Qhapaq Ñan",cn:"mars",ev:"NASA Space Apps Challenge 2026 · Lima",role:"Team leader, researcher and creative team",res:"Live web app on Azure",tags:["Python","FastAPI","NumPy","Three.js","Gemini","Azure"],repo:"https://github.com/duermes/qhapac-nan",
 photos:[["assets/img/story/nasa-team-2026.jpg","Team Poshitos at NASA Space Apps 2026"],["assets/img/story/nasa-2026.jpg","Building Qhapaq Ñan during the hackathon"]],
 sum:"A Mars surface navigation engine that layers data from several NASA missions to help astronauts plan and carry out safe Marswalks around Jezero Crater.",
 what:["Our challenge, Interplanetary Survival Guide: Martian Map, asked for a layered, integrated view of the Martian surface that brings together data from multiple NASA science missions to help a human explorer plan and carry out a successful Marswalk.",
  "Qhapaq Ñan, named after the Inca road network, answers it with Khipu, a shared analytical core that plans routes, tracks resources and computes the point of no return, and three interfaces: Hatun Wasi, the mission console; Chaski, the rover monitor; and Ñawi, the astronaut's EVA visor."],
 why:"Space has always fascinated me. I chose this challenge because I felt it could be truly useful for future missions to Mars, where a good map is essential. After studying the state of the art, I realized how many problems were still unsolved, so our solution focuses on the main ones while taking the real conditions of Mars into account.",whyFinal:true,
 how:["Terrain built from NASA's MGS MOLA elevation data (about 463 m per pixel), verified with SHA-256 checksums","Route planner with a cost map and a point-of-no-return (PNR) calculation that keeps a 25% life-support reserve by default","Physics models for walking effort, rover traction, radio links and Mars time (Minetti, Bekker-Wong, ITU-R P.526, Mars24)","Science layers from Mars Trek, the Mars 2020 Sample Dossier and the USGS geologic map of Jezero–Nili Planum, including Perseverance's traverse","Khipu Voice: spoken commands transcribed and classified with Gemini, with a browser fallback","FastAPI backend, 2D and 3D maps with Three.js, and a bilingual Spanish–English interface with tutorials","CI/CD with GitHub Actions: every push runs the test suite before deploying to Azure App Service"],
 figs:[["3","interfaces: mission console, rover monitor and EVA visor"],["~463 m","per pixel MOLA terrain resolution"],["25%","life-support reserve kept by default"],["230+","automated tests before every deploy"]],
 videos:[["tDQXf2rhRv4","Qhapaq Ñan demo"]],
 teamName:"Poshitos",team:[["Lorena Kim","Team leader, researcher and creative team"],["Andrés Pineda","Developer"],["Diego Napa","Developer"],["Gabriel Rincón","Researcher"],["Mario Flores","Creative team"]],
 links:[["Try the live app","https://qhapac-nan-jezero.azurewebsites.net/home"],["Space Apps project","https://www.spaceappschallenge.org/2026/find-a-team/posits/?tab=project"]]},
{id:"simbig-2026",noGallery:true,y:"2026",name:"Puno Quechua ASR",cn:"wave",ev:"SIMBig 2026 Shared Task · Track 1",role:"Researcher",res:"ASR system and system description paper",tags:["Python","XLS-R","CTC","KenLM","Common Voice"],
 sum:"An automatic speech recognition system for Puno Quechua, built for Track 1 of the SIMBig 2026 Shared Task and documented in a system description paper.",
 what:["Quechua is spoken by millions of people, yet speech recognition tools for it are almost nonexistent. Track 1 of the SIMBig 2026 Shared Task challenged teams to build an automatic speech recognition (ASR) baseline for Puno Quechua, evaluated with word and character error rates (WER and CER).",
  "Our team fine-tuned a multilingual speech model on Puno Quechua recordings from Mozilla Common Voice and documented the system in a paper following the Springer LNCS format."],
 how:["CTC fine-tuning from a continued-pretraining XLS-R 300M checkpoint","Training on gold and filtered silver data from Common Voice Scripted and Spontaneous Speech in Puno Quechua","Beam-search decoding with a KenLM n-gram language model","Evaluation with WER and CER on the official test set","System description paper in Springer LNCS format"],
 links:[]},
{id:"coach-uwu",noGallery:true,y:"2026",name:"Coach uwu",cn:"chat",ev:"BRODT Hackathon 2026",role:"AI engineer, backend developer and pitcher",res:"Working MVP with live demo",tags:["Generative AI","Voice AI"],
 sum:"A virtual coach to train your soft skills: practice interviews, negotiations, sales and presentations through realistic simulated conversations, with personalized feedback.",
 what:["As AI takes over more logical and repetitive tasks, technical skills alone no longer guarantee a long career. Generative AI could automate 57% of the market (McKinsey Global Institute, 2025), and job offers for repetitive, structured tasks have already dropped 13% (Harvard Business School, 2026).",
  "Coach uwu is an environment that simulates real conversations so people can strengthen the skills that make us human: collaboration, adaptability and resilience. It turns difficult situations into practice opportunities and gives personalized feedback after every session."],
 why:"As a team, we wanted to build a tool that lets people practice for their interviews without needing another person, using AI to automate the whole process.",whyFinal:true,
 how:["Simulates real-life conversations: job interviews, negotiations, sales and presentations","Personalized training and feedback after every practice session","Powered by AI and voice models","Designed for job seekers who want to train on their own (B2C) and for companies that want to automate internal training (B2B)"],
 benefits:["Up to 12% better talent retention (Vorecol, 2024)","Up to 30% better delivery times (Vorecol, 2024)","Higher productivity and efficiency","Faster learning of AI tools"],
 figs:[["57%","of the market could be automated by generative AI"],["−13%","job offers in repetitive, structured tasks"],["4","scenarios: interviews, negotiations, sales, presentations"]],
 quote:"Let's stop working like a computer and start working like a human.",
 videos:[["XEhQ1uY7Bbk","Coach uwu demo"]],
 teamName:"Poshitos",team:[["Lorena Kim","AI engineer, backend developer and pitcher"],["Andrés Pineda","AI engineer and UX/UI developer"],["Diego Napa","AI engineer"]],
 links:[["View the pitch deck","https://canva.link/vj9od5jarh5maz3"]]},
{id:"aurora",videos:[["EeJ4XSEZOiU","AURORA demo 1"],["J9evuQDCuJA","AURORA demo 2"],["B6j8alSkD1w","AURORA demo 3"]],photos:[["assets/img/story/rimac.jpg","At the RIMAC Hackathon, Lima"]],y:"2025",name:"AURORA",cn:"heart",ev:"RIMAC Hackathon 2025, Lima",role:"Team lead",res:"MVP in under 48 hours",tags:["React","TypeScript","FastAPI","Whisper","Ollama"],
 sum:"A voice health assistant for older adults living with chronic conditions.",
 what:"Many older adults find apps hard to use. AURORA lets them simply talk: it listens, answers out loud and helps across four areas: Pharmacy, Empathy, Take Care and Emergency.",
 why:"Technology should adapt to people, not the other way around. Voice felt like the most natural way to bring a health assistant to older adults.",whyFinal:true,
 how:["Speech-to-text with Whisper and natural voice replies with ElevenLabs","A local LLM (gemma3:12b through Ollama) for private conversations","React, TypeScript and Tailwind frontend with a Python FastAPI backend","EmailJS alerts for the Emergency module"],links:[]},
{id:"solar-radiation",noGallery:true,y:"2026",name:"Solar radiation forecasting",cn:"sun",ev:"Research paper · UTP",role:"Co-author",res:"R² = 0.83 on hourly forecasts",tags:["Python","LSTM","Honey Badger Algorithm","PCA"],
 sum:"Hourly solar radiation prediction in Morelia, Mexico, using an LSTM optimized with the Honey Badger Algorithm, signal noise engineering and PCA.",
 what:"Forecasting solar radiation hour by hour helps plan solar energy. We built a deep learning pipeline on 4,141 hourly records from Morelia, Michoacán.",
 why:"My research professor invited me to join the paper as a co-author. My role was to support the research with information, verify the data and make sure everything in the paper was accurate.",whyFinal:true,
 how:["Savitzky–Golay filtering to reduce signal noise across 18 features","PCA down to 13 components, keeping 96.38% of the variance","LSTM tuned with the Honey Badger Algorithm (LSTM-HBA)","Results: RMSE 119.47 W/m², MAE 75.07, R² 0.8326"],links:[]},
{id:"ai-low-resource-rsl",noGallery:true,y:"2026",name:"AI in Low-Resource Languages",cn:"inf",ev:"Systematic literature review · UTP",role:"Researcher",res:"27 studies reviewed",tags:["PRISMA","PICO","Scopus","Literature review"],
 sum:"A systematic literature review on how artificial intelligence supports educational accessibility in low-resource languages.",
 what:"Low-resource languages such as Quechua have very little digital data, which makes them hard for AI to serve. This review maps how AI is being used to make education more accessible in these languages, and where the main challenges and opportunities lie.",
 why:"I was curious to discover how far machine translation had come for Quechua, one of the native languages of my country.",whyFinal:true,
 how:["PRISMA methodology with research questions framed using PICO","27 peer-reviewed articles from Scopus, published between 2022 and 2026","Analysis of uses, challenges and opportunities of AI for education in low-resource languages","Prepared following the Ingenius journal template"],links:[["View on GitHub","https://github.com/duermes/AI-in-low-resource-languages-RSL"]]},
{id:"dentisecure",photos:[["assets/img/story/nttdata.jpg","Pitching Dentisecure at NTT DATA"]],y:"2025",name:"Dentisecure",cn:"shield",ev:"NTT DATA Hackathon 2025, Lima",role:"Team lead",res:"Finalist · 4th of 100+ teams",tags:["NEAR","Smart contracts","Web3"],
 sum:"Decentralized clinical records for dental care, secured with a smart contract on NEAR.",
 what:"Clinical records are often scattered and hard for patients to control. Dentisecure stores them in a decentralized way, so access is transparent and secure.",
 why:"Dentisecure was my very first hackathon, and to be honest, I knew nothing about blockchain at the time. This project, along with the other blockchain hackathons I joined, taught me how blockchain works at the code level and how smart contracts are written and used.",whyFinal:true,
 how:["Smart contract deployed on the NEAR blockchain","Sign-in and permissions with NEAR Wallet","Reached the final among more than 100 teams"],links:[["View the pitch deck","https://canva.link/ke2dzyokk6cxfyw"]]},
{id:"just-one-coin",noGallery:true,y:"2025",name:"Just One Coin",cn:"coin",ev:"Sherry Minithon 2025",role:"Team lead",res:"Track Pool Prize winner",tags:["Web3","Crypto payments"],
 sum:"A simple flow to transfer cryptocurrency, built in a fast-paced minithon.",
 what:"Sending crypto is still confusing for most people. Just One Coin focuses on making a single transfer clear and quick.",
 why:"I was curious whether blockchain could offer a faster, more universal way to exchange money, without having to share wallet addresses with each other.",whyFinal:true,
 how:["Designed the end-to-end cryptocurrency transfer flow","Won the track's Pool Prize among about 80 teams"],links:[]}
];

const tl=[
["From Jan 2027","Pre-professional Intern, Geospace Sciences","Instituto Geofísico del Perú (IGP)","Joining the Geospace Sciences directorate to work with data from space and geospace research.","wave",""],
["Nov 2026 – Present","AOCS Team Volunteer","Chasqui II · Nanosatellite project","Part of the Attitude and Orbit Control Subsystem (AOCS) team of a project to launch a nanosatellite into space.","sat",""],
["Jun 2026 – Aug 2026","Project Researcher","CODED · Remote","Trained teachers on how to teach Arduino robotics to kids, established the documentation for writing scientific articles and planned research projects.","robot",""],
["Mar 2026","Systematic literature review","AI in low-resource languages · UTP","A PRISMA-based review of 27 Scopus articles on how AI supports education in low-resource languages: its uses, challenges and opportunities.","inf","ai-low-resource-rsl"],
["2026","Co-author, research paper","Universidad Tecnológica del Perú","Hourly solar radiation forecasting in Morelia, Mexico, with an LSTM optimized by the Honey Badger Algorithm and PCA.","sun","solar-radiation"],
["Oct 2025 – Sep 2026","Software Engineering Intern","omegaUp · Remote","Contributed to the open-source platform for competitive programming education.","code","https://github.com/duermes/omegaup"],
["2024 – 2026","Hackathon Team Lead","NTT DATA · Sherry · NASA Space Apps · RIMAC · PERUMEC","Led five teams from a blank page to a working prototype, most of them in under 48 hours.","rocket","projects"]];
const edu=[["Mar 2022 – Dec 2026","Bachelor's in Software Engineering","Universidad Tecnológica del Perú (UTP)","Graduated among the top students of my program, with an Academic Excellence award. Thesis in progress: a scoring method for synthetic parallel data to fine-tune Spanish–Quechua machine translation.","cap",""]];

const aw=[
["Nov 2026","1st place · Competitive programming","CIIS 2026, Tacna","Won the programming contest with team Tip Tip.","trophy","",1],
["Aug 2026","1st place · MEC-Hackathon","PERUMEC 2026, Cusco · ASME Peru Section and ENGIETEK","Fleet Optima, among about 30 teams. I led a team of five representing UTP Arequipa.","mount","fleet-optima",1],
["Aug 2025","Academic Excellence Scholarship","Universidad Tecnológica del Perú","Top 5% of my class, also recognized for academic excellence in 2025-1.","medal","",0],
["Jun 2025","Track Pool Prize winner","Sherry Minithon","Just One Coin, among about 80 teams, as team lead.","coin","just-one-coin",0],
["May 2025","Finalist · 4th place","NTT DATA Hackathon, Lima","Dentisecure, among more than 100 teams, as team lead.","shield","dentisecure",0],
["2007 – 2020","1st Dan black belt","Kukkiwon · Taekwondo","Certified black belt, with podiums in regional competitions.","belt","",0]];
