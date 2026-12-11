# Appsmith low-code build

Builder: Appsmith, on the user's existing free account/workspace. App name: **Smart Campus Availability Checker**. The app is saved in the personal Appsmith workspace and was checked in the editor preview; it was not published or shared publicly. No paid plan or paid feature was used.

The app uses one Custom Widget. Its `start`, `durationMinutes`, `roomBlocked`, and `now` inputs, fixed B1/B2 data, availability rules, outputs, and T1–T8 runner are implemented in the widget's embedded HTML/CSS/JavaScript. T1–T8 were run in preview and displayed 8/8 PASS. The hostile start string and negative duration both returned `invalid_time`; the number control rejected `abc` without running the calculation.

The project export is [`appsmith-export.json`](appsmith-export.json). The Custom Widget makes this a code-heavy low-code example: its workflow is less visually editable than standard Appsmith widgets and the React/ReactDOM 18.2.0 source is loaded from esm.sh. The export can be reviewed and versioned here, but portability outside Appsmith was not demonstrated. No datasource or connector is configured.

Open the private app in the authenticated Appsmith workspace: [Smart Campus Availability Checker](https://app.appsmith.com/app/smart-campus-availability-checker/page1-6b1be777e9498199cbda2fc0/edit).
