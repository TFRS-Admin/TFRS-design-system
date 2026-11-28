import * as React from 'react';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

// Field gives its control an id, aria-describedby, aria-invalid and aria-required through context, so it works the
// same for Input, Textarea, SelectTrigger and Combobox (Select's root can't take an id, its trigger can).
const FieldContext = React.createContext(null);

export function useFieldControl({ id, invalid, ...props } = {}) {
  const f = React.useContext(FieldContext);
  if (!f) return { id, invalid, ...props };
  return {
    ...props,
    id: id ?? f.id,
    invalid: invalid ?? f.invalid,
    'aria-required': props['aria-required'] ?? (f.required || undefined),
    'aria-describedby': [f.describedBy, props['aria-describedby']].filter(Boolean).join(' ') || undefined,
  };
}

function Field({ label, hint, error, required, className, children, id: idProp }) {
  const auto = React.useId();
  const id = idProp || auto;
  const hintId = hint ? `${id}-hint` : undefined;
  const errId = error ? `${id}-error` : undefined;
  const ctx = React.useMemo(() => ({ id, invalid: !!error || undefined, required, describedBy: [hintId, errId].filter(Boolean).join(' ') }), [id, error, required, hintId, errId]);
  return (
    <FieldContext.Provider value={ctx}>
      <div className={cn('grid gap-1.5', className)}>
        {label && <Label htmlFor={id} required={required}>{label}</Label>}
        {children}
        {hint && !error && <p id={hintId} className="text-2xs text-muted-foreground">{hint}</p>}
        {error && <p id={errId} role="alert" className="text-2xs font-medium text-destructive-text">{error}</p>}
      </div>
    </FieldContext.Provider>
  );
}

export { Field };
