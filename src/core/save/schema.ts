import * as v from 'valibot';

const scopeData = v.record(v.string(), v.unknown());

/** The save envelope, checked after migrations and before the game touches it. */
export const SaveSchema = v.object({
  version: v.pipe(v.number(), v.integer(), v.minValue(1)),
  savedAt: v.number(),
  lastTick: v.number(),
  data: v.object({
    run: scopeData,
    prestige: scopeData,
    permanent: scopeData,
  }),
});

export type SaveEnvelope = v.InferOutput<typeof SaveSchema>;
