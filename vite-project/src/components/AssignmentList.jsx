import { useEffect, useState } from "react";
import { client } from "../sanity/Client";

export default function AssignmentList() {
  const [assignments, setAssignments] = useState([]);

  useEffect(() => {
    client
      .fetch(`*[_type == "assignment"]{title, description}`)
      .then(setAssignments)
      .catch(console.error);
  }, []);

  return (
    <section className="assignments">
      <h2>Arbeidskrav i UIN</h2>

      {assignments.map((assignment) => (
        <article key={assignment.title}>
          <h3>{assignment.title}</h3>
          <p>{assignment.description}</p>
        </article>
      ))}
    </section>
  );
}