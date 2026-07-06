/**
 * @param {import('knex').Knex} knex
 */
exports.seed = async function (knex) {
  await knex('bootcamps').del()
  await knex('bootcamps').insert([
    {
      title: 'Full Stack Web Development',
      type: 'Bootcamp',
      duration: '3 Bulan',
      level: 'Beginner – Intermediate',
      price: 2500000,
      status: 'active',
      enrollments: 42,
      created_at: new Date('2024-01-10'),
    },
    {
      title: 'Mobile App Development',
      type: 'Bootcamp',
      duration: '3 Bulan',
      level: 'Beginner – Intermediate',
      price: 2800000,
      status: 'active',
      enrollments: 28,
      created_at: new Date('2024-02-15'),
    },
    {
      title: 'Data Science & AI',
      type: 'Bootcamp',
      duration: '4 Bulan',
      level: 'Intermediate',
      price: 3200000,
      status: 'active',
      enrollments: 19,
      created_at: new Date('2024-03-01'),
    },
    {
      title: 'UI/UX Design Fundamentals',
      type: 'Online Course',
      duration: '6 Minggu',
      level: 'Beginner',
      price: 499000,
      status: 'active',
      enrollments: 87,
      created_at: new Date('2024-01-20'),
    },
    {
      title: 'Cloud Computing (AWS)',
      type: 'Online Course',
      duration: '8 Minggu',
      level: 'Beginner – Intermediate',
      price: 699000,
      status: 'draft',
      enrollments: 0,
      created_at: new Date('2024-04-05'),
    },
    {
      title: 'Cybersecurity Essentials',
      type: 'Online Course',
      duration: '5 Minggu',
      level: 'Beginner',
      price: 599000,
      status: 'active',
      enrollments: 34,
      created_at: new Date('2024-02-28'),
    },
  ])
}
