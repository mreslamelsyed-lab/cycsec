const data = require('./firebase/cysecx-3e43d-firebase-adminsdk-fbsvc-d0c15b33c0.json');
console.log('project_id:', data.project_id);
console.log('auth_domain:', data.auth_domain);
console.log('storage_bucket:', data.storage_bucket);
console.log('messaging_sender_id:', data.messaging_sender_id);
console.log('app_id:', data.app_id);
console.log('api_key_prefix:', (data.api_key || '').substring(0, 8));
console.log('has client_email:', data.client_email ? 'yes' : 'no');
