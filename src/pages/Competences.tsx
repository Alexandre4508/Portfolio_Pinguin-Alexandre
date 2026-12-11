import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Briefcase, GraduationCap, Heart, RotateCcw, Check, Sparkles, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { DOMAINS, NEEDS, PROJECTS, SKILLS, TASKS, type Context, type SkillId } from '@/data/skills';

const UI = {
  fr: {
    title: 'Moteur de compétences',
    intro:
      'Vous cherchez quelqu’un pour un besoin précis ? Cliquez sur ce qui vous intéresse. Je vous montre tout ce que j’ai réellement fait avec, en stage ou en projet.',
    step1: '1. Votre besoin',
    step2: '2. Ou choisissez les compétences une par une',
    reset: 'Tout effacer',
    all: 'Tout afficher',
    empty: 'Choisissez un besoin ou une compétence au-dessus, les tâches apparaîtront ici.',
    tasks: 'tâches',
    task: 'tâche',
    projects: 'projets',
    project: 'projet',
    inCompany: 'en entreprise',
    proof: 'Ce que ça montre',
    strength: 'Combien de fois j’ai mis en pratique',
    ctx: { stage: 'Stage en entreprise', projet: 'Projet BUT', perso: 'Perso' } as Record<Context, string>,
    contact: 'Ça correspond à ce que vous cherchez ? Parlons-en.',
    contactBtn: 'Me contacter',
    share: 'Le lien de la page garde votre sélection, vous pouvez le partager.',
  },
  en: {
    title: 'Skills finder',
    intro:
      'Looking for someone for a specific need? Click what matters to you. I’ll show you everything I’ve actually done with it, during my internship or in projects.',
    step1: '1. Your need',
    step2: '2. Or pick skills one by one',
    reset: 'Clear',
    all: 'Show everything',
    empty: 'Pick a need or a skill above and the matching tasks will show up here.',
    tasks: 'tasks',
    task: 'task',
    projects: 'projects',
    project: 'project',
    inCompany: 'in a company',
    proof: 'What it shows',
    strength: 'How often I’ve put it into practice',
    ctx: { stage: 'Company internship', projet: 'University project', perso: 'Personal' } as Record<Context, string>,
    contact: 'Sounds like what you need? Let’s talk.',
    contactBtn: 'Contact me',
    share: 'The page link keeps your selection, so you can share it.',
  },
};

const CTX_ICON: Record<Context, typeof Briefcase> = { stage: Briefcase, projet: GraduationCap, perso: Heart };
const CTX_ORDER: Record<Context, number> = { stage: 0, projet: 1, perso: 2 };

const skillById = Object.fromEntries(SKILLS.map((s) => [s.id, s]));
const domainById = Object.fromEntries(DOMAINS.map((d) => [d.id, d]));

// Petit compteur animé
const Counter = ({ value }: { value: number }) => {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    let frame = 0;
    const start = shown;
    const steps = 15;
    let i = 0;
    const tick = () => {
      i++;
      setShown(Math.round(start + ((value - start) * i) / steps));
      if (i < steps) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return <span className="tabular-nums">{shown}</span>;
};

const Competences = () => {
  const { language } = useLanguage();
  const ui = UI[language];
  const [params, setParams] = useSearchParams();

  const selected = useMemo(() => {
    const raw = params.get('c');
    if (!raw) return new Set<SkillId>();
    return new Set(raw.split(',').filter((id) => id in skillById) as SkillId[]);
  }, [params]);

  const setSelected = (next: Set<SkillId>) => {
    if (next.size === 0) setParams({}, { replace: true });
    else setParams({ c: [...next].join(',') }, { replace: true });
  };

  const toggleSkill = (id: SkillId) => {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelected(next);
  };

  const isNeedActive = (skills: SkillId[]) =>
    skills.length === selected.size && skills.every((s) => selected.has(s));

  const applyNeed = (skills: SkillId[]) => {
    setSelected(isNeedActive(skills) ? new Set() : new Set(skills));
  };

  const countBySkill = useMemo(() => {
    const m: Record<string, number> = {};
    TASKS.forEach((t) => t.skills.forEach((s) => (m[s] = (m[s] ?? 0) + 1)));
    return m;
  }, []);

  const results = useMemo(() => {
    if (selected.size === 0) return [];
    return TASKS.map((t) => ({ task: t, matched: t.skills.filter((s) => selected.has(s)) }))
      .filter((r) => r.matched.length > 0)
      .sort(
        (a, b) =>
          b.matched.length - a.matched.length ||
          CTX_ORDER[PROJECTS[a.task.project].context] - CTX_ORDER[PROJECTS[b.task.project].context],
      );
  }, [selected]);

  const projectCount = new Set(results.map((r) => r.task.project)).size;
  const companyCount = results.filter((r) => PROJECTS[r.task.project].context === 'stage').length;
  const maxCount = Math.max(...Object.values(countBySkill));
  // la clé change à chaque sélection pour rejouer l'animation des cartes
  const animKey = [...selected].sort().join('-');

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-10 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-tech-blue-light text-primary px-4 py-1 rounded-full text-sm font-medium mb-4">
            <Sparkles size={16} /> Portfolio 2.0
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">{ui.title}</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">{ui.intro}</p>
        </div>

        {/* Besoins */}
        <section className="mb-8">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500 mb-3">{ui.step1}</h2>
          <div className="flex flex-wrap gap-3">
            {NEEDS.map((n) => {
              const active = isNeedActive(n.skills);
              return (
                <button
                  key={n.id}
                  onClick={() => applyNeed(n.skills)}
                  className={`px-5 py-3 rounded-xl font-semibold transition-all duration-300 shadow-sm border-2 ${
                    active
                      ? 'bg-primary text-white border-primary shadow-lg scale-105'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-primary hover:text-primary'
                  }`}
                >
                  {n.label[language]}
                </button>
              );
            })}
          </div>
        </section>

        {/* Compétences par domaine */}
        <section className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between mb-4 gap-4 flex-wrap">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">{ui.step2}</h2>
            <div className="flex gap-2">
              <button
                onClick={() => setSelected(new Set(SKILLS.map((s) => s.id)))}
                className="text-sm px-3 py-1 rounded-lg border border-gray-200 text-gray-600 hover:text-primary hover:border-primary"
              >
                {ui.all}
              </button>
              {selected.size > 0 && (
                <button
                  onClick={() => setSelected(new Set())}
                  className="text-sm px-3 py-1 rounded-lg border border-gray-200 text-gray-600 hover:text-red-600 hover:border-red-300 flex items-center gap-1"
                >
                  <RotateCcw size={14} /> {ui.reset}
                </button>
              )}
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DOMAINS.map((d) => (
              <div key={d.id}>
                <div className="flex items-center gap-2 mb-2">
                  <span className={`w-3 h-3 rounded-full ${d.color}`} />
                  <h3 className="font-semibold text-gray-800">{d.label[language]}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {SKILLS.filter((s) => s.domain === d.id).map((s) => {
                    const on = selected.has(s.id);
                    return (
                      <button
                        key={s.id}
                        onClick={() => toggleSkill(s.id)}
                        aria-pressed={on}
                        className={`text-sm px-3 py-1.5 rounded-full border transition-all duration-200 flex items-center gap-1 ${
                          on ? `${d.color} text-white border-transparent shadow` : `${d.soft} hover:shadow`
                        }`}
                      >
                        {on && <Check size={14} />}
                        {s.label[language]}
                        <span className={`text-xs ml-1 ${on ? 'text-white/80' : 'opacity-60'}`}>{countBySkill[s.id] ?? 0}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Résultats */}
        {selected.size === 0 ? (
          <div className="text-center text-gray-500 py-16 border-2 border-dashed border-gray-200 rounded-xl">
            {ui.empty}
          </div>
        ) : (
          <>
            <div className="grid lg:grid-cols-3 gap-6 mb-8">
              <div className="bg-gradient-to-br from-primary to-secondary text-white rounded-xl p-6 shadow-lg flex flex-col justify-center">
                <div className="text-5xl font-bold mb-1">
                  <Counter value={results.length} />
                </div>
                <div className="text-blue-100">
                  {results.length > 1 ? ui.tasks : ui.task} · {projectCount} {projectCount > 1 ? ui.projects : ui.project}
                </div>
                {companyCount > 0 && (
                  <div className="mt-3 inline-flex items-center gap-2 bg-white/20 rounded-lg px-3 py-1 text-sm w-fit">
                    <Briefcase size={14} /> {companyCount} {ui.inCompany}
                  </div>
                )}
              </div>
              <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-lg">
                <h3 className="text-sm font-semibold text-gray-500 mb-3">{ui.strength}</h3>
                <div className="space-y-2 max-h-56 overflow-y-auto pr-2">
                  {[...selected]
                    .sort((a, b) => (countBySkill[b] ?? 0) - (countBySkill[a] ?? 0))
                    .map((id) => {
                      const s = skillById[id];
                      const n = countBySkill[id] ?? 0;
                      return (
                        <div key={id} className="flex items-center gap-3">
                          <span className="text-sm text-gray-700 w-48 shrink-0 truncate" title={s.label[language]}>
                            {s.label[language]}
                          </span>
                          <div className="flex-1 bg-gray-100 rounded-full h-3 overflow-hidden">
                            <div
                              key={animKey}
                              className={`h-full rounded-full ${domainById[s.domain].color} skill-bar`}
                              style={{ width: `${(n / maxCount) * 100}%` }}
                            />
                          </div>
                          <span className="text-sm font-semibold text-gray-600 w-6 text-right">{n}</span>
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>

            <div key={animKey} className="grid md:grid-cols-2 gap-5">
              {results.map(({ task, matched }, i) => {
                const p = PROJECTS[task.project];
                const Icon = CTX_ICON[p.context];
                return (
                  <article
                    key={task.id}
                    className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-5 border-l-4 border-primary task-pop"
                    style={{ animationDelay: `${Math.min(i, 12) * 60}ms` }}
                  >
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className="text-sm font-semibold text-gray-800">{p.name[language]}</span>
                      <span
                        className={`text-xs px-2 py-1 rounded-full flex items-center gap-1 shrink-0 ${
                          p.context === 'stage'
                            ? 'bg-green-100 text-green-800'
                            : p.context === 'perso'
                              ? 'bg-pink-100 text-pink-800'
                              : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        <Icon size={12} /> {ui.ctx[p.context]}
                      </span>
                    </div>
                    <p className="text-gray-700 leading-relaxed mb-3">{task.text[language]}</p>
                    <p className="text-sm text-gray-500 italic mb-3">
                      <span className="not-italic font-medium text-gray-600">{ui.proof} : </span>
                      {task.proof[language]}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {task.skills.map((s) => {
                        const on = matched.includes(s);
                        const d = domainById[skillById[s].domain];
                        return (
                          <span
                            key={s}
                            className={`text-xs px-2 py-0.5 rounded-full border ${
                              on ? `${d.color} text-white border-transparent` : 'bg-gray-50 text-gray-400 border-gray-200'
                            }`}
                          >
                            {skillById[s].label[language]}
                          </span>
                        );
                      })}
                    </div>
                  </article>
                );
              })}
            </div>

            <p className="text-center text-xs text-gray-400 mt-6">{ui.share}</p>

            <div className="mt-10 bg-gradient-to-r from-secondary to-primary text-white rounded-xl p-8 text-center shadow-lg">
              <p className="text-xl font-semibold mb-4">{ui.contact}</p>
              <Link
                to="/contact"
                className="bg-white text-primary hover:bg-gray-100 px-6 py-3 rounded-lg font-semibold inline-flex items-center"
              >
                {ui.contactBtn} <ArrowRight className="ml-2" size={18} />
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Competences;
