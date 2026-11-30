import { Table } from "@astryxdesign/core";

export const TableFilter = () => {
  return (
    <Table
      data={[
        { name: "Alice Chen", role: "Engineer", status: "Active" },
        { name: "Bob Smith", role: "Designer", status: "Active" },
        { name: "Carol Wu", role: "PM", status: "Away" },
      ]}
      columns={[
        { key: "name", header: "Name" },
        { key: "role", header: "Role" },
        { key: "status", header: "Status" },
      ]}
      density="balanced"
      dividers="rows"
      isStriped={false}
      hasHover={false}
      verticalAlign="middle"
      textOverflow="wrap"
      rowIndexStart={1}
    />
  );
};
