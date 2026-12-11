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
  | 'vlan' | 'firewall' | 'services' | 'multisite' | 'telecom' | 'cablage'
  | 'windows' | 'linux' | 'virtu' | 'servers' | 'rmm' | 'backup'
  | 'edr' | 'mfa' | 'crypto' | 'audit' | 'policy'
  | 'monitoring' | 'alerting' | 'iot'
  | 'scripting' | 'web'
  | 'doc' | 'explain' | 'team' | 'oral';

export const SKILLS: { id: SkillId; domain: DomainId; label: Txt }[] = [
  { id: 'vlan', domain: 'reseau', label: { fr: 'Segmenter un réseau (VLAN, DMZ)', en: 'Network segmentation (VLAN, DMZ)' } },
  { id: 'firewall', domain: 'reseau', label: { fr: 'Pare-feu pfSense', en: 'pfSense firewall' } },
  { id: 'services', domain: 'reseau', label: { fr: 'Services réseau (DHCP, DNS, SSH…)', en: 'Network services (DHCP, DNS, SSH…)' } },
  { id: 'multisite', domain: 'reseau', label: { fr: 'Relier plusieurs sites', en: 'Multi-site interconnection' } },
  { id: 'cablage', domain: 'reseau', label: { fr: 'Câblage et interventions sur site', en: 'Cabling and on-site work' } },
  { id: 'telecom', domain: 'reseau', label: { fr: 'Mesures télécom', en: 'Telecom measurements' } },

  { id: 'windows', domain: 'systeme', label: { fr: 'Windows / Hyper-V', en: 'Windows / Hyper-V' } },
  { id: 'linux', domain: 'systeme', label: { fr: 'Linux (Debian, Ubuntu)', en: 'Linux (Debian, Ubuntu)' } },
  { id: 'virtu', domain: 'systeme', label: { fr: 'Virtualisation', en: 'Virtualization' } },
  { id: 'servers', domain: 'systeme', label: { fr: 'Serveurs applicatifs (Samba, Moodle)', en: 'Application servers (Samba, Moodle)' } },
  { id: 'rmm', domain: 'systeme', label: { fr: 'Gestion de parc (RMM)', en: 'Fleet management (RMM)' } },
  { id: 'backup', domain: 'systeme', label: { fr: 'Sauvegardes', en: 'Backups' } },

  { id: 'edr', domain: 'securite', label: { fr: 'Antivirus / EDR (ESET)', en: 'Antivirus / EDR (ESET)' } },
  { id: 'mfa', domain: 'securite', label: { fr: 'Sécuriser les accès (MFA)', en: 'Access security (MFA)' } },
  { id: 'crypto', domain: 'securite', label: { fr: 'Chiffrement', en: 'Encryption' } },
  { id: 'audit', domain: 'securite', label: { fr: 'Audit / pentest', en: 'Audit / pentest' } },
  { id: 'policy', domain: 'securite', label: { fr: 'Règles et politique de sécurité', en: 'Security policy' } },

  { id: 'monitoring', domain: 'supervision', label: { fr: 'Superviser un parc', en: 'Monitoring' } },
  { id: 'alerting', domain: 'supervision', label: { fr: 'Alertes automatiques', en: 'Automated alerts' } },
  { id: 'iot', domain: 'supervision', label: { fr: 'Capteurs connectés', en: 'Connected sensors' } },

  { id: 'scripting', domain: 'dev', label: { fr: 'Scripts PowerShell / automatisation', en: 'PowerShell / automation scripts' } },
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
    skills: ['windows', 'linux', 'virtu', 'servers', 'services', 'rmm', 'scripting', 'monitoring', 'backup'],
  },
  {
    id: 'securiser',
    label: { fr: 'Sécuriser l’infrastructure', en: 'Secure the infrastructure' },
    skills: ['firewall', 'vlan', 'edr', 'mfa', 'crypto', 'audit', 'policy'],
  },
  {
    id: 'reseau',
    label: { fr: 'Monter ou refaire un réseau', en: 'Build or rebuild a network' },
    skills: ['vlan', 'firewall', 'services', 'multisite', 'cablage'],
  },
  {
    id: 'superviser',
    label: { fr: 'Voir les pannes avant les utilisateurs', en: 'Spot failures before users do' },
    skills: ['monitoring', 'alerting', 'iot'],
  },
  {
    id: 'support',
    label: { fr: 'Support et lien avec les utilisateurs', en: 'Support and user relations' },
    skills: ['rmm', 'cablage', 'explain', 'doc', 'oral'],
  },
];

export type Context = 'stage' | 'projet' | 'perso';

export const PROJECTS: Record<string, { name: Txt; context: Context }> = {
  mri: { name: { fr: 'Stage chez MRI RUN (8 semaines)', en: 'Internship at MRI RUN (8 weeks)' }, context: 'stage' },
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
  // ---- Stage MRI RUN (source : rapport de stage, 20/04 au 13/06/2026) ----
  {
    id: 'mri-terrain',
    project: 'mri',
    skills: ['cablage', 'services'],
    text: {
      fr: 'Dès la deuxième semaine j’étais chez les clients : tirage de câbles dans un faux plafond et pose d’une baie réseau pour un café à Saint-Gilles, puis bascule complète d’une agence immobilière de l’ADSL vers la fibre, avec deux bornes Wi-Fi et les imprimantes à reconfigurer.',
      en: 'From week two I was on client sites: pulling cable through a false ceiling and installing a network rack for a café in Saint-Gilles, then switching a real-estate agency from ADSL to fiber, with two Wi-Fi access points and the printers to reconfigure.',
    },
    proof: {
      fr: 'Je ne reste pas derrière un écran. Le jour de la bascule, la panne venait d’un câble débranché : il fallait aller le chercher.',
      en: 'I don’t just stay behind a screen. On switchover day, the fault was an unplugged cable: someone had to go find it.',
    },
  },
  {
    id: 'mri-agent',
    project: 'mri',
    skills: ['rmm', 'windows', 'doc'],
    text: {
      fr: 'J’ai installé l’agent SuperOps sur les postes de deux clients, 8 chez le premier et plus de 20 chez le second. À chaque fois, les mêmes blocages : antivirus qui bloque l’installation, noms de postes hors norme, TPM désactivé dans le BIOS. J’en ai fait une liste de vérifications à passer avant chaque déploiement.',
      en: 'I installed the SuperOps agent on two clients’ machines, 8 at the first and over 20 at the second. Each time the same blockers: antivirus stopping the install, non-standard computer names, TPM disabled in the BIOS. I turned them into a checklist to run before every deployment.',
    },
    proof: {
      fr: 'Quand un problème revient deux fois, j’écris la procédure pour qu’il ne revienne pas une troisième.',
      en: 'When a problem comes back twice, I write the procedure so it doesn’t come back a third time.',
    },
  },
  {
    id: 'mri-rename',
    project: 'mri',
    skills: ['scripting', 'rmm'],
    text: {
      fr: 'J’ai écrit un script PowerShell pour renommer les postes à distance. Ma première version devinait le nom à partir de l’utilisateur connecté, mais elle plantait quand personne n’était connecté. Je l’ai refaite plus simple : elle applique le nom saisi dans SuperOps et marche même sur l’écran de verrouillage.',
      en: 'I wrote a PowerShell script to rename computers remotely. My first version guessed the name from the logged-in user, but failed when nobody was logged in. I rewrote it simpler: it applies the name entered in SuperOps and works even on the lock screen.',
    },
    proof: {
      fr: 'Je n’hésite pas à jeter une version qui marche à moitié pour en faire une fiable.',
      en: 'I’ll throw away a half-working version to build a reliable one.',
    },
  },
  {
    id: 'mri-rdp',
    project: 'mri',
    skills: ['scripting', 'windows'],
    text: {
      fr: 'J’ai écrit un script qui crée les raccourcis Bureau à distance sur chaque poste et retrouve tout seul l’identifiant de domaine de l’utilisateur à partir du nom de la machine (PC-hugo-toto devient IDEA\\hugo.toto).',
      en: 'I wrote a script that creates Remote Desktop shortcuts on each computer and works out the user’s domain login from the machine name (PC-hugo-toto becomes IDEA\\hugo.toto).',
    },
    proof: {
      fr: 'J’automatise les petites tâches qui font perdre du temps à tout le monde.',
      en: 'I automate the small tasks that waste everyone’s time.',
    },
  },
  {
    id: 'mri-vpn',
    project: 'mri',
    skills: ['scripting', 'windows', 'explain'],
    text: {
      fr: 'Le script le plus dur du stage : mettre à jour le profil OpenVPN sur tout le parc. SuperOps lance les scripts en compte Système, qui n’a pas le droit d’afficher une fenêtre à l’utilisateur. Avec mon tuteur, on est passés par une API Windows (WTSSendMessage) : l’utilisateur reçoit un message, a 90 minutes pour enregistrer son travail, puis la mise à jour se fait seule et un second message confirme que c’est fini.',
      en: 'The hardest script of the internship: updating the OpenVPN profile across the fleet. SuperOps runs scripts as System, which isn’t allowed to show a window to the user. With my tutor we used a Windows API (WTSSendMessage): the user gets a message, has 90 minutes to save their work, then the update runs on its own and a second message confirms it’s done.',
    },
    proof: {
      fr: 'Je creuse jusqu’à trouver la solution, et je pense à l’utilisateur qui est devant l’écran.',
      en: 'I dig until I find the fix, and I keep the person in front of the screen in mind.',
    },
  },
  {
    id: 'mri-politiques',
    project: 'mri',
    skills: ['rmm', 'policy'],
    text: {
      fr: 'J’ai aussi fait une erreur. En modifiant une politique SuperOps « mère », le changement est parti sur les postes de tous les clients : des postes renommés pour rien et des raccourcis en double. On a tout remis en ordre la semaine suivante, puis réorganisé les politiques en groupes indépendants pour que ça ne se reproduise pas.',
      en: 'I also made a mistake. Editing a “parent” SuperOps policy pushed the change to every client’s machines: computers renamed for nothing and duplicate shortcuts. We fixed it all the following week, then reorganized policies into independent groups so it couldn’t happen again.',
    },
    proof: {
      fr: 'J’ai appris à tester dans un coin isolé avant de toucher à la production. Et je sais reconnaître une erreur au lieu de la cacher.',
      en: 'I learned to test in isolation before touching production. And I own my mistakes instead of hiding them.',
    },
  },
  {
    id: 'mri-alertes',
    project: 'mri',
    skills: ['monitoring', 'alerting'],
    text: {
      fr: 'Les tickets créés automatiquement par SuperOps (par exemple disque à moins de 15 %) n’affichaient pas le nom de la machine. J’ai trouvé pourquoi : les variables étaient tapées à la main au lieu d’être insérées depuis l’éditeur. Je les ai toutes remplacées.',
      en: 'Tickets auto-created by SuperOps (for example disk under 15%) didn’t show the machine name. I found out why: the variables had been typed by hand instead of inserted from the editor. I replaced them all.',
    },
    proof: {
      fr: 'Une alerte qui ne dit pas d’où elle vient ne sert à rien. Je cherche la cause, pas un contournement.',
      en: 'An alert that doesn’t say where it comes from is useless. I look for the cause, not a workaround.',
    },
  },
  {
    id: 'mri-backup',
    project: 'mri',
    skills: ['backup', 'monitoring'],
    text: {
      fr: 'Presque chaque matin, je vérifiais que les sauvegardes Acronis de tous les clients s’étaient bien passées pendant la nuit.',
      en: 'Almost every morning I checked that all clients’ Acronis backups had run correctly overnight.',
    },
    proof: {
      fr: 'Je sais que les tâches répétitives et peu visibles sont souvent celles qui sauvent une entreprise.',
      en: 'I know the repetitive, invisible tasks are often the ones that save a business.',
    },
  },
  {
    id: 'mri-eset',
    project: 'mri',
    skills: ['edr', 'scripting', 'rmm'],
    text: {
      fr: 'Pour réinstaller ESET proprement chez un client, j’ai écrit un script qui liste les antivirus présents sur chaque poste, un autre qui les désinstalle sans déranger l’utilisateur, puis j’ai déployé le nouvel installateur ESET (agent + Endpoint Security) depuis SuperOps.',
      en: 'To reinstall ESET cleanly at a client, I wrote a script listing the antivirus products on each machine, another removing them silently, then deployed the new ESET installer (agent + Endpoint Security) through SuperOps.',
    },
    proof: {
      fr: 'Je connais un antivirus d’entreprise de l’audit jusqu’au déploiement.',
      en: 'I know an enterprise antivirus from audit to rollout.',
    },
  },
  {
    id: 'mri-mfa',
    project: 'mri',
    skills: ['mfa', 'virtu', 'doc'],
    text: {
      fr: 'On m’a confié un projet pilote : protéger l’ouverture de session Windows par double authentification avec ESET Secure Authentication. Je l’ai d’abord testé sur un poste, puis monté proprement sur deux machines virtuelles Hyper-V (un serveur, un client). Au final, une notification arrive sur le téléphone et la session ne s’ouvre qu’après validation. J’ai écrit la procédure complète et proposé comment le déployer sur tout un domaine (Active Directory + GPO).',
      en: 'I was given a pilot project: protecting Windows logon with two-factor authentication using ESET Secure Authentication. I tested it on one PC first, then rebuilt it cleanly on two Hyper-V virtual machines (server and client). In the end, a push notification hits the phone and the session only opens once approved. I wrote the full procedure and proposed how to roll it out to a whole domain (Active Directory + GPO).',
    },
    proof: {
      fr: 'On peut me confier un projet de A à Z, du test jusqu’à la doc.',
      en: 'You can hand me a project end to end, from testing to documentation.',
    },
  },
  {
    id: 'mri-poe',
    project: 'mri',
    skills: ['vlan', 'cablage', 'audit'],
    text: {
      fr: 'Dans les locaux de MRI RUN, j’ai aidé à centraliser l’alimentation PoE des bornes Wi-Fi sur un switch Aruba Instant On. J’ai vérifié qu’il avait assez de puissance (325 W de marge), cartographié les VLANs existants, les ai recréés sur le nouveau switch, puis déplacé les ports un par un sans couper le Wi-Fi.',
      en: 'At MRI RUN’s office, I helped move the PoE power for the Wi-Fi access points onto a single Aruba Instant On switch. I checked it had enough power budget (325 W spare), mapped the existing VLANs, recreated them on the new switch, then moved ports one by one without cutting Wi-Fi.',
    },
    proof: {
      fr: 'Je vérifie avant de brancher, et je migre sans coupure pour les utilisateurs.',
      en: 'I check before plugging in, and I migrate without downtime for users.',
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
