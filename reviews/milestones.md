# Paper Pond review record

Each review used Claude Opus 5.6 at high effort with read-only project access. The reviewer inspected source. The implementation team ran the checks independently. These notes summarize decisions, including where the final choice differed from a suggestion.

## 1. Content and rules

The first review found that hand-picking a story could leave similar activities adjacent. It also highlighted a pending keyboard digit that could outlive a round. The shuffle now rechecks the remaining activities after manual picks. Pending input clears on pause, answer, replay or navigation. Randomized tests exercise both automatic and manual selection.

The typing audit now records original filenames and separate audio and transcript hashes. The game obtains display and input spelling from a single prompt function while preserving original recording keys. This keeps the corrected spelling of burgundy without renaming a recording. Import protections cover unexpected files and incomplete swaps. Layout tests cover every general duck formation, with a browser test for the original three-duck performance.

## 2. Playable game

The second review identified a race between audio device startup and decoding, accidental second taps on newly visible controls, stale advance prompts and accessibility gaps. The player now waits for startup, pauses the story clock and narration together when the page is hidden, and skips obsolete letter hints while keeping after-key recordings in order. Intentional repeated letters still work.

The typing display announces progress for assistive technology. Keyboard focus survives more transitions. The number entry rule keeps immediate correct ones and gives a child as long as needed to finish a correct ten. A lone wrong one still receives the original four-second retry. A stale audio warning clears on recovery.

The extra browser checks cover slow output startup, slow downloads, a hidden tab, an intentional pause, direct picture clicks, keyboard choices, a small touch viewport, reduced motion, repeat taps and rapid typing. Tests also compare natural playback completion times to expected recording lengths.

## 3. Release and deployment

The final review found no deployment code blocker. The reviewer asked for an initial commit before handoff and clear guidance on the public visibility of GitHub Pages. The guide now links the relevant GitHub guidance. Publication remains a separate choice.

The review also caught a test that could mistake an animated introduction for a working story action. The stronger test compares the middle of the action with both its starting and ending poses, verifies the separate adventure approach and checks each intermediate counting label. A controller test traces the cue order for the largest and zero answers, each picture arrangement and every vocabulary prompt. Navigation clears an old audio warning even when the child leaves before retrying.

The clean-checkout tests use a project-style URL, and the source recordings were compared byte for byte against the checkout. Chromium and Firefox played the browser rounds on Windows. The Windows WebKit build handled the pictures and the silent path, but has no Web Audio output. Native macOS and a public GitHub deployment were outside the test environment.

## 4. Animation in actual play

The in-app browser reported reduced motion. The game used to jump from the first drawing directly to the last for every action when that preference was set. A live regression test reproduced the failure on Duck Pond. With the change the same test saw more than 200 distinct frames during the swim and one at rest. Device preferences now control the initial motion level. An explicit request for still pictures is preserved.

The review called out a floating blender lid, an early clip of a lower-row orange and tight timing for paired bites. The lid now hinges from its base and oranges stay whole until the press closes. Large food rounds allow time for each reach and bite. The original Duck Pond pair completes its initial drift up to the start of the action cue.

The reviewer also identified settings and test issues. Volume changes no longer lock in a device-derived motion choice. Selecting stills while paused ends the current motion on resume. An interruption or slow frame cannot consume the entire remaining animation. Browser tests now cover these settings, a treasure arrival, an animal's response and action frames in every theme. A separate renderer test compares neighboring drawings and the handoff at both ends of 191 sequences. These checks supplement visual review of selected sequences and do not grade every individual movement.

## 5. Counting feedback

The reviewer flagged counting prompts for empty groups. Zero and matching questions now use prompts such as “What do you see now?” and “Listen to the question again.” The first retry still leads back to the question. The second miss still brings the original guided help.

The expanded checks verify the exact number and noun, distinct recording hashes, and which feedback was requested before a child answered. A browser replay exercises both bridge endings, including the pup’s movement and the end of the spoken line. The approach keeps its original timing so that a longer ending has a moment of stillness after the pup arrives.

## 6. Smaller web recordings

The web build uses MP3 copies of the validated counting WAVs. The review found that running the decoder script directly could skip all counting recordings. It now checks the expected totals by default, reports raw decoder timing separately from playback timing, and checks that the Duck Pond introduction fits before the swim cue. The MP3 test now derives its expected sample count from the master record.

We kept one active format for counting on the site. Anyone with an older tab still requesting WAVs can refresh it. The original desktop recordings stay in the source project.
