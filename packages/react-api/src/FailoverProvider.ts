// Copyright 2017-2026 @polkadot/react-api authors & contributors
// SPDX-License-Identifier: Apache-2.0

import { WsProvider } from '@polkadot/api';

// Opening a connection normally takes 1 to 3 seconds
const CONNECT_TIMEOUT = 8000;
// Shorter than the 2.5 seconds of WsProvider, since the next try goes to another server
const RETRY_DELAY = 1000;

/**
 * Quip: a WsProvider that rotates through its endpoints and gives up on one that
 * doesn't answer.
 *
 * WsProvider already moves to the next endpoint when a connection closes, but it
 * has no limit on opening one. A server that accepts the connection and then
 * stays silent holds it until the browser gives up, 30 seconds or more later.
 *
 * Its own auto-connect is off here, because disconnect(), the only way to drop a
 * connection that is still opening, turns that off for good.
 */
export class FailoverProvider extends WsProvider {
  constructor (endpoints: string[]) {
    super(endpoints, false);

    this.on('disconnected', (): void => {
      setTimeout(() => this.#open(), RETRY_DELAY);
    });

    this.#open();
  }

  #open (): void {
    this.connect().catch(console.error);

    const endpoint = this.endpoint;
    const timer = setTimeout((): void => {
      console.error(`No answer from ${endpoint} in ${CONNECT_TIMEOUT / 1000}s, trying the next endpoint`);
      this.disconnect().catch(console.error);
    }, CONNECT_TIMEOUT);

    const stop = (): void => {
      clearTimeout(timer);
      unsubConnected();
      unsubDisconnected();
    };

    const unsubConnected = this.on('connected', stop);
    const unsubDisconnected = this.on('disconnected', stop);
  }
}
