// Strictly ZERO runtime catalog imports — reusable memoized dossier bodies shared by Walkthrough & Directory views.
import { memo } from 'react';
import {
  AlertTriangle,
  Award,
  Compass,
  Flame,
  Gem,
  Shield,
  ShieldAlert,
  Skull,
  Swords,
  Target,
} from 'lucide-react';
import type {
  TOWER_OF_AGITO_FLOORS,
  TOWER_OF_AGITO_LOADOUTS,
  TOWER_OF_AGITO_PREPARATION,
} from '../../data/collectiblesAndEndgame';
import type {
  AchievementEntry,
  BestiaryEntry,
  EidolonEntry,
  EndgameMilestoneEntry,
  ExpertTrialEntry,
  LcieCrystalEntry,
  TaskEntry,
} from '../../types/guide';
import { RecoveryBadge } from '../ui/RecoveryBadge';
import { SpoilerText } from '../ui/SpoilerText';

export const BestiaryDossierBody = memo(function BestiaryDossierBody({
  entry,
}: {
  entry: BestiaryEntry;
}) {
  return (
    <div className="space-y-2 text-xs text-[var(--text-secondary)]">
      <div className="flex flex-wrap items-center gap-1.5">
        {entry.rubicusNumber !== undefined ? (
          <span className="t0-badge-crimson px-2 py-0.5 font-bold">
            Rubicus #{String(entry.rubicusNumber).padStart(2, '0')}
          </span>
        ) : (
          <span className="t0-badge-steel px-2 py-0.5 font-bold">
            Lookup Only · Personae
          </span>
        )}
        <span className="t0-badge-muted px-2 py-0.5 font-medium">
          {entry.category}
        </span>
        {entry.isBoss && (
          <span className="t0-stamp-brass px-2 py-0.5 text-xs">
            Priority Target
          </span>
        )}
        {entry.baseHp && (
          <span className="t0-badge-steel px-2 py-0.5 font-semibold">
            Base HP: {entry.baseHp}
          </span>
        )}
      </div>

      {entry.variants && (
        <p className="text-[11px] text-[var(--text-muted)]">
          <span className="font-semibold text-[var(--text-primary)]">Named Variants: </span>
          <SpoilerText text={entry.variants} />
        </p>
      )}

      <dl className="grid gap-1.5 sm:grid-cols-2">
        <div>
          <dt className="font-semibold text-[var(--text-primary)]">Locations / Missions</dt>
          <dd>
            <SpoilerText text={entry.locations} />
          </dd>
        </div>
        <div>
          <dt className="inline-flex items-center gap-1 font-semibold text-[var(--text-primary)]">
            <Target className="h-3.5 w-3.5 text-[var(--accent-crimson-strong)]" aria-hidden="true" />
            <span>Breaksight / Killsight</span>
          </dt>
          <dd className="font-mono text-[11px] text-[var(--accent-crimson-strong)]">
            <SpoilerText text={entry.sightWindow} />
          </dd>
        </div>
        <div>
          <dt className="inline-flex items-center gap-1 font-semibold text-[var(--text-primary)]">
            <Flame className="h-3.5 w-3.5 text-[var(--accent-brass-strong)]" aria-hidden="true" />
            <span>Damage Affinities</span>
          </dt>
          <dd>
            <SpoilerText text={entry.affinities} />
          </dd>
        </div>
        <div>
          <dt className="inline-flex items-center gap-1 font-semibold text-[var(--text-primary)]">
            <Shield className="h-3.5 w-3.5 text-[var(--accent-steel-strong)]" aria-hidden="true" />
            <span>Status Immunities</span>
          </dt>
          <dd>
            <SpoilerText text={entry.statusImmunities} />
          </dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="font-semibold text-[var(--text-primary)]">Drops &amp; Phantoma</dt>
          <dd>
            <SpoilerText text={entry.dropsAndPhantoma} />
          </dd>
        </div>
      </dl>

      <div className="t0-callout-steel p-2.5 text-[var(--text-primary)]">
        <p className="leading-relaxed">
          <span className="font-bold text-[var(--accent-steel-strong)]">Field Tactics: </span>
          <SpoilerText text={entry.tactics} />
        </p>
      </div>
    </div>
  );
});

export const TrialDossierBody = memo(function TrialDossierBody({
  trial,
  showFinis = true,
}: {
  trial: ExpertTrialEntry;
  showFinis?: boolean;
}) {
  return (
    <div className="space-y-2 text-xs text-[var(--text-secondary)]">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="t0-badge-crimson px-2 py-0.5 font-bold">
          Trial #{String(trial.number).padStart(2, '0')} · Ch. {trial.chapter}
        </span>
        <span className="t0-badge-brass px-2 py-0.5 font-semibold">
          Lv. {trial.level} · 12h · Max {trial.maxParty}
        </span>
        <span
          className={`px-2 py-0.5 font-bold ${
            trial.combatType === 'RTS' ? 't0-badge-steel' : 't0-badge-muted'
          }`}
        >
          {trial.combatType === 'RTS' ? 'RTS Sortie' : 'Combat'}
        </span>
        {trial.ft1Only && (
          <>
            <span className="t0-stamp-crimson px-2 py-0.5 text-xs">
              Missable · Ch. 7 FT1 Only
            </span>
            <RecoveryBadge status="next-playthrough" compact />
          </>
        )}
      </div>

      <dl className="grid gap-1.5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <dt className="inline-flex items-center gap-1 font-semibold text-[var(--text-primary)]">
            <Compass className="h-3.5 w-3.5 text-[var(--accent-steel-strong)]" aria-hidden="true" />
            <span>Region / Town Unlock</span>
          </dt>
          <dd>
            <SpoilerText text={trial.regionUnlock} />
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-[var(--text-primary)]">Officer Reward</dt>
          <dd className="font-medium text-[var(--accent-crystal-strong)]">
            <SpoilerText text={trial.officerReward} />
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-[var(--text-primary)]">
            {showFinis ? 'Agito / Finis Rewards' : 'Agito Reward'}
          </dt>
          <dd className="space-x-1">
            {showFinis && <span className="font-semibold text-[var(--text-primary)]">Agito:</span>}
            <span>
              <SpoilerText text={trial.agitoReward} />
            </span>
            {showFinis && (
              <>
                <span>·</span>
                <span className="t0-stamp-crimson px-1.5 py-0.5 text-[11px]">Finis</span>
                <span>
                  <SpoilerText text={trial.finisReward} />
                </span>
              </>
            )}
          </dd>
        </div>
      </dl>

      {trial.notes && (
        <p className="border-t border-dashed border-[var(--border-dashed)] pt-1.5 leading-relaxed">
          <SpoilerText text={trial.notes} />
        </p>
      )}
    </div>
  );
});

export const TaskDossierBody = memo(function TaskDossierBody({ task }: { task: TaskEntry }) {
  return (
    <div className="space-y-2 text-xs text-[var(--text-secondary)]">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="t0-badge-brass px-2 py-0.5 font-bold">
          Task #{String(task.number).padStart(2, '0')} · {task.breakLabel}
        </span>
        <span className="t0-badge-steel px-2 py-0.5 font-semibold">
          {task.category} · {task.location}
        </span>
        <span className="t0-badge-muted px-2 py-0.5">0h Clock Cost</span>
        {task.missableWarning && (
          <>
            <span className="t0-stamp-crimson px-2 py-0.5 text-xs">Missable</span>
            <RecoveryBadge status="next-playthrough" compact />
          </>
        )}
      </div>

      <dl className="grid gap-1.5 sm:grid-cols-2">
        <div>
          <dt className="font-semibold text-[var(--text-primary)]">Client</dt>
          <dd>
            <SpoilerText text={task.client} />
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-[var(--text-primary)]">Reward</dt>
          <dd className="font-semibold text-[var(--accent-crystal-strong)]">
            <SpoilerText text={task.reward} />
          </dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="font-semibold text-[var(--text-primary)]">Objective</dt>
          <dd className="text-[var(--text-primary)]">
            <SpoilerText text={task.objective} />
          </dd>
        </div>
      </dl>

      {task.missableWarning && (
        <div className="t0-callout-crimson flex items-start gap-2 p-2.5 text-[var(--text-primary)]">
          <AlertTriangle
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-crimson-strong)]"
            aria-hidden="true"
          />
          <p className="font-medium">
            <SpoilerText text={task.missableWarning} />
          </p>
        </div>
      )}

      {task.notes && (
        <p className="border-t border-dashed border-[var(--border-dashed)] pt-1.5 leading-relaxed">
          <SpoilerText text={task.notes} />
        </p>
      )}
    </div>
  );
});

export const CrystalDossierBody = memo(function CrystalDossierBody({
  crystal,
}: {
  crystal: LcieCrystalEntry;
}) {
  return (
    <div className="space-y-2 text-xs text-[var(--text-secondary)]">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="t0-badge-crystal px-2 py-0.5 font-bold">
          Crystal #{String(crystal.number).padStart(2, '0')} / 43
        </span>
        <span className="t0-badge-steel px-2 py-0.5 font-semibold">
          <SpoilerText text={crystal.area} />
        </span>
        <span className="t0-badge-muted px-2 py-0.5">{crystal.chapterGate}</span>
        {crystal.requiresSetzer && (
          <span className="t0-stamp-brass px-2 py-0.5 text-xs">
            Airship Setzer
          </span>
        )}
      </div>
      <p className="leading-relaxed text-[var(--text-primary)]">
        <Gem
          className="mr-1 inline h-3.5 w-3.5 text-[var(--accent-crystal-strong)]"
          aria-hidden="true"
        />
        <SpoilerText text={crystal.acquisition} />
      </p>
      {crystal.notes && (
        <p className="text-[11px] text-[var(--text-muted)]">
          <SpoilerText text={crystal.notes} />
        </p>
      )}
    </div>
  );
});

export const EidolonDossierBody = memo(function EidolonDossierBody({
  eidolon,
}: {
  eidolon: EidolonEntry;
}) {
  return (
    <div className="space-y-1.5 text-xs text-[var(--text-secondary)]">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="t0-badge-crimson px-2 py-0.5 font-bold">
          {eidolon.eidolonClass} Class
        </span>
        <span
          className={`px-2 py-0.5 ${
            eidolon.difficulty === 'Agito'
              ? 't0-stamp-crimson text-xs'
              : eidolon.difficulty === 'SO'
                ? 't0-stamp-brass text-xs'
                : 't0-badge-brass font-semibold'
          }`}
        >
          {eidolon.difficulty}
        </span>
        {eidolon.requiresNgPlus && (
          <span className="t0-stamp-steel px-2 py-0.5 text-xs">
            NG+ Codex
          </span>
        )}
      </div>
      <p className="leading-relaxed text-[var(--text-primary)]">
        <Swords
          className="mr-1 inline h-3.5 w-3.5 text-[var(--accent-crimson-strong)]"
          aria-hidden="true"
        />
        <SpoilerText text={eidolon.unlockMethod} />
      </p>
      {eidolon.notes && (
        <p className="text-[11px] text-[var(--text-muted)]">
          <SpoilerText text={eidolon.notes} />
        </p>
      )}
    </div>
  );
});

export const EndgameDossierBody = memo(function EndgameDossierBody({
  milestone,
}: {
  milestone: EndgameMilestoneEntry;
}) {
  return (
    <div className="space-y-2 text-xs text-[var(--text-secondary)]">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="t0-stamp-brass px-2 py-0.5 text-xs">
          {milestone.category}
        </span>
        <span className="t0-badge-steel px-2 py-0.5">
          <SpoilerText text={milestone.unlockWindow} />
        </span>
        <span className="t0-badge-crystal px-2 py-0.5 font-semibold">
          <SpoilerText text={milestone.reward} />
        </span>
      </div>
      <p className="leading-relaxed text-[var(--text-primary)]">
        <SpoilerText text={milestone.summary} />
      </p>
      <ol className="list-decimal space-y-1 pl-4 leading-relaxed">
        {milestone.steps.map((s, idx) => (
          <li key={idx}>
            <SpoilerText text={s} />
          </li>
        ))}
      </ol>
    </div>
  );
});

export const TowerPreparationGrid = memo(function TowerPreparationGrid({
  prep,
  loadouts,
}: {
  prep: typeof TOWER_OF_AGITO_PREPARATION;
  loadouts: typeof TOWER_OF_AGITO_LOADOUTS;
}) {
  return (
    <div className="space-y-3 text-xs">
      <div className="grid gap-2 md:grid-cols-2">
        {prep.map((item) => (
          <div key={item.title} className="t0-inset space-y-1 p-2.5">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent-brass-strong)]">
              {item.title}
            </p>
            <p className="leading-relaxed text-[var(--text-secondary)]">
              <SpoilerText text={item.text} />
            </p>
          </div>
        ))}
      </div>

      <div className="space-y-1.5">
        <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent-crimson-strong)]">
          Solo Survival Loadouts (Lv. 128 · Agito)
        </p>
        <div className="grid gap-2 md:grid-cols-2">
          {loadouts.map((entry, idx) => (
            <div
              key={entry.cadet}
              className={`space-y-1 p-2.5 ${idx === 0 ? 't0-callout-crimson' : 't0-inset'}`}
            >
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-codex text-sm font-bold text-[var(--text-primary)]">
                  {entry.cadet}
                </span>
                <span className={idx === 0 ? 't0-badge-crimson px-1.5 py-0.5 font-mono text-[10px]' : 't0-badge-steel px-1.5 py-0.5 font-mono text-[10px]'}>
                  {idx === 0 ? 'Primary' : 'Alternative'}
                </span>
              </div>
              <p className="font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                {entry.build}
              </p>
              <p className="leading-relaxed text-[var(--text-secondary)]">
                <SpoilerText text={entry.tactics} />
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});

export const TowerFloorTable = memo(function TowerFloorTable({
  floors,
}: {
  floors: typeof TOWER_OF_AGITO_FLOORS;
}) {
  return (
    <div
      tabIndex={0}
      aria-label="Tower of Agito 6-chamber tactical table"
      className="overflow-x-auto border border-[var(--border-subtle)] bg-[var(--bg-inset)]"
    >
      <table className="w-full min-w-[720px] border-collapse text-left text-xs">
        <thead>
          <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            <th scope="col" className="px-3 py-2">
              Chamber
            </th>
            <th scope="col" className="px-3 py-2">
              Enemies (Lv. 128)
            </th>
            <th scope="col" className="px-3 py-2">
              Spawn Ramp
            </th>
            <th scope="col" className="px-3 py-2">
              Safe Strategy
            </th>
            <th scope="col" className="px-3 py-2">
              Stairwell Chest &amp; Key Pickups
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--border-subtle)]">
          {floors.map((floor) => (
            <tr
              key={floor.chamber}
              className={floor.keyPickup ? 'bg-[var(--accent-brass-soft)]' : undefined}
            >
              <td className="whitespace-nowrap px-3 py-2.5 font-mono font-bold text-[var(--text-primary)]">
                <div>Chamber {floor.chamber}</div>
                <div className="font-sans text-[11px] font-medium text-[var(--text-muted)]">
                  {floor.name}
                </div>
              </td>
              <td className="px-3 py-2.5 font-semibold text-[var(--accent-crimson-strong)]">
                {floor.mandatoryEnemies}
                <div className="font-mono text-[10px] text-[var(--text-muted)]">
                  Lv. {floor.enemyLevel}
                </div>
              </td>
              <td className="px-3 py-2.5 text-[var(--text-secondary)]">
                {floor.spawnNotes}
              </td>
              <td className="px-3 py-2.5 leading-relaxed text-[var(--text-primary)]">
                <SpoilerText text={floor.safeStrategy} />
              </td>
              <td className="space-y-1.5 px-3 py-2.5 text-[var(--text-secondary)]">
                <div>
                  <SpoilerText text={floor.stairwellChest} />
                </div>
                {floor.keyPickup && (
                  <span className="t0-badge-crystal inline-block px-2 py-0.5 font-semibold">
                    Key Pickup: <SpoilerText text={floor.keyPickup} />
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});

export const AchievementDossierBody = memo(function AchievementDossierBody({
  ach,
}: {
  ach: AchievementEntry;
}) {
  return (
    <div className="space-y-2 text-xs text-[var(--text-secondary)]">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="t0-badge-brass px-2 py-0.5 font-bold">
          #{String(ach.number).padStart(2, '0')} · {ach.psGrade}
        </span>
        {ach.xboxGamerscore > 0 && (
          <span className="t0-badge-crystal px-2 py-0.5 font-bold">
            {ach.xboxGamerscore}G
          </span>
        )}
        <span
          className={`px-2 py-0.5 ${
            ach.tag === 'Ch. 7 Cutoff'
              ? 't0-stamp-crimson text-xs'
              : 't0-badge-muted font-bold'
          }`}
        >
          {ach.tag === 'Ch. 7 Cutoff' ? 'Missable · Ch. 7 Cutoff' : ach.tag}
        </span>
        {ach.name === 'Perfect Marks' && (
          <span className="t0-stamp-brass px-2 py-0.5 text-xs">S-Rank</span>
        )}
      </div>
      <p className="font-medium text-[var(--text-primary)]">
        <Award
          className="mr-1 inline h-3.5 w-3.5 text-[var(--accent-brass-strong)]"
          aria-hidden="true"
        />
        <SpoilerText text={ach.description} />
      </p>
      <p className="leading-relaxed">
        {ach.tag === 'Ch. 7 Cutoff' ? (
          <ShieldAlert
            className="mr-1 inline h-3.5 w-3.5 text-[var(--accent-crimson-strong)]"
            aria-hidden="true"
          />
        ) : (
          <Skull
            className="mr-1 inline h-3.5 w-3.5 text-[var(--accent-steel-strong)]"
            aria-hidden="true"
          />
        )}
        <SpoilerText text={ach.guideTip} />
      </p>
    </div>
  );
});
