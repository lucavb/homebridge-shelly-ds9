import type { EM, EM1, EM1Data, EMData } from '@lucavb/shellies-ds9';

import { EnergyMeterAbility } from '../src/abilities/energy-meter.ts';

declare const em: EM;
declare const emData: EMData;
declare const em1: EM1;
declare const em1Data: EM1Data;
declare const profile: 'triphase' | 'monophase';

const threePhase = { meter: em, data: emData };
const monoPhases = [{ meter: em1, data: em1Data }, { meter: em1 }, { meter: em1 }] as const;

new EnergyMeterAbility('triphase', threePhase);
new EnergyMeterAbility('triphase', { meter: em });
new EnergyMeterAbility('monophase', monoPhases);

// @ts-expect-error A three-phase profile requires an EM source.
new EnergyMeterAbility('triphase', monoPhases);
// @ts-expect-error A monophase profile requires exactly three EM1 sources.
new EnergyMeterAbility('monophase', threePhase);
// @ts-expect-error An unresolved profile cannot be paired with one specific source.
new EnergyMeterAbility(profile, threePhase);
// @ts-expect-error A monophase source must have three phases.
new EnergyMeterAbility('monophase', [monoPhases[0], monoPhases[1]]);
// @ts-expect-error EMData cannot accompany an EM1 meter.
new EnergyMeterAbility('monophase', [{ meter: em1, data: emData }, monoPhases[1], monoPhases[2]]);
// @ts-expect-error EM1Data cannot accompany an EM meter.
new EnergyMeterAbility('triphase', { meter: em, data: em1Data });
