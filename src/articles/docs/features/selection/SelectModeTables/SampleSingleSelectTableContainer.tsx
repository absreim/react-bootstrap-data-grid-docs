"use client";

import { FC, useState } from "react";
import Form from "react-bootstrap/Form";
import { SelectMode } from "@absreim/react-bootstrap-data-grid/table";
import SelectModeSelector from "./SelectModeSelector";
import SampleSingleSelectTable from "./SampleSingleSelectTable";

const SampleSingleSelectTableContainer: FC = () => {
  const [mode, setMode] = useState<SelectMode>("both");
  const [useGrid, setUseGrid] = useState(false);

  return (
    <div>
      <Form.Check
        type="switch"
        id="single-select-use-grid"
        label="Use Grid"
        checked={useGrid}
        onChange={({ target }) => setUseGrid(target.checked)}
        className="mb-2"
      />
      <SelectModeSelector
        mode={mode}
        setMode={setMode}
        radioGroupName={"sample-single-select-grid"}
      />
      <SampleSingleSelectTable mode={mode} useGrid={useGrid} />
    </div>
  );
};

export default SampleSingleSelectTableContainer;
