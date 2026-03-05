const coaches = ['Business', 'Carrière', 'Motivation', 'Apprentissage'];

export default function CoachPage() {
  return (
    <section>
      <h2>AI Coach</h2>
      <ul>{coaches.map((coach) => <li key={coach}>{coach}</li>)}</ul>
    </section>
  );
}
