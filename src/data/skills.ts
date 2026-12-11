// Données du moteur de compétences.
// Pour ajouter une tâche : ajoute un objet dans TASKS avec les ids de compétences (SKILLS) qu'elle prouve.
// Pour ajouter une compétence : ajoute-la dans SKILLS, puis référence son id dans les tâches concernées.

export type Lang = 'fr' | 'en';
export type Txt = Record<Lang, string>;

export type DomainId = 'reseau' | 'systeme' | 'securite' | 'supervision' | 'dev' | 'humain';

export const DOMAINS: { id: DomainId; label: Txt; color: string; soft: string }[] = [
  { id: 'reseau', label: { fr: 'Réseau', en: 'Networking' }, color: 'bg-blue-600', soft: 'bg-blue-50 text-blue-700 border-blue-200' },
  { id: 'systeme', label: { fr: 'Systèmes', en: 'Systems' }, color: 'bg-indigo-600', soft: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
  { id: 'securite', label: { fr: 'Sécurité', en: 'Security' }, color: 'bg-red-600', soft: 'bg-red-50 text-red-700 border-red-200' },
  { id: 'supervision', label: { fr: 'Supervision', en: 'Monitoring' }, color: 'bg-amber-500', soft: 'bg-amber-50 text-amber-700 border-amber-200' },
  { id: 'dev', label: { fr: 'Scripts & dev', en: 'Scripting & dev' }, color: 'bg-emerald-600', soft: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  { id: 'humain', label: { fr: 'Savoir-être', en: 'Soft skills' }, color: 'bg-pink-600', soft: 'bg-pink-50 text-pink-700 border-pink-200' },
];

export type SkillId =
  | 'vlan' | 'firewall' | 'services' | 'multisite' | 'telecom'
  | 'windows' | 'linux' | 'virtu' | 'servers' | 'rmm'
  | 'edr' | 'mfa' | 'crypto' | 'audit' | 'policy'
  | 'monitoring' | 'alerting' | 'iot'
  | 'scripting' | 'web'
  | 'doc' | 'explain' | 'team' | 'oral';

export const SKILLS: { id: SkillId; domain: DomainId; label: Txt }[] = [
  { id: 'vlan', domain: 'reseau', label: { fr: 'Segmenter un réseau (VLAN, DMZ)', en: 'Network segmentation (VLAN, DMZ)' } },
  { id: 'firewall', domain: 'reseau', label: { fr: 'Pare-feu pfSense', en: 'pfSense firewall' } },
  { id: 'services', domain: 'reseau', label: { fr: 'Services réseau (DHCP, DNS, SSH…)', en: 'Network services (DHCP, DNS, SSH…)' } },
  { id: 'multisite', domain: 'reseau', label: { fr: 'Relier plusieurs sites', en: 'Multi-site interconnection' } },
  { id: 'telecom', domain: 'reseau', label: { fr: 'Mesures télécom', en: 'Telecom measurements' } },

  { id: 'windows', domain: 'systeme', label: { fr: 'Windows / Hyper-V', en: 'Windows / Hyper-V' } },
  { id: 'linux', domain: 'systeme', label: { fr: 'Linux (Debian, Ubuntu)', en: 'Linux (Debian, Ubuntu)' } },
  { id: 'virtu', domain: 'systeme', label: { fr: 'Virtualisation', en: 'Virtualization' } },
  { id: 'servers', domain: 'systeme', label: { fr: 'Serveurs applicatifs (Samba, Moodle)', en: 'Application servers (Samba, Moodle)' } },
  { id: 'rmm', domain: 'systeme', label: { fr: 'Gestion de parc (RMM)', en: 'Fleet management (RMM)' } },

  { id: 'edr', domain: 'securite', label: { fr: 'Antivirus / EDR (ESET)', en: 'Antivirus / EDR (ESET)' } },
  { id: 'mfa', domain: 'securite', label: { fr: 'Sécuriser les accès (MFA)', en: 'Access security (MFA)' } },
  { id: 'crypto', domain: 'securite', label: { fr: 'Chiffrement', en: 'Encryption' } },
  { id: 'audit', domain: 'securite', label: { fr: 'Audit / pentest', en: 'Audit / pentest' } },
  { id: 'policy', domain: 'securite', label: { fr: 'Règles et politique de sécurité', en: 'Security policy' } },

  { id: 'monitoring', domain: 'supervision', label: { fr: 'Superviser un parc', en: 'Monitoring' } },
  { id: 'alerting', domain: 'supervision', label: { fr: 'Alertes automatiques', en: 'Automated alerts' } },
  { id: 'iot', domain: 'supervision', label: { fr: 'Capteurs connectés', en: 'Connected sensors' } },

  { id: 'scripting', domain: 'dev', label: { fr: 'Scripts d’automatisation', en: 'Automation scripts' } },
  { id: 'web', domain: 'dev', label: { fr: 'Développement web', en: 'Web development' } },

  { id: 'doc', domain: 'humain', label: { fr: 'Rédiger une doc / un rapport', en: 'Writing docs and reports' } },
  { id: 'explain', domain: 'humain', label: { fr: 'Expliquer à un non-technicien', en: 'Explaining to non-technical people' } },
  { id: 'team', domain: 'humain', label: { fr: 'Travailler en équipe', en: 'Teamwork' } },
  { id: 'oral', domain: 'humain', label: { fr: 'Prendre la parole', en: 'Public speaking' } },
];

// Raccourcis "besoins" : ce qu'un recruteur cherche, traduit en compétences.
export const NEEDS: { id: string; label: Txt; skills: SkillId[] }[] = [
  {
    id: 'maintenir',
    label: { fr: 'Maintenir et faire évoluer un SI', en: 'Maintain and scale an IT system' },
    skills: ['windows', 'linux', 'virtu', 'servers', 'services', 'rmm', 'scripting', 'monitoring'],
  },
  {
    id: 'securiser',
    label: { fr: 'Sécuriser l’infrastructure', en: 'Secure the infrastructure' },
    skills: ['firewall', 'vlan', 'edr', 'mfa', 'crypto', 'audit', 'policy'],
  },
  {
    id: 'reseau',
    label: { fr: 'Monter ou refaire un réseau', en: 'Build or rebuild a network' },
    skills: ['vlan', 'firewall', 'services', 'multisite'],
  },
  {
    id: 'superviser',
    label: { fr: 'Voir les pannes avant les utilisateurs', en: 'Spot failures before users do' },
    skills: ['monitoring', 'alerting', 'iot'],
  },
  {
    id: 'support',
    label: { fr: 'Support et lien avec les utilisateurs', en: 'Support and user relations' },
    skills: ['rmm', 'explain', 'doc', 'oral'],
  },
];

export type Context = 'stage' | 'projet' | 'perso';

export const PROJECTS: Record<string, { name: Txt; context: Context }> = {
  mri: { name: { fr: 'Stage chez MRI RUN (2 mois)', en: 'Internship at MRI RUN (2 months)' }, context: 'stage' },
  reseau: { name: { fr: 'Réseau d’une agence immobilière', en: 'Network for a real-estate agency' }, context: 'projet' },
  integratif: { name: { fr: 'Projet intégratif multi-sites', en: 'Multi-site integration project' }, context: 'projet' },
  anssi: { name: { fr: 'Réseau sécurisé multi-sites', en: 'Secure multi-site network' }, context: 'projet' },
  audit: { name: { fr: 'Audit de sécurité', en: 'Security audit' }, context: 'projet' },
  supervision: { name: { fr: 'Supervision réseau', en: 'Network monitoring' }, context: 'projet' },
  temp: { name: { fr: 'Sonde de température salle serveur', en: 'Server room temperature probe' }, context: 'projet' },
  crypto: { name: { fr: 'Chiffrement sous Linux', en: 'Encryption on Linux' }, context: 'projet' },
  cyber: { name: { fr: 'Sensibilisation à la cybersécurité', en: 'Cybersecurity awareness' }, context: 'projet' },
  safescreen: { name: { fr: 'SafeScreen (EHPAD)', en: 'SafeScreen (care home)' }, context: 'projet' },
  iutfam: { name: { fr: 'IUTFAM, réseau social étudiant', en: 'IUTFAM, student social network' }, context: 'projet' },
  telecom: { name: { fr: 'Codec G.711', en: 'G.711 codec' }, context: 'projet' },
  mister: { name: { fr: 'Mister Étudiant Réunion 2026', en: 'Mister Student Réunion 2026' }, context: 'perso' },
};

export interface Task {
  id: string;
  project: keyof typeof PROJECTS;
  skills: SkillId[];
  text: Txt;
  // Ce que la tâche prouve concrètement, en une phrase.
  proof: Txt;
}

export const TASKS: Task[] = [
  // ---- Stage MRI RUN ----
  {
    id: 'mri-eset',
    project: 'mri',
    skills: ['edr', 'rmm', 'windows'],
    text: {
      fr: 'J’ai déployé ESET Protect sur les postes et je les gérais ensuite depuis la console centrale.',
      en: 'I rolled out ESET Protect on workstations and then managed them from the central console.',
    },
    proof: {
      fr: 'Je connais un antivirus d’entreprise de l’installation jusqu’au suivi au quotidien.',
      en: 'I know an enterprise antivirus from install to day-to-day follow-up.',
    },
  },
  {
    id: 'mri-edr',
    project: 'mri',
    skills: ['edr', 'monitoring'],
    text: {
      fr: 'Je suivais les alertes remontées par ESET Inspect (l’EDR) et je regardais ce qui s’était passé sur le poste.',
      en: 'I followed the alerts raised by ESET Inspect (the EDR) and checked what had happened on the machine.',
    },
    proof: {
      fr: 'Je sais lire une alerte de sécurité et ne pas paniquer devant.',
      en: 'I can read a security alert calmly and work out what it means.',
    },
  },
  {
    id: 'mri-mfa',
    project: 'mri',
    skills: ['mfa', 'doc', 'explain'],
    text: {
      fr: 'J’ai écrit la procédure de mise en place du MFA avec ESET Secure Authentication, puis je l’ai déployée.',
      en: 'I wrote the procedure for setting up MFA with ESET Secure Authentication, then deployed it.',
    },
    proof: {
      fr: 'Je peux mettre en place une double authentification et laisser derrière moi une doc qu’un collègue peut suivre.',
      en: 'I can set up two-factor auth and leave behind a doc a colleague can follow.',
    },
  },
  {
    id: 'mri-scripts',
    project: 'mri',
    skills: ['scripting', 'rmm', 'windows'],
    text: {
      fr: 'Avec SuperOps, j’ai écrit des scripts pour renommer des postes et installer OpenVPN Connect à distance, sans passer sur chaque machine.',
      en: 'With SuperOps, I wrote scripts to rename computers and install OpenVPN Connect remotely, without touching each machine.',
    },
    proof: {
      fr: 'Quand une tâche se répète, j’essaie de l’automatiser.',
      en: 'When a task repeats, I try to automate it.',
    },
  },
  {
    id: 'mri-hyperv',
    project: 'mri',
    skills: ['virtu', 'windows'],
    text: {
      fr: 'J’ai créé et configuré des machines virtuelles sous Hyper-V, aussi bien des serveurs que des postes clients.',
      en: 'I created and configured Hyper-V virtual machines, both servers and client workstations.',
    },
    proof: {
      fr: 'Je suis à l’aise pour préparer un environnement virtualisé.',
      en: 'I am comfortable setting up a virtualized environment.',
    },
  },
  {
    id: 'mri-rmm',
    project: 'mri',
    skills: ['rmm', 'monitoring'],
    text: {
      fr: 'J’ai été formé à SuperOps (RMM/PSA) et je m’en servais tous les jours pour surveiller et gérer le parc.',
      en: 'I was trained on SuperOps (RMM/PSA) and used it every day to monitor and manage the fleet.',
    },
    proof: {
      fr: 'Je connais déjà les outils qu’utilisent les infogérants.',
      en: 'I already know the tools managed service providers use.',
    },
  },

  // ---- Réseau agence immobilière ----
  {
    id: 'reseau-vlan',
    project: 'reseau',
    skills: ['vlan'],
    text: {
      fr: 'J’ai découpé le réseau de l’agence en VLANs et isolé les serveurs exposés dans une DMZ.',
      en: 'I split the agency network into VLANs and isolated the exposed servers in a DMZ.',
    },
    proof: {
      fr: 'Je sais pourquoi on sépare les flux, pas seulement comment.',
      en: 'I know why traffic is separated, not just how.',
    },
  },
  {
    id: 'reseau-pfsense',
    project: 'reseau',
    skills: ['firewall', 'policy'],
    text: {
      fr: 'J’ai configuré le pare-feu pfSense et écrit les règles qui disent qui a le droit de parler à qui.',
      en: 'I configured the pfSense firewall and wrote the rules defining who can talk to whom.',
    },
    proof: {
      fr: 'Je peux poser un pare-feu et justifier chaque règle.',
      en: 'I can set up a firewall and justify each rule.',
    },
  },
  {
    id: 'reseau-services',
    project: 'reseau',
    skills: ['services', 'linux'],
    text: {
      fr: 'J’ai mis en route les services dont l’agence avait besoin : HTTP, FTP, DHCP et SSH.',
      en: 'I set up the services the agency needed: HTTP, FTP, DHCP and SSH.',
    },
    proof: {
      fr: 'Je sais installer les services de base d’un réseau d’entreprise.',
      en: 'I can install the basic services of a company network.',
    },
  },
  {
    id: 'reseau-doc',
    project: 'reseau',
    skills: ['doc'],
    text: {
      fr: 'J’ai rédigé la documentation technique complète du réseau.',
      en: 'I wrote the full technical documentation of the network.',
    },
    proof: {
      fr: 'Quelqu’un d’autre peut reprendre mon travail.',
      en: 'Someone else can pick up my work.',
    },
  },

  // ---- Projet intégratif ----
  {
    id: 'integ-sites',
    project: 'integratif',
    skills: ['multisite', 'firewall'],
    text: {
      fr: 'J’ai relié une maison mère et sa succursale grâce à deux pfSense.',
      en: 'I connected a head office and its branch using two pfSense firewalls.',
    },
    proof: {
      fr: 'Je sais faire communiquer deux sites distants de façon sécurisée.',
      en: 'I can connect two remote sites securely.',
    },
  },
  {
    id: 'integ-vlan',
    project: 'integratif',
    skills: ['vlan', 'services'],
    text: {
      fr: 'J’ai créé un VLAN par type d’utilisateur (administration, profs, étudiants) avec un adressage DHCP pour chacun.',
      en: 'I created one VLAN per user type (administration, teachers, students), each with its own DHCP.',
    },
    proof: {
      fr: 'Je pense le réseau à partir des gens qui l’utilisent.',
      en: 'I design the network around the people using it.',
    },
  },
  {
    id: 'integ-servers',
    project: 'integratif',
    skills: ['servers', 'linux'],
    text: {
      fr: 'J’ai installé un serveur Samba pour le partage de fichiers et un Moodle accessible depuis tous les réseaux.',
      en: 'I installed a Samba file server and a Moodle reachable from every network.',
    },
    proof: {
      fr: 'Je peux déployer un service utile aux utilisateurs, pas seulement de la tuyauterie.',
      en: 'I can deploy services users actually need, not just plumbing.',
    },
  },

  // ---- Réseau sécurisé ANSSI ----
  {
    id: 'anssi-archi',
    project: 'anssi',
    skills: ['vlan', 'firewall', 'multisite', 'policy'],
    text: {
      fr: 'J’ai conçu puis sécurisé l’architecture réseau d’une entreprise sur plusieurs sites, en suivant les recommandations de l’ANSSI.',
      en: 'I designed and secured the network of a multi-site company, following ANSSI (French cybersecurity agency) guidelines.',
    },
    proof: {
      fr: 'Je m’appuie sur un référentiel reconnu plutôt que sur des habitudes.',
      en: 'I rely on a recognized framework rather than habits.',
    },
  },

  // ---- Audit ----
  {
    id: 'audit-pentest',
    project: 'audit',
    skills: ['audit', 'linux'],
    text: {
      fr: 'J’ai mené des tests d’intrusion sur plusieurs machines pour un client.',
      en: 'I ran penetration tests on several machines for a client.',
    },
    proof: {
      fr: 'Je sais regarder un système avec les yeux d’un attaquant.',
      en: 'I can look at a system through an attacker’s eyes.',
    },
  },
  {
    id: 'audit-rapport',
    project: 'audit',
    skills: ['audit', 'doc', 'explain'],
    text: {
      fr: 'J’ai rédigé le rapport d’audit complet, avec les failles trouvées et quoi faire pour les corriger.',
      en: 'I wrote the full audit report, with the flaws found and how to fix them.',
    },
    proof: {
      fr: 'Je transforme des résultats techniques en actions compréhensibles.',
      en: 'I turn technical findings into clear actions.',
    },
  },

  // ---- Supervision ----
  {
    id: 'sup-console',
    project: 'supervision',
    skills: ['monitoring'],
    text: {
      fr: 'J’ai mis en place une console qui montre l’état de chaque équipement réseau et garde l’historique des pannes sur deux mois.',
      en: 'I set up a console showing the status of every network device, keeping two months of outage history.',
    },
    proof: {
      fr: 'Je sais suivre un réseau dans la durée.',
      en: 'I can keep track of a network over time.',
    },
  },
  {
    id: 'sup-alertes',
    project: 'supervision',
    skills: ['alerting'],
    text: {
      fr: 'J’ai configuré l’envoi d’alertes quand une panne dure trop longtemps.',
      en: 'I configured alerts for when an outage lasts too long.',
    },
    proof: {
      fr: 'Je préfère être prévenu avant que les utilisateurs appellent.',
      en: 'I’d rather be warned before users call.',
    },
  },

  // ---- Température ----
  {
    id: 'temp-capteurs',
    project: 'temp',
    skills: ['iot', 'monitoring', 'alerting'],
    text: {
      fr: 'J’ai monté une sonde connectée qui mesure la température de la salle serveur en temps réel et alerte si un seuil est dépassé.',
      en: 'I built a connected probe that measures server room temperature in real time and alerts when a threshold is crossed.',
    },
    proof: {
      fr: 'Je pense aussi au matériel physique, pas seulement au logiciel.',
      en: 'I think about the physical side too, not only software.',
    },
  },

  // ---- Chiffrement ----
  {
    id: 'crypto-compare',
    project: 'crypto',
    skills: ['crypto', 'linux', 'doc'],
    text: {
      fr: 'J’ai testé Gocryptfs et LUKS sous Linux, mesuré leurs performances et comparé leurs limites pour savoir lequel choisir selon le besoin.',
      en: 'I tested Gocryptfs and LUKS on Linux, measured their performance and compared their limits to know which to pick for which need.',
    },
    proof: {
      fr: 'Je teste avant de recommander une solution.',
      en: 'I test before recommending a solution.',
    },
  },

  // ---- Sensibilisation ----
  {
    id: 'cyber-sensi',
    project: 'cyber',
    skills: ['explain', 'oral', 'policy'],
    text: {
      fr: 'J’ai préparé et présenté une sensibilisation aux bons réflexes de sécurité, pour un public qui n’est pas du métier.',
      en: 'I prepared and gave a security awareness session for a non-technical audience.',
    },
    proof: {
      fr: 'Je peux parler sécurité sans perdre les gens.',
      en: 'I can talk security without losing people.',
    },
  },

  // ---- SafeScreen ----
  {
    id: 'safe-secu',
    project: 'safescreen',
    skills: ['policy', 'mfa', 'team'],
    text: {
      fr: 'Dans une équipe qui créait un réseau d’écrans pour un EHPAD, je m’occupais de toute la partie sécurité : contrôle d’accès, protection des données des résidents et règles de sécurité.',
      en: 'In a team building a screen network for a care home, I handled all the security side: access control, protecting residents’ data and security rules.',
    },
    proof: {
      fr: 'Je sais tenir mon rôle dans un projet d’équipe, avec de vrais utilisateurs derrière.',
      en: 'I can own my part of a team project with real users behind it.',
    },
  },

  // ---- IUTFAM ----
  {
    id: 'iutfam-web',
    project: 'iutfam',
    skills: ['web', 'team'],
    text: {
      fr: 'Avec mon groupe, on a développé un réseau social pour les étudiants de l’IUT : chat, événements et espace communautaire.',
      en: 'With my group, we built a social network for IUT students: chat, events and a community space.',
    },
    proof: {
      fr: 'Je comprends aussi le côté développement d’une application.',
      en: 'I also understand the development side of an app.',
    },
  },

  // ---- Télécom ----
  {
    id: 'telecom-g711',
    project: 'telecom',
    skills: ['telecom'],
    text: {
      fr: 'J’ai testé le codec audio G.711 et mesuré la qualité de la transmission dans différentes conditions.',
      en: 'I tested the G.711 audio codec and measured transmission quality under different conditions.',
    },
    proof: {
      fr: 'J’ai des bases solides sur la voix et les télécoms.',
      en: 'I have solid basics in voice and telecoms.',
    },
  },

  // ---- Perso ----
  {
    id: 'mister',
    project: 'mister',
    skills: ['oral'],
    text: {
      fr: 'Je me suis présenté à l’élection de Mister Étudiant Réunion 2026. Monter sur scène devant du monde, ça ne s’improvise pas.',
      en: 'I ran in the Mister Student Réunion 2026 contest. Getting on stage in front of a crowd takes some nerve.',
    },
    proof: {
      fr: 'Je n’ai pas peur de me présenter ni de prendre la parole.',
      en: 'I’m not afraid to introduce myself or speak up.',
    },
  },
];
