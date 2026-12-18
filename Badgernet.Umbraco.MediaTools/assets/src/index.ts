import { UmbEntryPointOnInit } from '@umbraco-cms/backoffice/extension-api';
import { UMB_AUTH_CONTEXT } from '@umbraco-cms/backoffice/auth';


// load up the manifests here.
import { manifests as dashboardManifests } from './dashboards/manifest.ts';
import { manifests as contextManifests } from './context/manifest.ts';
import { client } from './api/client.gen.js';

const manifests: Array<UmbExtensionManifest> = [
    ...dashboardManifests,
	...contextManifests

];

export const onInit: UmbEntryPointOnInit = (_host, extensionRegistry) => {
    
    // register manifests here. 
    extensionRegistry.registerMany(manifests);

	// consume auth context here
    _host.consumeContext(UMB_AUTH_CONTEXT, (_authContext) => {
		if (!_authContext) return;

		// Sets baseUrl and credentials (the backoffice auth cookie) and Umbraco's default
		// interceptors. Replaces a manual Bearer header from getLatestToken(), which
		// Umbraco 19 removed (cookie auth only); configureClient exists since 17.3.
		_authContext.configureClient(client);
		
	});
};
