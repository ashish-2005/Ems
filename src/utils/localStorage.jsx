const employees = [
  {
    id: 1,
    email: "employee1@gmail.com",
    password: "123",
    tasks: [
      {
        title: "Fix login bug",
        description: "Resolve error in login page",
        date: "2026-05-01",
        category: "Development",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Update UI",
        description: "Improve dashboard design",
        date: "2026-05-02",
        category: "Design",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "API Integration",
        description: "Connect frontend with backend",
        date: "2026-05-03",
        category: "Development",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ]
  },
  {
    id: 2,
    email: "employee2@gmail.com",
    password: "123",
    tasks: [
      {
        title: "Write test cases",
        description: "Unit testing for modules",
        date: "2026-05-01",
        category: "Testing",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Fix CSS issues",
        description: "Resolve responsive bugs",
        date: "2026-05-02",
        category: "Design",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Debug API",
        description: "Fix API response errors",
        date: "2026-05-03",
        category: "Development",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 3,
    email: "employee3@gmail.com",
    password: "123",
    tasks: [
      {
        title: "Database setup",
        description: "Configure MongoDB",
        date: "2026-05-01",
        category: "Backend",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Optimize queries",
        description: "Improve DB performance",
        date: "2026-05-02",
        category: "Backend",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Backup data",
        description: "Schedule DB backups",
        date: "2026-05-03",
        category: "Maintenance",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 4,
    email: "employee4@gmail.com",
    password: "123",
    tasks: [
      {
        title: "Create components",
        description: "Reusable React components",
        date: "2026-05-01",
        category: "Frontend",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Fix routing",
        description: "Correct navigation issues",
        date: "2026-05-02",
        category: "Frontend",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Deploy app",
        description: "Deploy to production",
        date: "2026-05-03",
        category: "DevOps",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 5,
    email: "employee5@gmail.com",
    password: "123",
    tasks: [
      {
        title: "Client meeting",
        description: "Discuss requirements",
        date: "2026-05-01",
        category: "Management",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Prepare report",
        description: "Weekly progress report",
        date: "2026-05-02",
        category: "Documentation",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Review code",
        description: "Check team code quality",
        date: "2026-05-03",
        category: "Review",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  }
];

const admin = {
  id: 101,
  email: "admin@gmail.com",
  password: "123"
};

export const setLocalStorage =()=>{
   localStorage.setItem('employees',JSON.stringify(employees))
   localStorage.setItem('admin',JSON.stringify(admin))
}
export const getLocalStorage =()=>{
  const data = localStorage.getItem('employees')
  console.log(JSON.parse(data))
}