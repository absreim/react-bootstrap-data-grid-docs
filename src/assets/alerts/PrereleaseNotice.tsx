import Alert from "@/components/Alert";

const PrereleaseNotice = () => (
  <Alert type="warning">
    <p>
      The contents of this page concern the Pro version of
      react-bootstrap-data-grid. Using the Pro version in production requires a
      commercial license, which is not yet available.
    </p>
    <p>
      A commercial license for the Pro version is expected to be available
      around <b>December 1, 2026</b>. In the meantime (or even after release),
      feel free to use the Pro version for evaluation purposes without a
      license.
    </p>
  </Alert>
);

export default PrereleaseNotice;
