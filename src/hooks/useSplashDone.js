import { useEffect, useState } from 'react';
import { isSplashDone, onSplashDone } from '../lib/splash';

/** True once the boot splash has started lifting. Use it to hold back entrance animations. */
export function useSplashDone() {
    const [done, setDone] = useState(isSplashDone);
    useEffect(() => onSplashDone(() => setDone(true)), []);
    return done;
}
