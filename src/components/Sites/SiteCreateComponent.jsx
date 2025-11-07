import React, { useState } from "react";

const NestedTable = ({ rows, setRows, isChild }) => {
  const [newContent, setNewContent] = useState("");

  const addRow = () => {
    const newRow = { content: newContent, children: [] };
    if (isChild) {
      const updatedRows = rows.map((row) => ({ ...row }));
      updatedRows.push({ content: "", children: [newRow, ...updatedRows] });
      setRows(updatedRows);
    } else {
      setRows([{ content: "", children: [...rows, newRow] }]);
    }
    setNewContent("");
  };

  return (
    <div>
      <input
        type="text"
        value={newContent}
        onChange={(e) => setNewContent(e.target.value)}
      />
      <button onClick={addRow}>
        {isChild ? "Add as Child" : "Add as Parent"}
      </button>

      <table border="1">
        <tbody>
          {rows.map((row, index) => (
            <React.Fragment key={index}>
              <tr>
                <td>{row.content}</td>
              </tr>
              {row.children.length > 0 && (
                <tr>
                  <td colSpan="2">
                    <NestedTable
                      rows={row.children}
                      setRows={(updatedRows) => {
                        const newRows = [...rows];
                        newRows[index].children = updatedRows;
                        setRows(newRows);
                      }}
                      isChild={true}
                    />
                  </td>
                </tr>
              )}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const App = () => {
  const [rows, setRows] = useState([]);

  return <NestedTable rows={rows} setRows={setRows} isChild={false} />;
};

export default App;
