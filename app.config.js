// Extends app.json. The GitHub Pages build serves the web app from /<repo>, so it sets
// EXPO_BASE_URL; local development and the phone app are served from the root.

// Expo's Android template asks for these, but the app works entirely offline. Builds people
// install drop them; development builds keep them because they load code over the network.
const UNUSED_ANDROID_PERMISSIONS = [
  'android.permission.INTERNET',
  'android.permission.SYSTEM_ALERT_WINDOW',
  'android.permission.READ_EXTERNAL_STORAGE',
  'android.permission.WRITE_EXTERNAL_STORAGE',
];
// EAS sets EAS_BUILD_PROFILE on its build machines. "preview" is the test build for a phone.
const isReleaseBuild = ['production', 'preview'].includes(process.env.EAS_BUILD_PROFILE);

module.exports = ({ config }) => ({
  ...config,
  android: {
    ...config.android,
    ...(isReleaseBuild ? { blockedPermissions: UNUSED_ANDROID_PERMISSIONS } : null),
  },
  experiments: {
    ...config.experiments,
    ...(process.env.EXPO_BASE_URL ? { baseUrl: process.env.EXPO_BASE_URL } : null),
  },
});
