# Lagon Island Kitchen
The lagon-studio branch serves the customer menu. The lagon-admin branch contains the separate owner editor. Both use a single local copy of public/menu.json. No order processing or staff services.

## Run with Node.js 22.12 or later
Clone both branches into sibling folders. No dependency installation is needed to use the prebuilt files.

    git clone --single-branch -b lagon-studio https://github.com/clipmagiciana-stack/res-menu.git lagon-studio
    git clone --single-branch -b lagon-admin https://github.com/clipmagiciana-stack/res-menu.git lagon-admin

In one terminal open the lagon-studio folder and run node server.mjs. In another open lagon-admin and run node server.mjs. If the folders have different names, pass the full path of the menu public folder as the first argument to the admin server.

* Customer http://127.0.0.1:8080/
* Editor http://127.0.0.1:8081/

Changes are saved on disk. Allow 15 seconds for refresh. This does not commit or deploy edits to GitHub. Back up public/ and verify prices, translations and allergen details before service. Removing photos leaves the files on disk. Keep the password-free editor local. Only deploy guest files over HTTPS for QR and AR use. Never publish the editor or expose its write API.

To rebuild the guest bundle after changes run npm ci and npm run build in lagon-studio.
