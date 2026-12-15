LUMERA 360 — DESKTOP ELITE V16.1

This is the complete student website built from the stable iPad V15.5 Classroom Edition. It retains all original lesson files, Firebase client settings, and V12 security-rule compatibility. The desktop dashboard adds a fixed navigation rail, published updates beside the learning dashboard, global class-scoped search, dedicated study materials, local browser bookmarks, and a classroom lesson launcher. Bookmarks are local to each browser/account, not Firebase-synchronized. Existing learning history, attempts, profile and cloud content use the same Firebase paths as Android and iPad. Videos open in YouTube/browser. Not every lesson supports advanced drawing tools; existing tool availability is unchanged.

DEPLOY A SEPARATE PREVIEW FIRST
1. On GitHub, create a public repository named lumera360-web (no README needed).
2. In GitHub Desktop, clone that repository to a new local folder. Copy all extracted files (including .nojekyll, lessons, index.html and manifest.webmanifest) into its root. Do not copy a wrapper folder or delete .git. Commit with summary: Lumera 360 V16 - Desktop Elite. Publish branch or Push origin.
3. GitHub repository Settings > Pages > Deploy from a branch > main > / (root) > Save. Check Actions for deployment success.
4. Expected address (after successful deployment): https://10minutestutor-png.github.io/lumera360-web/
5. Firebase Authentication > Settings > Authorized domains: confirm 10minutestutor-png.github.io is listed. It is already used for the Admin Studio and iPad. Keep the existing Firebase project and V12 Firestore rules. No secrets or admin private keys should be uploaded.
6. Test existing login, a new account, the selected class, profile photo, a published post, a question update, a completed test, and classroom drawing and fullscreen. Test in Chrome/Edge on the actual classroom computer. Browser popup Google sign-in and fullscreen depend on browser permissions.
7. Only after successful testing, back up the current xylem-chemistry-studio repository and replace its root with V16 if you want to retain the original website URL. Do not change the Android or iPad repositories.

INSTALL (OPTIONAL)
Once served over HTTPS, the PWA manifest and service worker allow supported browsers to offer an install option. The icon and name are retained. The online student site requires internet for access verification and cloud data; the offline shell is intended to show a branded reconnect experience after a successful online load.

SECURITY AND TESTING
Client-side login gates do not make static lesson files private on a public GitHub Pages repository. Published content and student data are controlled by the existing Firestore rules; practice scores are for self-study. Live Firebase, production PWA installation and real classroom fullscreen/pen behavior have not been tested for this release. The isolated Chromium preview with mock student data passed search, bookmarks, materials, class 9 navigation, quiz exit/cancel, themes, and mobile navigation. The mock was never included in this package.

V16.1 UPDATE FOR EXISTING WEBSITE
Copy the complete extracted files into the existing lumera360-web repository root, replacing files, preserving .git. Commit and push. V16.1 adds a lesson-only stylesheet to correct ink swatches, improve light-mode header contrast, fit more tools into two columns, and reduce model height on shorter desktop screens. Drawing, fullscreen and reveal-scroll scripts are unchanged. Browser runtime testing was blocked; verify on the classroom computer.
