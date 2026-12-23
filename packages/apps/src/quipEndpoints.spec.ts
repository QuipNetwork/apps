// Copyright 2017-2026 @polkadot/apps authors & contributors
// SPDX-License-Identifier: Apache-2.0

/// <reference types="@polkadot/dev-test/globals.d.ts" />

import { quipChains } from '../../apps-config/src/endpoints/quip.js';
import { getFailoverUrls, QUIP_DEFAULT_URL, QUIP_URLS } from './quipEndpoints.js';

const [BOOTNODE_3, BOOTNODE_2, BOOTNODE_1] = QUIP_URLS;

describe('Quip bootnode failover', (): void => {
  it('starts on bootnode-3 and lists every provider the branding knows', (): void => {
    expect(QUIP_DEFAULT_URL).toBe('wss://bootnode-3.aglais.quip.network:20049/rpc');
    expect([...QUIP_URLS].sort()).toEqual(Object.values(quipChains[0].providers).sort());
  });

  it('rotates for the default, saved or not', (): void => {
    expect(getFailoverUrls(BOOTNODE_3, false)).toEqual([BOOTNODE_3, BOOTNODE_2, BOOTNODE_1]);
  });

  it('stays on an endpoint the visitor saved', (): void => {
    expect(getFailoverUrls(BOOTNODE_2, false)).toBe(undefined);
    expect(getFailoverUrls(BOOTNODE_1, false)).toBe(undefined);
    expect(getFailoverUrls('ws://127.0.0.1:9944', false)).toBe(undefined);
  });

  it('stays on the endpoint of a ?rpc= link, even the default one', (): void => {
    expect(getFailoverUrls(BOOTNODE_3, true)).toBe(undefined);
    expect(getFailoverUrls(BOOTNODE_1, true)).toBe(undefined);
  });
});
