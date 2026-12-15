import { describe, expect, jest, test } from '@jest/globals';

import { AppState, Platform } from 'react-native';

/** Behaves like Android's player: reaching the end leaves it set to play, so a seek restarts it. */
class MockPlayer {
  isLoaded = true;
  wantsToPlay = false;
  ended = false;
  starts = 0;
  listener: (status: { didJustFinish: boolean }) => void = () => {};
  get playing() {
    return this.wantsToPlay && !this.ended;
  }
  addListener(_: string, fn: MockPlayer['listener']) {
    this.listener = fn;
  }
  play() {
    this.wantsToPlay = true;
    if (!this.ended) this.starts++;
  }
  pause() {
    this.wantsToPlay = false;
  }
  async seekTo() {
    if (this.ended && this.wantsToPlay) this.starts++;
    this.ended = false;
  }
  finish() {
    this.ended = true;
    this.listener({ didJustFinish: true });
  }
}

const mockPlayers: MockPlayer[] = [];
jest.mock('expo-audio', () => ({
  createAudioPlayer: () => {
    const p = new MockPlayer();
    mockPlayers.push(p);
    return p;
  },
  setAudioModeAsync: async () => {},
}));

const flush = () => new Promise((resolve) => setImmediate(resolve));

describe('sounds on Android', () => {
  test('plays each press once, and again on the next press', async () => {
    jest.replaceProperty(Platform, 'OS', 'android');
    const onChange = jest.spyOn(AppState, 'addEventListener');
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { initSounds, playKey } = require('./sounds') as typeof import('./sounds');
    initSounds();
    const starts = () => mockPlayers.reduce((n, p) => n + p.starts, 0);

    for (let press = 1; press <= 10; press++) {
      playKey('5');
      const active = mockPlayers.find((p) => p.playing)!;
      active.finish();
      await flush();
      expect(mockPlayers.some((p) => p.playing)).toBe(false);
      expect(starts()).toBe(press);
    }

    // Coming back to the app rewinds every sound; none of them may start.
    onChange.mock.calls[0][1]('active');
    await flush();
    expect(mockPlayers.some((p) => p.playing)).toBe(false);
    expect(starts()).toBe(10);
  });
});
