# Paper Pond

[Play Paper Pond](https://adamz-8113.github.io/paper-pond/)

Two quiet illustrated games for a web browser. The opening page offers **Counting Stories** and **Typing for Kids**. Choose **Counting Stories**, then **Animal Friends** to see the original two ducks and the one that joins them.

![The Paper Pond home page with two paper ducks and a stack of letter blocks](docs/home.png)

[Watch eight story actions in 35 seconds](docs/story-motion.mp4). This silent preview uses the game's drawings and timing. It skips the setup and question in each round.

## Play locally

Use a current desktop browser on Windows or macOS. With [Node.js](https://nodejs.org/) 24 installed, double-click **Play Paper Pond.cmd** on Windows or run this command in the project directory on either platform.

```sh
npm run play
```

This opens a browser tab and starts a local server. Keep its terminal open while playing. Press Ctrl+C in the terminal to stop. For a server without automatic browser launch, use `npm start` and follow the printed link. No package installation is needed to play. Opening the HTML directly from disk will block module and recording requests.

## Publish to GitHub Pages

The [Paper Pond repository](https://github.com/AdamZ-8113/paper-pond) publishes the `site` folder automatically on pushes to `main`. Follow the steps below to publish a separate copy.

1. Create an empty GitHub repository, for example `paper-pond`. **GitHub Free requires a public repository for Pages.** A private repository on a paid personal plan can still publish a public website. Confirm you are comfortable sharing the game and recordings before pushing. See [GitHub's visibility guidance](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).
2. In the repository's **Settings > Pages**, set **Build and deployment > Source** to **GitHub Actions**. If the setting is unavailable until the first push, do this immediately after step 3.
3. Push this project's **main** branch, including the hidden `.github` directory. The published site is about 87 MB, mostly audio that loads as needed. The counting WAV masters stay in the original desktop project. Use Git or GitHub Desktop. For a new remote, substitute the actual repository URL in the following commands.

```sh
git remote add origin https://github.com/OWNER/REPOSITORY.git
git push -u origin main
```

4. Open **Actions > Publish Paper Pond**. A push to main starts the workflow. If you enabled Pages after pushing, use **Run workflow** on main. Open the deployment link shown on the completed run. Later pushes to main repeat the checks and deployment.

The [workflow](.github/workflows/pages.yml) checks the game rules and recordings, then publishes only [site](site/). All URLs are relative to the page, so a project address such as `https://OWNER.github.io/REPOSITORY/` works. See GitHub's [Pages workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) and [Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits). For another static host, set the publishing directory to `site` and leave the build command empty.

A hosted player needs only the browser. The app loads recordings on demand. It has no server code, account, analytics, remote fonts or speech service. Preferences stay in local browser storage for that site. The game does not store a child's name or typing history.

## Controls

**Counting Stories** has 74 number stories and 12 Animal Adventures. Listen to the question. Click a number or use the number row or keypad. To enter ten, press 1 then 0. A correct 1 is immediate. A correct 10 can take as long as needed. Backspace clears a pending digit. Click a picture or its matching label in an adventure.

**Replay** keeps the same numbers and picture order. **Count with me** or **Hint** gives help. After one miss there is a quiet retry. After a second miss the game offers help automatically. Hold the double arrow during narration to move faster. All movement stops at the question.

[Listen to ten counting responses](docs/counting-feedback.wav). Number stories rotate through five ways to say the answer and five first retries. The game avoids the last two phrasings even when a new cycle starts. Empty groups and matching questions get prompts that work when there is nothing to count. Each picture adventure alternates two endings.

**Typing for Kids** has 316 illustrated prompts in 10 categories. Type the underlined character, or press its on-screen key. A wrong key leaves the word alone. **Hear again** keeps the current place. Sight words include a short example. Numbers 1 through 100 have countable paper dots.

**Grown-ups** or Escape pauses play. Set the volume, speed, rest between rounds, automatic advance, page color or motion. Typing adds upper or lowercase, a visible keyboard and a choice of hearing the letter before or after typing. Open the story list from Home or Counting Stories to play a specific scene. Settings are independent of the original desktop games.

Under **Grown-ups > Counting Stories > Animation**, choose **Gentle animation** for the complete scene, **Story actions only** to leave out incidental motion or **Still pictures** to show the before and after pictures. The device's reduced motion preference initially selects **Story actions only**. A previously checked **Reduce motion** box keeps still pictures. Choose a mode and press **Play** or **Replay** to see the whole scene with that setting.

The default is 80% volume, normal pace, a three-second rest, uppercase letters and sound after a correct key. Mute is remembered. If audio seems absent, check the speaker control and the browser tab's mute setting. A missing clip displays a retry control and the game remains playable.

## Maintenance

Use a recent Node.js 22 or 24. The site is plain HTML, CSS, JavaScript modules and Canvas. Playwright is only a development dependency.

| Location | Contents |
| --- | --- |
| [site/app.js](site/app.js) | Home, shelves and navigation |
| [site/game](site/game/) | Scenario rules, round flow, keyboard, settings and Web Audio |
| [site/art](site/art/) | Textured paper, jointed animals, story staging, covers and vocabulary drawings |
| [site/content](site/content/) | Generated catalog, vocabulary keys, display text and recording manifest |
| [site/media](site/media/) | 3,733 counting MP3 files and 343 original typing recordings |
| [audit](audit/) | Source and web hashes, original sample counts, counting voice profile and MP3 encoder settings, excluded from the deployed site |
| [tests](tests/) | Data, layout, browser, audio and rendering checks |

### Verify a change

```sh
npm test
npm run verify
```

These checks work without installing dependencies. For the browser tests, install the locked development dependency and Chromium first.

```sh
npm ci
npx playwright install chromium
npm run check
npm run art -- --all
```

`npm run check` includes the fast checks, browser playthroughs on a nested URL, cue-order tests with a simulated clock, representative renders of all stories and every word, and browser decoding of all recordings. The included `npm run motion` checks actual displayed frames during narrated actions and at rest across the six themes with browser motion reduction enabled. The last command renders all 3,641 story arrangements and quantity combinations. It takes several minutes. The checks look for a distinct pose during each action and verify each numbered hint. They cannot certify the meaning of every image or every spoken pronunciation. Review changed scenes with the story chooser.

For closer inspection, `npm run continuity -- --verbose` reports differences between consecutive drawings and between the resting poses and their moving counterparts. It exercises every story at small and large quantities, plus paired food pickups. To generate the silent preview again, install FFmpeg with H.264 support and run `node tools/preview.mjs`.

### Recordings and source import

Playing and publishing use the committed recordings. The local importer requires both original source folders, Python and FFmpeg with the libmp3lame encoder on the command path. Keep the original WAVs and generation records in Counting Stories. If you revise narration, run the approved generation and verification pipeline there first.

```sh
node tools/import.mjs "/path/to/Math Game" "/path/to/Typing For Kids"
npm run check
```

The importer validates the source WAVs, encodes a staged set of mono 22,050 Hz variable-bitrate MP3s with `libmp3lame -q:a 2`, and decodes each one to check length, quiet edges, clipping and waveform alignment. It verifies the complete manifest before replacing generated directories. During migration it accepts old counting WAVs only if their bytes match the verified masters. Review the Git diff after import. Do not hand-edit the generated directories.

For Firefox checks, run `npx playwright install firefox` once and then `npm run firefox`. The decoder checks measure all recordings in the browser. Some decoders omit part of the trailing silence. The player restores missing silence to the original duration at the device sample rate and preserves all decoded samples. If the game was open during the switch from WAV to MP3, refresh the page to load the new manifest.

- Counting uses Kokoro Heart in US English at 0.95. The original WAV masters have 120 ms of leading silence and 200 ms of trailing silence. The web conversion preserves the entire recording. Edit the feedback templates in the source Counting Stories catalog. Keep the clip choices in [feedback.js](site/game/feedback.js) aligned with the source game.
- Typing retains 216 word MP3 files, 101 number WAV files including the digit zero and 26 letter WAV files. The original `burgendy` recording key displays and accepts **burgundy**. Unused tests and archives stay with the original project.
- Both games use the same persistent Web Audio output. Playback waits for normal endings, including trailing silence. Only explicit interruption fades and stops a source. The browser verifies downloaded bytes against the manifest on localhost and HTTPS when Web Crypto is available.

Use [review notes](reviews/milestones.md) for the decisions made during the rewrite.
