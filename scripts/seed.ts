import { db } from "@/lib/db";

async function main() {
  console.log("🌱 Seeding database...");

  const org = await db.organization.upsert({
    where: { slug: "agentforge-demo" },
    update: {},
    create: {
      name: "AgentForge Demo",
      slug: "agentforge-demo",
      description: "Demo organization for AgentForge platform",
    },
  });

  console.log(`✅ Created organization: ${org.name}`);

  const user = await db.user.upsert({
    where: { email: "demo@agentforge.io" },
    update: {},
    create: {
      email: "demo@agentforge.io",
      name: "Demo User",
      emailVerified: new Date(),
    },
  });

  console.log(`✅ Created user: ${user.email}`);

  await db.membership.upsert({
    where: {
      id: "membership-demo",
    },
    update: {},
    create: {
      id: "membership-demo",
      userId: user.id,
      organizationId: org.id,
      role: "admin",
    },
  });

  console.log("✅ Created membership");

  const projects = [
    {
      name: "AI Marketing Dashboard",
      description: "Build an AI-powered marketing analytics dashboard with real-time data visualization and predictive insights.",
      status: "active",
    },
    {
      name: "Customer Support Bot",
      description: "Develop an intelligent customer support chatbot using LLM technology for automated ticket resolution.",
      status: "active",
    },
    {
      name: "Data Pipeline v2",
      description: "Redesign the data ingestion pipeline to support streaming data sources and improve throughput by 10x.",
      status: "planning",
    },
    {
      name: "Mobile App Redesign",
      description: "Complete redesign of the mobile application with modern UI patterns and improved performance.",
      status: "on_hold",
    },
    {
      name: "API Gateway Migration",
      description: "Migrate from legacy API gateway to a modern, scalable solution with improved rate limiting and monitoring.",
      status: "completed",
    },
  ];

  for (const project of projects) {
    const created = await db.project.create({
      data: {
        name: project.name,
        description: project.description,
        status: project.status,
        organizationId: org.id,
        ownerId: user.id,
      },
    });
    console.log(`✅ Created project: ${created.name}`);
  }

  const notifications = [
    {
      title: "Welcome to AgentForge!",
      message: "Your account has been set up successfully. Explore the platform to get started.",
      type: "info",
    },
    {
      title: "Project deployed",
      message: "AI Marketing Dashboard has been deployed to production.",
      type: "success",
    },
    {
      title: "API usage alert",
      message: "You have used 80% of your monthly AI API request quota.",
      type: "warning",
    },
  ];

  for (const notification of notifications) {
    const created = await db.notification.create({
      data: {
        userId: user.id,
        title: notification.title,
        message: notification.message,
        type: notification.type,
      },
    });
    console.log(`✅ Created notification: ${created.title}`);
  }

  console.log("\n🎉 Seeding complete!");
}

main()
  .then(async () => {
    await db.$disconnect();
  })
  .catch(async (e) => {
    console.error("❌ Seed error:", e);
    await db.$disconnect();
    process.exit(1);
  });
