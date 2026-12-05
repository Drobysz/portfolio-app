export type CollaborationStage = 1 | 2 | 3 | 4;

export interface CollaborationStagesAnimationProps {
    /**
     * Stage to show:
     * 1 — mockup (wireframe turns into the design),
     * 2 — coding (an IDE window slides over the mockup),
     * 3 — review (comments + a brush that applies the edits),
     * 4 — production (deploy, the site goes live).
     *
     * Going forward by one stage (1 → 2, 2 → 3, 3 → 4) plays the transition;
     * any other change (1 → 3, 4 → 1, 3 → 2…) switches the frame instantly.
     */
    frame: number;
    /** Play the stage-1 build (wireframe → design) the first time the component is visible. */
    playOnMount?: boolean;
    className?: string;
}
