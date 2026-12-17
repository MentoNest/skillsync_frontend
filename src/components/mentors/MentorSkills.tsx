type MentorSkillsProps = {
  skills: string[];
  maxVisible?: number;
};

export default function MentorSkills({
  skills,
  maxVisible = 4,
}: MentorSkillsProps) {
  const visibleSkills = skills.slice(0, maxVisible);
  const hiddenCount = skills.length - visibleSkills.length;

  return (
    <ul aria-label="Skills" className="flex flex-wrap gap-2">
      {visibleSkills.map((skill) => (
        <li
          key={skill}
          className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
        >
          {skill}
        </li>
      ))}
      {hiddenCount > 0 && (
        <li
          title={skills.slice(maxVisible).join(", ")}
          className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
        >
          +{hiddenCount} more
        </li>
      )}
    </ul>
  );
}
