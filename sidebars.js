/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const week = (n, label, extra = []) => ({
  type: 'category',
  label,
  collapsed: n !== 1,
  items: [
    `course/week${n}/index`,
    ...extra,
    `course/week${n}/prepare-1`,
    `course/week${n}/prepare-2`,
    `course/week${n}/check-understanding`,
    `course/week${n}/code-along`,
    `course/week${n}/project`,
    `course/week${n}/ponder`,
  ],
});

const sidebars = {
  course: [
    'course/index',
    'course/project-track',
    {
      type: 'category',
      label: 'Full Instructional Modules',
      collapsed: true,
      items: [
        'lessons/index',
        'lessons/week01',
        'lessons/week02',
        'lessons/week03',
        'lessons/week04',
        'lessons/week05',
        'lessons/week06',
        'lessons/week07',
      ],
    },
    week('01', 'Week 01: Flutter Foundations', ['course/week01/setup']),
    week('02', 'Week 02: Layouts and Widgets'),
    week('03', 'Week 03: State and Interactivity'),
    week('04', 'Week 04: Navigation and Multiple Screens'),
    week('05', 'Week 05: Lists, Forms, and Validation'),
    week('06', 'Week 06: Data, JSON, and APIs'),
    week('07', 'Week 07: Local Storage and Publishing'),
  ],
  student: [
    'student/tools',
    'student/resources',
    'student/support',
    'student/ai-policy',
  ],
};

module.exports = sidebars;
