"use client";

import { FC, useMemo, useState } from "react";
import Grid, {
  ColDef,
  FilterModel,
  MultiSelectModel,
  PaginationModel,
  RowDef,
  RowId,
} from "@absreim/react-bootstrap-data-grid/grid";
import Table from "@absreim/react-bootstrap-data-grid/table";
import Form from "react-bootstrap/Form";

const cols: ColDef[] = [
  { type: "string", name: "name", label: "Name", width: 200 },
  { type: "string", name: "category", label: "Category", width: 150 },
  { type: "number", name: "price", label: "Price", width: 100 },
];

const items: { name: string; category: string; price: number }[] = [
  { name: "Short Bow", category: "Ranged", price: 16 },
  { name: "Long Bow", category: "Ranged", price: 50 },
  { name: "Light Crossbow", category: "Ranged", price: 30 },
  { name: "Heavy Crossbow", category: "Ranged", price: 65 },
  { name: "Dagger", category: "Melee", price: 2 },
  { name: "Short Sword", category: "Melee", price: 10 },
  { name: "Long Sword", category: "Melee", price: 15 },
  { name: "Great Axe", category: "Melee", price: 30 },
];

const rows: RowDef[] = items.map((item) => ({ id: item.name, data: item }));

const filterModel: FilterModel = {
  type: "uncontrolled",
  tableFilterState: {
    name: {
      enabled: false,
      type: "string",
      scheme: "contains",
      searchString: "",
    },
    category: {
      enabled: true,
      type: "string",
      scheme: "contains",
      searchString: "Ranged",
    },
    price: {
      enabled: false,
      type: "number",
      scheme: "greaterOrEqual",
      numValue: null,
    },
  },
};

const pagination: PaginationModel = {
  type: "uncontrolled",
  pageSizeOptions: [3, 6],
};

const SelectionCounterExample: FC = () => {
  const [useGrid, setUseGrid] = useState(true);
  const [selected, setSelected] = useState<RowId[]>([
    "Short Bow",
    "Dagger",
    "Great Axe",
  ]);
  const [hideSelectionCounter, setHideSelectionCounter] = useState(false);
  const selectModel: MultiSelectModel = useMemo(
    () => ({
      mode: "both",
      type: "multi",
      selected,
      setSelected,
      hideSelectionCounter,
    }),
    [selected, hideSelectionCounter],
  );

  return (
    <>
      <Form.Check
        type="switch"
        id="selection-counter-use-grid"
        label="Use Grid"
        checked={useGrid}
        onChange={({ target }) => setUseGrid(target.checked)}
      />
      <Form.Check
        type="switch"
        id="hideSelectionCounter"
        label="Hide selection counter"
        checked={hideSelectionCounter}
        onChange={({ target }) => setHideSelectionCounter(target.checked)}
        className="mb-2"
      />
      {useGrid ? (
        <Grid
          rows={rows}
          cols={cols}
          width="parent"
          selectModel={selectModel}
          filterModel={filterModel}
          pagination={pagination}
        />
      ) : (
        <Table
          rows={rows}
          cols={cols}
          selectModel={selectModel}
          filterModel={filterModel}
          pagination={pagination}
        />
      )}
    </>
  );
};

export default SelectionCounterExample;
