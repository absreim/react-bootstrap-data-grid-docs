import path from "path";
import { FC } from "react";
import CodeBrowser from "@/components/CodeBrowser";
import readCodeSampleFiles from "@/components/CodeBrowser/readCodeSampleFiles";
import getContainingDir from "@/static/getContainingDir";

const files = await readCodeSampleFiles(
  path.resolve(getContainingDir(import.meta.url), "LayoutSettingsDemo"),
);

const LayoutSettingsDemoCode: FC = () => <CodeBrowser files={files} />;

export default LayoutSettingsDemoCode;
