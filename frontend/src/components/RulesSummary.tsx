import clsx from 'clsx';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { LIST_RULES } from '../config';

interface Props {
  speciesCount: number;
  totalWeight: number;
}

export function RulesSummary({ speciesCount, totalWeight }: Props) {
  const speciesOk = speciesCount >= LIST_RULES.MIN_SPECIES;
  const weightOk = totalWeight <= LIST_RULES.MAX_TOTAL_WEIGHT_HG;
  const allOk = speciesOk && weightOk;

  return (
    <div className="card p-4">
      <div className="mb-2 flex items-center gap-2 font-semibold">
        {allOk ? (
          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
        ) : (
          <AlertTriangle className="h-5 w-5 text-amber-600" />
        )}
        List rules
      </div>
      <ul className="space-y-1 text-sm">
        <li className={clsx(speciesOk ? 'text-emerald-700' : 'text-amber-700')}>
          Unique species: <b>{speciesCount}</b> / min {LIST_RULES.MIN_SPECIES}
        </li>
        <li className={clsx(weightOk ? 'text-emerald-700' : 'text-amber-700')}>
          Total weight: <b>{totalWeight}</b> hg / max {LIST_RULES.MAX_TOTAL_WEIGHT_HG} hg
        </li>
      </ul>
    </div>
  );
}
