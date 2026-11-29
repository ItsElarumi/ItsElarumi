<div align="center"><img src="../../assets/projects/unstable-smp.svg" width="100%" alt="Unstable SMP Editing"/>

# Unstable SMP Editing

**Narrative editing · Vertical video · Repeatable production**

[Project overview](../unstable-smp.md) · [GitHub profile](../../README.md)

</div>

## Purpose

A repeatable editing workflow for turning longer gameplay narratives into short-form vertical edits, generally targeting 30–60 seconds when the story supports that length.

## Production pipeline

```mermaid
flowchart TD
 A[Source footage] --> B[Review and mark moments]
 B --> C[Select story beats]
 C --> D[Build rough sequence]
 D --> E[Vertical 9:16 reframing]
 E --> F[Audio and pacing]
 F --> G[Captions and polish]
 G --> H[Export]
 H --> I[Phone-screen quality check]
 I --> J[Platform-specific publish]
```

## Technical targets

- Vertical 9:16 composition.
- Common target export: 1080 × 1920, 30 fps, H.264 MP4.
- FFmpeg can support trimming, scaling, cropping, encoding, and concatenation.
- Check source frame rate, dimensions, audio, and codec before choosing export settings.

## Example FFmpeg inspection

```bash
ffprobe -v error -show_streams -show_format input.mp4
```

A generic vertical conversion example (review crop position before using):

```bash
ffmpeg -i input.mp4 -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920" -r 30 -c:v libx264 -pix_fmt yuv420p -c:a aac -b:a 192k output_vertical.mp4
```

This is a starting point only. It may crop important action, so inspect the output and adjust the crop for each source.

## Quality checklist

- [ ] Hook is understandable without misleading context.
- [ ] Narrative has a clear progression and payoff.
- [ ] Important action remains in frame.
- [ ] Captions are legible on a phone.
- [ ] Dialogue and effects are balanced.
- [ ] No black frames, glitches, or abrupt audio cuts.
- [ ] Export plays from beginning to end.
- [ ] Music and source footage use is permitted.

## Status

This documents an editing workflow and experiments. It is not a claim that a specific video is currently published or that the workflow is fully automated.
