// Reactive Listen Together state, driven by the Rust `lt-state` event. The modal + home-header
// button read this; mutations go through `api` commands. context/19.
import type { LtPermission, LtState, LtUser } from './api';

export const lt = $state<LtState>({
	status: 'disconnected',
	role: 'none',
	requesting: false,
	roomCode: null,
	myId: null,
	serverUrl: '',
	defaultServerUrl: '',
	autoAdmit: false,
	myPermission: 'request_songs',
	users: [],
	currentTrack: null,
	queue: [],
	pendingJoins: [],
	suggestions: []
});

/** True when we're in (or joining) a room. */
export function inRoom(): boolean {
	return lt.role !== 'none';
}

/** Effective permission for this client ('control' when host or outside a room). */
export function myPermission(): LtPermission {
	if (lt.role !== 'guest') return 'control';
	return lt.myPermission ?? 'request_songs';
}

/** Effective permission for a listed room user. */
export function userPermission(u: LtUser): LtPermission {
	return u.permission ?? 'request_songs';
}

/** Replace the reactive state from a fresh `lt-state` snapshot. */
export function applyLtState(s: LtState) {
	Object.assign(lt, {
		...s,
		myPermission: s.myPermission ?? 'request_songs',
		users: s.users.map((u) => ({
			...u,
			permission: u.permission ?? 'request_songs'
		}))
	});
}
