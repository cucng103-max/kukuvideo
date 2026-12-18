# Third-party media and credits

- assets/twemoji/: Twemoji graphics © Twitter, Inc. and other contributors, from [jdecked/twemoji v17.0.3](https://github.com/jdecked/twemoji/tree/v17.0.3), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). See LICENSE-GRAPHICS in the same folder. SVGs are unmodified; KukuVideo scales and animates them in the rendered video. Use the Studio copy-credits button when posting.
- assets/music/monkeys.mp3: “Monkeys Spinning Monkeys,” Kevin MacLeod (incompetech.com), [track USUAN1400011](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1400011), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Re-encoded to MP3. Video may trim, loop and mix. Credit the track in the published description.
- assets/music/action-loop.mp3: [“Action Music Loop”](https://opengameart.org/content/action-music-loop) by AppPro, [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/), re-encoded from WAV.
- assets/demo/: original sample dialogue generated with [Festival Lite (Flite)](https://github.com/festvox/flite/blob/master/COPYING), Carnegie Mellon University, BSD-style. Includes the generated speech and marks, not the engine/models. Voices: rms, awb, slt.
- [RicksClips](https://github.com/NurMohammadDuari/ricksclips-animation-skill) by Nur Mohammad Duari, and [LumReels](https://github.com/lumtekvn/lumreels) served as process references; no clips, sounds, code or characters copied from either repo.

## Optional neural speech

- Supertonic 3 by Supertone, [model revision aafc6e32416a594460b32413efc49d7fe4ce6d46](https://huggingface.co/supertone-oss-archive/supertonic-3/tree/aafc6e32416a594460b32413efc49d7fe4ce6d46). The unmodified ONNX files and preset styles F1/M1 are downloaded only when requested, and are neither checked into this repository nor served in the static bundle. They are subject to the [BigScience Open RAIL-M license](neural/OpenRAIL-M.txt). Users must comply with §5 and Attachment A, including clearly disclosing machine-generated content, and are accountable for subsequent uses. Keep the AI disclosure in shared media. This release does not provide voice cloning.
- [Web inference helper](https://github.com/supertone-oss-archive/supertonic/blob/1e9799e964ea4c0dad7cde993b65c3c813a7b373/web/helper.js), copyright 2025 Supertone Inc. [MIT](neural/MIT.txt). Adapted for a local module import and single-threaded worker.
- ONNX Runtime Web 1.22.0 by Microsoft, [MIT](neural/ORT-LICENSE.txt), [third party notices](neural/ORT-THIRD-PARTY.txt). The build copies the unmodified CPU runtime from the pinned npm dependency.
- MP4 container writer mp4-muxer 5.2.2, [MIT license](neural/muxer-LICENSE.txt). Unmodified module copied at build time.
