import Alert from "@/components/Alert";
import Link from "next/link";

const RefDocNotice = () => (
  <Alert type="info">
    Note: this code sample makes use of{" "}
    <Link href="https://react-bootstrap.netlify.app/">react-bootstrap</Link>.
  </Alert>
);

export default RefDocNotice;
