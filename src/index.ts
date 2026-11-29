import { LunaClient } from '@kitsuned/webos-luna-isomorphic-client';
import type { LunaResponse } from '@kitsuned/webos-luna-isomorphic-client';

type LunaParams = Parameters<LunaClient['subscribe']>[1];

declare const PalmSystem: {
	identifier?: string;
};

declare const PalmServiceBridge: new () => {
	onservicecallback: (message: string) => void;
	call(uri: string, payload: string): void;
	cancel(): void;
};

export class LunaBridge extends LunaClient {
	get id(): string | null {
		return typeof PalmSystem === 'undefined' ? null : (PalmSystem.identifier ?? null);
	}

	subscribe<T extends LunaParams>(
		uri: string,
		params: LunaParams,
		callback: (response: LunaResponse<T>) => void,
	): () => void {
		const bridge = new PalmServiceBridge();

		bridge.onservicecallback = message => {
			let response: LunaResponse<T> & { rawBody?: string };
			try {
				response = JSON.parse(message) as LunaResponse<T>;
			} catch {
				response = {
					returnValue: false,
					errorText: 'Unprocessable Luna response',
					rawBody: message,
				};
			}
			callback(response);
		};

		bridge.call(uri, JSON.stringify(params));

		return () => bridge.cancel();
	}
}
