export interface CTAButtonsProps {
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  cvLabel: string;
  /** Public URL (e.g. `/cv/cv.pdf`). */
  cvHref?: string;
  /** Suggested filename when saving (browser may ignore cross-origin). */
  cvDownloadName?: string;
}
