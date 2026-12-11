import type { Cover, EM, Humidity, Light, RGB, RGBW, Switch, Temperature } from '@lucavb/shellies-ds9';

import type { AddonSensorOptions, CoverOptions, LightOptions, SwitchOptions } from '../src/config.ts';
import { DeviceDelegate } from '../src/device-delegates/base.ts';

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
type Expect<T extends true> = T;

abstract class ComponentOptionsProbe extends DeviceDelegate {
    check(
        switchComponent: Switch,
        cover: Cover,
        light: Light,
        rgb: RGB | RGBW,
        sensor: Temperature | Humidity,
        switchOrCover: Switch | Cover,
        meter: EM,
    ) {
        const switchOptions = this.getComponentOptions(switchComponent);
        const coverOptions = this.getComponentOptions(cover);
        const lightOptions = this.getComponentOptions(light);
        const colorOptions = this.getComponentOptions(rgb);
        const sensorOptions = this.getComponentOptions(sensor);
        const unionOptions = this.getComponentOptions(switchOrCover);

        type SwitchInference = Expect<Equal<typeof switchOptions, SwitchOptions | undefined>>;
        type CoverInference = Expect<Equal<typeof coverOptions, CoverOptions | undefined>>;
        type LightInference = Expect<Equal<typeof lightOptions, LightOptions | undefined>>;
        type ColorInference = Expect<Equal<typeof colorOptions, LightOptions | undefined>>;
        type SensorInference = Expect<Equal<typeof sensorOptions, AddonSensorOptions | undefined>>;
        type UnionInference = Expect<Equal<typeof unionOptions, SwitchOptions | CoverOptions | undefined>>;
        const assertions: [
            SwitchInference,
            CoverInference,
            LightInference,
            ColorInference,
            SensorInference,
            UnionInference,
        ] = [true, true, true, true, true, true];
        void assertions;
        void lightOptions;
        void colorOptions;
        void sensorOptions;
        void unionOptions;

        // @ts-expect-error a switch cannot be requested as cover options
        this.getComponentOptions<CoverOptions>(switchComponent);
        // @ts-expect-error energy meters have no mapped component options
        this.getComponentOptions(meter);
        // @ts-expect-error cover-only types are not possible for a switch
        const invalidSwitchType: 'door' = switchOptions!.type!;
        // @ts-expect-error switch-only types are not possible for a cover
        const invalidCoverType: 'outlet' = coverOptions!.type!;
        void invalidSwitchType;
        void invalidCoverType;
    }
}

export type { ComponentOptionsProbe };
