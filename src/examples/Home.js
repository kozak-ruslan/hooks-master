
import React from "react";

const mockDataListStudents = [
  { id: 1, name: "John Doe", email: "john@example.com" },
  { id: 2, name: "Jane Smith", email: "jane@example.com" },
  { id: 3, name: "Bob Johnson", email: "bob@example.com" },
  { id: 4, name: "Alice Brown", email: "alice@example.com" },
  { id: 5, name: "Charlie Davis", email: "charlie@example.com"}
];

function Home() {

  return (
    <div>
      <h2>Home lala</h2>
      <ul>
        {mockDataListStudents.map((student) => (
          <li key={student.id}>
            <strong>{student.name}</strong> - {student.email}
          </li>
        ))}
      </ul>
    </div>
  );
}
export default Home;