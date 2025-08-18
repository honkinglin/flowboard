import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // Create test user
  const hashedPassword = await bcrypt.hash('password123', 12);
  
  const testUser = await prisma.user.upsert({
    where: { email: 'test@example.com' },
    update: {},
    create: {
      email: 'test@example.com',
      username: 'testuser',
      password: hashedPassword,
    },
  });

  console.log('✅ Created test user:', testUser.email);

  // Create a sample board
  const board = await prisma.board.create({
    data: {
      title: 'Sample Project',
      description: 'A sample kanban board for testing',
      color: '#3B82F6',
      isPublic: false,
      members: {
        create: {
          userId: testUser.id,
          role: 'ADMIN',
        },
      },
    },
  });

  console.log('✅ Created sample board:', board.title);

  // Create sample lists
  const todoList = await prisma.list.create({
    data: {
      title: 'To Do',
      position: 0,
      boardId: board.id,
    },
  });

  const inProgressList = await prisma.list.create({
    data: {
      title: 'In Progress',
      position: 1,
      boardId: board.id,
    },
  });

  const doneList = await prisma.list.create({
    data: {
      title: 'Done',
      position: 2,
      boardId: board.id,
    },
  });

  console.log('✅ Created sample lists');

  // Create sample cards
  await prisma.card.createMany({
    data: [
      {
        title: 'Set up authentication',
        description: 'Implement user authentication system',
        position: 0,
        listId: todoList.id,
        assigneeId: testUser.id,
      },
      {
        title: 'Design UI components',
        description: 'Create reusable UI components',
        position: 1,
        listId: todoList.id,
      },
      {
        title: 'Implement drag and drop',
        description: 'Add drag and drop functionality',
        position: 0,
        listId: inProgressList.id,
        assigneeId: testUser.id,
      },
      {
        title: 'Project setup',
        description: 'Initial project configuration',
        position: 0,
        listId: doneList.id,
        isCompleted: true,
      },
    ],
  });

  console.log('✅ Created sample cards');

  console.log('🎉 Database seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
